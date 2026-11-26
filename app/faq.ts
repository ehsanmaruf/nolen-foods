import { delivery, product } from "@/lib/config";
import { toBn } from "@/lib/bn";

export const faqs = [
  {
    q: "এক পিস পাটালি গুড়ের দাম কত?",
    a: `প্রতি পিস ${toBn(product.pricePerPiece)} টাকা। প্রতিটি পিসের ওজন ${product.weight}।`,
  },
  {
    q: "ডেলিভারি চার্জ কত?",
    a: `${delivery.inside.label} ${toBn(delivery.inside.charge)} টাকা, ${delivery.outside.label} ${toBn(delivery.outside.charge)} টাকা। যত পিসই নিন, ডেলিভারি চার্জ একবারই।`,
  },
  {
    q: "কীভাবে অর্ডার করব?",
    a: "নিচের ফর্মে নাম, মোবাইল নম্বর ও ঠিকানা দিয়ে অর্ডার করুন। চাইলে সরাসরি ফোন বা WhatsApp-এও অর্ডার করতে পারেন।",
  },
  {
    q: "পাটালি গুড় কীভাবে সংরক্ষণ করব?",
    a: "শুকনো ও ঠান্ডা জায়গায় রাখুন।",
  },
  {
    q: "এই গুড় দিয়ে কী বানানো যায়?",
    a: "পিঠা, পায়েস, যেকোনো মিষ্টি জাতীয় খাবার বানানো যায়, আবার খালিও খাওয়া যায়।",
  },
];
