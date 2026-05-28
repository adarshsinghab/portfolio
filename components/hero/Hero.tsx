"use client";

import { motion } from "framer-motion";

import FloatingCard from "./FloatingCard";
import HeroLeft from "./HeroLeft";
import HeroRight from "./HeroRight";

import { useScene } from "@/components/motion/ScrollTransition";

const stars = Array.from({ length: 55 }, (_, i) => ({
  id: i,
  left: `${(i * 17.2) % 100}%`,
  top: `${(i * 13.4) % 100}%`,
  duration: 4 + (i % 4),
  delay: (i % 5) * 0.5,
}));

export default function Hero({
isGateOpen,
}:{
isGateOpen:boolean
}) {

const {
introFadeOutOpacity,
introFadeOutY
} = useScene();

return(

<div
className="
sticky
top-0
h-screen
overflow-hidden

flex
items-center
justify-center
"
>

{/* cinematic background */}

<div
className="
absolute
inset-0

bg-[radial-gradient(circle_at_center,#101018_0%,#050505_65%,black_100%)]
"
/>

{/* stars */}

<div className="absolute inset-0">

{

stars.map((star)=>(

<motion.div

key={star.id}

animate={{
opacity:[0.08,0.55,0.08]
}}

transition={{
duration:star.duration,
repeat:Infinity,
delay:star.delay,
ease:"easeInOut"
}}

className="
absolute
w-[1px]
h-[1px]

rounded-full
bg-white
"

style={{
left:star.left,
top:star.top,
boxShadow:"0 0 6px rgba(255,255,255,.35)"
}}

/>

))

}

</div>

{/* ambient lights */}

<div
className="
absolute
top-[8%]
left-[8%]

w-[500px]
h-[500px]

rounded-full

bg-blue-500/10

blur-[180px]
"
/>

<div
className="
absolute
bottom-[0%]
right-[6%]

w-[420px]
h-[420px]

rounded-full

bg-purple-500/10

blur-[170px]
"
/>

{/* MAIN HERO */}

<motion.div

style={{
opacity:introFadeOutOpacity,
y:introFadeOutY
}}

className="
relative
z-20

w-full
max-w-[1600px]

mx-auto

px-6
lg:px-20

h-screen

flex
items-center
"

>

<div
className="
w-full

grid
grid-cols-1
lg:grid-cols-[1fr_auto_1fr]

items-center

gap-8
lg:gap-12
"
>

{/* LEFT */}

<motion.div

initial={{
opacity:0,
x:-140,
filter:"blur(18px)"
}}

animate={
isGateOpen
? {
opacity:1,
x:0,
filter:"blur(0px)"
}
: {}
}

transition={{
duration:1.6,
delay:1.2,
ease:[0.22,1,0.36,1]
}}

className="
hidden
lg:flex

justify-end
pr-2
"
>

<HeroLeft />

</motion.div>

{/* CENTER */}

<div
className="
relative
z-30

flex
justify-center
"
>

<FloatingCard
isGateOpen={isGateOpen}
/>

</div>

{/* RIGHT */}

<motion.div

initial={{
opacity:0,
x:140,
filter:"blur(18px)"
}}

animate={
isGateOpen
? {
opacity:1,
x:0,
filter:"blur(0px)"
}
: {}
}

transition={{
duration:1.6,
delay:1.35,
ease:[0.22,1,0.36,1]
}}

className="
hidden
lg:flex

justify-start
pl-2
"
>

<HeroRight />

</motion.div>

</div>

</motion.div>

{/* scroll indicator */}

<motion.div

initial={{
opacity:0
}}

animate={
isGateOpen
? {
opacity:1
}
: {
opacity:0
}
}

transition={{
duration:1,
delay:2.8
}}

style={{
opacity:introFadeOutOpacity
}}

className="
absolute
bottom-9
left-1/2

-translate-x-1/2

flex
flex-col
items-center
gap-3

z-30
"
>

<span
className="
text-white/22

text-[10px]

uppercase
tracking-[0.42em]
"
>

Scroll

</span>

<motion.div

animate={{
y:[0,8,0]
}}

transition={{
duration:1.5,
repeat:Infinity,
ease:"easeInOut"
}}

className="
w-[1px]
h-8

bg-gradient-to-b
from-white/30
to-transparent
"
/>

</motion.div>

</div>

)

}