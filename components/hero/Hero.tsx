"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { NetworkOverlay } from "@/components/hero/NetworkOverlay";
import { ServiceRow } from "@/components/hero/ServiceRow";
import { IconChevronDown } from "@/components/icons";
import { assetPath } from "@/lib/asset";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-ink-900">
      <div className="relative flex-1">
        {/* [PLACEHOLDER: replace with AeroSight-shot aerial/offshore wind farm photo or drone footage — currently a licensed-style stock aerial of an offshore turbine array at dusk] */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 scale-110">
          <Image
            src={assetPath("/images/hero-offshore-windfarm.jpg")}
            alt="Aerial view of an offshore wind farm at dusk, turbines rising from the sea"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>

        {/* Dark gradient overlays for legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/55 to-ink-900/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/80 via-ink-900/10 to-ink-900/40" />
        <div className="absolute inset-0 bg-grid bg-grid opacity-40 mix-blend-overlay" />

        {/* Animated data/network overlay */}
        <div className="absolute inset-0 opacity-80">
          <NetworkOverlay />
        </div>

        {/* Scanline motif */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.06]">
          <div className="animate-scan h-1/3 w-full bg-gradient-to-b from-transparent via-accent to-transparent" />
        </div>

        <Container className="relative z-10 flex h-full min-h-[100dvh] flex-col justify-center pt-28 pb-24">
          <motion.div style={{ y: contentY, opacity: contentOpacity }} className="max-w-4xl">
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="eyebrow mb-6"
            >
              Danish Drone Inspection — AeroSight ApS
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-balance font-display text-display-xl font-semibold text-paper"
            >
              Efficient, reliable, and
              <br className="hidden sm:block" /> accurate inspection solutions.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="mt-7 max-w-xl text-balance text-lg leading-relaxed text-paper-dim md:text-xl"
            >
              Drone-based inspection for wind, construction, and buildings — captured in the
              field, analyzed by AI, delivered as data you can act on.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="mt-11 flex flex-col gap-4 sm:flex-row sm:items-center"
            >
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-[2px] bg-accent px-7 py-3.5 font-mono text-[13px] font-medium uppercase tracking-wider text-ink-900 transition-transform duration-200 hover:scale-[1.02] hover:brightness-110"
              >
                Request an inspection
              </a>
              <a
                href="#solutions"
                className="inline-flex items-center justify-center gap-2 rounded-[2px] border border-white/25 px-7 py-3.5 font-mono text-[13px] uppercase tracking-wider text-paper transition-colors hover:border-white/50 hover:bg-white/5"
              >
                See our solutions
              </a>
            </motion.div>
          </motion.div>
        </Container>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-paper-muted">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <IconChevronDown className="h-4 w-4 text-accent" />
          </motion.span>
        </motion.div>
      </div>

      <ServiceRow />
    </section>
  );
}
