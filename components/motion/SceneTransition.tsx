"use client";

import { createContext, useContext } from "react";
import { useScroll, useTransform } from "framer-motion";

const SceneContext=createContext<any>(null);

export function SceneTransition({
children
}:{
children:React.ReactNode
}){

const {scrollYProgress}=useScroll();

const cardX=useTransform(
scrollYProgress,
[0,.18,.35],
[0,160,340]
);

const cardY=useTransform(
scrollYProgress,
[0,.35],
[0,140]
);

const cardScale=useTransform(
scrollYProgress,
[0,.35],
[1,.72]
);

const cardRotate=useTransform(
scrollYProgress,
[0,.35],
[0,8]
);

return(

<SceneContext.Provider
value={{
cardX,
cardY,
cardScale,
cardRotate
}}
>

{children}

</SceneContext.Provider>

)

}

export function useScene(){

return useContext(SceneContext);

}