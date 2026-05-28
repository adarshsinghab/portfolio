"use client";

import { useState } from "react";

import Navbar from "@/components/layout/Navbar";
import Dock from "@/components/layout/Dock";
import Cursor from "@/components/ui/Cursor";
import ColorBends from "@/components/effects/ColorBends";
import LightRays from "@/components/effects/LightRays";

import { ScrollTransition } from "@/components/motion/ScrollTransition";
import Hero from "@/components/hero/Hero";
import About from "@/components/sections/About";
import IntroLoader from "@/components/loader/IntroLoader";

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);
  const [isGateOpen, setIsGateOpen] = useState(false);

  return (
    <main className="min-h-screen bg-black text-white selection:bg-white/30 selection:text-white cursor-none">
      <Cursor />

      {!showLoader && (
        <>
          <Navbar />
          <Dock />
          <ColorBends />
          <LightRays />
        </>
      )}

      <ScrollTransition>
        <div className="min-h-[800vh]" id="home">
          <Hero isGateOpen={isGateOpen} />
          <div id="about">
            <About />
          </div>
        </div>
      </ScrollTransition>

      {showLoader && (
        <IntroLoader 
          onComplete={() => setShowLoader(false)} 
          onGateOpen={() => setIsGateOpen(true)}
        />
      )}
    </main>
  );
}