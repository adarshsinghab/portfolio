"use client";

import GlassInfoCard from "../ui/GlassInfoCard";

export default function About(){

return(

<section
className="
relative
min-h-[250vh]
bg-black
px-6
lg:px-20
"
>

<div
className="
sticky
top-0
min-h-screen
flex
items-center
"
>

<div
className="
max-w-[1600px]
mx-auto
grid
lg:grid-cols-[1fr_600px]
gap-20
w-full
"
>

<div>

<p
className="
uppercase
tracking-[0.35em]
text-white/40
mb-6
"
>

About

</p>

<h2
className="
text-white
leading-[0.88]
tracking-[-0.08em]
font-semibold
text-[clamp(3rem,8vw,8rem)]
"
>

CREATING
<br/>

DIGITAL
<br/>

EXPERIENCES
<br/>

THROUGH
<br/>

MOTION

</h2>

</div>

<div className="space-y-8">

<GlassInfoCard
title="Experience"
value="03+"
description="Building immersive interfaces with motion-first thinking."
/>

<GlassInfoCard
title="Projects"
value="20+"
description="Crafting products across branding, UI and interaction."
/>

<GlassInfoCard
title="Philosophy"
value="Design × Motion"
description="Simple visuals with strong emotional interaction."
/>

</div>

</div>

</div>

</section>

)

}