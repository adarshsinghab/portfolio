"use client";

import { motion,useScroll,useTransform } from "framer-motion";

export default function SceneCamera({
children
}:{
children:React.ReactNode
}){

const {scrollYProgress}=useScroll();

const scale=useTransform(
scrollYProgress,
[0,.25,.5],
[1,1.06,1.12]
);

const y=useTransform(
scrollYProgress,
[0,.5],
[0,-80]
);

return(

<motion.div

style={{
scale,
y
}}

className="w-full h-full"

>

{children}

</motion.div>

)

}