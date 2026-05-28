"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function Cursor() {
  const [hovered, setHovered] = useState(false);
  const [text, setText] = useState("");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const smoothX = useSpring(cursorX, springConfig);
  const smoothY = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-cursor='view']")) {
        setHovered(true);
        setText("VIEW");
      } else if (target.closest("[data-cursor='drag']")) {
        setHovered(true);
        setText("DRAG");
      } else if (target.closest("a") || target.closest("button")) {
        setHovered(true);
        setText("");
      } else {
        setHovered(false);
        setText("");
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY]);

  return (
    <motion.div
      className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference flex items-center justify-center text-black font-bold text-[10px] tracking-widest"
      style={{
        x: smoothX,
        y: smoothY,
        width: 32,
        height: 32,
      }}
    >
      <motion.div
        className="absolute inset-0 bg-white rounded-full flex items-center justify-center"
        animate={{
          scale: hovered ? (text ? 2.5 : 1.5) : 1,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {hovered && text && (
          <span className="scale-[0.4] absolute whitespace-nowrap">{text}</span>
        )}
      </motion.div>
    </motion.div>
  );
}
