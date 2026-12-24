import {useEffect,useLayoutEffect,useRef,useState} from 'react';
import gsap from 'gsap';
import {Button} from '../kit';import {ShortlistButton,VerifiedBadge} from '../cards';
/*
 * Company showcase: a free take on the "Sneaker Product Hero" (21st.dev, @kedhareswer) with member logos
 * instead of shoes. Picking a company lifts the current logo out through the top while the next rises in,
 * the backdrop washes into that company's tint, its last word slides by huge behind the logo, and a band
 * of light crosses the logo. The logo floats and leans towards a mouse. Reduced motion: changes in place.
 */
const TINTS=['#D4AF6A','#5B1729','#B08D57','#8C3A4E'];// brand gold / burgundy and two in-between shades
const reduced=()=>typeof window!=='undefined'&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const word=n=>(n.trim().split(/\s+/).pop()||n).toUpperCase();
const ease='power3.out';

export default function CompanyShowcase({companies,mine,title,className=''}){
  const [active,setActive]=useState(0);const shown=useRef(0);
  const root=useRef(null),stage=useRef(null),floatEl=useRef(null),tilt=useRef(null),floor=useRef(null),sheen=useRef(null),info=useRef(null);
  const logos=useRef([]),words=useRef([]);
  const c=companies[active];const tint=i=>TINTS[i%TINTS.length];

  useLayoutEffect(()=>{
    logos.current.forEach((el,i)=>el&&gsap.set(el,{yPercent:0,rotation:0,autoAlpha:i===shown.current?1:0}));
    words.current.forEach((el,i)=>el&&gsap.set(el,{yPercent:0,autoAlpha:i===shown.current?1:0}));
  },[companies.length]);

  // Slow float while on screen
  useEffect(()=>{
    if(reduced()||!floatEl.current)return;
    const tl=gsap.timeline({repeat:-1,yoyo:true,defaults:{duration:2.6,ease:'sine.inOut'}});
    tl.to(floatEl.current,{y:-14},0).to(floor.current,{scaleX:.85,opacity:.6},0);
    const io=new IntersectionObserver(([e])=>e.isIntersecting?tl.resume():tl.pause());io.observe(root.current);
    return()=>{io.disconnect();tl.kill();};
  },[]);

  // Lean towards a mouse; the glow follows
  useEffect(()=>{
    const r=root.current,t=tilt.current;
    if(!r||!t||reduced()||!window.matchMedia('(pointer: fine)').matches)return;
    gsap.set(t,{transformPerspective:1000});
    const ry=gsap.quickTo(t,'rotationY',{duration:.8,ease}),rx=gsap.quickTo(t,'rotationX',{duration:.8,ease}),fx=gsap.quickTo(floor.current,'x',{duration:.9,ease});
    const move=e=>{const b=stage.current.getBoundingClientRect();
      const nx=Math.max(-1,Math.min(1,(e.clientX-b.left)/b.width*2-1)),ny=Math.max(-1,Math.min(1,(e.clientY-b.top)/b.height*2-1));
      ry(nx*14);rx(-ny*8);fx(-nx*16);r.style.setProperty('--mx',`${nx*8}%`);r.style.setProperty('--my',`${ny*6}%`);};
    const leave=()=>{ry(0);rx(0);fx(0);r.style.setProperty('--mx','0%');r.style.setProperty('--my','0%');};
    r.addEventListener('pointermove',move);r.addEventListener('pointerleave',leave);
    return()=>{r.removeEventListener('pointermove',move);r.removeEventListener('pointerleave',leave);};
  },[]);

  const sweep=d=>{if(reduced()||!sheen.current)return;
    gsap.fromTo(sheen.current,{backgroundPosition:'130% 0%'},{backgroundPosition:'-30% 0%',duration:1.2,ease:'power2.inOut',delay:d});};
  useEffect(()=>sweep(.6),[]);

  const pick=next=>{
    const prev=shown.current;if(next===prev)return;shown.current=next;setActive(next);
    const L=logos.current,W=words.current;
    [L,W].forEach(list=>list.forEach((el,i)=>{if(!el)return;gsap.killTweensOf(el);if(i!==prev&&i!==next)gsap.set(el,{autoAlpha:0});}));
    if(reduced()){[L,W].forEach(list=>{list[prev]&&gsap.set(list[prev],{autoAlpha:0});list[next]&&gsap.set(list[next],{autoAlpha:1,yPercent:0,rotation:0});});return;}
    L[prev]&&gsap.to(L[prev],{yPercent:-130,rotation:-7,autoAlpha:0,duration:.45,ease:'power2.in'});
    L[next]&&gsap.fromTo(L[next],{yPercent:130,rotation:9,autoAlpha:0},{yPercent:0,rotation:0,autoAlpha:1,duration:.7,ease:'back.out(1.3)',delay:.06});
    W[prev]&&gsap.to(W[prev],{yPercent:-70,autoAlpha:0,duration:.5,ease:'power2.in'});
    W[next]&&gsap.fromTo(W[next],{yPercent:70,autoAlpha:0},{yPercent:0,autoAlpha:1,duration:.9,ease,delay:.1});
    info.current&&gsap.fromTo(info.current.children,{y:14,autoAlpha:0},{y:0,autoAlpha:1,duration:.5,ease,stagger:.05,delay:.15});
    sweep(.55);
  };
  const step=d=>pick((shown.current+d+companies.length)%companies.length);

  if(!c)return null;
  return(<section ref={root} aria-roledescription="carousel" aria-label="Featured member companies"
    onKeyDown={e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);}}
    className={`relative isolate overflow-hidden bg-ivory ${className}`} style={{'--t':tint(active)}}>
    {companies.map((_,i)=><span key={i} aria-hidden className="pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700"
      style={{opacity:i===active?1:0,background:`radial-gradient(50% 65% at calc(50% + var(--mx,0%)) calc(50% + var(--my,0%)), color-mix(in oklab, ${tint(i)} 38%, transparent), transparent 72%), color-mix(in oklab, ${tint(i)} 12%, #F3E8D7)`}}/>)}

    <div className="grid w-full gap-6 px-4 py-8 md:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-8 xl:px-12">
      {/* Left: who they are */}
      <div className="order-2 lg:order-1">{title&&<h1 className="mb-8 text-13 uppercase tracking-wide text-bur">{title}</h1>}<div ref={info} aria-live="polite">
        <p className="text-15 text-blk/70">{c.industry||'Member company'}</p>
        <h2 className="mt-2 font-serif text-28 leading-tight md:text-40">{c.name}{c.verified&&<> <VerifiedBadge/></>}</h2>
        {c.tagline&&<p className="mt-4 text-17 italic text-blk/75">{c.tagline}</p>}
        {c.location&&<p className="mt-4 text-15 text-blk/70">{c.location}</p>}
        {c.tags.length>0&&<ul className="mt-5 flex flex-wrap gap-2">{c.tags.slice(0,4).map(t=><li key={t} className="rounded-full bg-blk/5 px-3 py-1 text-13">{t}</li>)}</ul>}
      </div></div>

      {/* Middle: the logo on stage */}
      <div ref={stage} className="relative order-1 h-64 sm:h-80 lg:order-2 lg:h-[min(26rem,62svh)]">
        {companies.map((co,i)=><span key={co.id} ref={el=>{words.current[i]=el;}} aria-hidden
          className="pointer-events-none absolute left-1/2 top-2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[18vw] font-bold leading-none tracking-tight lg:text-[7vw]"
          style={{color:`color-mix(in oklab, ${tint(i)} 30%, transparent)`,visibility:i===active?'visible':'hidden'}}>{word(co.name)}</span>)}
        <span ref={floor} aria-hidden className="absolute inset-x-[22%] bottom-[8%] h-8 rounded-[50%] bg-[radial-gradient(closest-side,rgba(16,14,15,.22),transparent)] blur-sm"/>
        <div ref={floatEl} className="absolute inset-0"><div ref={tilt} className="absolute inset-0 [transform-style:preserve-3d]">
          {companies.map((co,i)=><div key={co.id} ref={el=>{logos.current[i]=el;}} className="absolute inset-[14%] flex items-center justify-center"
            style={{visibility:i===active?'visible':'hidden'}}>
            {co.logo?<img src={co.logo} alt={i===active?`${co.name} logo`:''} draggable={false} className="max-h-full max-w-full object-contain drop-shadow-[0_18px_18px_rgba(16,14,15,.18)]"/>
              :<span className="flex size-40 items-center justify-center rounded-2xl bg-bur font-serif text-7xl text-gold">{co.initial}</span>}
          </div>)}
          {c.logo&&<span ref={sheen} aria-hidden className="pointer-events-none absolute inset-[14%]"
            style={{background:'linear-gradient(100deg,transparent 40%,rgba(255,255,255,.6) 50%,transparent 60%) 130% 0/300% 100% no-repeat',
              WebkitMaskImage:`url("${c.logo}")`,maskImage:`url("${c.logo}")`,WebkitMaskSize:'contain',maskSize:'contain',
              WebkitMaskRepeat:'no-repeat',maskRepeat:'no-repeat',WebkitMaskPosition:'center',maskPosition:'center'}}/>}
        </div></div>
      </div>

      {/* Right: pick a company and act */}
      <div className="order-3">
        <div className="flex items-baseline justify-between"><span className="text-13 uppercase tracking-wide text-blk/65">Companies</span>
          <span className="text-15 tabular-nums text-blk/70">{active+1} / {companies.length}</span></div>
        <div role="group" aria-label="Choose a company" className="mt-3 flex flex-wrap gap-3">
          {companies.map((co,i)=><button key={co.id} type="button" onClick={()=>pick(i)} aria-pressed={i===active} aria-label={co.name}
            className={`flex size-14 items-center justify-center overflow-hidden rounded-full bg-ivory p-2 transition-[transform,box-shadow] duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${i===active?'shadow-[0_0_0_2px_#F3E8D7,0_0_0_4px_#5B1729]':'shadow-[inset_0_0_0_1px_rgba(16,14,15,.15)]'}`}>
            {co.logo?<img src={co.logo} alt="" className="max-h-full max-w-full object-contain"/>:<span className="font-serif text-22 text-bur">{co.initial}</span>}
          </button>)}
        </div>
        <div className="mt-4 flex gap-2">
          <button type="button" onClick={()=>step(-1)} aria-label="Previous company" className="flex size-11 items-center justify-center rounded-full border border-blk/20 hover:border-bur hover:text-bur">←</button>
          <button type="button" onClick={()=>step(1)} aria-label="Next company" className="flex size-11 items-center justify-center rounded-full border border-blk/20 hover:border-bur hover:text-bur">→</button>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button href={`/directory/${c.slug}`} arrow>View profile</Button>
          {c.id!==mine&&<ShortlistButton c={c}/>}
        </div>
      </div>
    </div>
  </section>);
}
