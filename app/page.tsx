import Image from "next/image";
import OrderForm from "@/app/components/OrderForm";
import ScrollReveal from "@/app/components/ScrollReveal";
import { faqs } from "@/app/faq";
import { delivery, product, site } from "@/lib/config";
import { taka, toBn } from "@/lib/bn";

const phoneBn = toBn(site.phone);

const steps = [
  { t: "রস নামানো", d: "শীতের রাতে খেজুর গাছে হাঁড়ি বেঁধে ভোরে তাজা রস নামানো হয়।" },
  { t: "জ্বাল দেওয়া", d: "সেই রস বড় পাত্রে ধীরে ধীরে জ্বাল দিয়ে ঘন করা হয়।" },
  { t: "পাটালি জমানো", d: "ঘন গুড় ছাঁচে ঢেলে ঠান্ডা করে জমিয়ে তৈরি হয় পাটালি।" },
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
        alternateName: ["Khejur Patali Gur", "Date Palm Jaggery"],
        image: [`${site.url}/images/nolen-patali-gur.jpg`],
        description:
          "খেজুর গাছের রস থেকে উৎপাদিত ঐতিহ্যবাহী খেজুরের পাটালি গুড়। পিঠা, পায়েস, মিষ্টি বা খালি খাওয়ার উপযোগী।",
        brand: { "@id": `${site.url}/#org` },
        weight: { "@type": "QuantitativeValue", value: 300, unitCode: "GRM" },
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="top">
        <a href="#" className="brand" aria-label="নলেন — প্রথম পাতা">
          <Image src="/images/logo.png" alt="নলেন লোগো" width={110} height={75} priority />
        </a>
        <nav aria-label="প্রধান">
          <a href="#order" className="btn btn-small">অর্ডার করুন</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-text">
            <h1>খাঁটি খেজুরের পাটালি গুড়</h1>
            <p className="lede">
              খেজুর গাছের রস থেকে তৈরি ঐতিহ্যবাহী পাটালি। পিঠা, পায়েস, যেকোনো মিষ্টি খাবারে, কিংবা খালিই খেয়ে ফেলুন।
            </p>
            <div className="price-tag">
              <span className="price">{taka(product.pricePerPiece)}</span>
              <span className="per">প্রতি পিস<br />{product.weight}</span>
            </div>
            <a href="#order" className="btn btn-order">অর্ডার করুন</a>
          </div>
          <figure className="hero-img">
            <Image
              src="/images/nolen-patali-gur.jpg"
              alt="প্যাকেটে মোড়ানো নলেন খেজুরের পাটালি গুড়, পাশে বাটিতে গুড়ের টুকরো"
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 860px) 100vw, 58vw"
            />
          </figure>
        </section>

        <section className="facts" aria-label="দাম ও ডেলিভারি">
          <dl>
            <div data-reveal style={{ "--d": "0ms" } as React.CSSProperties}><dt>দাম</dt><dd>{taka(product.pricePerPiece)} / পিস</dd></div>
            <div data-reveal style={{ "--d": "90ms" } as React.CSSProperties}><dt>ওজন</dt><dd>{product.weight}</dd></div>
            <div data-reveal style={{ "--d": "180ms" } as React.CSSProperties}><dt>{delivery.inside.label}</dt><dd>ডেলিভারি {taka(delivery.inside.charge)}</dd></div>
            <div data-reveal style={{ "--d": "270ms" } as React.CSSProperties}><dt>{delivery.outside.label}</dt><dd>ডেলিভারি {taka(delivery.outside.charge)}</dd></div>
          </dl>
        </section>

        <section className="process" aria-labelledby="process-h">
          <h2 id="process-h" data-reveal>যেভাবে তৈরি হয় পাটালি</h2>
          <ol>
            {steps.map((s, i) => (
              <li key={s.t} data-reveal style={{ "--d": `${i * 140}ms` } as React.CSSProperties}>
                <span className="step-n" aria-hidden="true">{toBn(i + 1)}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="keep" data-reveal>সংরক্ষণ: শুকনো ও ঠান্ডা জায়গায় রাখুন।</p>
        </section>

        <section id="order" className="order" aria-labelledby="order-h">
          <div className="order-intro" data-reveal>
            <h2 id="order-h">অর্ডার করুন</h2>
            <p>ফর্মটি পূরণ করুন। অর্ডার পেলে আমরা আপনার নম্বরে ফোন করে নিশ্চিত করব।</p>
            <p className="alt">
              ফোনে অর্ডার: <a href={`tel:${site.phone}`}>{phoneBn}</a>
              <br />
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp-এ মেসেজ দিন</a>
            </p>
          </div>
          <div className="order-card" data-reveal style={{ "--d": "150ms" } as React.CSSProperties}>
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
        <p className="copy">© {toBn(new Date().getFullYear())} নলেন</p>
      </footer>

      <ScrollReveal />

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
