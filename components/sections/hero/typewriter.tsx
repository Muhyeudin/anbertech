"use client";

import { useEffect, useState } from "react";

const TYPE_MS = 90;
const DELETE_MS = 45;
const HOLD_MS = 1800;

/**
 * Types each phrase, holds it, deletes it, then moves to the next. Under reduced
 * motion it shows the first phrase without animating.
 */
export function Typewriter({ phrases }: { phrases: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(phrases[0]);
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReduced(true);
      return;
    }

    const current = phrases[index];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((value) => (value + 1) % phrases.length);
      }, 250);
    } else {
      timeout = setTimeout(
        () => setText(deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1)),
        deleting ? DELETE_MS : TYPE_MS,
      );
    }

    return () => clearTimeout(timeout);
  }, [phrases, index, text, deleting]);

  const shown = reduced ? phrases[0] : text;

  return (
    <span className="gradient-text">
      <span aria-hidden="true">
        {shown}
        <span className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-[0.1em] animate-pulse bg-secondary align-baseline motion-reduce:hidden" />
      </span>
      <span className="sr-only">{phrases[0]}</span>
    </span>
  );
}
