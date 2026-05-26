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
delay:.4,
duration:1
}}

className="
absolute
bottom-10
left-1/2
-translate-x-1/2
flex
flex-col
items-center
gap-2
text-white/55
"

>

<p
className="
uppercase
tracking-[0.25em]
text-sm
"
>

Scroll to explore

</p>

<motion.div

animate={{
y:[0,8,0]
}}

transition={{
repeat:Infinity,
duration:2,
ease:"easeInOut"
}}

>

<ChevronDown
size={18}
/>

</motion.div>

</motion.div>

)

}