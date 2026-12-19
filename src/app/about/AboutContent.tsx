"use client";

import Link from "next/link";
import { Container, Button, Group } from "@mantine/core";
import { company } from "@/data/company";
import classes from "./About.module.css";

const TIMELINE = [
  { year: "2012", label: "Founded as Kibaha Online" },
  { year: "2017", label: "Rebranded to MoinfoTech" },
  { year: "Today", label: "13+ years, TCRA-accredited .tz registrar" },
];

const WHAT_WE_DO = [
  {
    title: "Web Hosting & Domains",
    desc: "Shared, VPS and dedicated hosting, plus .tz domain registration — moinfo.co.tz is our hosting and domains brand.",
  },
  {
    title: "Business Software",
    desc: (
      <>
        MoBilling (billing, invoicing &amp; subscriptions), MoSMS (bulk SMS &amp;
        WhatsApp) and MoPOS (point of sale) — see our{" "}
        <Link href="/software">software</Link>.
      </>
    ),
  },
  {
    title: "Website Design & Development",
    desc: "Professional, modern websites that help businesses establish a strong online presence.",
  },
  {
    title: "Technical Support",
    desc: "Ongoing support and maintenance so your systems keep running smoothly.",
  },
];

const VALUES = [
  { title: "Quality", desc: "We never compromise on the quality of our solutions and services." },
  { title: "Innovation", desc: "We stay current with technology to keep offering modern solutions." },
  { title: "Reliability", desc: "Our clients can count on us for consistent, dependable service." },
  { title: "Customer Focus", desc: "Your success is our success. We listen, understand, and deliver." },
  { title: "Integrity", desc: "We conduct business with honesty and transparency." },
  { title: "Local Expertise", desc: "We understand the Tanzanian market and its unique requirements." },
];

const TRUST_REASONS = [
  { title: "Proven Experience", desc: "Over a decade serving businesses across Tanzania." },
  { title: "TCRA-Accredited Registrar", desc: "Officially accredited to register .tz domains." },
  { title: "Local Understanding", desc: "Based in Kibaha — we understand local business needs and regulations." },
  { title: "Complete Solutions", desc: "From hosting to business software, we're your one-stop IT partner." },
  { title: "Ongoing Support", desc: "We're committed to long-term partnerships, not just one-off sales." },
  { title: "Competitive Pricing", desc: "Quality solutions at prices that make sense for Tanzanian businesses." },
];

export function AboutContent() {
  return (
    <>
      <nav className={classes.breadcrumb} aria-label="Breadcrumb">
        <Container size="xl" className={classes.crumbInner}>
          <Link href="/" className={classes.crumbLink}>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className={classes.crumbCurrent}>About</span>
        </Container>
      </nav>

      <section className={`${classes.hero} dcWash`}>
        <div className="dcGrid" aria-hidden="true" />
        <Container size="xl" className={classes.heroInner}>
          <div className={classes.eyebrow}>
            <span className={classes.eyebrowRule} aria-hidden="true" />
            Who we are
          </div>
          <h1 className={classes.title}>About Moinfo Hosting</h1>
          <p className={classes.lede}>{company.tagline}. Moinfo Hosting is
            MoinfoTech&apos;s hosting and domains brand — a TCRA-accredited .tz
            registrar based in Kibaha, Tanzania.
          </p>
        </Container>
      </section>

      {/* Our Story */}
      <section className={classes.story}>
        <Container size="xl" className={classes.storyInner}>
          <div className={classes.storyText}>
            <div className={classes.sectionEyebrow}>01 · Our story</div>
            <h2 className={classes.sectionTitle}>Making technology work for you</h2>
            <p>
              Our journey began in 2012 when Mohamed Amiry founded Kibaha
              Online with a vision to provide quality IT services to
              businesses in Tanzania. What started as a small venture quickly
              grew as more businesses recognized our commitment to
              excellence.
            </p>
            <p>
              In 2017, we rebranded to MoinfoTech to better reflect our
              expanded capabilities — the name represents our core mission:
              &quot;Making Technology Work for You.&quot;
            </p>
            <p>
              Today, with over a decade of experience, we&apos;ve established
              ourselves as a trusted partner for businesses seeking reliable,
              cost-effective IT solutions — from domain registration and
              hosting to the billing, messaging and point-of-sale software
              that runs their day-to-day operations.
            </p>

            <div className={classes.timeline}>
              {TIMELINE.map((item) => (
                <div key={item.year} className={classes.timelineItem}>
                  <div className={classes.timelineYear}>{item.year}</div>
                  <div className={classes.timelineLabel}>{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className={classes.whatWeDo}>
            <h3 className={classes.whatWeDoTitle}>What We Do</h3>
            {WHAT_WE_DO.map((item) => (
              <div key={item.title} className={classes.whatWeDoItem}>
                <div className={classes.whatWeDoItemTitle}>{item.title}</div>
                <p className={classes.whatWeDoItemDesc}>{item.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className={classes.values}>
        <Container size="xl">
          <div className={classes.sectionEyebrow}>02 · Our values</div>
          <h2 className={classes.sectionTitle}>What guides us</h2>
          <div className={classes.valueGrid}>
            {VALUES.map((v) => (
              <div key={v.title} className={classes.valueCell}>
                <div className={classes.valueTitle}>{v.title}</div>
                <p className={classes.valueDesc}>{v.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Why trust us */}
      <section className={classes.trust}>
        <Container size="xl">
          <div className={classes.sectionEyebrow}>03 · Why businesses trust us</div>
          <h2 className={classes.sectionTitle}>Why businesses trust us</h2>
          <div className={classes.trustGrid}>
            {TRUST_REASONS.map((item) => (
              <div key={item.title} className={classes.trustItem}>
                <div>
                  <span className={classes.trustItemTitle}>{item.title}</span>
                  <span className={classes.trustItemDesc}> — {item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className={classes.cta}>
        <Container size="md">
          <h2 className={classes.ctaTitle}>Ready to work with us?</h2>
          <Group justify="center" className={classes.ctaActions}>
            <Button component={Link} href="/contact" size="md" variant="gradient" gradient={{ from: "brand-blue", to: "brand-green", deg: 135 }}>
              Contact Us
            </Button>
            <Button component={Link} href="/software" size="md" variant="default">
              Explore Our Software
            </Button>
          </Group>
        </Container>
      </section>
    </>
  );
}
