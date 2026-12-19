"use client";

import { Button, Container, Title, Text, Card, SimpleGrid } from "@mantine/core";
import { IconBrandFacebook } from "@tabler/icons-react";
import { company } from "@/data/company";
import { useLanguage } from "@/i18n/LanguageContext";
import classes from "./Testimonials.module.css";

/**
 * Real review-platform links only — no star ratings or quotes here, because
 * we don't have a live feed of real reviews wired up yet (no Trustpilot
 * TrustBox business-unit ID, no Google Place ID). Showing a number we can't
 * back with real data would just be a fabricated rating.
 */
const PLATFORMS = [
  {
    key: "trustpilot",
    color: "#00b67a",
    href: "https://www.trustpilot.com/evaluate/moinfo.co.tz",
    titleKey: "testimonials.trustpilot",
    ctaKey: "testimonials.trustpilotCta",
  },
  {
    key: "google",
    color: "#4285f4",
    href: "https://www.google.com/maps/search/?api=1&query=Moinfo+Hosting+Kibaha",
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
              <Text fw={700} size="lg" c={p.color}>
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
