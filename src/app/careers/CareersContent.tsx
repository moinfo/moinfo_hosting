"use client";

import Link from "next/link";
import { Container, Button } from "@mantine/core";
import { company } from "@/data/company";
import classes from "./Careers.module.css";

const ROLES = [
  {
    title: "Software Development",
    desc: "PHP/Laravel, React/TypeScript — building and maintaining MoBilling, MoSMS, MoPOS and our websites.",
  },
  {
    title: "Technical Support",
    desc: "Hosting, email, DNS and domain support for our customers, by phone, WhatsApp and ticket.",
  },
  {
    title: "Sales & Business Development",
    desc: "Helping Tanzanian businesses find the right hosting, domain or software solution.",
  },
];

export function CareersContent() {
  return (
    <>
      <nav className={classes.breadcrumb} aria-label="Breadcrumb">
        <Container size="xl" className={classes.crumbInner}>
          <Link href="/" className={classes.crumbLink}>
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className={classes.crumbCurrent}>Careers</span>
        </Container>
      </nav>

      <section className={`${classes.hero} dcWash`}>
        <div className="dcGrid" aria-hidden="true" />
        <Container size="xl" className={classes.heroInner}>
          <div className={classes.eyebrow}>
            <span className={classes.eyebrowRule} aria-hidden="true" />
            Careers
          </div>
          <h1 className={classes.title}>Join MoinfoTech</h1>
          <p className={classes.lede}>
            We&apos;re the team behind Moinfo Hosting, MoBilling, MoSMS and
            MoPOS. We don&apos;t always have an open role, but we&apos;re
            always glad to hear from people who want to build for Tanzanian
            businesses.
          </p>
        </Container>
      </section>

      <section className={classes.roles}>
        <Container size="xl">
          <div className={classes.sectionEyebrow}>01 · What we hire for</div>
          <h2 className={classes.sectionTitle}>Roles we typically need</h2>
          <div className={classes.roleGrid}>
            {ROLES.map((r) => (
              <div key={r.title} className={classes.roleCell}>
                <div className={classes.roleTitle}>{r.title}</div>
                <p className={classes.roleDesc}>{r.desc}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className={classes.apply}>
        <Container size="xl">
          <div className={classes.applyCard}>
            <div className={classes.sectionEyebrow}>02 · How to apply</div>
            <h2 className={classes.sectionTitle}>Send us your CV</h2>
            <p>
              We don&apos;t run a public job board today — send your CV and a
              short note on what role interests you to{" "}
              <strong>{company.email}</strong> with the subject line
              &quot;Careers — [the role you&apos;re interested in]&quot;.
              We keep applications on file and reach out when a matching role
              opens up.
            </p>
            <Button
              component="a"
              href={`mailto:${company.email}?subject=${encodeURIComponent("Careers — ")}`}
              mt="md"
              size="md"
              variant="gradient"
              gradient={{ from: "brand-blue", to: "brand-green", deg: 135 }}
            >
              Email Your CV
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
