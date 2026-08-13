"use client";

import { motion } from "framer-motion";

type Node = { x: number; y: number };

const nodes: Node[] = [
  { x: 180, y: 210 },
  { x: 430, y: 120 },
  { x: 690, y: 260 },
  { x: 940, y: 150 },
  { x: 1180, y: 260 },
  { x: 1420, y: 170 },
  { x: 300, y: 430 },
  { x: 760, y: 470 },
  { x: 1080, y: 460 },
  { x: 1500, y: 400 },
];

const links: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 5],
  [0, 6],
  [2, 7],
  [4, 8],
  [5, 9],
  [6, 7],
  [7, 8],
  [8, 9],
  [1, 7],
  [3, 8],
];

function curvePath(a: Node, b: Node) {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2 - Math.abs(a.x - b.x) * 0.12;
  return `M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`;
}

export function NetworkOverlay() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <defs>
        <filter id="node-glow" x="-200%" y="-200%" width="500%" height="500%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <g stroke="#00E5D6" strokeWidth="1" fill="none">
        {links.map(([a, b], i) => {
          const delay = 0.15 + i * 0.09;
          return (
            <motion.path
              key={`${a}-${b}`}
              d={curvePath(nodes[a], nodes[b])}
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{
                pathLength: 1,
                opacity: [0, 0.85, 0.35, 0.7, 0.4],
              }}
              transition={{
                pathLength: { duration: 1.6, delay, ease: [0.16, 1, 0.3, 1] },
                opacity: {
                  duration: 5,
                  delay,
                  times: [0, 0.12, 0.4, 0.7, 1],
                  repeat: Infinity,
                  repeatDelay: 1.5,
                  ease: "easeInOut",
                },
              }}
            />
          );
        })}
      </g>

      <g filter="url(#node-glow)">
        {nodes.map((n, i) => (
          <motion.circle
            key={i}
            cx={n.x}
            cy={n.y}
            r={3}
            fill="#00E5D6"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 1, 0.6, 0.9], scale: 1 }}
            transition={{
              scale: { duration: 0.5, delay: 0.4 + i * 0.07, ease: "backOut" },
              opacity: {
                duration: 5,
                delay: 0.4 + i * 0.07,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: "easeInOut",
              },
            }}
          />
        ))}
      </g>
    </svg>
  );
}
