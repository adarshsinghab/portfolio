"use client";

import { motion } from "framer-motion";

export default function GlassInfoCard({
title,
value,
description,
delay
}:{
title:string
value:string
description:string
delay:number
}){

return(

<motion.div

initial={{
opacity:0,
y:80
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true
}}

transition={{
duration:1,
delay,
ease:[0.22,1,0.36,1]
}}

whileHover={{
y:-8,
scale:1.02
}}

className="
relative
overflow-hidden
rounded-[30px]
border
border-white/10
bg-white/[0.03]
backdrop-blur-2xl
p-8
shadow-[0_0_60px_rgba(255,255,255,.08)]
"
>

<div
className="
absolute
inset-0
bg-gradient-to-br
from-white/[0.08]
to-transparent
"
/>

<p
className="
uppercase
tracking-[0.3em]
text-white/40
text-xs
mb-5
"
>

{title}

</p>

<h3
className="
text-white
text-4xl
font-semibold
mb-5
"
>

{value}

</h3>

<p
className="
text-white/70
leading-relaxed
"
>

{description}

</p>

</motion.div>

)

}