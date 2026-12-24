import React, { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { EASE_OUT_EXPO } from "./Reveal";

/** Counts from 0 to `value` once it scrolls into view. */
const CountUp = ({ value, duration = 1.8, pad = 2, className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();
  // The prerendered page (no window) shows the real number instead of 00.
  const [display, setDisplay] = useState(reduceMotion || typeof window === "undefined" ? value : 0);

  useEffect(() => {
    if (!inView) {
      return undefined;
    }

    if (reduceMotion) {
      setDisplay(value);
      return undefined;
    }

    const controls = animate(0, value, {
      duration,
      ease: EASE_OUT_EXPO,
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });

    return () => controls.stop();
  }, [inView, value, duration, reduceMotion]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {String(display).padStart(pad, "0")}
    </span>
  );
};

export default CountUp;
