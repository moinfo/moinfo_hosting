import type { Metadata } from "next";
import { CareersContent } from "./CareersContent";

export const metadata: Metadata = {
  title: "Careers at MoinfoTech — Join Our Team",
  description:
    "MoinfoTech is the company behind Moinfo Hosting, MoBilling, MoSMS and MoPOS. See what we look for and how to apply.",
  keywords: ["MoinfoTech careers", "jobs Tanzania IT", "Kibaha tech jobs"],
  alternates: { canonical: "/careers" },
  openGraph: {
    title: "Careers at MoinfoTech",
    description: "See what we look for and how to apply.",
    url: "https://moinfo.co.tz/careers",
  },
};

export default function CareersPage() {
  return <CareersContent />;
}
