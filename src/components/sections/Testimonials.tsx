"use client";

import { Button, Container, Title, Text, Card, SimpleGrid } from "@mantine/core";
import { IconBrandFacebook } from "@tabler/icons-react";
import { company } from "@/data/company";
import { useLanguage } from "@/i18n/LanguageContext";
import classes from "./Testimonials.module.css";

/**
 * Real review-platform links. Scores are only shown where we've manually
 * verified a real number on the platform itself (no Trustpilot TrustBox
 * business-unit ID or Google Place ID wired up yet for a live feed) — this
 * is a snapshot, not a live sync, so it needs a manual refresh as reviews
 * come in. Never show a score here that hasn't been checked on the real
 * page; that's a fabricated rating.
 */
const PLATFORMS: {
  key: string;
  color: string;
  href: string;
  titleKey: string;
  ctaKey: string;
  rating?: { score: string; label: string; count: number; asOf: string };
}[] = [
  {
    key: "trustpilot",
    color: "#00b67a",
    href: "https://www.trustpilot.com/review/moinfo.co.tz",
    titleKey: "testimonials.trustpilot",
    ctaKey: "testimonials.trustpilotCta",
    // Verified on trustpilot.com/review/moinfo.co.tz — update when it changes.
    rating: { score: "3.8", label: "Great", count: 2, asOf: "Dec 2026" },
  },
  {
    key: "google",
    color: "#4285f4",
    // Google Business Profile's own short link — opens straight into the
    // review form, not just a Maps search.
    href: "https://g.page/r/CVFdx-N1Rm1NEAI/review",
    titleKey: "testimonials.google",
    ctaKey: "testimonials.googleCta",
  },
  {
    key: "facebook",
    color: "#1877f2",
    href: company.social.facebook,
    titleKey: "testimonials.facebook",
    ctaKey: "testimonials.facebookCta",
  },
];

export function Testimonials() {
  const { t } = useLanguage();

  return (
    <section className={classes.section}>
      <Container size="xl">
        <Title order={2} ta="center" mb={4}>
          {t("testimonials.title")}
        </Title>
        <div className={classes.divider} />
        <Text ta="center" c="dimmed" maw={700} mx="auto" mb="xl">
          {t("testimonials.description")}
        </Text>

        <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" maw={1000} mx="auto">
          {PLATFORMS.map((p) => (
            <Card key={p.key} padding="lg" radius="md" withBorder ta="center">
              {p.rating && (
                <>
                  <Text fz="2rem" fw={700} lh={1}>
                    {p.rating.score}
                    <Text component="span" fz="sm" fw={400} c="dimmed">
                      /5
                    </Text>
                  </Text>
                  <Text size="sm" c="dimmed">
                    {p.rating.label} · {p.rating.count} review
                    {p.rating.count === 1 ? "" : "s"}
                  </Text>
                </>
              )}
              <Text fw={700} size="lg" c={p.color} mt={p.rating ? "xs" : undefined}>
                {t(p.titleKey)}
              </Text>
              <Button
                component="a"
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="light"
                size="xs"
                mt="sm"
                leftSection={p.key === "facebook" ? <IconBrandFacebook size={14} /> : undefined}
              >
                {t(p.ctaKey)}
              </Button>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </section>
  );
}
