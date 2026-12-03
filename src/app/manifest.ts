import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Zetta Metrics",
    short_name: "Zetta Metrics",
    description: "End-to-end education software, built from scratch.",
    start_url: "/",
    display: "standalone",
    background_color: "#050b14",
    theme_color: "#2fe1d6",
    icons: [
      { src: "/logo-mark.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
