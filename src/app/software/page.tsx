import type { Metadata } from "next";
import { SoftwareContent } from "./SoftwareContent";

export const metadata: Metadata = {
  title: "Our Software — MoBilling, MoSMS & MoPOS | Moinfo Hosting",
  description:
    "Beyond hosting and domains, MoinfoTech builds MoBilling (billing & invoicing), MoSMS (bulk SMS & WhatsApp) and MoPOS (point of sale) for Tanzanian businesses.",
  keywords: [
    "MoBilling",
    "MoSMS",
    "MoPOS",
    "billing software Tanzania",
    "bulk SMS Tanzania",
    "point of sale Tanzania",
  ],
  alternates: { canonical: "/software" },
  openGraph: {
    title: "Our Software — MoBilling, MoSMS & MoPOS",
    description:
      "MoBilling, MoSMS and MoPOS — billing, messaging and point-of-sale software for Tanzanian businesses.",
    url: "https://moinfo.co.tz/software",
  },
};

export default function SoftwarePage() {
  return <SoftwareContent />;
}
