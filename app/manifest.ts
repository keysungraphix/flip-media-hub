import type { MetadataRoute } from "next";
import { company } from "@/data/company";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: company.name,
    short_name: company.shortName,
    description: company.description,
    start_url: "/",
    display: "standalone",
    background_color: "#00272B",
    theme_color: "#00272B",
    icons: [{ src: company.logo.src, sizes: "501x501", type: "image/png" }],
  };
}
