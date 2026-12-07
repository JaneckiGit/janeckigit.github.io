import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mateusz Janecki — Portfolio",
    short_name: "Mateusz Janecki",
    description:
      "Portfolio of Mateusz Janecki — Computer Science student in Kraków, Poland, currently a Test Automation Intern at Accenture.",
    start_url: "/",
    display: "browser",
    background_color: "#f6f8fc",
    theme_color: "#6366f1",
    icons: [{ src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" }],
  };
}
