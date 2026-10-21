"use client";

import { useEffect, useState } from "react";

/**
 * Decides whether to show the lightweight SVG hero instead of the WebGL scene.
 * Starts as `true` so the server render and first paint match, and the 3D
 * scene only loads on capable desktops.
 */
export function useLowPowerMode() {
  const [lowPower, setLowPower] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
    const canvas = document.createElement("canvas");
    const webgl = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));

    setLowPower(reduced || small || cores <= 4 || memory <= 4 || !webgl);
  }, []);

  return lowPower;
}
