"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const greetings = [
    "Hello",
  "Hola",
  "Namaste",
  "Bonjour",
  "Ciao",
  "Привет",
  "こんにちは",
  "안녕하세요",
  "ꯍꯦꯜꯂꯣ",
  "Jai Shree Ram",
  "Olá",
  "Merhaba",
  "Xin chào",
];

type Props = {
  onComplete: () => void;
};

const HOLD_TIME = 520;

export default function IntroLoader({
  onComplete,
}: Props) {
  const [index, setIndex] = useState(0);
  const [openDoor, setOpenDoor] = useState(false);

  const completedRef = useRef(false);

  useEffect(() => {
    const isLast = index === greetings.length - 1;

    const timer = setTimeout(() => {
      if (isLast) {
        setTimeout(() => {
          setOpenDoor(true);

          setTimeout(() => {
            if (!completedRef.current) {
              completedRef.current = true;
              onComplete();
            }
          }, 1400);
        }, 700);
      } else {
        setIndex((prev) => prev + 1);
      }
    }, HOLD_TIME);

    return () => clearTimeout(timer);
  }, [index,onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-black overflow-hidden">

      <AnimatePresence mode="wait">
        {!openDoor && (
          <motion.h1
            key={index}
            initial={{
              opacity:0,
              y:15
            }}
            animate={{
              opacity:1,
              y:0
            }}
            exit={{
              opacity:0,
              y:-15
            }}
            transition={{
              duration:.25
            }}
            className="
              absolute
              left-1/2
              top-1/2
              -translate-x-1/2
              -translate-y-1/2
              text-white
              text-5xl
              md:text-7xl
              lg:text-8xl
              font-semibold
            "
          >
            {greetings[index]}
          </motion.h1>
        )}
      </AnimatePresence>

      {openDoor && (
        <>
          <motion.div
            initial={{
              x:0
            }}
            animate={{
              x:"-100%"
            }}
            transition={{
              duration:1.5,
              ease:[0.76,0,0.24,1]
            }}
            className="
            absolute
            left-0
            top-0
            w-1/2
            h-full
            bg-[#050505]
            border-r
            border-white/5
          "
          />

          <motion.div
            initial={{
              x:0
            }}
            animate={{
              x:"100%"
            }}
            transition={{
              duration:1.5,
              ease:[0.76,0,0.24,1]
            }}
            className="
            absolute
            right-0
            top-0
            w-1/2
            h-full
            bg-[#050505]
            border-l
            border-white/5
          "
          />

          <motion.div
            initial={{
              opacity:0
            }}
            animate={{
              opacity:1
            }}
            transition={{
              duration:1
            }}
            className="
            absolute
            left-1/2
            top-0
            -translate-x-1/2
            h-full
            w-[2px]
            bg-white/30
            blur-sm
          "
          />
        </>
      )}

    </div>
  );
}