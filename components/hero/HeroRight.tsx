"use client";

import { motion } from "framer-motion";

export default function HeroRight() {

return(

<motion.div
initial={{
opacity:0,
x:80
}}
animate={{
opacity:1,
x:0
}}
transition={{
duration:1.5,
delay:.7,
ease:[0.22,1,0.36,1]
}}
className="
space-y-6
lg:text-right
max-w-[430px]
lg:ml-auto
"
>

<motion.p
initial={{
opacity:0,
y:30
}}
animate={{
opacity:1,
y:0
}}
transition={{
delay:.9,
duration:1
}}
className="
text-white/80
leading-relaxed
text-base
md:text-lg
"
>

Building cinematic digital experiences with modern interaction and immersive design.

</motion.p>

<motion.p
initial={{
opacity:0
}}
animate={{
opacity:1
}}
transition={{
delay:1.2
}}
className="
uppercase
tracking-[0.3em]
text-white/40
text-sm
"
>

UI / MOTION / DEVELOPMENT

</motion.p>

</motion.div>

)

}