import React, { forwardRef } from "react";
import { spotlightStyle } from "../lib/portfolio";

/**
 * A surface whose glow and border light up around the cursor, tinted with `color`.
 * Pass `as` (e.g. motion.article) to render a different element.
 */
const SpotlightCard = forwardRef(({ as: Component = "div", color = "#c6ff3d", className = "", style, children, ...rest }, ref) => {
  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`spotlight ${className}`}
      style={{ ...spotlightStyle(color), ...style }}
      {...rest}
    >
      {children}
    </Component>
  );
});

SpotlightCard.displayName = "SpotlightCard";

export default SpotlightCard;
