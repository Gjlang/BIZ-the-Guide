import {useRef} from 'react';import {Head,router} from '@inertiajs/react';import {motion} from 'motion/react';
import PageTitle from '../components/PageTitle';import useScrollReveal from '../components/useScrollReveal';import {Star} from '../components/icons';
const Check=()=><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>;
export default function Events({events,partners}){
  const ref=useRef(null);useScrollReveal(ref,[]);
  const reg=e=>router.post(`/events/${e.id}/register`,{},{preserveScroll:true});
  return(<div ref={ref}><Head title="Events & Partners"/>
    <p className="label text-bur mb-3">Meet the community</p><PageTitle className="mb-10">Events and partners</PageTitle>
    <section aria-label="Upcoming events" className="mb-14">
      <h2 className="mb-5 border-b border-blk/10 pb-2 font-serif text-2xl">Upcoming events</h2>
      {events.length>0?<ul className="grid gap-5 md:grid-cols-2">{events.map(e=>(<li key={e.id} className="card flex gap-5 text-blk" data-reveal>
        <div className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-bur text-ivory" aria-hidden="true"><span className="font-serif text-3xl leading-none">{e.day}</span><span className="label mt-1 text-gold">{e.month}</span></div>
        <div className="flex min-w-0 flex-1 flex-col">
          <p className="label text-bur mb-1">{[e.sample&&'Sample',e.date].filter(Boolean).join(' · ')}</p>
          <h3 className="font-serif text-xl mb-1">{e.title}</h3>
          {e.venue&&<p className="text-sm text-blk/70">{e.venue}</p>}
          {e.summary&&<p className="text-sm text-blk/70 mt-1">{e.summary}</p>}
          <motion.button whileTap={{scale:.94}} onClick={()=>reg(e)} aria-pressed={e.registered}
            className={`mt-4 inline-flex min-h-11 items-center gap-2 self-start rounded-full px-5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${e.registered?'bg-gold text-blk':'bg-bur text-ivory hover:bg-bur/90'}`}>
            {e.registered?<><Check/>Registered</>:'Register interest'}<span className="sr-only">: {e.title}</span></motion.button>
          {e.registered&&<p className="mt-2 text-xs text-blk/60">Tap again to cancel.</p>}</div></li>))}</ul>
      :<p className="rounded-2xl border border-dashed border-blk/20 p-6 text-sm text-blk/60">No upcoming events. Check back soon.</p>}</section>
    <section aria-label="Partners">
      <h2 className="mb-5 border-b border-blk/10 pb-2 font-serif text-2xl">Partners</h2>
      {partners.length>0?<ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{partners.map(p=>(<li key={p.id} className="card flex flex-col text-blk" data-reveal>
        <div className="mb-3 flex items-center gap-3">{p.logo?<img src={p.logo} alt="" className="h-12 w-12 rounded-xl object-contain bg-ivory"/>
          :<span aria-hidden="true" className="grid h-12 w-12 place-items-center rounded-xl bg-blk text-gold"><Star size={20}/></span>}
          <div><h3 className="font-serif text-xl leading-tight">{p.name}</h3>{p.sample&&<p className="label text-blk/60">Sample</p>}</div></div>
        {p.description&&<p className="text-sm text-blk/70">{p.description}</p>}
        {p.website&&<a href={p.website} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex min-h-11 items-center pt-2 text-sm text-bur underline underline-offset-4">Visit website<span className="sr-only"> of {p.name} (opens in a new tab)</span></a>}</li>))}</ul>
      :<p className="rounded-2xl border border-dashed border-blk/20 p-6 text-sm text-blk/60">No partners listed yet.</p>}</section></div>);
}
