import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** Web app manifest — gives Android / Chrome the Nexora icon for home-screen shortcuts. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    start_url: "/",
    display: "standalone",
    background_color: "#071433",
    theme_color: "#071433",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
