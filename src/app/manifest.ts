import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Vinayak Stationery & Gifts",
    short_name: "Vinayak Shop",
    description:
      "5.0★ rated neighbourhood store in Sector 14, Kopar Khairane, Navi Mumbai for Stationery, Gifts, Cosmetics, Games & Xerox with Free Local Home Delivery.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFDF5",
    theme_color: "#FFE55C",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
