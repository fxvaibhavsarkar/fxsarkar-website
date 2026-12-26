import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "FXSarKar — Vaibhav SarKar",
    short_name: "FXSarKar",
    description:
      "Master The Market. Control The Risk. Build Consistency. Trading portfolio and Forex Mastery Program by Vaibhav SarKar (FXSarKar).",
    start_url: "/",
    display: "standalone",
    background_color: "#070707",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
