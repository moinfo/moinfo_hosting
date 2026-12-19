import { Hero } from "@/components/sections/Hero";
import { DomainSearch } from "@/components/sections/DomainSearch";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { Features } from "@/components/sections/Features";
import { WebDesignPromo } from "@/components/sections/WebDesignPromo";
import { Testimonials } from "@/components/sections/Testimonials";
import { Stats } from "@/components/sections/Stats";
import { CTA } from "@/components/sections/CTA";
import { getPublicStats, type PublicStats } from "@/data/mobilling";

// Fetched at build time so the static export ships real trust-counter
// figures instead of a hand-typed guess — see Stats.tsx's fallback for
// what's used if this fails.
async function fetchStatsForBuild(): Promise<PublicStats | null> {
  try {
    return await getPublicStats();
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const publicStats = await fetchStatsForBuild();

  return (
    <>
      <Hero />
      <DomainSearch />
      <PricingPlans />
      <Features />
      <WebDesignPromo />
      <Testimonials />
      <Stats publicStats={publicStats} />
      <CTA />
    </>
  );
}
