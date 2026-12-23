import {useMemo} from 'react';import {motion,useReducedMotion} from 'motion/react';
/*
 * Slow, flowing line background in the style of the 21st.dev "Background Paths" demo (written here, no paid unlock):
 * two mirrored fans of thin curves whose drawn segment glides along each path forever.
 * Colour comes from currentColor, so set it with a text-* class on the parent.
 */
function Fan({flip,count,reduced}){
  const paths=useMemo(()=>Array.from({length:count},(_,i)=>{
    const s=i*5*flip,o=i*6;
    return {i,d:`M${-380+s} ${-189-o}C${-380+s} ${-189-o} ${-312+s} ${216-o} ${152+s} ${343-o}C${616+s} ${470-o} ${684+s} ${875-o} ${684+s} ${875-o}`,
      w:0.5+i*0.04,dur:20+((i*7)%10)}; // spread durations so the lines never move in lockstep
  }),[flip,count]);
  return(<svg className="absolute inset-0 h-full w-full" viewBox="0 0 696 316" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">
    {/* The curves cross around (152, 307) in their own space: shift that to the viewBox centre so the lines flow through the middle */}
    <g transform="translate(196 -150)">
    {paths.map(p=><motion.path key={p.i} d={p.d} stroke="currentColor" strokeWidth={p.w} strokeOpacity={0.08+p.i*0.025}
      initial={{pathLength:0.3,opacity:0.6}}
      animate={reduced?{pathLength:1,opacity:0.5}:{pathLength:1,opacity:[0.3,0.6,0.3],pathOffset:[0,1,0]}}
      transition={reduced?{duration:0}:{duration:p.dur,repeat:Infinity,ease:'linear'}}/>)}
    </g>
  </svg>);
}
export default function BackgroundPaths({count=24,className=''}){
  const reduced=useReducedMotion();
  return(<div className={`pointer-events-none absolute inset-0 -z-10 ${className}`}><Fan flip={1} count={count} reduced={reduced}/><Fan flip={-1} count={count} reduced={reduced}/></div>);
}
