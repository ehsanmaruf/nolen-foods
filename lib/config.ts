// দাম, ওজন, ডেলিভারি চার্জ, অফার — সব এখান থেকে বদলান
export const site = {
  name: "নলেন",
  tagline: "খেজুরের পাটালি গুড়",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nolenfoods.xyz",
  phone: "01410005269",
  whatsapp: "8801410005269",
  facebook: "https://www.facebook.com/share/1AEDdmcXzd/",
  email: "nolenfoods.bd@gmail.com",
};

export const product = {
  name: "খেজুরের পাটালি গুড়",
  regularPrice: 300, // আগের দাম (কেটে দেখানো হয়)
  pricePerPiece: 220, // অফার মূল্য, টাকা
  origin: "রাজশাহীর বানেশ্বর", // গুড় কোথা থেকে আনা
  weightGrams: 400,
  weight: "৪০০ গ্রাম (±২০ গ্রাম)",
  maxQty: 50, // ওয়েবসাইট থেকে এক অর্ডারে সর্বোচ্চ কত পিস
};

export const delivery = {
  inside: { label: "ঢাকার ভেতরে", charge: 70 },
  outside: { label: "ঢাকার বাইরে", charge: 130 },
} as const;

export type Zone = keyof typeof delivery;

// ঢাকার ভেতরে এত পিস বা বেশি নিলে ডেলিভারি ফ্রি
export const freeDeliveryInsideMinQty = 10;

export const isFreeDelivery = (zone: Zone, qty: number) =>
  zone === "inside" && qty >= freeDeliveryInsideMinQty;

export const deliveryCharge = (zone: Zone, qty: number) =>
  isFreeDelivery(zone, qty) ? 0 : delivery[zone].charge;
