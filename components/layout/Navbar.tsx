"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import Magnetic from "../ui/Magnetic";
import { NAV_LINKS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState("Home");

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 inset-x-0 h-24 z-[100] flex items-center justify-between px-6 lg:px-20 pointer-events-none"
    >
      <div className="pointer-events-auto">
        <Magnetic>
          <a
            href="#home"
            className="text-white font-bold text-xl tracking-tighter mix-blend-difference"
            data-cursor="view"
          >
            ADARSH.
          </a>
        </Magnetic>
      </div>

      <div className="hidden md:flex items-center gap-2 pointer-events-auto bg-black/20 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
        {NAV_LINKS.map((link) => (
          <Magnetic key={link.title}>
            <a
              href={link.href}
              onClick={() => setActive(link.title)}
              className={cn(
                "relative px-4 py-2 text-sm font-medium transition-colors",
                active === link.title ? "text-white" : "text-white/60 hover:text-white"
              )}
            >
              {active === link.title && (
                <motion.div
                  layoutId="nav-pill"
                  className="absolute inset-0 bg-white/10 rounded-full"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{link.title}</span>
            </a>
          </Magnetic>
        ))}
      </div>

      <div className="pointer-events-auto">
        <Magnetic>
          <a
            href="mailto:hello@example.com"
            className="bg-white text-black px-6 py-3 rounded-full text-sm font-semibold tracking-wide hover:scale-105 transition-transform"
          >
            LET'S TALK
          </a>
        </Magnetic>
      </div>
    </motion.nav>
  );
}
