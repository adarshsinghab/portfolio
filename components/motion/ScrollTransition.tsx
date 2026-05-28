"use client";

import {
  createContext,
  useContext,
  useRef,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  useScroll,
  useTransform,
  MotionValue,
  useMotionValue,
} from "framer-motion";

export type SceneType = {
  progress: MotionValue<number>;

  cardX: MotionValue<number>;
  cardScale: MotionValue<number>;
  cardRotateY: MotionValue<number>;

  introFadeOutOpacity: MotionValue<number>;
  introFadeOutY: MotionValue<number>;

  mounted: boolean;
};

const SceneContext =
createContext<SceneType | null>(null);

export function ScrollTransition({
children,
}:{
children:ReactNode
}) {

const containerRef =
useRef<HTMLDivElement>(null);

/* hydration-safe mount */

const [mounted,setMounted] =
useState(false);

useEffect(()=>{

setMounted(true);

},[]);

const { scrollYProgress } =
useScroll({

target: containerRef,
offset: ["start start","end end"],

});

/* SSR-safe fallback */

const staticProgress =
useMotionValue(0);

const progress =
mounted
? scrollYProgress
: staticProgress;


/* ───────────────────────────── */
/* CARD MOTION */
/* ───────────────────────────── */

const cardX =
useTransform(
progress,

[0,0.18,0.45,0.75,1],

[
0,
0,
120,
260,
320
]

);

const cardScale =
useTransform(
progress,

[0,0.45,0.75,1],

[
1,
1,
0.9,
0.84
]

);

const cardRotateY =
useTransform(
progress,

[0,0.18,0.35,0.55,0.75,1],

[
0,
0,
80,
180,
360,
360
]

);


/* ───────────────────────────── */
/* HERO EXIT */
/* ───────────────────────────── */

const introFadeOutOpacity =
useTransform(
progress,

[0,0.58,0.82],

[
1,
1,
0
]

);

const introFadeOutY =
useTransform(
progress,

[0,0.7,1],

[
0,
0,
-100
]

);

return(

<div
ref={containerRef}
className="
relative
min-h-[400vh]
"
>

<SceneContext.Provider
value={{

progress,

cardX,
cardScale,
cardRotateY,

introFadeOutOpacity,
introFadeOutY,

mounted,

}}
>

{children}

</SceneContext.Provider>

</div>

);

}

export function useScene(){

const context =
useContext(SceneContext);

if(!context){

throw new Error(
"useScene must be used inside ScrollTransition"
);

}

return context;

}