"use client";

import { motion } from "framer-motion";

export default function HeroLeft() {
  return (
    <motion.div
      initial={{
        opacity:0,
        x:-100
      }}
      animate={{
        opacity:1,
        x:0
      }}
      transition={{
        duration:1.4,
        ease:[0.22,1,0.36,1],
        delay:.2
      }}
      className="space-y-5 max-w-[560px]"
    >

      <motion.p
        initial={{
          opacity:0,
          y:20
        }}
        animate={{
          opacity:1,
          y:0
        }}
        transition={{
          delay:.4,
          duration:1
        }}
        className="
        uppercase
        tracking-[0.4em]
        text-white/55
        text-[11px]
        md:text-sm
        "
      >
        Creative Developer + UI Designer
      </motion.p>

      <motion.h1
        initial={{
          opacity:0,
          y:100
        }}
        animate={{
          opacity:1,
          y:0
        }}
        transition={{
          delay:.5,
          duration:1.6,
          ease:[0.22,1,0.36,1]
        }}
        className="
        text-white
        font-semibold
        leading-[0.86]
        tracking-[-0.08em]
        text-[clamp(3.6rem,9vw,8.6rem)]
        "
      >
        ADARSH
        <br/>
        SINGH
      </motion.h1>

    </motion.div>
  );
}