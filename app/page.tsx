"use client";

import { useState } from "react";

import Hero from "@/components/hero/Hero";
import IntroLoader from "@/components/loader/IntroLoader";
import About from "@/components/sections/About";

export default function Home() {
  const [showLoader, setShowLoader] = useState(true);

  return (
    <main className="min-h-screen overflow-hidden bg-black">

      {/* Hero Section */}
      <Hero />

      {/* About / Identity Section */}
      <About />

      {/* Existing Loader Logic (UNCHANGED) */}
      {showLoader && (
        <div className="fixed inset-0 z-[9999]">
          <IntroLoader
            onRevealHero={() => {}}
            onComplete={() => setShowLoader(false)}
          />
        </div>
      )}

    </main>
  );
}