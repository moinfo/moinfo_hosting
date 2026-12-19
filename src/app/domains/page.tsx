import type { Metadata } from "next";
import { DomainsContent } from "./DomainsContent";
import { getDomainCatalog, type DomainCatalogEntry } from "@/data/mobilling";

export const metadata: Metadata = {
  title: "Cheap Domain Registration Tanzania",
  description:
    "Register .co.tz domains in Tanzania from TSh 19,999/year. TCRA-accredited registrar, instant activation, free DNS management.",
  keywords: [
    "cheap domain Tanzania",
    "domain registration Tanzania",
    "buy domain Tanzania",
    ".co.tz domain",
    ".co.tz domain registration",
    ".tz domain registration",
    ".tz domain",
    "register .co.tz domain",
    "buy .co.tz domain",
    ".or.tz domain",
    ".ac.tz domain",
    "TCRA accredited registrar",
    "TCRA domain registrar Tanzania",
    "domain name Tanzania",
    "cheap domain registration Tanzania",
    "domain bei nafuu Tanzania",
    "sajili kikoa Tanzania",
    "vikoa Tanzania",
    ".com domain Tanzania",
    "domain search Tanzania",
    "transfer domain Tanzania",
    "renew domain Tanzania",
  ],
  alternates: {
    canonical: "/domains",
    languages: {
      en: "https://moinfo.co.tz/domains",
      sw: "https://moinfo.co.tz/sw/domains",
      "x-default": "https://moinfo.co.tz/domains",
    },
  },
  openGraph: {
    title: "Cheap Domain Registration Tanzania — Moinfo Hosting",
    description:
      "Register .co.tz domain from TSh 19,999/year. TCRA accredited registrar. Free DNS management.",
    url: "https://moinfo.co.tz/domains",
  },
};

// Fetched at build time so the static export ships real prices instead of a
// spinner — important for crawlers and the first paint before client JS runs.
async function fetchCatalogForBuild(): Promise<DomainCatalogEntry[] | null> {
  try {
    return await getDomainCatalog();
  } catch {
    return null;
  }
}

export default async function DomainsPage() {
  const initialCatalog = await fetchCatalogForBuild();
  return <DomainsContent initialCatalog={initialCatalog} />;
}
