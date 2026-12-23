import {Head,Link,router} from '@inertiajs/react';import {motion} from 'motion/react';
import PageTitle from '../../components/PageTitle';import {Back,Star} from '../../components/icons';import {daysLeft} from '../../components/cards';
export default function Show({grant:g}){
  const closed=g.days_left<0;
  const save=()=>router.post(`/grants/${g.id}/save`,{},{preserveScroll:true});
  return(<div className="mx-auto max-w-2xl"><Head title={g.title}/>
    <Link href="/grants" className="mb-6 -ml-2 inline-flex min-h-11 items-center gap-2 px-2 text-sm text-bur hover:text-blk"><Back size={18}/>All grants</Link>
    <p className="label text-bur mb-3">{[g.industry,g.sample&&'Sample'].filter(Boolean).join(' · ')}</p>
    <PageTitle className="mb-6">{g.title}</PageTitle>
    <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl bg-blk p-5 text-ivory">
      <p><span className="label text-gold block mb-1">Deadline</span><span className="font-serif text-2xl">{g.deadline}</span></p>
      <p className={`ml-auto rounded-full px-4 py-1.5 text-sm ${closed?'bg-ivory/10 text-ivory/70':'bg-gold text-blk'}`}>{daysLeft(g.days_left)}</p></div>
    {g.summary&&<p className="mb-8 text-lg leading-relaxed text-blk/80">{g.summary}</p>}
    {g.requirements&&<section className="mb-8"><h2 className="font-serif text-2xl mb-2">Requirements</h2><p className="whitespace-pre-line leading-relaxed text-blk/80">{g.requirements}</p></section>}
    <div className="flex flex-wrap items-center gap-3">
      {g.official_url&&<a href={g.official_url} target="_blank" rel="noopener noreferrer" className="pill pill-dark border border-transparent"><span className="dot bg-gold text-blk" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M5 11 11 5M6 5h5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>Official page<span className="sr-only"> (opens in a new tab)</span></a>}
      {(!closed||g.saved)&&<motion.button whileTap={{scale:.94}} onClick={save} aria-pressed={g.saved} className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-gold ${g.saved?'border-gold bg-gold/15':'border-blk/20 hover:border-gold'}`}>
        <span className={g.saved?'text-gold':''}><Star on={g.saved} size={18}/></span>{g.saved?'Saved, reminder on':'Save and remind me'}</motion.button>}</div>
    {g.saved&&!closed&&<p className="mt-3 text-sm text-blk/60">We will email you 7 days before the deadline.</p>}</div>);
}
