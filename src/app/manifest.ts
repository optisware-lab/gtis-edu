import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Golden Treasures International School",
    short_name: "GTIS",
    description: "Preschool, Primary and Junior High School in Tema, Ghana.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdfbf6",
    theme_color: "#0c1d3c",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
