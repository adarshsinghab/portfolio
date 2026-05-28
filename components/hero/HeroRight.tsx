"use client";

const tags = [
"UI/UX",
"Motion",
"React",
"Creative",
];

export default function HeroRight(){

return(

<div
className="
space-y-10

max-w-[400px]
"
>

<p
className="
text-white/64

leading-[1.9]
text-[17px]
"
>

Building immersive products with interaction systems, cinematic motion and premium digital experiences.

</p>

<div
className="
flex
flex-wrap
gap-3
"
>

{

tags.map((item)=>(

<div

key={item}

className="
px-4
py-2

rounded-full

border
border-white/[0.08]

bg-white/[0.04]

backdrop-blur-xl

text-[10px]

uppercase
tracking-[0.32em]

text-white/55
"

>

{item}

</div>

))

}

</div>

</div>

)

}