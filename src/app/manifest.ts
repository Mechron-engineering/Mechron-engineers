import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mechron Engineers",
    short_name: "Mechron",
    description:
      "Mechanical engineering, oil & gas engineering, fabrication, engineering design, BIM, Scan-to-BIM, 2D drafting, HVAC, piping, and BMS commissioning.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#07182D",
    icons: [
      {
        src: "/icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
