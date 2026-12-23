import {createRoot} from 'react-dom/client';import {createInertiaApp} from '@inertiajs/react';import {MotionConfig} from 'motion/react';
import Lenis from 'lenis';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger';import {CustomEase} from 'gsap/CustomEase';
import {ease} from './components/motionBits';
import AppLayout from './Layouts/AppLayout';import AuthLayout from './Layouts/AuthLayout';import {reduced} from './components/motionBits';
gsap.registerPlugin(ScrollTrigger,CustomEase);
CustomEase.create('brand','0.22,1,0.36,1'); // brand easing for every GSAP tween

if(!reduced()){ // smooth scroll, in sync with GSAP ScrollTrigger
  const lenis=new Lenis({lerp:.1});lenis.on('scroll',ScrollTrigger.update);
  gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);
}
if('serviceWorker' in navigator&&import.meta.env.PROD)addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'));

createInertiaApp({
  title:t=>t?`${t} | Bizz The Guide`:'Bizz The Guide',
  resolve:async name=>{
    const pages=import.meta.glob('./Pages/**/*.jsx');
    const Page=(await pages[`./Pages/${name}.jsx`]()).default;
    if(Page.layout===undefined)Page.layout=name.startsWith('Auth/')?(p=><AuthLayout>{p}</AuthLayout>):(p=><AppLayout>{p}</AppLayout>);
    return Page;
  },
  setup({el,App,props}){createRoot(el).render(<MotionConfig reducedMotion="user" transition={{duration:.4,ease}}><App {...props}/></MotionConfig>);},
  progress:{color:'#D4AF6A'},
});
