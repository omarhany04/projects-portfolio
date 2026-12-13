import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const SPACING = 28;
const REACH = 220;

/**
 * A canvas dot matrix that breathes with a slow ambient wave and lights up
 * (in volt) around the mouse pointer. Pauses itself when scrolled out of view.
 */
const DotField = ({ className = "" }) => {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return undefined;
    }

    const context = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dots = new Float32Array(0);
    let frame = 0;
    let running = false;
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0, presence: 0, targetPresence: 0 };

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cols = Math.ceil(width / SPACING) + 1;
      const rows = Math.ceil(height / SPACING) + 1;
      const offsetX = (width - (cols - 1) * SPACING) / 2;
      const offsetY = (height - (rows - 1) * SPACING) / 2;
      dots = new Float32Array(cols * rows * 2);

      let index = 0;
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          dots[index] = offsetX + col * SPACING;
          dots[index + 1] = offsetY + row * SPACING;
          index += 2;
        }
      }
    };

    const draw = (time) => {
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      pointer.presence += (pointer.targetPresence - pointer.presence) * 0.06;

      context.clearRect(0, 0, width, height);

      for (let index = 0; index < dots.length; index += 2) {
        const x = dots[index];
        const y = dots[index + 1];
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.sqrt(dx * dx + dy * dy) || 1;
        const influence = Math.max(0, 1 - distance / REACH) * pointer.presence;
        const glow = influence * influence;
        const wave = (Math.sin(time * 0.0007 + x * 0.011 + y * 0.017) + 1) * 0.5;
        const alpha = 0.05 + wave * 0.08 + glow * 0.8;
        const radius = 0.85 + glow * 1.7;
        const push = glow * 7;

        context.fillStyle = glow > 0.03 ? `rgba(198, 255, 61, ${alpha})` : `rgba(255, 255, 255, ${alpha})`;
        context.beginPath();
        context.arc(x + (dx / distance) * push, y + (dy / distance) * push, radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const loop = (time) => {
      draw(time);
      frame = window.requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMotion) {
        return;
      }
      running = true;
      frame = window.requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = event.clientX - rect.left;
      pointer.targetY = event.clientY - rect.top;
      if (pointer.presence < 0.01) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.targetPresence = 1;
    };

    const handlePointerLeave = () => {
      pointer.targetPresence = 0;
    };

    build();
    draw(0);

    const resizeObserver = new ResizeObserver(() => {
      build();
      draw(performance.now());
    });
    resizeObserver.observe(canvas);

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        start();
      } else {
        stop();
      }
    });
    visibilityObserver.observe(canvas);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      document.documentElement.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [reduceMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default DotField;
