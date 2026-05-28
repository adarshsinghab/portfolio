"use client";

import {
motion,
useTransform,
MotionValue
} from "framer-motion";

import Image from "next/image";

import {
useScene
} from "@/components/motion/ScrollTransition";

const aboutCards = [

{
title:"Experience",
value:"03+ Years",
description:
"Building premium products and interfaces with modern frontend systems, motion design, and creative engineering.",
},

{
title:"Projects",
value:"20+",
description:
"End-to-end products and visual systems crafted with deep attention to interaction and detail.",
},

{
title:"Skills",
value:"React • Motion • 3D",
description:
"Creating immersive web experiences with cutting-edge design systems and cinematic interactions.",
},

{
title:"Interests",
value:"Design + Code",
description:
"Photography, travel, open-source contribution, creative coding, and pushing the boundaries of the web.",
},

];

export default function About(){

const { progress } = useScene();

/* slower cinematic reveal */

const aboutOpacity =
useTransform(
progress,
[0.52,0.62],
[0,1]
);

const aboutY =
useTransform(
progress,
[0.52,0.62],
[120,0]
);

return(

<div className="sticky top-0 h-screen overflow-hidden">

{/* cinematic universe continuation */}

<div
className="
absolute
inset-0

bg-[radial-gradient(ellipse_at_50%_50%,rgba(10,10,20,.95),black_75%)]
"
/>

{/* ambient glow */}

<div
className="
absolute
top-[10%]
left-[15%]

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
bottom-[5%]
right-[10%]

w-[450px]
h-[450px]

rounded-full
bg-purple-500/10

blur-[160px]
"
/>

<motion.div

style={{
opacity:aboutOpacity,
y:aboutY
}}

className="
relative
z-10
h-full
w-full
"

>

<div
className="
max-w-[1600px]
mx-auto

h-full

px-6
lg:px-20

flex
items-center
"
>

<div
className="
w-full

grid
grid-cols-1
lg:grid-cols-[1fr_400px]

gap-20
lg:gap-28

items-center
"
>

{/* LEFT */}

<div className="relative">

<motion.div

style={{
opacity:aboutOpacity
}}

className="mb-14"
>

<p
className="
uppercase
tracking-[0.55em]
text-white/35
text-[11px]
font-medium
mb-5
"
>

About

</p>

<h2
className="
text-white
font-bold

leading-[0.82]
tracking-[-0.08em]

text-[clamp(3rem,6vw,6rem)]
"
>

CREATING
<br/>
CINEMATIC
<br/>
EXPERIENCES

</h2>

</motion.div>

{/* 3D STACK */}

<div className="relative h-[520px]">

{

aboutCards.map((card,index)=>(

<StackCard
key={card.title}
card={card}
index={index}
progress={progress}
/>

))

}

</div>

</div>

{/* RIGHT PINNED CARD */}

<div className="hidden lg:flex justify-center items-center">

<motion.div

style={{

scale:useTransform(
progress,
[0.55,0.9],
[0.92,1]
),

rotateY:useTransform(
progress,
[0.55,0.9],
[-12,0]
)

}}

className="
relative

h-[500px]
w-[350px]

overflow-hidden
rounded-[40px]

border
border-white/[0.08]

shadow-[0_50px_140px_rgba(0,0,0,.8)]
"

>

<Image
src="/images/profile.jpg"
alt="Adarsh Singh"
fill
className="object-cover object-center"
/>

<div
className="
absolute
inset-0

bg-[linear-gradient(to_bottom,transparent_25%,rgba(0,0,0,.82))]
"
/>

<motion.div

animate={{
x:["-150%","280%"]
}}

transition={{
duration:5,
repeat:Infinity,
repeatDelay:3,
ease:"easeInOut"
}}

className="
absolute
top-0
left-0

h-full
w-[30%]

skew-x-[-25deg]

bg-gradient-to-r
from-transparent
via-white/15
to-transparent

blur-[18px]
"
/>

<div className="absolute bottom-8 left-8 right-8">

<p
className="
uppercase
tracking-[0.5em]
text-white/40
text-[10px]
mb-2
"
>

Creative Developer

</p>

<h3
className="
text-white
font-bold
text-2xl

tracking-tight
leading-tight
"
>

ADARSH
<br/>
SINGH

</h3>

</div>

</motion.div>

</div>

</div>

</div>

</motion.div>

</div>

)

}

function StackCard({
card,
index,
progress,
}:{
card:(typeof aboutCards)[0];
index:number;
progress:MotionValue<number>;
}){

/* cinematic stagger */

const start =
0.58 + (index * 0.06);

const end =
start + 0.14;

const opacity =
useTransform(
progress,
[start,end],
[0,1]
);

const y =
useTransform(
progress,
[start,end],
[180,index * 26]
);

const scale =
useTransform(
progress,
[start,end],
[0.86,1]
);

const rotateX =
useTransform(
progress,
[start,end],
[18,0]
);

return(

<motion.div

style={{

opacity,
y,
scale,
rotateX,

zIndex:20-index

}}

className="
absolute
left-0
right-0

overflow-hidden
rounded-[30px]

border
border-white/[0.08]

bg-white/[0.03]
backdrop-blur-2xl

p-8

shadow-[0_30px_90px_rgba(0,0,0,.45)]

will-change-transform
"

>

{/* glow */}

<div
className="
absolute
inset-0

bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,.08),transparent_40%)]

pointer-events-none
"
/>

<p
className="
uppercase
tracking-[0.4em]
text-white/35
text-[10px]

mb-4

relative
z-10
"
>

{card.title}

</p>

<h3
className="
text-2xl
md:text-3xl

font-bold
text-white

mb-3

relative
z-10

tracking-tight
"
>

{card.value}

</h3>

<p
className="
text-white/50
text-sm

leading-relaxed

relative
z-10

max-w-[92%]
"
>

{card.description}

</p>

</motion.div>

)

}