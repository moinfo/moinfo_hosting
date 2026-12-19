"use client";

import Link from "next/link";
import { Container, Accordion } from "@mantine/core";
import { company } from "@/data/company";
import classes from "./Faq.module.css";

interface FaqItem {
  q: string;
  a: React.ReactNode;
}

interface FaqCategory {
  title: string;
  items: FaqItem[];
}

const CATEGORIES: FaqCategory[] = [
  {
    title: "Domains",
    items: [
      {
        q: "How do I register a .co.tz domain?",
        a: "Search for your desired domain name on our domains page, select .co.tz, and complete the checkout. Registration is instant and your domain will be active within minutes. We are a TCRA-accredited registrar.",
      },
      {
        q: "What documents do I need for a .tz domain?",
        a: "For .co.tz domains, no special documents are required. For .or.tz you need organization registration, and for .ac.tz you need proof of being an academic institution.",
      },
      {
        q: "Can I transfer my domain from another registrar?",
        a: "For .tz-family domains (.co.tz, .tz and similar), yes — transfers are free and self-service: unlock your domain at your current registrar, get the EPP/transfer code, and initiate the transfer with us. For other extensions (.com, .net, .org and more), contact our support team and we'll handle the transfer for you.",
      },
      {
        q: "How long does domain registration take?",
        a: ".co.tz and other Tanzanian domains are registered instantly. International domains like .com are also activated within minutes after payment.",
      },
    ],
  },
  {
    title: "Hosting",
    items: [
      {
        q: "Does hosting include backups?",
        a: "Backups are not included in standard hosting packages. We maintain system-level backups, and courtesy restorations may be provided on a best-effort basis, but we strongly recommend keeping your own independent backups of your data.",
      },
      {
        q: "Do you offer free SSL certificates?",
        a: "Yes, free SSL certificates are available for all hosting accounts.",
      },
      {
        q: "What uptime do you guarantee?",
        a: "We target a 99.9% uptime guarantee, with scheduled maintenance communicated in advance whenever possible. See our Hosting Policy for full details.",
      },
    ],
  },
  {
    title: "Billing & Payments",
    items: [
      {
        q: "How do I pay for my services?",
        a: (
          <>
            All billing is handled through{" "}
            <a href="https://mobilling.co.tz" target="_blank" rel="noopener noreferrer">
              MoBilling
            </a>
            , our client portal — invoices, payments and receipts are all
            managed there. Prices are quoted in Tanzanian Shillings (TZS).
          </>
        ),
      },
      {
        q: "Can I get a refund?",
        a: "We offer a 30-day money-back guarantee on eligible hosting services. See our Cancellation Policy for the full conditions.",
      },
    ],
  },
  {
    title: "Support",
    items: [
      {
        q: "What are your support hours?",
        a: "Monday–Friday 08:00–18:00 and Saturday 09:00–14:00 for general support; emergency support is available 24/7 via support ticket.",
      },
      {
        q: "How do I reach support?",
        a: (
          <>
            Phone, WhatsApp, email or a support ticket — see our{" "}
            <Link href="/contact">Contact page</Link> for every channel, or
            email us directly at <strong>{company.email}</strong>.
          </>
        ),
      },
    ],
  },
];

export function FaqContent() {
  return (
    <>
      <nav className={classes.breadcrumb} aria-label="Breadcrumb">
        <Container size="xl" className={classes.crumbInner}>
          <Link href="/" className={classes.crumbLink}>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className={classes.crumbCurrent}>FAQ</span>
        </Container>
      </nav>

      <section className={`${classes.hero} dcWash`}>
        <div className="dcGrid" aria-hidden="true" />
        <Container size="xl" className={classes.heroInner}>
          <div className={classes.eyebrow}>
            <span className={classes.eyebrowRule} aria-hidden="true" />
            FAQ
          </div>
          <h1 className={classes.title}>Frequently Asked Questions</h1>
          <p className={classes.lede}>
            Answers about domains, hosting, billing and support. Can&apos;t
            find what you need? <Link href="/contact">Contact us</Link>.
          </p>
        </Container>
      </section>

      <section className={classes.categories}>
        <Container size="md">
          {CATEGORIES.map((cat) => (
            <div key={cat.title} className={classes.category}>
              <div className={classes.categoryTitle}>{cat.title}</div>
              <Accordion variant="separated">
                {cat.items.map((item) => (
                  <Accordion.Item key={item.q} value={item.q}>
                    <Accordion.Control>{item.q}</Accordion.Control>
                    <Accordion.Panel>{item.a}</Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
