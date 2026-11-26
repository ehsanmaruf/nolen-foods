import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "নলেন — খাঁটি খেজুর গুড়",
    short_name: "নলেন",
    start_url: "/",
    display: "standalone",
    background_color: "#f6ebd3",
    theme_color: "#3b1f12",
    lang: "bn",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
