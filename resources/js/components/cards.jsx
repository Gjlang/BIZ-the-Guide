import {Link,router,usePage} from '@inertiajs/react';import {motion} from 'motion/react';import Tick from './Tick';import {Star,Verified} from './icons';
const post=(url,data={})=>router.post(url,data,{preserveScroll:true,preserveState:true});
export const CompanyMark=({c,size='w-12 h-12 text-xl'})=>c.logo
  ?<img src={c.logo} alt="" className={`${size} shrink-0 rounded-xl object-cover`}/>
  :<span aria-hidden="true" className={`${size} shrink-0 grid place-items-center rounded-xl bg-bur text-gold font-serif`}>{c.initial}</span>;
export const VerifiedBadge=({className=''})=><span className={`inline-flex text-gold align-middle ${className}`} title="Verified"><Verified size={18}/><span className="sr-only">Verified</span></span>;
export const ShortlistButton=({c,className=''})=>(
  <motion.button whileTap={{scale:.94}} onClick={()=>post(`/directory/${c.id}/shortlist`)} aria-pressed={c.shortlisted}
    className={`inline-flex min-h-11 items-center gap-1.5 rounded-full border px-4 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-gold ${c.shortlisted?'border-gold bg-gold/15':'border-blk/20 hover:border-gold'} ${className}`}>
    <motion.span key={String(c.shortlisted)} initial={{scale:c.shortlisted?1.6:1}} animate={{scale:1}} transition={{type:'spring',stiffness:300,damping:12}} className={`inline-flex ${c.shortlisted?'text-gold':''}`}><Star on={c.shortlisted} size={18}/></motion.span>
    {c.shortlisted?'Shortlisted':'Shortlist'}</motion.button>);
export const NewsCard=({p})=>(
  <motion.div whileHover={{y:-4}}><Link href={`/news/${p.slug}`} className="card block text-blk" data-reveal>
    <p className="label text-bur mb-2 flex justify-between gap-3"><span>{p.sample&&'Sample · '}{p.category}</span><span className="normal-case tracking-normal text-blk/60">{p.date}</span></p>
    <h3 className="font-serif text-xl mb-2">{p.title}</h3><p className="text-sm text-blk/70">{p.excerpt}</p></Link></motion.div>);
/* News cover art: posts have no photo, so each gets a brand cover (burgundy/black, flowing gold lines,
   category initial). The palette and curve offset come from the category, so each topic keeps its own look. */
const hash=t=>[...(t||'')].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
export const NewsCover=({p,className='',big})=>{
  const h=hash(p.category),dark=h%2===0,shift=h%60;
  return(<div aria-hidden="true" className={`relative isolate overflow-hidden ${dark?'bg-blk':'bg-bur'} ${className}`}>
    <div className={`absolute inset-0 -z-10 ${dark?'bg-[radial-gradient(circle_at_80%_20%,#5B1729,transparent_60%)]':'bg-[radial-gradient(circle_at_20%_80%,#100E0F,transparent_65%)]'}`}/>
    <svg className="absolute inset-0 h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice" fill="none">
      {Array.from({length:14},(_,i)=><path key={i} d={`M${-60+i*9+shift} 260C${60+i*6} ${150-i*4} ${200+shift} ${200-i*9} ${460} ${-20+i*7}`} stroke="#D4AF6A" strokeOpacity={0.12+i*0.035} strokeWidth={0.6+i*0.05}/>)}
    </svg>
    <span className={`absolute -bottom-[0.18em] right-3 font-serif italic leading-none text-gold/15 ${big?'text-[11rem]':'text-6xl'}`}>{p.category?.[0]}</span>
  </div>);
};
const Meta=({p,className=''})=><p className={`label flex flex-wrap items-center gap-x-2 text-bur ${className}`}>{p.sample&&<><span>Sample</span><span aria-hidden="true">·</span></>}<span>{p.category}</span></p>;
const ArrowDot=()=><span className="grid size-8 place-items-center rounded-full bg-bur text-gold transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg></span>;
// Featured variant: large cover, big headline, excerpt and a read link. small: same card sized for a 3-column grid.
export const FeaturedNewsCard=({p,small,cover="aspect-[16/9]"})=>(
  <Link href={`/news/${p.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white/80 text-blk shadow-[0_20px_50px_-30px_#5B172966] ring-1 ring-blk/5 transition-shadow duration-300 hover:shadow-[0_30px_60px_-30px_#5B1729aa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
    <NewsCover p={p} big={!small} className={`${cover} w-full`}/>
    <div className={`flex flex-1 flex-col ${small?'p-6':'p-6 md:p-8'}`}>
      <Meta p={p} className="mb-3"/>
      <h3 className={`font-serif leading-snug ${small?'text-xl':'text-2xl md:text-[2rem] md:leading-tight'}`}>{p.title}</h3>
      {p.excerpt&&<p className={`mt-3 max-w-prose leading-relaxed text-blk/70 ${small?'text-sm line-clamp-3':''}`}>{p.excerpt}</p>}
      <div className="mt-auto flex items-center justify-between gap-4 pt-6 text-sm text-blk/60">
        <span>{p.date} · {p.read} min read</span>
        <span className="inline-flex items-center gap-2 font-medium text-bur">Read story<ArrowDot/></span>
      </div>
    </div>
  </Link>);
// Compact variant: small cover thumbnail beside the headline.
export const CompactNewsCard=({p})=>(
  <Link href={`/news/${p.slug}`} className="group flex gap-4 rounded-2xl p-3 text-blk transition-colors hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-gold">
    <NewsCover p={p} className="size-24 shrink-0 rounded-xl sm:size-28"/>
    <div className="min-w-0 py-1">
      <Meta p={p} className="mb-1.5 text-[0.68rem]"/>
      <h3 className="font-serif text-lg leading-snug transition-colors group-hover:text-bur">{p.title}</h3>
      <p className="mt-1.5 text-xs text-blk/60">{p.date} · {p.read} min read</p>
    </div>
  </Link>);
export const CompanyCard=({c,selected,onSelect})=>{
  const mine=usePage().props.auth.user?.company_id===c.id;
  return(<motion.div whileHover={{y:-4}} className="card flex h-full flex-col text-blk" data-reveal>
    <div className="flex items-start gap-3">
      {onSelect&&!mine&&<div className="-m-3 mr-0"><Tick checked={selected} onChange={onSelect} srLabel={`Select ${c.name}`}/></div>}
      <CompanyMark c={c}/>
      <div className="flex-1 min-w-0"><h3 className="font-medium leading-snug"><Link href={`/directory/${c.slug}`} className="hover:text-bur">{c.name}</Link> {c.verified&&<VerifiedBadge/>}</h3>
        <p className="text-xs text-blk/60 mt-0.5">{[c.location,c.sample&&'Sample'].filter(Boolean).join(' · ')}</p></div></div>
    {c.industry&&<p className="label text-bur mt-3">{c.industry}</p>}
    {c.tagline&&<p className="text-sm text-blk/70 mt-1.5 line-clamp-2">{c.tagline}</p>}
    {c.tags.length>0&&<ul className="flex flex-wrap gap-1.5 mt-3" aria-label="Tags">{c.tags.map(t=><li key={t} className="rounded-full bg-ivory px-3 py-1 text-xs">{t}</li>)}</ul>}
    <div className="mt-auto pt-4 flex justify-between items-center gap-3 text-sm">
      <Link href={`/directory/${c.slug}`} className="inline-flex min-h-11 items-center text-bur underline underline-offset-4 hover:text-blk">View profile<span className="sr-only">: {c.name}</span></Link>
      {mine?<span className="label text-blk/60">Your company</span>:<ShortlistButton c={c}/>}</div></motion.div>);};
export const daysLeft=d=>d<0?'Closed':d===0?'Closes today':d===1?'1 day left':`${d} days left`;
export const GrantCard=({g})=>{const soon=g.days_left>=0&&g.days_left<=14;return(
  <motion.div whileHover={{y:-4}} data-reveal className="h-full">
    <Link href={`/grants/${g.slug}`} className="relative flex h-full flex-col rounded-2xl bg-blk text-ivory p-5 overflow-hidden before:absolute before:left-0 before:top-0 before:h-full before:w-0.5 before:bg-gold before:origin-top before:scale-y-0 hover:before:scale-y-100 before:transition-transform before:duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
      <p className="label text-gold mb-2">Due {g.deadline}{g.sample&&' · Sample'}</p><h3 className="font-serif text-xl mb-2">{g.title}</h3>
      <p className="text-sm text-ivory/70">{g.summary}</p>
      <div className="mt-auto pt-4 flex items-center justify-between text-xs text-ivory/70">
        <span className={`inline-flex items-center gap-1.5 ${soon?'text-gold':''}`}>{soon&&<span className="h-1.5 w-1.5 rounded-full bg-gold motion-safe:animate-pulse" aria-hidden="true"/>}{daysLeft(g.days_left)}</span>
        {g.saved&&<span className="inline-flex items-center gap-1 text-gold"><Star on size={14}/>Saved</span>}</div></Link></motion.div>);};
