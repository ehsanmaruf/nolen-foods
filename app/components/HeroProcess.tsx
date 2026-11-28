import type { CSSProperties } from "react";

// হিরোর অ্যানিমেশন: গাছ কাটা → হাঁড়িতে রস → তাফালে জ্বাল → ছাঁচে পাটালি
// পুরোটা CSS দিয়ে চলে (globals.css-এর "hero process" অংশ), কোনো JS লাগে না।
// এক চক্র = ২৪ সেকেন্ড, প্রতিটি ধাপ ৬ সেকেন্ড।

export const processSteps = [
  { t: "গাছ কাটা ও হাঁড়ি বাঁধা", d: "বিকেলে খেজুর গাছ চেঁছে নল বসিয়ে হাঁড়ি বাঁধা হয়" },
  { t: "ভোরে রস নামানো", d: "সারারাত ফোঁটা ফোঁটা জমা তাজা রস সূর্য ওঠার আগেই নামানো" },
  { t: "তাফালে জ্বাল", d: "বড় তাফালে ঘণ্টার পর ঘণ্টা জ্বাল, ফেনা ছেঁকে ফেলা হয়" },
  { t: "ছাঁচে পাটালি", d: "ঘন গুড় ছাঁচে ঢেলে ঠান্ডা করে জমে তৈরি হয় পাটালি" },
];

const v = (n: number) => ({ "--i": n }) as CSSProperties;

export default function HeroProcess() {
  return (
    <figure className="hp" aria-label="খেজুর গুড় তৈরির প্রক্রিয়ার অ্যানিমেশন">
      <svg className="hp-scene" viewBox="0 0 640 500" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="hp-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#1f2440" />
            <stop offset=".55" stopColor="#5a3a52" />
            <stop offset="1" stopColor="#e0a35a" />
          </linearGradient>
          <linearGradient id="hp-trunk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4a2d18" />
            <stop offset=".5" stopColor="#7a5232" />
            <stop offset="1" stopColor="#4a2d18" />
          </linearGradient>
          <radialGradient id="hp-fire" cx=".5" cy="1" r="1">
            <stop offset="0" stopColor="#fff2b0" />
            <stop offset=".35" stopColor="#ffb238" />
            <stop offset="1" stopColor="#d2451e" />
          </radialGradient>
          <radialGradient id="hp-glow" cx=".5" cy=".5" r=".5">
            <stop offset="0" stopColor="#ffb238" stopOpacity=".55" />
            <stop offset="1" stopColor="#ffb238" stopOpacity="0" />
          </radialGradient>
          <clipPath id="hp-clip">
            <rect width="640" height="500" rx="28" />
          </clipPath>
        </defs>

        <g clipPath="url(#hp-clip)">
          {/* আকাশ: রাত থেকে ভোর */}
          <rect width="640" height="500" fill="url(#hp-sky)" />
          <rect className="hp-dawn" width="640" height="500" fill="#f3c27a" />
          <circle className="hp-sun" cx="520" cy="300" r="46" fill="#ffd58a" />
          <g className="hp-stars" fill="#fff">
            <circle cx="60" cy="40" r="1.6" style={v(0)} />
            <circle cx="250" cy="70" r="1.3" style={v(1)} />
            <circle cx="330" cy="30" r="1.8" style={v(2)} />
            <circle cx="430" cy="80" r="1.2" style={v(3)} />
            <circle cx="560" cy="45" r="1.6" style={v(1)} />
            <circle cx="600" cy="120" r="1.2" style={v(2)} />
            <circle cx="290" cy="130" r="1.1" style={v(0)} />
          </g>
          <path className="hp-moon" d="M110 70a30 30 0 1 0 26 45a24 24 0 1 1 -26 -45z" fill="#f6ebd3" />

          {/* দূরের গাছের সারি ও কুয়াশা */}
          <path d="M0 380 C 80 350 140 365 220 352 S 380 340 460 356 S 600 345 640 352 V500 H0Z" fill="#3a3040" opacity=".55" />
          <rect className="hp-mist" x="-40" y="350" width="720" height="40" rx="20" fill="#fff" opacity=".12" />

          {/* মাটি */}
          <path d="M0 420 C 160 405 300 418 420 410 S 600 408 640 414 V500 H0Z" fill="#4b2e1a" />
          <path d="M0 440 C 200 432 420 446 640 436 V500 H0Z" fill="#3b2314" />

          {/* খেজুর গাছ */}
          <g className="hp-tree">
            <path d="M138 425 C 142 330 150 230 168 128 L 192 130 C 178 232 172 330 170 425 Z" fill="url(#hp-trunk)" />
            {[150, 175, 200, 225, 255, 285, 315, 345, 375, 400].map((y, k) => (
              <path key={y} d={`M${144 + k * 0.4 - (425 - y) * 0.06} ${y} l 30 -6`} stroke="#3a2212" strokeWidth="3" strokeLinecap="round" opacity=".55" />
            ))}
            {/* চাঁছা অংশ (কাটা জায়গা) */}
            <path className="hp-cut" d="M160 178 q 14 -10 28 0 v 22 q -14 8 -28 0z" fill="#e8c98e" />
            <g className="hp-fronds">
              <path d="M180 128 C 140 90 90 92 52 120 C 96 104 140 112 178 134Z" fill="#2f6b3a" />
              <path d="M180 128 C 150 70 110 52 72 56 C 116 72 146 98 176 134Z" fill="#3f7f45" />
              <path d="M180 128 C 186 72 210 40 240 28 C 220 64 204 96 186 132Z" fill="#2f6b3a" />
              <path d="M180 128 C 222 88 270 86 306 108 C 264 102 222 112 184 134Z" fill="#3f7f45" />
              <path d="M180 130 C 230 124 270 146 290 180 C 260 156 222 144 182 136Z" fill="#2a5e33" />
              <path d="M180 130 C 140 130 102 150 84 184 C 112 160 146 146 180 138Z" fill="#2a5e33" />
            </g>
          </g>

          {/* নল ও হাঁড়ি — উচ্চতা বদলাতে translate-এর মান বদলান (সাথে hp-cut ও hp-spots) */}
          <g transform="translate(0 -50)">
          <path d="M184 244 L 222 254" stroke="#c9b27a" strokeWidth="5" strokeLinecap="round" />
          <path d="M196 232 C 210 244 222 262 228 268" stroke="#a88a5a" strokeWidth="2" fill="none" />
          <path d="M170 236 C 200 240 240 262 248 268" stroke="#a88a5a" strokeWidth="2" fill="none" />
          <g className="hp-drops" fill="#f3dfa8">
            <ellipse cx="224" cy="258" rx="2.6" ry="3.6" style={v(0)} />
            <ellipse cx="224" cy="258" rx="2.6" ry="3.6" style={v(1)} />
            <ellipse cx="224" cy="258" rx="2.6" ry="3.6" style={v(2)} />
          </g>
          <g className="hp-pot">
            <ellipse cx="228" cy="300" rx="30" ry="32" fill="#a4512b" />
            <path d="M206 272 h44 l -4 10 h-36z" fill="#8a4122" />
            <ellipse cx="228" cy="272" rx="22" ry="5" fill="#5a2a14" />
            <path d="M204 296 q 24 10 48 0" stroke="#c86f42" strokeWidth="3" fill="none" opacity=".7" />
          </g>
          </g>

          {/* চুলা, তাফাল, ধোঁয়া */}
          <ellipse className="hp-glowspot" cx="450" cy="398" rx="130" ry="50" fill="url(#hp-glow)" />
          <path d="M350 362 h 200 l -14 62 h -172z" fill="#8a4a26" />
          <path d="M350 362 h 200 l -3 12 h -194z" fill="#6e3a1d" />
          <path d="M420 424 v -30 a 30 26 0 0 1 60 0 v 30z" fill="#2a140a" />
          <g className="hp-flames">
            <path d="M432 424 C 430 404 440 398 438 384 C 450 396 452 408 448 424Z" fill="url(#hp-fire)" style={v(0)} />
            <path d="M446 424 C 442 400 456 392 452 374 C 468 392 468 410 462 424Z" fill="url(#hp-fire)" style={v(1)} />
            <path d="M458 424 C 458 408 466 404 466 392 C 474 404 474 414 470 424Z" fill="url(#hp-fire)" style={v(2)} />
          </g>
          {/* তাফাল */}
          <ellipse cx="450" cy="360" rx="122" ry="20" fill="#2f2f2f" />
          <ellipse className="hp-syrup" cx="450" cy="357" rx="112" ry="14" />
          <g className="hp-bubbles" fill="#ffe7b0" opacity=".85">
            <circle cx="400" cy="358" r="3" style={v(0)} />
            <circle cx="436" cy="354" r="2.4" style={v(1)} />
            <circle cx="470" cy="360" r="3.2" style={v(2)} />
            <circle cx="506" cy="355" r="2.2" style={v(3)} />
            <circle cx="372" cy="356" r="2" style={v(2)} />
          </g>
          {/* নাড়ার খুন্তি */}
          <g className="hp-paddle">
            <path d="M470 356 L 548 250" stroke="#7a5232" strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="468" cy="356" rx="12" ry="5" fill="#7a5232" />
          </g>
          <g className="hp-steam" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round">
            <path d="M400 330 c -10 -16 10 -26 0 -44 s 10 -28 0 -44" style={v(0)} />
            <path d="M450 330 c -10 -16 10 -26 0 -44 s 10 -28 0 -44" style={v(1)} />
            <path d="M500 330 c -10 -16 10 -26 0 -44 s 10 -28 0 -44" style={v(2)} />
          </g>

          {/* ছাঁচে পাটালি */}
          <g className="hp-molds">
            <rect x="214" y="444" width="196" height="30" rx="8" fill="#6b4428" />
            <rect x="214" y="444" width="196" height="8" rx="4" fill="#8a5a36" />
            {[248, 312, 376].map((cx, k) => (
              <g key={cx}>
                <ellipse cx={cx} cy="452" rx="26" ry="8" fill="#3b2314" />
                <ellipse className="hp-patali" cx={cx} cy="451" rx="24" ry="7" fill="#9a5426" style={v(k)} />
              </g>
            ))}
          </g>
        </g>

        {/* প্রতিটি ধাপে কোন অংশ দেখানো হচ্ছে, সেখানে আলোর বৃত্ত */}
        <g className="hp-spots" fill="none" stroke="#ffd58a" strokeWidth="3" strokeDasharray="6 8">
          <circle cx="182" cy="188" r="44" style={v(0)} />
          <circle cx="228" cy="240" r="50" style={v(1)} />
          <ellipse cx="450" cy="356" rx="140" ry="44" style={v(2)} />
          <ellipse cx="312" cy="456" rx="116" ry="34" style={v(3)} />
        </g>
      </svg>

      <ol className="hp-steps">
        {processSteps.map((s, i) => (
          <li key={s.t} style={v(i)}>
            <span className="hp-n" aria-hidden="true">{"১২৩৪"[i]}</span>
            <span>
              <strong>{s.t}</strong>
              <small>{s.d}</small>
            </span>
          </li>
        ))}
      </ol>
      <div className="hp-bar" aria-hidden="true"><span /></div>
    </figure>
  );
}
