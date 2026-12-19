"use client";

import { Button, Container, Title, Text, Card, SimpleGrid, Stack } from "@mantine/core";
import { IconBrandFacebook } from "@tabler/icons-react";
import { useLanguage } from "@/i18n/LanguageContext";
import classes from "./Testimonials.module.css";

interface Rating {
  score: string;
  suffix: string;
  label?: string;
  count: number;
}

interface ReviewLink {
  href: string;
  ctaKey: string;
  /** Only set once manually verified on the real platform — see note below. */
  rating?: Rating;
}

/**
 * Real review-platform links. Scores are only shown where we've manually
 * verified a real number on the platform itself (no Trustpilot TrustBox
 * business-unit ID or Google Place ID wired up yet for a live feed) — this
 * is a snapshot, not a live sync, so it needs a manual refresh as reviews
 * come in. Never show a score here that hasn't been checked on the real
 * page; that's a fabricated rating. Verified Dec 2026.
 */
const PLATFORMS: {
  key: string;
  color: string;
  titleKey: string;
  /** One card can offer more than one review target — e.g. Google has a
   * separate profile for the company and for its CEO, each with its own
   * rating. */
  links: ReviewLink[];
}[] = [
  {
    key: "trustpilot",
    color: "#00b67a",
    titleKey: "testimonials.trustpilot",
    links: [
      {
        href: "https://www.trustpilot.com/review/moinfo.co.tz",
        ctaKey: "testimonials.trustpilotCta",
        // Verified on trustpilot.com/review/moinfo.co.tz.
        rating: { score: "3.8", suffix: "/5", label: "Great", count: 2 },
      },
    ],
  },
  {
    key: "google",
    color: "#4285f4",
    titleKey: "testimonials.google",
    // Google Business Profile's own short links — open straight into the
    // review form, not just a Maps search. The company and its CEO each
    // have their own Google Business profile and rating.
    links: [
      {
        href: "https://g.page/r/CVFdx-N1Rm1NEAE/review",
        ctaKey: "testimonials.googleCompanyCta",
        // Verified on the "Moinfotech Company Limited" Business Profile.
        rating: { score: "4.0", suffix: "/5", count: 1 },
      },
      {
        href: "https://g.page/r/CVFdx-N1Rm1NEAI/review",
        ctaKey: "testimonials.googleCeoCta",
        // No clear Google star average on the CEO's own profile yet — link only.
      },
    ],
  },
  {
    key: "facebook",
    color: "#1877f2",
    titleKey: "testimonials.facebook",
    // The Page's own Reviews tab, not just its homepage — so this goes
    // straight to where a visitor can read/leave a review.
    links: [
      {
        href: "https://web.facebook.com/MoinfoTech/reviews",
        ctaKey: "testimonials.facebookCta",
        // Facebook's "New Page Experience" rates 0-100% from reviews and
        // recommendations, not stars. Verified on the Page's Reviews tab.
        rating: { score: "100", suffix: "%", count: 2 },
      },
    ],
  },
];

function RatingBlock({ rating }: { rating: Rating }) {
  return (
    <>
      <Text fz="1.6rem" fw={700} lh={1}>
        {rating.score}
        <Text component="span" fz="sm" fw={400} c="dimmed">
          {rating.suffix}
        </Text>
      </Text>
      <Text size="xs" c="dimmed">
        {rating.label ? `${rating.label} · ` : ""}
        {rating.count} review{rating.count === 1 ? "" : "s"}
      </Text>
    </>
  );
}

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
              {p.links.length === 1 && p.links[0].rating && (
                <RatingBlock rating={p.links[0].rating} />
              )}
              <Text fw={700} size="lg" c={p.color} mt={p.links[0].rating ? "xs" : undefined}>
                {t(p.titleKey)}
              </Text>

              {p.links.length === 1 ? (
                <Button
                  component="a"
                  href={p.links[0].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="light"
                  size="xs"
                  mt="sm"
                  leftSection={p.key === "facebook" ? <IconBrandFacebook size={14} /> : undefined}
                >
                  {t(p.links[0].ctaKey)}
                </Button>
              ) : (
                <Stack gap="sm" mt="sm">
                  {p.links.map((link) => (
                    <div key={link.href}>
                      {link.rating && (
                        <Text size="xs" c="dimmed" mb={4}>
                          {link.rating.score}
                          {link.rating.suffix} · {link.rating.count} review
                          {link.rating.count === 1 ? "" : "s"}
                        </Text>
                      )}
                      <Button
                        component="a"
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="light"
                        size="xs"
                        fullWidth
                      >
                        {t(link.ctaKey)}
                      </Button>
                    </div>
                  ))}
                </Stack>
              )}
            </Card>
          ))}
        </SimpleGrid>
      </Container>
    </section>
  );
}
