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
    icons: [{ src: "/qorpera-mark-dark.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
