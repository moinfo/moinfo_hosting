"use client";

import Link from "next/link";
import { Container } from "@mantine/core";
import classes from "./Software.module.css";

const PRODUCTS = [
  {
    icon: "🧾",
    name: "MoBilling",
    tagline: "Billing & subscriptions",
    desc: "Multi-tenant billing software for domains, hosting, payroll and subscription services — invoicing, payments and client management in one place.",
    features: [
      "Invoicing & subscription billing",
      "Domain & hosting management",
      "Payroll",
      "WiFi hotspot billing",
    ],
    href: "https://mobilling.co.tz",
  },
  {
    icon: "💬",
    name: "MoSMS",
    tagline: "Bulk SMS & WhatsApp",
    desc: "Send bulk SMS and WhatsApp messages to your customers — order updates, reminders, promotions and two-way customer engagement.",
    features: [
      "Bulk SMS campaigns",
      "WhatsApp Business messaging",
      "Delivery tracking",
      "Contact management",
    ],
    href: "https://mosms.co.tz",
  },
  {
    icon: "🛒",
    name: "MoPOS",
    tagline: "Point of sale",
    desc: "Point-of-sale software for retail, restaurants and other businesses — sales, inventory and reporting from one dashboard.",
    features: [
      "Sales & checkout",
      "Inventory tracking",
      "Multi-branch support",
      "Sales reporting",
    ],
    href: "https://mopos.co.tz",
  },
];

export function SoftwareContent() {
  return (
    <>
      <nav className={classes.breadcrumb} aria-label="Breadcrumb">
        <Container size="xl" className={classes.crumbInner}>
          <Link href="/" className={classes.crumbLink}>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className={classes.crumbCurrent}>Software</span>
        </Container>
      </nav>

      <section className={`${classes.hero} dcWash`}>
        <div className="dcGrid" aria-hidden="true" />
        <Container size="xl" className={classes.heroInner}>
          <div className={classes.eyebrow}>
            <span className={classes.eyebrowRule} aria-hidden="true" />
            Beyond hosting
          </div>
          <h1 className={classes.title}>Our software</h1>
          <p className={classes.lede}>
            MoinfoTech doesn&apos;t just host websites and register domains —
            we also build the business software running behind them.
          </p>
        </Container>
      </section>

      <section className={classes.products}>
        <Container size="xl">
          <div className={classes.grid}>
            {PRODUCTS.map((p) => (
              <div key={p.name} className={classes.card}>
                <div className={classes.cardIcon} aria-hidden="true">
                  {p.icon}
                </div>
                <div className={classes.cardTitle}>{p.name}</div>
                <div className={classes.cardTagline}>{p.tagline}</div>
                <p className={classes.cardDesc}>{p.desc}</p>
                <ul className={classes.cardFeatures}>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a
                  className={classes.cardAction}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit {p.name}
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
