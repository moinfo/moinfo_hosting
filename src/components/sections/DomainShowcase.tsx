"use client";

import { Container, Title, Text, ScrollArea } from "@mantine/core";
import classes from "./DomainShowcase.module.css";

interface DomainShowcaseProps {
  domains?: string[] | null;
}

export function DomainShowcase({ domains }: DomainShowcaseProps) {
  if (!domains || domains.length === 0) {
    return null;
  }

  return (
    <section className={classes.section}>
      <Container size="xl">
        <Title order={2} className={classes.title}>
          Sites We Host
        </Title>
        <Text c="dimmed" className={classes.subtitle}>
          {domains.length}+ real websites currently running on our hosting —
          not a stock photo, these are live.
        </Text>

        <ScrollArea.Autosize mah={420} className={classes.scrollArea} type="auto">
          <div className={classes.grid}>
            {domains.map((domain) => (
              <a
                key={domain}
                className={classes.tile}
                href={`https://${domain}`}
                target="_blank"
                rel="noopener noreferrer nofollow"
                title={domain}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- external, size-varying favicons; next/image gains nothing here */}
                <img
                  className={classes.favicon}
                  src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
                  alt=""
                  loading="lazy"
                  width={18}
                  height={18}
                />
                <span className={classes.domainName}>{domain}</span>
              </a>
            ))}
          </div>
        </ScrollArea.Autosize>
      </Container>
    </section>
  );
}
