"use client";

import { useDomainOffer } from "@/data/domainOffer";
import { useLanguage } from "@/i18n/LanguageContext";
import classes from "./DomainOfferBanner.module.css";

export function DomainOfferBanner({ alignStart = false }: { alignStart?: boolean }) {
  const active = useDomainOffer();
  const { t } = useLanguage();

  if (!active) return null;

  return (
    <div className={`${classes.banner} ${alignStart ? classes.start : ""}`}>
      <span className={classes.greeting}>{t("offer.greeting")}</span>
      <span className={classes.tag}>{t("offer.tag")}</span>
      <strong className={classes.title}>{t("offer.price")}</strong>
      <span className={classes.text}>{t("offer.freeDomain")}</span>
      <span className={classes.terms}>{t("offer.terms")}</span>
    </div>
  );
}
