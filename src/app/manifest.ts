//src\app\manifest.ts
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Saturday Workshops",
    short_name: "Saturday Workshops",
    description: "We're here to help you succeed",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#16a34a",
  };
}