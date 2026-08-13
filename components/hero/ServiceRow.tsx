"use client";

import { motion } from "framer-motion";
import { IconBlade, IconThermal, IconMapping, IconReport } from "@/components/icons";

const services = [
  { href: "#solutions-blade", label: "Blade Inspection", Icon: IconBlade },
  { href: "#solutions-thermal", label: "Thermal Imaging", Icon: IconThermal },
  { href: "#solutions-mapping", label: "Mapping", Icon: IconMapping },
  { href: "#solutions-reporting", label: "Reporting", Icon: IconReport },
];

export function ServiceRow() {
  return (
    <div className="relative z-10 border-t border-white/10 bg-ink-900/70 backdrop-blur-sm">
      <div className="mx-auto grid w-full max-w-3xl grid-cols-4 gap-2 px-6 py-8 sm:gap-4 md:py-10">
        {services.map(({ href, label, Icon }, i) => (
          <motion.a
            key={href}
            href={href}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col items-center gap-3 text-center"
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-ink-800/80 text-paper-dim transition-all duration-300 group-hover:scale-110 group-hover:border-accent/70 group-hover:text-accent group-hover:shadow-[0_0_22px_rgba(0,229,214,0.35)] sm:h-16 sm:w-16">
              <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-paper-muted transition-colors group-hover:text-paper sm:text-[11px]">
              {label}
            </span>
          </motion.a>
        ))}
      </div>
    </div>
  );
}
