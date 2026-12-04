"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CursorCharm() {
  const [enabled, setEnabled] = useState(false);
  const [swingAngle, setSwingAngle] = useState(0);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Smooth spring physics so the charm trails and swings behind the cursor
  const springX = useSpring(mouseX, { stiffness: 220, damping: 22, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 220, damping: 22, mass: 0.4 });

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;
    setEnabled(true);

    let lastX = window.innerWidth / 2;
    let swingTimeout;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX + 14);
      mouseY.set(e.clientY + 18);

      const dx = e.clientX - lastX;
      lastX = e.clientX;
      const clampedSwing = Math.max(-28, Math.min(28, dx * 1.4));
      setSwingAngle(clampedSwing);

      clearTimeout(swingTimeout);
      swingTimeout = setTimeout(() => {
        setSwingAngle(0);
      }, 140);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(swingTimeout);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <motion.div
      style={{
        x: springX,
        y: springY,
      }}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 select-none"
    >
      <motion.div
        animate={{ rotate: swingAngle }}
        transition={{ type: "spring", stiffness: 260, damping: 14 }}
        style={{ transformOrigin: "top center" }}
        className="flex flex-col items-center"
      >
        <span className="w-px h-3 bg-[#c88a84]/60" />
        <span className="text-sm leading-none text-[#c88a84] drop-shadow-[0_2px_6px_rgba(200,138,132,0.45)]">
          ✦
        </span>
      </motion.div>
    </motion.div>
  );
}