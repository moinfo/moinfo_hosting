import type { Metadata } from "next";
import { FaqContent } from "./FaqContent";

export const metadata: Metadata = {
  title: "Frequently Asked Questions — Moinfo Hosting",
  description:
    "Answers about domains, hosting, billing, refunds and support at Moinfo Hosting — Tanzania's TCRA-accredited .tz registrar.",
  keywords: ["Moinfo Hosting FAQ", "hosting FAQ Tanzania", "domain FAQ Tanzania"],
  alternates: { canonical: "/faq" },
  openGraph: {
    title: "Frequently Asked Questions — Moinfo Hosting",
    description: "Answers about domains, hosting, billing, refunds and support.",
    url: "https://moinfo.co.tz/faq",
  },
};

export default function FaqPage() {
  return <FaqContent />;
}
