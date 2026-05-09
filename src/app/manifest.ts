import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Qorpera",
    short_name: "Qorpera",
    description: "AI workforce platform",
    start_url: "/",
    display: "standalone",
    background_color: "#171512",
    theme_color: "#171512",
    icons: [
      { src: "/icon", sizes: "96x96", type: "image/png" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
