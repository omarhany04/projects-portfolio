import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1];

/** Fades, lifts and un-blurs its children the first time they scroll into view. */
const Reveal = ({ as = "div", children, delay = 0, y = 28, amount = 0.25, className = "", ...rest }) => {
  const reduceMotion = useReducedMotion();
  const Component = motion[as] || motion.div;

  return (
    <Component
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT_EXPO }}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default Reveal;
