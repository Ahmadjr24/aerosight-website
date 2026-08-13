"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { IconShield, IconClock, IconChart } from "@/components/icons";

const beats = [
  {
    index: "01",
    Icon: IconShield,
    title: "Remove risk",
    body: "No personnel on turbines, roofs, or unstable structures. Every inspection is flown from the ground, and nobody clips into a harness to get the data.",
  },
  {
    index: "02",
    Icon: IconClock,
    title: "Reduce downtime",
    body: "Faster inspections mean less asset downtime. Turbines and sites stay in operation instead of shutting down for manual checks.",
  },
  {
    index: "03",
    Icon: IconChart,
    title: "Increase inspection efficiency",
    body: "AI-assisted analysis flags defects automatically instead of relying on manual review, so engineers spend time on decisions, not scanning footage.",
  },
];

export function ValueProp() {
  return (
    <section className="relative overflow-hidden border-t border-ink-border bg-ink-900 py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

      <Container className="relative">
        <RevealOnScroll>
          <p className="eyebrow">Why drone based inspection</p>
          <h2 className="mt-5 max-w-2xl text-balance font-display text-display-md font-semibold text-paper">
            Built to change what an inspection costs you.
          </h2>
        </RevealOnScroll>

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-sm border border-ink-border bg-ink-border md:mt-20 md:grid-cols-3">
          {beats.map((beat, i) => (
            <RevealOnScroll
              key={beat.index}
              delay={i * 0.15}
              className="group relative flex flex-col bg-ink-900 p-8 transition-colors duration-300 hover:bg-ink-850 md:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm text-paper-muted">{beat.index}</span>
                <beat.Icon className="h-8 w-8 text-accent/80 transition-colors duration-300 group-hover:text-accent" />
              </div>

              <h3 className="mt-8 font-display text-2xl font-semibold text-paper md:text-[1.75rem]">
                {beat.title}
              </h3>
              <p className="mt-4 text-[15px] leading-relaxed text-paper-dim">{beat.body}</p>

              <motion.div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-accent group-hover:scale-x-100"
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
