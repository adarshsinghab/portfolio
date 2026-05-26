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
  "Xin chào"
];

const HOLD = 520;

export default function IntroLoader({
  onComplete
}:{
  onComplete:()=>void
}) {

const [index,setIndex]=useState(0);
const [openDoor,setOpenDoor]=useState(false);

const once=useRef(false);

useEffect(()=>{

const last=index===greetings.length-1;

const timer=setTimeout(()=>{

if(last){

setTimeout(()=>{

setOpenDoor(true);

setTimeout(()=>{

if(!once.current){

once.current=true;
onComplete();

}

},1900)

},700)

}else{

setIndex(prev=>prev+1)

}

},HOLD)

return ()=>clearTimeout(timer)

},[index,onComplete])

return(

<div
className="
fixed
inset-0
overflow-hidden
z-[9999]
"
style={{
perspective:"3000px"
}}
>

{/* black cover only before opening */}
{!openDoor && (

<div className="absolute inset-0 bg-black z-10"/>

)}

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
z-50
left-1/2
top-1/2
-translate-x-1/2
-translate-y-1/2
text-white
font-semibold
text-5xl
md:text-7xl
lg:text-8xl
"
>

{greetings[index]}

</motion.h1>

)}

</AnimatePresence>

{openDoor && (

<>

{/* center light leak */}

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
w-[450px]
bg-white/20
blur-[140px]
z-20
"
/>

{/* left glass door */}

<motion.div
initial={{
rotateY:0
}}
animate={{
rotateY:-110
}}
transition={{
duration:2,
ease:[0.76,0,0.24,1]
}}
style={{
transformOrigin:"left center",
transformStyle:"preserve-3d"
}}
className="
absolute
left-0
top-0
h-full
w-1/2
z-30

backdrop-blur-xl
bg-white/[0.04]

border-r
border-white/10

shadow-[40px_0_100px_rgba(255,255,255,0.08)]

"
>

<div
className="
absolute
inset-0
bg-gradient-to-r
from-white/5
to-transparent
"
/>

</motion.div>

{/* right glass door */}

<motion.div
initial={{
rotateY:0
}}
animate={{
rotateY:110
}}
transition={{
duration:2,
ease:[0.76,0,0.24,1]
}}
style={{
transformOrigin:"right center",
transformStyle:"preserve-3d"
}}
className="
absolute
right-0
top-0
h-full
w-1/2
z-30

backdrop-blur-xl
bg-white/[0.04]

border-l
border-white/10

shadow-[-40px_0_100px_rgba(255,255,255,0.08)]
"
>

<div
className="
absolute
inset-0
bg-gradient-to-l
from-white/5
to-transparent
"
/>

</motion.div>

</>

)}

</div>

)

}