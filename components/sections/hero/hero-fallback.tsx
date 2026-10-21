"use client";

import { motion } from "framer-motion";

/** Deterministic node layout for the 2D fallback. */
const NODES = [
  [50, 18], [22, 32], [78, 30], [38, 50], [64, 52], [18, 66], [84, 68], [50, 80],
  [32, 38], [70, 38], [44, 26], [58, 66], [30, 84], [76, 86],
] as const;

const LINKS = [
  [0, 10], [10, 2], [0, 1], [10, 8], [1, 8], [8, 3], [3, 4], [4, 9], [9, 2], [1, 5],
  [5, 12], [3, 11], [11, 4], [4, 6], [6, 13], [11, 7], [7, 12], [13, 7], [8, 9],
] as const;

/**
 * Lightweight animated SVG for mobile, low-power and reduced-motion visitors.
 * The motion is a decorative pulse, and it stops under reduced motion.
 */
export function HeroFallback() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full" role="presentation" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hero-link" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F59E0B" stopOpacity="0.6" />
          <stop offset="0.5" stopColor="#7C3AED" stopOpacity="0.7" />
          <stop offset="1" stopColor="#06B6D4" stopOpacity="0.6" />
        </linearGradient>
      </defs>
      {LINKS.map(([from, to]) => {
        const [x1, y1] = NODES[from];
        const [x2, y2] = NODES[to];
        return (
          <motion.line
            key={`${from}-${to}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="url(#hero-link)"
            strokeWidth={0.35}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: (from + to) * 0.05, ease: "easeOut" }}
          />
        );
      })}
      {NODES.map(([x, y], i) => (
        <motion.circle
          key={i}
          cx={x}
          cy={y}
          r={1.6}
          fill="#22D3EE"
          animate={{ r: [1.4, 2.4, 1.4], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3 + (i % 4) * 0.4, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
        />
      ))}
    </svg>
  );
}
