import Image from "next/image";
import type { CSSProperties } from "react";
import HeroProcess from "@/app/components/HeroProcess";
import OrderForm from "@/app/components/OrderForm";
import ScrollReveal from "@/app/components/ScrollReveal";
import Motion from "@/app/components/Motion";
import { faqs } from "@/app/faq";
import { delivery, freeDeliveryInsideMinQty, product, site } from "@/lib/config";
import { taka, toBn } from "@/lib/bn";

const phoneBn = toBn(site.phone);
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

// আমাদের গুড় বানানোর নিয়ম
const rules = [
  { icon: "❄", t: "শুধু শীতের রস", d: "কার্তিক থেকে মাঘ, ঠান্ডা রাতের মিষ্টি রস ছাড়া আমরা গুড় বানাই না।" },
  { icon: "☀", t: "সূর্য ওঠার আগে রস নামানো", d: "রোদ লাগলে রস টকে যায়, তাই ভোরের আলো ফোটার আগেই হাঁড়ি নামানো হয়।" },
  { icon: "♨", t: "সেদিনের রস সেদিনই জ্বাল", d: "রস জমিয়ে রাখা হয় না। নামানোর পরপরই তাফালে জ্বাল দেওয়া শুরু।" },
  { icon: "◎", t: "পরিষ্কার হাঁড়ি", d: "প্রতিদিন হাঁড়ি ধুয়ে আগুনে সেঁকে নেওয়া হয়, যাতে রস নষ্ট না হয়।" },
  { icon: "≈", t: "ধীরে জ্বাল, ফেনা ছেঁকে", d: "ঘণ্টার পর ঘণ্টা নেড়ে নেড়ে জ্বাল আর ওপরের ফেনা-ময়লা ছেঁকে ফেলা।" },
  { icon: "▢", t: "হাতে ঢালা পাটালি", d: "ঘন গুড় ছাঁচে ঢেলে স্বাভাবিকভাবে ঠান্ডা করে জমানো, তারপর প্যাক।" },
];

// গুড় দিয়ে যা যা বানানো যায়
const recipes = [
  { t: "ভাপা পিঠা", d: "চালের গুঁড়ার মাঝে পাটালি কুচি আর নারকেল দিয়ে ভাপে সেদ্ধ।" },
  { t: "পাটিসাপটা", d: "পাটালি গলিয়ে নারকেল দিয়ে পুর বানিয়ে পাতলা রুটিতে মুড়ে নিন।" },
  { t: "গুড়ের পায়েস", d: "দুধ-চাল ফুটে নামানোর একটু আগে চুলা কমিয়ে পাটালি দিন, দুধ ফাটবে না।" },
  { t: "দুধ-চিতই", d: "চিতই পিঠা গুড় গলানো ঘন দুধে সারারাত ভিজিয়ে রাখুন।" },
  { t: "নারকেল নাড়ু", d: "কোরানো নারকেল আর পাটালি একসাথে জ্বাল দিয়ে গোল করে পাকিয়ে নিন।" },
  { t: "মুড়ির মোয়া", d: "পাটালি গলিয়ে আঠালো হলে মুড়ি মিশিয়ে হাতে চেপে মোয়া।" },
  { t: "তেলের পিঠা", d: "চালের গুঁড়ায় গুড় গোলা মিশিয়ে ডুবো তেলে ভাজা।" },
  { t: "সেমাই ও ফিরনি", d: "চিনির বদলে পাটালি দিলে স্বাদ আর গন্ধ দুটোই অন্যরকম।" },
];

// যেভাবে খাবেন
const ways = [
  { t: "খালিই এক টুকরো", d: "ভাতের পরে বা বিকেলে এক টুকরো পাটালি।" },
  { t: "মুড়ি-গুড়", d: "শীতের সকালে মুড়ির সাথে পাটালি ভেঙে।" },
  { t: "রুটি-পরোটার সাথে", d: "গরম রুটিতে পাটালি গুঁড়া ছড়িয়ে মুড়ে নিন।" },
  { t: "চায়ে চিনির বদলে", d: "চুলা থেকে নামিয়ে কাপে গুড় দিন, নাড়লেই গলে যাবে।" },
  { t: "দই-গুড়", d: "টক দইয়ের সাথে এক টুকরো গুড়।" },
  { t: "দুধ-ভাত-গুড়", d: "গরম দুধ-ভাতে পাটালি, ছোটবেলার সেই স্বাদ।" },
];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#org`,
        name: "নলেন",
        url: site.url,
        logo: `${site.url}/images/logo.png`,
        telephone: "+880" + site.phone.slice(1),
        email: site.email,
        sameAs: [site.facebook],
      },
      {
        "@type": "Product",
        name: `নলেন ${product.name}`,
        alternateName: ["খেজুরের পাটালি গুড়", "খেজুর গুড়", "পাটালি গুড়", "Khejur Patali Gur", "Patali Gur", "Date Palm Jaggery"],
        sku: "NOLEN-PATALI-400",
        image: [`${site.url}/images/nolen-patali-gur.jpg`],
        description:
          `${product.origin} থেকে আনা, খেজুর গাছের রস থেকে উৎপাদিত ঐতিহ্যবাহী খেজুরের পাটালি গুড়। পিঠা, পায়েস, মিষ্টি বা খালি খাওয়ার উপযোগী।`,
        brand: { "@id": `${site.url}/#org` },
        weight: { "@type": "QuantitativeValue", value: product.weightGrams, unitCode: "GRM" },
        offers: {
          "@type": "Offer",
          url: site.url,
          priceCurrency: "BDT",
          price: product.pricePerPiece,
          availability: "https://schema.org/InStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@id": `${site.url}/#org` },
          shippingDetails: [
            {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: delivery.inside.charge, currency: "BDT" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "BD", addressRegion: "Dhaka" },
            },
            {
              "@type": "OfferShippingDetails",
              shippingRate: { "@type": "MonetaryAmount", value: delivery.outside.charge, currency: "BDT" },
              shippingDestination: { "@type": "DefinedRegion", addressCountry: "BD" },
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  const freeQtyBn = toBn(freeDeliveryInsideMinQty);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="announce" role="note">
        শীতের অফার: ঢাকার ভেতরে {freeQtyBn} পিস বা বেশি নিলে ডেলিভারি <strong>ফ্রি</strong> · সারাদেশে ক্যাশ অন ডেলিভারি
      </div>

      <header className="top">
        <a href="#" className="brand" aria-label="নলেন — প্রথম পাতা">
          <Image src="/images/logo.png" alt="নলেন লোগো" width={110} height={75} priority />
        </a>
        <nav aria-label="প্রধান">
          <a href="#rules" className="nav-link">গুড়ের গল্প</a>
          <a href="#uses" className="nav-link">যা বানাবেন</a>
          <a href="#price" className="nav-link">দাম</a>
          <a href="#order" className="btn btn-small">অর্ডার করুন</a>
        </nav>
      </header>

      <main>
        {/* ── হিরো: উৎপাদনের প্রক্রিয়া ── */}
        <section className="hero">
          <div className="hero-text">
            <p className="eyebrow">অগ্রহায়ণ থেকে মাঘ · শুধু শীতে</p>
            <h1>শীতের ভোরে নামা রস, ধীরে জ্বাল দেওয়া <span className="hl">পাটালি</span></h1>
            <p className="lede">
              {product.origin} থেকে আনা খেজুরের পাটালি গুড়। সারারাত হাঁড়িতে জমা খেজুরের রস ভোরে নামিয়ে সেদিনই তাফালে জ্বাল। শীতের রস, পুরনো নিয়মে।
            </p>
            <div className="price-tag">
              <span className="price-wrap">
                <span className="offer-label">অফার মূল্য · {taka(product.regularPrice - product.pricePerPiece)} ছাড়</span>
                <span className="price-row">
                  <s className="old-price" aria-label={`আগের দাম ${taka(product.regularPrice)}`}>{taka(product.regularPrice)}</s>
                  <span className="price">{taka(product.pricePerPiece)}</span>
                </span>
              </span>
              <span className="per">প্রতি পিস<br />{product.weight}</span>
            </div>
            <div className="hero-cta">
              <a href="#order" className="btn btn-order">অর্ডার করুন</a>
              <a href="#rules" className="btn btn-ghost">কীভাবে তৈরি হয়</a>
            </div>
          </div>
          <HeroProcess />
        </section>

        {/* ── আমাদের গুড় বানানোর নিয়ম ── */}
        <section id="rules" className="rules" aria-labelledby="rules-h">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">{product.origin}ের গাছ থেকে আপনার ঘরে</p>
            <h2 id="rules-h">আমাদের গুড় বানানোর নিয়ম</h2>
            <p>রস নামানো থেকে পাটালি জমানো পর্যন্ত, ধাপে ধাপে যেভাবে তৈরি হয়।</p>
          </div>
          <ol className="rule-grid">
            {rules.map((r, i) => (
              <li key={r.t} data-reveal style={delay((i % 3) * 90)}>
                <span className="rule-icon" aria-hidden="true">{r.icon}</span>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── গুড় দিয়ে যা যা বানানো যায় ও যেভাবে খাবেন ── */}
        <section id="uses" className="uses" aria-labelledby="uses-h">
          <div className="sec-head" data-reveal>
            <p className="eyebrow">নানি-দাদির রান্নাঘর</p>
            <h2 id="uses-h">পাটালি গুড় দিয়ে যা যা বানানো যায়</h2>
            <p>এই শীতে ঘরে ফিরুক পুরনো স্বাদটা।</p>
          </div>
          <ul className="recipe-grid">
            {recipes.map((r, i) => (
              <li key={r.t} data-reveal style={delay((i % 4) * 90)}>
                <h3>{r.t}</h3>
                <p>{r.d}</p>
              </li>
            ))}
          </ul>

          <h3 className="ways-h" data-reveal>যেভাবে খাবেন</h3>
          <ul className="ways">
            {ways.map((w, i) => (
              <li key={w.t} data-reveal style={delay((i % 3) * 90)}>
                <strong>{w.t}</strong>
                <span>{w.d}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* ── এই শীতের নতুন খেজুর গুড়: দাম ও ছবি ── */}
        <section id="price" className="product" aria-labelledby="product-h">
          <figure className="product-img" data-reveal>
            <Image
              src="/images/nolen-patali-gur.jpg"
              alt="প্যাকেটে মোড়ানো নলেন খেজুরের পাটালি গুড়, পাশে বাটিতে গুড়ের টুকরো"
              width={1536}
              height={1024}
              sizes="(max-width: 860px) 100vw, 55vw"
            />
            <figcaption className="season-badge">এই শীতের নতুন গুড়</figcaption>
          </figure>
          <div className="product-info" data-reveal style={delay(150)}>
            <p className="eyebrow">এই শীতের অফার</p>
            <h2 id="product-h">এই শীতের নতুন খেজুর গুড়</h2>
            <p className="product-name">{product.name} · {product.origin} থেকে আনা</p>
            <p className="product-en" lang="en">Khejur Patali Gur · Date Palm Jaggery from Rajshahi</p>
            <div className="price-tag">
              <span className="price-wrap">
                <span className="offer-label">অফার মূল্য · {taka(product.regularPrice - product.pricePerPiece)} ছাড়</span>
                <span className="price-row">
                  <s className="old-price" aria-label={`আগের দাম ${taka(product.regularPrice)}`}>{taka(product.regularPrice)}</s>
                  <span className="price">{taka(product.pricePerPiece)}</span>
                </span>
              </span>
              <span className="per">প্রতি পিস<br />{product.weight}</span>
            </div>
            <ul className="offer-list">
              <li>
                <strong>ঢাকার ভেতরে {freeQtyBn} পিস বা বেশি নিলে ডেলিভারি ফ্রি</strong>
                <span>{freeQtyBn} পিস = {taka(product.pricePerPiece * freeDeliveryInsideMinQty)}, ডেলিভারি চার্জ ছাড়াই</span>
              </li>
              <li>
                <strong>ডেলিভারি চার্জ</strong>
                <span>{delivery.inside.label} {taka(delivery.inside.charge)}, {delivery.outside.label} {taka(delivery.outside.charge)}</span>
              </li>
            </ul>
            <div className="quick-buy">
              <a href="#order" className="btn btn-order" data-set-qty={freeDeliveryInsideMinQty}>
                {freeQtyBn} পিস নিন, ফ্রি ডেলিভারি
              </a>
              <a href="#order" className="btn btn-ghost" data-set-qty="1">১ পিস নিন</a>
            </div>
          </div>
        </section>

        {/* ── অর্ডার ফর্ম ── */}
        <section id="order" className="order" aria-labelledby="order-h">
          <div className="order-intro" data-reveal>
            <h2 id="order-h">অর্ডার করুন</h2>
            <p>ফর্মটি পূরণ করুন। অর্ডার পেলে আমরা আপনার নম্বরে ফোন করে নিশ্চিত করব। পণ্য হাতে পেয়ে টাকা দিন।</p>
            <p className="order-offer">ঢাকার ভেতরে {freeQtyBn}+ পিস = ফ্রি ডেলিভারি</p>
            <p className="alt">
              ফোনে অর্ডার: <a href={`tel:${site.phone}`}>{phoneBn}</a>
              <br />
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp-এ মেসেজ দিন</a>
            </p>
          </div>
          <div className="order-card" data-reveal style={delay(150)}>
            <OrderForm />
          </div>
        </section>

        <section className="faq" aria-labelledby="faq-h">
          <h2 id="faq-h" data-reveal>সাধারণ প্রশ্ন</h2>
          {faqs.map((f) => (
            <details key={f.q} data-reveal>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="foot">
        <Image src="/images/logo.png" alt="" width={90} height={61} />
        <p>
          ফোন: <a href={`tel:${site.phone}`}>{phoneBn}</a>
          <br />
          ইমেইল: <a href={`mailto:${site.email}`}>{site.email}</a>
          <br />
          <a href={site.facebook} target="_blank" rel="noopener noreferrer">ফেসবুক পেজ</a>
        </p>
        <p className="copy">
          © {toBn(new Date().getFullYear())} নলেন
          <br />
          <span className="credit">
            সাইটটি তৈরি করেছেন{" "}
            <a href="https://md-maruf-portfolio.vercel.app/" target="_blank" rel="noopener">
              Md. Maruf
            </a>
          </span>
        </p>
      </footer>

      <ScrollReveal />
      <Motion />

      <a
        href={`https://wa.me/${site.whatsapp}`}
        className="wa-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp-এ মেসেজ দিন"
      >
        <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="currentColor">
          <path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.74A12.97 12.97 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.8c-2 0-3.95-.54-5.65-1.55l-.4-.24-3.95 1.03 1.05-3.85-.26-.4A10.76 10.76 0 0 1 5.2 16c0-5.97 4.86-10.82 10.84-10.82 5.97 0 10.8 4.85 10.8 10.82 0 5.98-4.83 10.8-10.8 10.8Zm5.93-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.17-.22.32-.84 1.05-1.03 1.27-.19.22-.38.24-.7.08-.33-.16-1.38-.51-2.62-1.62-.97-.86-1.62-1.93-1.81-2.25-.19-.33-.02-.5.14-.67.15-.14.33-.38.49-.57.16-.19.22-.32.33-.54.11-.22.05-.4-.03-.57-.08-.16-.73-1.76-1-2.41-.27-.63-.54-.55-.73-.56h-.62c-.22 0-.57.08-.87.4-.3.33-1.14 1.12-1.14 2.72s1.17 3.15 1.33 3.37c.16.22 2.3 3.5 5.56 4.91.78.34 1.38.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.93-.79 2.2-1.55.27-.76.27-1.42.19-1.55-.08-.14-.3-.22-.62-.38Z" />
        </svg>
      </a>
    </>
  );
}
