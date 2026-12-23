import {useEffect,useRef} from 'react';import gsap from 'gsap';import {SplitText} from 'gsap/SplitText';import {reduced} from './motionBits';
gsap.registerPlugin(SplitText);
// Headline that reveals line by line (GSAP SplitText)
export default function PageTitle({children,className=''}){
  const ref=useRef(null);
  useEffect(()=>{
    if(reduced()||!ref.current)return;
    // autoSplit re-splits when the web font arrives or the width changes, so line masks always fit
    const split=SplitText.create(ref.current,{type:'lines',mask:'lines',autoSplit:true,
      onSplit:s=>gsap.from(s.lines,{yPercent:110,duration:.9,ease:'brand',stagger:.12,delay:.2})});
    return()=>split.revert();
  },[children]);
  return <h1 ref={ref} className={`font-serif text-4xl md:text-5xl ${className}`}>{children}</h1>;
}
