"use client";

import { Button, Container, Title, Text, Card, SimpleGrid, Group } from "@mantine/core";
import { IconBrandFacebook } from "@tabler/icons-react";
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
  titleKey: string;
  rating?: { score: string; suffix: string; label?: string; count: number; asOf: string };
  /** One card can offer more than one review target — e.g. Google has a
   * separate profile for the company and for its CEO. */
  links: { href: string; ctaKey: string }[];
}[] = [
  {
    key: "trustpilot",
    color: "#00b67a",
    titleKey: "testimonials.trustpilot",
    // Verified on trustpilot.com/review/moinfo.co.tz — update when it changes.
    rating: { score: "3.8", suffix: "/5", label: "Great", count: 2, asOf: "Dec 2026" },
    links: [
      { href: "https://www.trustpilot.com/review/moinfo.co.tz", ctaKey: "testimonials.trustpilotCta" },
    ],
  },
  {
    key: "google",
    color: "#4285f4",
    titleKey: "testimonials.google",
    // Google Business Profile's own short links — open straight into the
    // review form, not just a Maps search. The company and its CEO each
    // have their own Google Business profile.
    links: [
      { href: "https://g.page/r/CVFdx-N1Rm1NEAE/review", ctaKey: "testimonials.googleCompanyCta" },
      { href: "https://g.page/r/CVFdx-N1Rm1NEAI/review", ctaKey: "testimonials.googleCeoCta" },
    ],
  },
  {
    key: "facebook",
    color: "#1877f2",
    titleKey: "testimonials.facebook",
    // Facebook's "New Page Experience" rates 0-100% from reviews and
    // recommendations, not stars. Verified on the Page's Reviews tab.
    rating: { score: "100", suffix: "%", count: 2, asOf: "Dec 2026" },
    // The Page's own Reviews tab, not just its homepage — so this goes
    // straight to where a visitor can read/leave a review.
    links: [{ href: "https://web.facebook.com/MoinfoTech/reviews", ctaKey: "testimonials.facebookCta" }],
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
                      {p.rating.suffix}
                    </Text>
                  </Text>
                  <Text size="sm" c="dimmed">
                    {p.rating.label ? `${p.rating.label} · ` : ""}
                    {p.rating.count} review
                    {p.rating.count === 1 ? "" : "s"}
                  </Text>
                </>
              )}
              <Text fw={700} size="lg" c={p.color} mt={p.rating ? "xs" : undefined}>
                {t(p.titleKey)}
              </Text>
              <Group justify="center" gap="xs" mt="sm" wrap="wrap">
                {p.links.map((link) => (
                  <Button
                    key={link.href}
                    component="a"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="light"
                    size="xs"
                    leftSection={p.key === "facebook" ? <IconBrandFacebook size={14} /> : undefined}
                  >
                    {t(link.ctaKey)}
                  </Button>
                ))}
              </Group>
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </section>
  );
}
