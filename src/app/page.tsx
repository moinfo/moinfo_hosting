import { Hero } from "@/components/sections/Hero";
import { DomainSearch } from "@/components/sections/DomainSearch";
import { PricingPlans } from "@/components/sections/PricingPlans";
import { Features } from "@/components/sections/Features";
import { WebDesignPromo } from "@/components/sections/WebDesignPromo";
import { Testimonials } from "@/components/sections/Testimonials";
import { Stats } from "@/components/sections/Stats";
import { DomainShowcase } from "@/components/sections/DomainShowcase";
import { CTA } from "@/components/sections/CTA";
import { getPublicStats, getDomainShowcase, type PublicStats } from "@/data/mobilling";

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

// Same reasoning — real, active domain names for the "Sites We Host" wall.
// DomainShowcase renders nothing if this comes back null, rather than
// showing a stale or invented list.
async function fetchDomainShowcaseForBuild(): Promise<string[] | null> {
  try {
    return await getDomainShowcase();
  } catch {
    return null;
  }
}

export default async function HomePage() {
  const [publicStats, domainShowcase] = await Promise.all([
    fetchStatsForBuild(),
    fetchDomainShowcaseForBuild(),
  ]);

  return (
    <>
      <Hero />
      <DomainSearch />
      <PricingPlans />
      <Features />
      <WebDesignPromo />
      <Testimonials />
      <Stats publicStats={publicStats} />
      <DomainShowcase domains={domainShowcase} />
      <CTA />
    </>
  );
}
