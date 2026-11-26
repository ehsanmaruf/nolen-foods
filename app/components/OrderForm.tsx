"use client";

import { useActionState, useRef, useState, type FocusEvent } from "react";
import { captureLead, placeOrder, type OrderState } from "@/app/actions";
import { delivery, product, type Zone } from "@/lib/config";
import { taka, toBn, toEn } from "@/lib/bn";

const initial: OrderState = { status: "idle" };

export default function OrderForm() {
  const [state, action, pending] = useActionState(placeOrder, initial);
  const prev = state.status === "error" ? state.values : {};
  const err = state.status === "error" ? state.errors : {};

  const [qty, setQty] = useState(Number(prev.qty) || 1);
  const [zone, setZone] = useState<Zone>((prev.zone as Zone) || "inside");

  const subtotal = qty * product.pricePerPiece;
  const charge = delivery[zone].charge;

  // একই নম্বরের জন্য একবারই "আগ্রহী" ইমেইল
  const leadSent = useRef(new Set<string>());
  const onPhoneBlur = (e: FocusEvent<HTMLInputElement>) => {
    const phone = toEn(e.target.value).replace(/[\s-]/g, "");
    if (!/^(?:\+?88)?01[3-9]\d{8}$/.test(phone) || leadSent.current.has(phone)) return;
    leadSent.current.add(phone);
    const name = (e.target.form?.elements.namedItem("name") as HTMLInputElement | null)?.value ?? "";
    captureLead(phone, name).catch(() => {});
  };

  if (state.status === "success") {
    return (
      <div className="done" role="status">
        <h3>অর্ডার নেওয়া হয়েছে</h3>
        <p>
          অর্ডার নম্বর <strong>{state.orderId}</strong>। {toBn(state.qty)} পিস পাটালি গুড়, ডেলিভারিসহ মোট{" "}
          <strong>{taka(state.total)}</strong>। শিগগিরই আমরা আপনার নম্বরে ফোন করব।
        </p>
        <p className="done-hint">দ্রুত নিশ্চিত করতে অর্ডারটি WhatsApp-এ পাঠিয়ে দিন।</p>
        <a className="btn btn-wa" href={state.whatsappUrl} target="_blank" rel="noopener noreferrer">
          WhatsApp-এ অর্ডার পাঠান
        </a>
      </div>
    );
  }

  return (
    <form action={action} className="order-form" noValidate>
      <div className="field">
        <label htmlFor="name">আপনার নাম</label>
        <input id="name" name="name" autoComplete="name" defaultValue={prev.name} aria-invalid={!!err.name} aria-describedby="name-err" required />
        {err.name && <p className="err" id="name-err">{err.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="phone">মোবাইল নম্বর</label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="০১XXXXXXXXX" defaultValue={prev.phone} onBlur={onPhoneBlur} aria-invalid={!!err.phone} aria-describedby="phone-err" required />
        {err.phone && <p className="err" id="phone-err">{err.phone}</p>}
      </div>

      <fieldset className="field">
        <legend>ডেলিভারি এলাকা</legend>
        <div className="zones">
          {(Object.keys(delivery) as Zone[]).map((z) => (
            <label key={z} className={`zone ${zone === z ? "on" : ""}`}>
              <input type="radio" name="zone" value={z} checked={zone === z} onChange={() => setZone(z)} />
              <span>{delivery[z].label}</span>
              <small>ডেলিভারি {taka(delivery[z].charge)}</small>
            </label>
          ))}
        </div>
        {err.zone && <p className="err">{err.zone}</p>}
      </fieldset>

      <div className="field">
        <label htmlFor="address">পূর্ণ ঠিকানা</label>
        <textarea id="address" name="address" rows={3} autoComplete="street-address" placeholder="বাসা নং, রাস্তা, এলাকা, থানা, জেলা" defaultValue={prev.address} aria-invalid={!!err.address} aria-describedby="address-err" required />
        {err.address && <p className="err" id="address-err">{err.address}</p>}
      </div>

      <div className="field">
        <span className="label" id="qty-label">কয় পিস নেবেন</span>
        <div className="qty" role="group" aria-labelledby="qty-label">
          <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="এক পিস কমান" disabled={qty <= 1}>−</button>
          <output aria-live="polite">{toBn(qty)} পিস</output>
          <button type="button" onClick={() => setQty((q) => Math.min(product.maxQty, q + 1))} aria-label="এক পিস বাড়ান" disabled={qty >= product.maxQty}>+</button>
          <input type="hidden" name="qty" value={qty} />
        </div>
        {err.qty && <p className="err">{err.qty}</p>}
      </div>

      <div className="field">
        <label htmlFor="note">বিশেষ নির্দেশনা <span className="opt">(ঐচ্ছিক)</span></label>
        <textarea id="note" name="note" rows={2} placeholder="যেমন: বিকেলে ডেলিভারি দিলে ভালো হয়" defaultValue={prev.note} />
        {err.note && <p className="err">{err.note}</p>}
      </div>

      <div className="receipt" aria-live="polite">
        <div><span>{toBn(qty)} পিস × {taka(product.pricePerPiece)}</span><span>{taka(subtotal)}</span></div>
        <div><span>ডেলিভারি ({delivery[zone].label})</span><span>{taka(charge)}</span></div>
        <div className="total"><span>মোট</span><span>{taka(subtotal + charge)}</span></div>
      </div>

      <button className="btn btn-order" type="submit" disabled={pending}>
        {pending ? "অর্ডার পাঠানো হচ্ছে…" : "অর্ডার করুন"}
      </button>
    </form>
  );
}
