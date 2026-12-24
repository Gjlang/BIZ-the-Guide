import {useEffect,useRef,useState} from 'react';import {Link,router,usePage} from '@inertiajs/react';import {AnimatePresence,motion} from 'motion/react';
import Logo from '../components/Logo';import {ease} from '../components/motionBits';import {Home,Grid,Coin,People,More} from '../components/icons';
const NAV=[['Dashboard','/dashboard'],['Directory','/directory'],['Shortlist','/shortlist'],['Networking','/networking'],['News','/news'],['Grants','/grants'],['Events and partners','/events']];
const MOBILE=[['Home','/dashboard',Home],['Directory','/directory',Grid],['Network','/networking',People],['Grants','/grants',Coin]];
const EXTRA=[['News','/news'],['Events and partners','/events'],['My shortlist','/shortlist'],['My company','/my-company']];
// full: page fills the screen itself (no padding, no footer), e.g. the directory showcase
export default function AppLayout({children,full}){
  const {url,props}=usePage();const [toast,setToast]=useState('');const [curtain,setCurtain]=useState(false);const [more,setMore]=useState(false);const sheet=useRef(null);const moreBtn=useRef(null);
  const on=h=>url===h||url.startsWith(h+'/')||url.startsWith(h+'?');
  useEffect(()=>{ // burgundy wipe after signing in
    if(sessionStorage.getItem('bizz_wipe')){sessionStorage.removeItem('bizz_wipe');setCurtain(true);setTimeout(()=>setCurtain(false),800);}
  },[]);
  useEffect(()=>{if(props.flash?.success){setToast(props.flash.success);const t=setTimeout(()=>setToast(''),2600);return()=>clearTimeout(t);}},[props.flash]);
  useEffect(()=>setMore(false),[url]);
  useEffect(()=>{if(!more)return;sheet.current?.querySelector('a')?.focus();const k=e=>{if(e.key==='Escape'){setMore(false);moreBtn.current?.focus();}};addEventListener('keydown',k);return()=>removeEventListener('keydown',k);},[more]);
  const unread=props.auth.user?.unread;
  return(<div className="min-h-screen bg-ivory text-blk">
    <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-gold focus:px-4 focus:py-2 focus:text-blk">Skip to content</a>
    <motion.header initial={{y:-70}} animate={{y:0}} transition={{duration:.5,ease}} className="bg-bur flex items-center justify-between gap-4 px-4 py-2 md:px-8 xl:px-12">
      <Link href="/dashboard" aria-label="Bizz The Guide, dashboard" className="rounded-lg focus-visible:outline-2 focus-visible:outline-gold"><Logo size={40}/></Link>
      <nav aria-label="Main" className="hidden lg:flex gap-1 text-15 text-ivory">{NAV.map(([n,h])=>(<Link key={h} href={h} aria-current={on(h)?'page':undefined} className={`relative flex min-h-11 items-center rounded-lg px-2.5 hover:text-gold focus-visible:outline-2 focus-visible:outline-gold ${on(h)?'text-gold':''}`}>{n}
        {on(h)&&<motion.span layoutId="underline" transition={{duration:.35,ease}} className="absolute bottom-1.5 inset-x-2.5 h-px bg-gold"/>}</Link>))}</nav>
      <div className="flex items-center gap-2 text-15">
        {unread>0&&<Link href="/networking" className="flex min-h-11 items-center gap-1.5 px-2 text-gold" aria-label={`${unread} unread notification${unread>1?'s':''}`}><span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true"/>{unread}</Link>}
        <Link href="/my-company" aria-current={on('/my-company')?'page':undefined} className={`hidden lg:inline-flex min-h-11 items-center rounded-lg border px-4 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-gold ${on('/my-company')?'border-gold text-gold':'border-ivory/40 text-ivory'}`}>My company</Link>
        <button onClick={()=>router.post('/logout')} className="min-h-11 rounded-lg px-2 text-ivory hover:text-gold focus-visible:outline-2 focus-visible:outline-gold">Log out</button></div>
    </motion.header>
    <main id="content" className={full?'pb-14 lg:pb-0':'px-4 py-8 md:px-8 md:py-10 xl:px-12'}>{children}</main>
    {!full&&<footer className="border-t border-blk/10 pb-20 lg:pb-0"><div className="flex flex-wrap justify-between gap-x-6 gap-y-1 px-4 py-6 text-13 text-blk/70 md:px-8 xl:px-12">
      <span>© {new Date().getFullYear()} Bizz The Guide</span><span>A private business community</span></div></footer>}
    <nav aria-label="Main" className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-bur text-ivory grid grid-cols-5 border-t border-gold/40" style={{paddingBottom:'env(safe-area-inset-bottom)'}}>
      {MOBILE.map(([n,h,Icon])=>(<Link key={h} href={h} aria-current={on(h)?'page':undefined} className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-13 ${on(h)?'text-gold':'text-ivory/85'}`}><Icon size={22}/>{n}</Link>))}
      <button ref={moreBtn} type="button" onClick={()=>setMore(!more)} aria-expanded={more} aria-controls="more-menu" className={`flex min-h-14 flex-col items-center justify-center gap-0.5 text-13 ${more||EXTRA.some(([,h])=>on(h))?'text-gold':'text-ivory/85'}`}><More size={22}/>More</button></nav>
    <AnimatePresence>{more&&<>
      <motion.div className="lg:hidden fixed inset-0 z-20 bg-blk/40" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setMore(false)} aria-hidden="true"/>
      <motion.div id="more-menu" ref={sheet} className="lg:hidden fixed inset-x-3 z-30 rounded-xl bg-blk p-2 text-ivory shadow-2xl" style={{bottom:'calc(4rem + env(safe-area-inset-bottom))'}}
        initial={{y:24,opacity:0}} animate={{y:0,opacity:1}} exit={{y:24,opacity:0}} transition={{duration:.25,ease}}>
        <ul>{EXTRA.map(([n,h])=><li key={h}><Link href={h} aria-current={on(h)?'page':undefined} className={`flex min-h-12 items-center rounded-xl px-4 hover:bg-ivory/10 focus-visible:outline-2 focus-visible:outline-gold ${on(h)?'text-gold':''}`}>{n}</Link></li>)}</ul></motion.div></>}</AnimatePresence>
    <AnimatePresence>{toast&&<motion.div role="status" initial={{y:40,opacity:0}} animate={{y:0,opacity:1}} exit={{y:40,opacity:0}} className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 rounded-lg bg-blk text-ivory px-5 py-3 text-15 z-40 shadow-lg">{toast}</motion.div>}</AnimatePresence>
    <AnimatePresence>{curtain&&<motion.div className="fixed inset-0 bg-bur z-50 pointer-events-none" initial={{clipPath:'inset(0% 0 0 0)'}} animate={{clipPath:'inset(0% 0 100% 0)'}} transition={{duration:.7,ease}}/>}</AnimatePresence>
  </div>);
}
