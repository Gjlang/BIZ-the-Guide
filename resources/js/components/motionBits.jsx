import {motion} from 'motion/react';
export const ease=[0.22,1,0.36,1];
export const stagger=(d=.08,delay=.3)=>({hidden:{},show:{transition:{staggerChildren:d,delayChildren:delay}}});
export const up={hidden:{opacity:0,y:20},show:{opacity:1,y:0,transition:{duration:.6,ease}}};
export const Up=({as='div',...p})=>{const C=motion[as];return <C variants={up} {...p}/>};
export const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches;
