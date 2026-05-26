"use client";

import { useEffect, useState } from "react";
import FloatingCard from "./FloatingCard";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";
import ScrollIndicator from "./ScrollIndicator";
import ColorBends from "@/components/effects/ColorBends";
import { ScrollTransition } from "@/components/motion/ScrollTransition";

export default function Hero() {

  const [showSideContent, setShowSideContent] = useState(false);

  useEffect(() => {

    const timer = setTimeout(() => {

      setShowSideContent(true);

    }, 8000);

    return () => clearTimeout(timer);

  }, []);

  return (

    <section
      className="
      relative
      min-h-screen
      overflow-hidden
      bg-black
      "
    >

      {/* ReactBits Color Bends Background */}

      <div
        className="
        absolute
        inset-0
        z-0
        opacity-90
        "
      >

        <ColorBends
          rotation={42}
          autoRotate={3}
          frequency={1.1}
          parallax={1.2}
          mouseInfluence={1.65}
          iterations={2}
          noise={0}
          bandWidth={4}
          speed={0.26}
        />

      </div>

      {/* cinematic dark overlay */}

      <div
        className="
        absolute
        inset-0
        z-[1]

        bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,.10),transparent_28%),linear-gradient(to_bottom,rgba(0,0,0,.12),rgba(0,0,0,.55)_50%,rgba(0,0,0,.96))]
        "
      />

      {/* subtle top spotlight */}

      <div
        className="
        absolute
        top-0
        left-1/2
        -translate-x-1/2
        h-[40vh]
        w-[70vw]
        z-[2]

        bg-white/[0.06]
        blur-[160px]
        rounded-full
        "
      />

      {/* Hero Content */}

      <div
        className="
        relative
        z-20
        min-h-screen
        max-w-[1600px]
        mx-auto
        grid
        grid-cols-1
        lg:grid-cols-[1fr_auto_1fr]
        items-center
        gap-10
        px-6
        lg:px-20
        "
      >

        <div>
          {showSideContent && <HeroLeft />}
        </div>

        <div className="flex justify-center">

          <ScrollTransition>
            <FloatingCard />
          </ScrollTransition>

        </div>

        <div>
          {showSideContent && <HeroRight />}
        </div>

      </div>

      <ScrollIndicator
        visible={showSideContent}
      />

    </section>

  );

}