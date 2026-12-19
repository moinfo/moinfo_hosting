import { WHATSAPP_NUMBER } from "@/data/mobilling";

export const company = {
  name: "Moinfo Hosting",
  tagline: "Making Technology work for you",
  phone: "+255 689 011 111",
  phone2: "+255 651 034 582",
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  email: "info@moinfo.co.tz",
  website: "https://moinfo.co.tz",
  address: "Njuweni Hotel, 1st Floor, Room 134, Mail Moja, Kibaha, Tanzania",
  social: {
    facebook: "https://facebook.com/moinfotech",
    instagram: "https://instagram.com/moinfotech",
    linkedin: "https://linkedin.com/company/moinfotech",
    twitter: "https://twitter.com/moinfotech",
  },
  tawkTo: {
    propertyId: "64f07ba4b2d3e13950ed240a",
    widgetId: "1h95m5vle",
  },
};

export const footerLinks = {
  company: [
    { labelKey: "footer.aboutUs", href: "/about" },
    { labelKey: "footer.ourSoftware", href: "/software" },
    { labelKey: "footer.faq", href: "/faq" },
    { labelKey: "footer.careers", href: "/careers" },
    { labelKey: "footer.contact", href: "/contact" },
  ],
  hosting: [
    { labelKey: "footer.webHosting", href: "/web-hosting" },
    { labelKey: "footer.emailHosting", href: "/email-hosting" },
    { labelKey: "footer.vpsHosting", href: "/vps" },
    { labelKey: "footer.dedicatedServer", href: "/dedicated-server" },
    { labelKey: "footer.resellerHosting", href: "/linux-reseller" },
    { labelKey: "footer.webDesign", href: "/website-design" },
  ],
  resources: [
    { labelKey: "footer.domainSearch", href: "/domains" },
    // Our own public guides. MoBilling's knowledgebase is behind login, so it
    // is the wrong target for a footer link a signed-out visitor clicks.
    { labelKey: "footer.knowledgeBase", href: "/knowledge-base" },
    { labelKey: "footer.transfer", href: "/transfer" },
    { labelKey: "footer.privacyPolicy", href: "/privacy" },
    { labelKey: "footer.termsOfService", href: "/terms" },
    { labelKey: "footer.hostingPolicy", href: "/hosting-policy" },
    { labelKey: "footer.acceptableUse", href: "/acceptable-use" },
    { labelKey: "footer.gdpr", href: "/gdpr" },
  ],
};
