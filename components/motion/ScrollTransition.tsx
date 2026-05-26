"use client";

import {
  createContext,
  useContext,
  ReactNode,
} from "react";

import {
  useScroll,
  useTransform,
  MotionValue
} from "framer-motion";

type ScrollContextType={
x:MotionValue<number>;
y:MotionValue<number>;
scale:MotionValue<number>;
rotate:MotionValue<number>;
};

const ScrollContext=createContext<ScrollContextType | null>(null);

export function ScrollTransition({
children
}:{
children:ReactNode
}){

const {scrollYProgress}=useScroll();

const x=useTransform(
scrollYProgress,
[0,.25],
[0,420]
);

const y=useTransform(
scrollYProgress,
[0,.25],
[0,160]
);

const scale=useTransform(
scrollYProgress,
[0,.25],
[1,.72]
);

const rotate=useTransform(
scrollYProgress,
[0,.25],
[0,8]
);

return(

<ScrollContext.Provider
value={{
x,
y,
scale,
rotate
}}
>

{children}

</ScrollContext.Provider>

)

}

export function useScrollTransition(){

const context=useContext(
ScrollContext
);

if(!context){

throw new Error(
"useScrollTransition must be used inside provider"
);

}

return context;

}