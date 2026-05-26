"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function FloatingCard() {
  return (
    <div
      className="
        relative
        h-[520px]
        w-[340px]
        max-w-[86vw]
        overflow-hidden
        rounded-[34px]
        border
        border-white/10
        bg-white/[0.04]
        backdrop-blur-2xl
        shadow-[0_0_140px_rgba(255,255,255,0.12)]
      "
      style={{
        transformStyle: "preserve-3d",
      }}
    >
      <Image
        src="/images/profile.jpg"
        alt="Profile"
        fill
        priority
        className="object-cover scale-[1.02]"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/32 via-black/10 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_28%_18%,rgba(255,255,255,0.2),transparent_34%)]" />

      <motion.div
        animate={{ x: ["-120%", "220%"] }}
        transition={{
          duration: 5.2,
          repeat: Infinity,
          repeatDelay: 1.8,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-[-45%]
          top-0
          h-full
          w-[42%]
          skew-x-[-18deg]
          bg-gradient-to-r
          from-transparent
          via-white/26
          to-transparent
          blur-2xl
          mix-blend-screen
          pointer-events-none
        "
      />

      <div className="absolute inset-0 ring-1 ring-white/10" />
      <div className="absolute inset-x-10 bottom-[-18px] h-12 rounded-full bg-white/18 blur-3xl opacity-60" />
    </div>
  );
}