import type { Metadata } from "next";
import { AboutContent } from "./AboutContent";

export const metadata: Metadata = {
  title: "About Moinfo Hosting — TCRA-Accredited .tz Registrar in Tanzania",
  description:
    "Moinfo Hosting is MoinfoTech's hosting and domains brand — founded 2012 as Kibaha Online, rebranded MoinfoTech in 2017. TCRA-accredited .tz registrar based in Kibaha, Tanzania.",
  keywords: [
    "about Moinfo Hosting",
    "MoinfoTech",
    "Kibaha Online",
    "TCRA accredited registrar Tanzania",
    "web hosting company Tanzania",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Moinfo Hosting",
    description:
      "Founded 2012 as Kibaha Online, rebranded MoinfoTech in 2017. TCRA-accredited .tz registrar based in Kibaha, Tanzania.",
    url: "https://moinfo.co.tz/about",
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
