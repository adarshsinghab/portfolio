"use client";

import Image from "next/image";

import {
motion,
useSpring,
useTransform,
} from "framer-motion";

import {
useEffect,
useState
} from "react";

import {
useScene
} from "@/components/motion/ScrollTransition";

export default function FloatingCard({
isGateOpen,
}:{
isGateOpen:boolean
}) {

const {
cardX,
cardScale,
cardRotateY,
} = useScene();

/* hydration-safe */

const [mounted,setMounted] =
useState(false);

useEffect(()=>{

setMounted(true);

},[]);

const smoothX =
useSpring(cardX,{
stiffness:70,
damping:18,
mass:1.2
});

const smoothScale =
useSpring(cardScale,{
stiffness:70,
damping:18,
mass:1.2
});

const smoothRotateY =
useSpring(cardRotateY,{
stiffness:55,
damping:16,
mass:1.4
});

const dynamicShadow =
useTransform(
smoothRotateY,
[-180,0,180],
[
"0 80px 180px rgba(0,0,0,.9)",
"0 40px 120px rgba(0,0,0,.75)",
"0 80px 180px rgba(0,0,0,.9)"
]
);

const safeX =
mounted ? smoothX : 0;

const safeScale =
mounted ? smoothScale : 1;

const safeRotateY =
mounted ? smoothRotateY : 0;

return(

<motion.div

style={{

x:safeX,
scale:safeScale,
rotateY:safeRotateY,

transformStyle:"preserve-3d",
perspective:2200,

}}

className="
relative

h-[520px]
w-[340px]

md:h-[580px]
md:w-[390px]

will-change-transform
"

>

{/* HERO ENTRANCE */}

<motion.div

initial={{

opacity:0,

scale:.25,

rotateY:-2160,
rotateX:35,

y:500,

filter:"blur(40px)"

}}

animate={

isGateOpen
? {

opacity:1,

scale:1,

rotateY:0,
rotateX:0,

y:0,

filter:"blur(0px)"

}
: {}

}

transition={{

duration:2.6,

ease:[0.22,1,0.36,1]

}}

className="
relative
h-full
w-full
"

>

{/* MAIN CARD */}

<motion.div

style={{
boxShadow:dynamicShadow
}}

whileHover={{

rotateX:4,
rotateY:-8,

scale:1.02

}}

transition={{
type:"spring",
stiffness:120,
damping:16
}}

className="
relative

h-full
w-full

overflow-hidden
rounded-[44px]

border
border-white/[0.08]

bg-black/35
backdrop-blur-[30px]
"

>

{/* cinematic ambient glow */}

<div
className="
absolute
left-1/2
top-1/2

w-[150%]
h-[150%]

-translate-x-1/2
-translate-y-1/2

rounded-full

bg-white/[0.05]

blur-[170px]
"
/>

{/* profile image */}

<Image
src="/images/profile.jpg"
alt="Adarsh Singh"
fill
priority

className="
object-cover
object-center
scale-[1.04]
"
/>

{/* cinematic gradients */}

<div
className="
absolute
inset-0

bg-[linear-gradient(to_bottom,transparent_20%,rgba(0,0,0,.82))]
"
/>

<div
className="
absolute
inset-0

bg-[radial-gradient(circle_at_top,rgba(255,255,255,.14),transparent_35%)]
"
/>

{/* holographic sweep */}

<motion.div

animate={{
x:["-180%","320%"]
}}

transition={{

duration:4.5,
repeat:Infinity,
repeatDelay:1.5,
ease:"easeInOut"

}}

className="
absolute
top-0
left-0

h-full
w-[32%]

skew-x-[-25deg]

bg-gradient-to-r
from-transparent
via-white/25
to-transparent

blur-[22px]
"
/>

{/* edge ring */}

<div
className="
absolute
inset-0

rounded-[44px]

ring-1
ring-white/[0.06]
"
/>

{/* bottom content */}

<div
className="
absolute
bottom-8
left-8
right-8
"

>

<p
className="
uppercase
tracking-[0.55em]

text-white/40
text-[10px]

mb-3
"
>

Creative Developer

</p>

<h2
className="
text-white

font-black

text-[2.2rem]
md:text-[2.6rem]

tracking-[-0.08em]
leading-[0.88]
"
>

ADARSH
<br/>
SINGH

</h2>

</div>

</motion.div>

</motion.div>

</motion.div>

);

}