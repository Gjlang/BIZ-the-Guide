import {useCallback,useEffect,useRef,useState} from 'react';
/* Scroll layout after "Landing Page" (@m.umairwaheedansari, 21st.dev), rebuilt without its Globe:
   the partner's own logo glides to a new place for each section. Only transform and opacity animate.
   Below 1280 px the logo becomes a faint backdrop so it never covers text. */
// Where the logo goes (left %, top %, scale, opacity), picked from the section's layout:
// first section big on the right, text on the left puts it right, text on the right puts it left,
// centred text turns it into a large faint backdrop.
const posFor=(s,i)=>i===0?{left:76,top:50,scale:1.3,opacity:1}
  :s.align==='center'?{left:50,top:52,scale:2.4,opacity:.07}
  :s.align==='right'?{left:16,top:i%2?40:62,scale:.95,opacity:1}
  :{left:84,top:i%2?32:58,scale:.75,opacity:1};
const alignCls={left:'items-start text-left',center:'items-center text-center',right:'items-end text-right'};
// logo: image URL, or initial: a letter shown when there is no logo. embedded: inside the member layout (no own background or side padding).
export default function ScrollLogo({sections,logo,initial,name,embedded}){
  const [active,setActive]=useState(0);const [progress,setProgress]=useState(0);const [wide,setWide]=useState(true);const refs=useRef([]);
  const update=useCallback(()=>{
    const max=document.documentElement.scrollHeight-innerHeight;setProgress(max>0?Math.min(Math.max(scrollY/max,0),1):0);
    let best=0,min=Infinity;refs.current.forEach((el,i)=>{if(!el)return;const r=el.getBoundingClientRect();const d=Math.abs(r.top+r.height/2-innerHeight/2);if(d<min){min=d;best=i;}});
    setActive(best);
  },[]);
  useEffect(()=>{
    let tick=false;const onScroll=()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{update();tick=false;});};
    const mq=matchMedia('(min-width:1280px)');const onMq=()=>setWide(mq.matches);onMq();
    addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);mq.addEventListener('change',onMq);update();
    return()=>{removeEventListener('scroll',onScroll);removeEventListener('resize',onScroll);mq.removeEventListener('change',onMq);};
  },[update]);
  const p=wide?posFor(sections[active]||sections[0],active):{left:50,top:50,scale:1.6,opacity:.08};
  return(<div className={`relative overflow-x-clip text-blk ${embedded?'':'min-h-svh bg-ivory'}`}>
    {/* Reading progress */}
    <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 bg-blk/5"><div className="h-full origin-left bg-gradient-to-r from-gold to-bur" style={{transform:`scaleX(${progress})`}}/></div>
    {/* Section dots */}
    <nav aria-label="Page sections" className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 sm:block lg:right-8">
      <ul className="space-y-1">{sections.map((s,i)=><li key={s.id} className="relative">
        {active===i&&<span key={`l${i}`} aria-hidden="true" className="nav-label-out pointer-events-none absolute right-11 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg border border-blk/10 bg-white px-3 py-1.5 text-13 font-medium shadow-lg">{s.badge}</span>}
        <button type="button" onClick={()=>refs.current[i]?.scrollIntoView({behavior:'smooth',block:'center'})} aria-label={`Go to ${s.badge}`} aria-current={active===i?'true':undefined}
          className="grid size-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-gold">
          <span className={`block size-3 rounded-full border-2 transition-transform duration-300 ${active===i?'scale-125 border-bur bg-bur':'border-blk/40 hover:border-bur'}`}/></button></li>)}</ul></nav>
    {/* The moving logo */}
    {(logo||initial)&&<div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-10 transition-[transform,opacity] duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
      style={{transform:`translate3d(${p.left}vw,${p.top}vh,0) translate3d(-50%,-50%,0) scale(${p.scale})`,opacity:p.opacity}}>
      {logo?<img src={logo} alt="" className="w-72 drop-shadow-[0_30px_40px_rgba(16,14,15,0.18)]"/>
        :<span className="grid size-64 place-items-center rounded-[2.5rem] bg-bur font-serif text-[9rem] text-gold shadow-[0_30px_60px_-20px_rgba(91,23,41,0.5)]">{initial}</span>}</div>}
    {sections.map((s,i)=>(<section key={s.id} id={s.id} ref={el=>refs.current[i]=el} aria-label={s.badge}
      className={`relative z-20 flex flex-col justify-center py-20 ${embedded?'min-h-[calc(100svh-4rem)]':'min-h-svh px-6 sm:px-10 lg:px-16'} ${alignCls[s.align||'left']}`}>
      <div className={`w-full ${s.align==='center'?'max-w-3xl':'max-w-2xl'}`}>
        {s.badge&&<p className="mb-3 text-15 font-medium text-bur">{s.badge}</p>}
        {i===0?<h1 className="font-serif text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05]">{s.title}</h1>
          :<h2 className="font-serif text-[clamp(2rem,4vw,3.25rem)] leading-[1.1]">{s.title}</h2>}
        {s.subtitle&&<p className="mt-3 font-serif text-22 italic text-bur md:text-28">{s.subtitle}</p>}
        {s.before}
        {s.description&&<p className="mt-5 whitespace-pre-line text-17 text-blk/80 md:text-[1.2rem]">{s.description}</p>}
        {s.features&&<ul className={`mt-8 grid gap-3 text-left ${s.features.length>3?'md:grid-cols-2':''}`}>{s.features.map(f=><li key={f.title} className="rounded-xl border border-blk/10 bg-white/80 p-5">
          <h3 className="text-17 font-semibold">{f.title}</h3>{f.description&&<p className="mt-1 whitespace-pre-line text-15 text-blk/75">{f.description}</p>}
          {f.items?.length>0&&<ul className="mt-3 flex flex-wrap gap-1.5" aria-label={`${f.title} options`}>{f.items.map(t=><li key={t} className="rounded-full bg-ivory px-3 py-1 text-13">{t}</li>)}</ul>}</li>)}</ul>}
        {s.children}
        {s.actions&&<div className={`mt-8 flex flex-wrap gap-3 ${s.align==='center'?'justify-center':s.align==='right'?'justify-end':''}`}>{s.actions}</div>}
      </div></section>))}
    <p className="sr-only">{name}</p>
  </div>);
}
