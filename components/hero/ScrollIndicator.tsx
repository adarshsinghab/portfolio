"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ScrollIndicator({
visible
}:{
visible:boolean
}){

if(!visible)return null;

return(

<motion.div

initial={{
opacity:0,
y:30
}}

animate={{
opacity:1,
y:0
}}

transition={{
delay:1
}}

className="
absolute
bottom-8
left-1/2
-translate-x-1/2
z-50

flex
flex-col
items-center
gap-4
"
>

<p
className="
uppercase
tracking-[0.5em]
text-[10px]
text-white/30
"
>

Scroll To Explore

</p>

<motion.div

animate={{

y:[0,10,0],
scale:[1,1.08,1]

}}

transition={{

duration:2,
repeat:Infinity,
ease:"easeInOut"

}}

className="
relative

w-12
h-12

rounded-full

border
border-white/[0.08]

bg-white/[0.03]

backdrop-blur-xl

flex
items-center
justify-center
"
>

<div
className="
absolute
inset-0
rounded-full
bg-white/[0.02]
blur-lg
"
/>

<ChevronDown
size={16}
className="text-white/60"
/>

</motion.div>

</motion.div>

)

}