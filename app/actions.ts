"use server";

import { delivery, deliveryCharge, product, site, type Zone } from "@/lib/config";
import { toBn, toEn } from "@/lib/bn";

export type OrderState =
  | { status: "idle" }
  | { status: "error"; errors: Partial<Record<Field, string>>; values: Partial<Record<Field, string>> }
  | {
      status: "success";
      orderId: string;
      qty: number;
      total: number;
      whatsappUrl: string;
    };

type Field = "name" | "phone" | "zone" | "address" | "qty" | "note";

const phoneRe = /^(?:\+?88)?01[3-9]\d{8}$/;

// Google Sheet-এ জমা ও Gmail-এ ইমেইল (Apps Script Web App, README দেখুন)
async function notify(payload: Record<string, unknown>) {
  const hook = process.env.ORDER_WEBHOOK_URL;
  if (!hook) {
    console.warn("ORDER_WEBHOOK_URL not set — order not sent to Google Sheet");
    return;
  }
  try {
    const res = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store",
    });
    const text = (await res.text()).trim();
    if (text === "ok") console.log("Google Sheet: saved", payload.type);
    else console.error("Google Sheet: unexpected response", res.status, text.slice(0, 200));
  } catch (e) {
    console.error("Order webhook failed", e);
  }
}

// অর্ডার শেষ না করলেও মোবাইল নম্বর দিলেই জানানো — "আগ্রহী গ্রাহক"
export async function captureLead(rawPhone: string, rawName: string) {
  const phone = toEn(String(rawPhone)).replace(/[\s-]/g, "");
  if (!phoneRe.test(phone)) return;
  const lead = { type: "lead", time: new Date().toISOString(), phone, name: String(rawName).trim().slice(0, 100) };
  await notify(lead);
  console.log("NEW LEAD", lead);
}

export async function placeOrder(_prev: OrderState, formData: FormData): Promise<OrderState> {
  const get = (k: Field) => String(formData.get(k) ?? "").trim();
  const values = {
    name: get("name"),
    phone: get("phone"),
    zone: get("zone"),
    address: get("address"),
    qty: get("qty"),
    note: get("note"),
  };

  const errors: Partial<Record<Field, string>> = {};
  const phone = toEn(values.phone).replace(/[\s-]/g, "");
  const qty = Number(toEn(values.qty));

  if (values.name.length < 2) errors.name = "আপনার নাম লিখুন";
  if (!phoneRe.test(phone)) errors.phone = "১১ সংখ্যার সঠিক মোবাইল নম্বর লিখুন, যেমন ০১৭১২৩৪৫৬৭৮";
  if (values.zone !== "inside" && values.zone !== "outside") errors.zone = "ডেলিভারি এলাকা বেছে নিন";
  if (values.address.length < 10) errors.address = "বাসা, রাস্তা, এলাকা ও জেলাসহ পুরো ঠিকানা লিখুন";
  if (!Number.isInteger(qty) || qty < 1 || qty > product.maxQty)
    errors.qty = `ওয়েবসাইট থেকে ১ থেকে ${toBn(product.maxQty)} পিস অর্ডার করা যায়। বেশি লাগলে ফোন করুন`;
  if (values.note.length > 500) errors.note = "নির্দেশনা ৫০০ অক্ষরের মধ্যে রাখুন";

  if (Object.keys(errors).length) return { status: "error", errors, values };

  const zone = values.zone as Zone;
  const subtotal = qty * product.pricePerPiece;
  const charge = deliveryCharge(zone, qty);
  const total = subtotal + charge;
  const orderId = `NL-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  const order = {
    type: "order",
    orderId,
    time: new Date().toISOString(),
    name: values.name,
    phone,
    zone: delivery[zone].label,
    address: values.address,
    qty,
    subtotal,
    deliveryCharge: charge,
    total,
    note: values.note,
  };

  await notify(order);
  console.log("NEW ORDER", order);

  const msg = [
    `নতুন অর্ডার (${orderId})`,
    `নাম: ${order.name}`,
    `মোবাইল: ${order.phone}`,
    `এলাকা: ${order.zone}`,
    `ঠিকানা: ${order.address}`,
    `পরিমাণ: ${qty} পিস ${product.name}`,
    `মোট: ${total} টাকা (ডেলিভারি ${charge ? charge + " টাকা" : "ফ্রি"})`,
    order.note ? `নির্দেশনা: ${order.note}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  return {
    status: "success",
    orderId,
    qty,
    total,
    whatsappUrl: `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`,
  };
}
