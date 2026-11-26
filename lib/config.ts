// দাম, ওজন, ডেলিভারি চার্জ — সব এখান থেকে বদলান
export const site = {
  name: "নলেন",
  tagline: "খাঁটি খেজুর গুড়",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nolenfoods.com",
  phone: "01410005269",
  whatsapp: "8801410005269",
  facebook: "https://www.facebook.com/share/1AEDdmcXzd/",
  email: "nolenfoods.bd@gmail.com",
};

export const product = {
  name: "খেজুরের পাটালি গুড়",
  pricePerPiece: 100, // টাকা
  weight: "৩০০ গ্রাম (±২০ গ্রাম)",
  maxQty: 20,
};

export const delivery = {
  inside: { label: "ঢাকার ভেতরে", charge: 70 },
  outside: { label: "ঢাকার বাইরে", charge: 130 },
} as const;

export type Zone = keyof typeof delivery;
