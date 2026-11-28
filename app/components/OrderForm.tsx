"use client";

import { useActionState, useEffect, useRef, useState, type FocusEvent } from "react";
import { captureLead, placeOrder, type OrderState } from "@/app/actions";
import {
  delivery,
  deliveryCharge,
  freeDeliveryInsideMinQty,
  isFreeDelivery,
  product,
  type Zone,
} from "@/lib/config";
import { taka, toBn, toEn } from "@/lib/bn";

const initial: OrderState = { status: "idle" };
const clamp = (n: number) => Math.min(product.maxQty, Math.max(1, Math.round(n) || 1));

export default function OrderForm() {
  const [state, action, pending] = useActionState(placeOrder, initial);
  const prev = state.status === "error" ? state.values : {};
  const err = state.status === "error" ? state.errors : {};

  const [qty, setQty] = useState(clamp(Number(prev.qty) || 1));
  const [qtyText, setQtyText] = useState(toBn(qty));
  const [zone, setZone] = useState<Zone>((prev.zone as Zone) || "inside");

  const changeQty = (n: number) => {
    const q = clamp(n);
    setQty(q);
    setQtyText(toBn(q));
  };

  // পেজের যেকোনো [data-set-qty] লিংকে চাপলে পরিমাণ বসে যায় (যেমন "১০ পিস নিন")
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-set-qty]");
      if (!el) return;
      const q = clamp(Number(el.dataset.setQty));
      setQty(q);
      setQtyText(toBn(q));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const subtotal = qty * product.pricePerPiece;
  const charge = deliveryCharge(zone, qty);
  const free = isFreeDelivery(zone, qty);
  const needForFree = freeDeliveryInsideMinQty - qty;
  const typedOverMax = Number(toEn(qtyText)) > product.maxQty;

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
              <small>
                {isFreeDelivery(z, qty) ? (
                  <>ডেলিভারি <b className="free">ফ্রি</b></>
                ) : (
                  <>ডেলিভারি {taka(delivery[z].charge)}</>
                )}
              </small>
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
        <label className="label" htmlFor="qty-input">কয় পিস নেবেন</label>
        <div className="qty">
          <button type="button" onClick={() => changeQty(qty - 1)} aria-label="এক পিস কমান" disabled={qty <= 1}>−</button>
          <input
            id="qty-input"
            className="qty-input"
            inputMode="numeric"
            autoComplete="off"
            value={qtyText}
            onChange={(e) => {
              const raw = toEn(e.target.value).replace(/\D/g, "").slice(0, 3);
              setQtyText(toBn(raw));
              if (raw) setQty(clamp(Number(raw)));
            }}
            onBlur={() => setQtyText(toBn(qty))}
          />
          <span className="qty-unit">পিস</span>
          <button type="button" onClick={() => changeQty(qty + 1)} aria-label="এক পিস বাড়ান" disabled={qty >= product.maxQty}>+</button>
          <input type="hidden" name="qty" value={qty} />
        </div>
        <div className="qty-picks" role="group" aria-label="দ্রুত পরিমাণ বাছাই">
          {[1, 5, freeDeliveryInsideMinQty, 20].map((n) => (
            <button key={n} type="button" className={qty === n ? "on" : ""} aria-pressed={qty === n} onClick={() => changeQty(n)}>
              {toBn(n)} পিস
            </button>
          ))}
        </div>
        <p className={`qty-note ${typedOverMax || qty >= product.maxQty ? "warn" : ""}`} aria-live="polite">
          {typedOverMax
            ? `ওয়েবসাইট থেকে সর্বোচ্চ ${toBn(product.maxQty)} পিস অর্ডার করা যায়। এর বেশি লাগলে ফোন করুন।`
            : `ওয়েবসাইট থেকে সর্বোচ্চ ${toBn(product.maxQty)} পিস। এর বেশি লাগলে ফোন করুন।`}
        </p>
        {err.qty && <p className="err">{err.qty}</p>}
      </div>

      <div className="field">
        <label htmlFor="note">বিশেষ নির্দেশনা <span className="opt">(ঐচ্ছিক)</span></label>
        <textarea id="note" name="note" rows={2} placeholder="যেমন: বিকেলে ডেলিভারি দিলে ভালো হয়" defaultValue={prev.note} />
        {err.note && <p className="err">{err.note}</p>}
      </div>

      <div className="receipt" aria-live="polite">
        <div><span>{toBn(qty)} পিস × {taka(product.pricePerPiece)}</span><span>{taka(subtotal)}</span></div>
        <div>
          <span>ডেলিভারি ({delivery[zone].label})</span>
          <span>{free ? <><s>{taka(delivery[zone].charge)}</s> <b className="free">ফ্রি</b></> : taka(charge)}</span>
        </div>
        <div className="total"><span>মোট</span><span>{taka(subtotal + charge)}</span></div>
      </div>

      {zone === "inside" && needForFree > 0 && (
        <p className="nudge">
          আর মাত্র <strong>{toBn(needForFree)} পিস</strong> নিলে ঢাকার ভেতরে ডেলিভারি <strong>ফ্রি</strong>!{" "}
          <button type="button" className="linkish" onClick={() => changeQty(freeDeliveryInsideMinQty)}>
            {toBn(freeDeliveryInsideMinQty)} পিস করে দিন
          </button>
        </p>
      )}
      {free && <p className="nudge ok">ঢাকার ভেতরে {toBn(freeDeliveryInsideMinQty)}+ পিস, তাই আপনার ডেলিভারি ফ্রি!</p>}
      {zone === "outside" && (
        <p className="nudge muted">ফ্রি ডেলিভারি অফার শুধু ঢাকার ভেতরে {toBn(freeDeliveryInsideMinQty)} বা বেশি পিসে।</p>
      )}

      <button className="btn btn-order" type="submit" disabled={pending}>
        {pending ? "অর্ডার পাঠানো হচ্ছে…" : "অর্ডার করুন"}
      </button>
    </form>
  );
}
