const bnDigits = "০১২৩৪৫৬৭৮৯";

export const toBn = (n: number | string) =>
  String(n).replace(/\d/g, (d) => bnDigits[Number(d)]);

export const toEn = (s: string) =>
  s.replace(/[০-৯]/g, (d) => String(bnDigits.indexOf(d)));

export const taka = (n: number) => `৳${toBn(n.toLocaleString("en-IN"))}`;
