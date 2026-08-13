import type { SVGProps } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function IconBlade(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none" />
      <path d="M16 16 L16 4 C19 4 20.5 6.5 20 9 Z" />
      <path d="M16 16 L26 22 C24.5 24.6 21.4 25 19.5 23 Z" />
      <path d="M16 16 L6 22 C4.8 19.6 6 16.7 8.5 15.8 Z" />
    </svg>
  );
}

export function IconThermal(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <path d="M14 6a3 3 0 0 1 6 0v11.2a5 5 0 1 1-6 0Z" />
      <path d="M17 10v8" />
      <circle cx="17" cy="21" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconMapping(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <path d="M6 9.5 12.5 7l7 2.5L26 7v15.5l-6.5 2.5-7-2.5L6 25Z" />
      <path d="M12.5 7v15.5" />
      <path d="M19.5 9.5V25" />
    </svg>
  );
}

export function IconReport(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <rect x="8" y="5" width="16" height="22" rx="1.5" />
      <path d="M12 12h8M12 16h8M12 20h5" />
      <path d="M20 5v4h4" />
    </svg>
  );
}

export function IconShield(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <path d="M16 5 26 8.5v7C26 22 21.8 26 16 28 10.2 26 6 22 6 15.5v-7Z" />
      <path d="M12 16l2.8 2.8L20.5 13" />
    </svg>
  );
}

export function IconClock(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <circle cx="16" cy="16" r="10.5" />
      <path d="M16 10v6l4.5 2.5" />
    </svg>
  );
}

export function IconChart(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <path d="M6 25V7" />
      <path d="M6 25h20" />
      <path d="M10 21v-5" />
      <path d="M15.5 21V11" />
      <path d="M21 21v-8.5" />
      <path d="M25 21v-3.5" />
    </svg>
  );
}

export function IconChevronDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function IconArrowRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...base} {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconTarget(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <circle cx="16" cy="16" r="10" />
      <circle cx="16" cy="16" r="5.5" />
      <circle cx="16" cy="16" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconLayers(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <path d="M16 6 27 12 16 18 5 12Z" />
      <path d="M5 18l11 6 11-6" />
      <path d="M5 24l11 6 11-6" transform="translate(0,-4)" />
    </svg>
  );
}

export function IconPin(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" {...base} {...props}>
      <path d="M16 27s9-8.1 9-15.2A9 9 0 0 0 7 11.8C7 18.9 16 27 16 27Z" />
      <circle cx="16" cy="11.5" r="3" />
    </svg>
  );
}
