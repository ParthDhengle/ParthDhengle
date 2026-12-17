
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Parth Dhengle - AI Engineer",
    short_name: "Parth Dhengle",
    description:
      "Portfolio of Parth Dhengle, AI Engineer specializing in Generative AI, Agentic AI, RAG, and software development.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#09090B",
    theme_color: "#09090B",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
