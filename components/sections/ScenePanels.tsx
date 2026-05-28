"use client";

import StackPanel from "../ui/StackPanel";

export default function ScenePanels(){

return(

<section
className="
relative
min-h-[220vh]
bg-black
px-6
lg:px-20
"
>

<div
className="
sticky
top-0
h-screen
flex
items-center
"
>

<div
className="
max-w-[1600px]
mx-auto
w-full
grid
lg:grid-cols-[1fr_550px]
gap-20
"
>

<div>

<p
className="
uppercase
tracking-[0.4em]
text-white/40
mb-6
"
>

ABOUT

</p>

<h2
className="
text-white
leading-[0.86]
tracking-[-0.08em]
font-semibold
text-[clamp(4rem,9vw,10rem)]
"
>

CREATING
<br/>

DIGITAL
<br/>

EXPERIENCES

</h2>

</div>

<div
className="
space-y-6
"
>

<StackPanel
title="Design"
description="Immersive visual systems and premium interfaces."
delay={0}
/>

<StackPanel
title="Motion"
description="Cinematic interactions and smooth transitions."
delay={.2}
/>

<StackPanel
title="Development"
description="High-end experiences engineered for speed."
delay={.4}
/>

</div>

</div>

</div>

</section>

)
}