"use client";

import { useDomainOffer } from "@/data/domainOffer";
import classes from "./FestiveDecor.module.css";

const BULBS = 40;
const FLAKES = 24;

/**
 * Christmas / New Year decorations: a string of lights and light snowfall.
 * Tied to the holiday offer, so both disappear together. Purely decorative,
 * never intercepts clicks.
 */
export function FestiveDecor() {
  const active = useDomainOffer();

  if (!active) return null;

  return (
    <div aria-hidden="true">
      <div className={classes.lights}>
        {Array.from({ length: BULBS }, (_, i) => (
          <span key={i} className={classes.bulb} />
        ))}
      </div>
      <div className={classes.snow}>
        {Array.from({ length: FLAKES }, (_, i) => (
          <span
            key={i}
            className={classes.flake}
            // Deterministic spread: varied without Math.random().
            style={{
              left: `${(i * 41) % 100}%`,
              fontSize: `${10 + (i % 4) * 4}px`,
              animationDuration: `${11 + (i % 7) * 2}s`,
              animationDelay: `-${(i * 13) % 23}s`,
            }}
          >
            ❄
          </span>
        ))}
      </div>
    </div>
  );
}
