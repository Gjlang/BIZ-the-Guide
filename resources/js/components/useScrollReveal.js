import {useEffect} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {reduced} from './motionBits';
gsap.registerPlugin(ScrollTrigger);
// Fades elements marked data-reveal up as they enter the viewport
export default function useScrollReveal(ref,deps=[]){
  useEffect(()=>{
    if(reduced()||!ref.current)return;
    const ctx=gsap.context(()=>{
      gsap.utils.toArray('[data-reveal]').forEach(el=>gsap.fromTo(el,{opacity:0,y:30},{opacity:1,y:0,duration:.8,ease:'brand',scrollTrigger:{trigger:el,start:'top 90%',once:true}}));
    },ref);
    return()=>ctx.revert();
  },deps);
}
