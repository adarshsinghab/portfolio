"use client";

import { motion } from "framer-motion";

export default function StackPanel({
title,
description,
delay
}:{
title:string;
description:string;
delay:number;
}){

return(

<motion.div

initial={{
opacity:0,
y:150
}}

whileInView={{
opacity:1,
y:0
}}

viewport={{
once:true,
amount:.4
}}

transition={{
duration:1.3,
delay,
ease:[0.22,1,0.36,1]
}}

whileHover={{
scale:1.03,
y:-12
}}

className="
relative
overflow-hidden
rounded-[34px]
border
border-white/10
bg-white/[0.04]
backdrop-blur-3xl
p-8
min-h-[220px]
shadow-[0_0_80px_rgba(255,255,255,.05)]
"
>

<div
className="
absolute
inset-0
bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,.12),transparent_35%)]
"
/>

<h3
className="
relative
z-10
text-white
text-3xl
font-semibold
mb-4
"
>
{title}
</h3>

<p
className="
relative
z-10
text-white/60
leading-relaxed
"
>
{description}
</p>

</motion.div>

)

}