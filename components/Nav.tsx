"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { clsx } from "clsx";
import { Container } from "@/components/ui/Container";
import { assetPath } from "@/lib/asset";

const links = [
  { href: "#solutions", label: "Solutions" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#industries", label: "Industries" },
  { href: "#why", label: "Why AeroSight" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled ? "border-b border-ink-border bg-ink-900/85 backdrop-blur-md" : "border-b border-transparent"
      )}
    >
      <Container className="flex h-18 items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-[3px] border border-accent/50">
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_2px_rgba(0,229,214,0.7)]" />
          </span>
          <span className="relative h-4 w-[122px] sm:h-[18px] sm:w-[137px]">
            <Image
              src={assetPath("/images/logo-wordmark-light.png")}
              alt="AeroSight"
              fill
              priority
              className="object-contain object-left"
              sizes="140px"
            />
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[13px] uppercase tracking-wider text-paper-dim transition-colors hover:text-paper"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="hidden items-center rounded-[2px] border border-accent/60 px-4 py-2 font-mono text-[13px] uppercase tracking-wider text-accent transition-colors hover:bg-accent/10 sm:flex"
        >
          Request inspection
        </a>
      </Container>
    </header>
  );
}
