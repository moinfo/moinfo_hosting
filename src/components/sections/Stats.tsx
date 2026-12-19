"use client";

import { Container } from "@mantine/core";
import { useAnimatedCounter } from "@/hooks/useAnimatedCounter";
import { useLanguage } from "@/i18n/LanguageContext";
import type { PublicStats } from "@/data/mobilling";
import classes from "./Stats.module.css";

interface StatItemProps {
  end: number;
  suffix: string;
  labelKey: string;
}

function StatItem({ end, suffix, labelKey }: StatItemProps) {
  const { count, ref } = useAnimatedCounter(end);
  const { t } = useLanguage();

  return (
    <div className={classes.stat} ref={ref}>
      <div className={classes.number}>
        {count}
        <span className={classes.suffix}>{suffix}</span>
      </div>
      <div className={classes.label}>{t(labelKey)}</div>
    </div>
  );
}

/** Used only if the build-time fetch of /public/stats fails outright —
 * real figures as last checked, not an invented round number. */
const FALLBACK_STATS: PublicStats = { domains: 326, hosting_accounts: 109, clients: 312 };

interface StatsProps {
  publicStats?: PublicStats | null;
}

export function Stats({ publicStats }: StatsProps) {
  const real = publicStats ?? FALLBACK_STATS;

  const stats = [
    { end: real.hosting_accounts, suffix: "+", labelKey: "stats.websites" },
    { end: real.domains, suffix: "+", labelKey: "stats.domains" },
    { end: real.clients, suffix: "+", labelKey: "stats.clients" },
    { end: 99.9, suffix: "%", labelKey: "stats.uptime" },
  ];

  return (
    <section className={classes.section}>
      <Container size="xl">
        <div className={classes.grid}>
          {stats.map((stat) => (
            <StatItem key={stat.labelKey} {...stat} />
          ))}
        </div>
      </Container>
    </section>
  );
}
