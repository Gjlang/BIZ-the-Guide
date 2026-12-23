import {Link,router,usePage} from '@inertiajs/react';import Tick from './Tick';import {Star,Verified} from './icons';import {Card,SampleTag} from './kit';
const post=(url,data={})=>router.post(url,data,{preserveScroll:true,preserveState:true});
// Stretched link: the whole card opens it; buttons inside sit above with `relative z-10`
const stretch='outline-none after:absolute after:inset-0 after:rounded-xl focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-gold';

export const CompanyMark=({c,size='size-12 text-17'})=>c.logo
  ?<img src={c.logo} alt="" className={`${size} shrink-0 rounded-lg bg-white object-contain ring-1 ring-blk/10`}/>
  :<span aria-hidden="true" className={`${size} grid shrink-0 place-items-center rounded-lg bg-bur font-semibold text-ivory`}>{c.initial}</span>;
export const VerifiedBadge=()=><span className="inline-flex align-[-3px] text-bur" title="Verified"><Verified size={18}/><span className="sr-only">Verified</span></span>;
// Company name whose verified badge stays on the same line as the last word
export const CompanyName=({c})=>{const i=c.name.lastIndexOf(' ');
  return c.verified?<>{c.name.slice(0,i+1)}<span className="whitespace-nowrap">{c.name.slice(i+1)}{'\u00a0'}<VerifiedBadge/></span></>:c.name;};

export const ShortlistButton=({c,className=''})=>(
  <button type="button" onClick={()=>post(`/directory/${c.id}/shortlist`)} aria-pressed={c.shortlisted}
    className={`relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-4 text-15 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:translate-y-px ${c.shortlisted?'border-bur bg-bur/10 text-bur':'border-blk/25 bg-white hover:border-bur hover:text-bur'} ${className}`}>
    <Star on={c.shortlisted} size={18}/>{c.shortlisted?'Shortlisted':'Shortlist'}<span className="sr-only">: {c.name}</span></button>);

export const CompanyCard=({c,selected,onSelect})=>{
  const mine=usePage().props.auth.user?.company_id===c.id;const about=c.tagline||c.summary;
  return(<Card className="flex h-full flex-col">
    <div className="flex items-start gap-3">
      {onSelect&&!mine&&<div className="-my-2.5 -ml-3"><Tick checked={selected} onChange={onSelect} srLabel={`Select ${c.name}`}/></div>}
      <CompanyMark c={c}/>
      <div className="min-w-0 flex-1">
        <h3 className="text-17 font-semibold leading-snug"><Link href={`/directory/${c.slug}`} className={stretch}><CompanyName c={c}/></Link></h3>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-13 text-blk/70"><span>{[c.industry,c.location].filter(Boolean).join(' · ')}</span>{c.sample&&<SampleTag/>}</p></div></div>
    {about&&<p className="mt-3 line-clamp-2 text-15 text-blk/75">{about}</p>}
    {c.tags.length>0&&<ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">{c.tags.map(t=><li key={t} className="rounded-full bg-ivory px-3 py-1 text-13">{t}</li>)}</ul>}
    <div className="mt-auto flex items-center justify-between gap-3 pt-4">
      <span aria-hidden="true" className="text-15 font-medium text-bur">View profile →</span>
      {mine?<span className="text-13 text-blk/70">Your company</span>:<ShortlistButton c={c}/>}</div></Card>);};

// News: text-only cards (posts have no photo). lead: the larger first story.
const NewsMeta=({p})=><p className="flex flex-wrap items-center gap-2 text-13"><span className="font-medium text-bur">{p.category}</span>{p.sample&&<SampleTag/>}</p>;
export const NewsCard=({p,lead})=>(
  <Card className={`group relative flex h-full flex-col ${lead?'md:p-8':''}`}>
    {p.cover&&<div className="mb-4 overflow-hidden rounded-lg"><img src={p.cover} alt="" loading="lazy" className={`${lead?'aspect-[21/9]':'aspect-[16/9]'} w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105`}/></div>}
    <NewsMeta p={p}/>
    <h3 className={`mt-2 font-serif group-hover:text-bur ${lead?'text-28 md:text-40':'text-22'}`}><Link href={`/news/${p.slug}`} className={stretch}>{p.title}</Link></h3>
    {p.excerpt&&<p className={`mt-3 max-w-prose text-blk/75 ${lead?'text-17':'line-clamp-3 text-15'}`}>{p.excerpt}</p>}
    <p className="mt-auto pt-5 text-13 text-blk/70">{p.date} · {p.read} min read</p></Card>);
export const daysLeft=d=>d<0?'Closed':d===0?'Closes today':d===1?'1 day left':`${d} days left`;
export const closingSoon=g=>g.days_left>=0&&g.days_left<=14;
export const Deadline=({g})=>(<p className="text-15"><span className="font-medium text-bur">Closes {g.deadline}</span><span className="text-blk/70"> · {daysLeft(g.days_left)}</span>
  {closingSoon(g)&&<span className="ml-2 inline-flex rounded-full bg-bur px-2 py-0.5 align-[1px] text-13 text-ivory">Closing soon</span>}</p>);
export const SaveGrantButton=({g})=>(g.days_left>=0||g.saved)&&(
  <button type="button" onClick={()=>post(`/grants/${g.id}/save`)} aria-pressed={g.saved}
    className={`relative z-10 inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-4 text-15 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:translate-y-px ${g.saved?'border-bur bg-bur/10 text-bur':'border-blk/25 bg-white hover:border-bur hover:text-bur'}`}>
    <Star on={g.saved} size={18}/>{g.saved?'Saved':'Save'}<span className="sr-only">: {g.title}</span></button>);
export const GrantCard=({g})=>(
  <Card className="flex h-full flex-col">
    <div className="flex items-start justify-between gap-3"><p className="text-13 text-blk/70">{g.industry?`Industry: ${g.industry}`:'\u00a0'}</p>{g.sample&&<SampleTag/>}</div>
    <h3 className="mt-1 text-17 font-semibold leading-snug"><Link href={`/grants/${g.slug}`} className={stretch}>{g.title}</Link></h3>
    {g.summary&&<p className="mt-2 line-clamp-2 text-15 text-blk/75">{g.summary}</p>}
    <div className="mt-auto pt-4"><Deadline g={g}/>
      <div className="mt-3 flex items-center justify-between gap-3"><span aria-hidden="true" className="text-15 font-medium text-bur">View details →</span><SaveGrantButton g={g}/></div></div></Card>);

// Dashboard news, after "Blog Posts" (one large primary card beside smaller secondary cards)
// and "Blog Grid" (a row of thumbnail cards with publish date and headline). Posts have no photos,
// so the primary card is solid burgundy and each thumbnail is the publish date.
export const NewsPrimary=({p})=>(
  <div className="group relative isolate flex h-full min-h-80 flex-col justify-end overflow-hidden rounded-xl bg-bur p-6 text-ivory md:p-8">
    {/* With a photo: it fills the card and a dark fade keeps the text readable */}
    {p.cover&&<><img src={p.cover} alt="" className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"/>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-blk via-blk/70 to-blk/10"/></>}
    <p className="flex flex-wrap items-center gap-2 text-13"><span className="font-medium text-gold">{p.category}</span>{p.sample&&<SampleTag dark/>}</p>
    <h3 className="mt-3 max-w-2xl font-serif text-28 md:text-40"><Link href={`/news/${p.slug}`} className={stretch}>{p.title}</Link></h3>
    {p.excerpt&&<p className="mt-3 max-w-xl text-17 text-ivory/85">{p.excerpt}</p>}
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-15">
      <span className="text-ivory/80">{p.full} · {p.read} min read</span>
      <span aria-hidden="true" className="inline-flex items-center gap-2 font-medium text-gold">Read story<span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">→</span></span></div></div>);
export const NewsThumb=({p})=>(
  <Card className="group flex h-full gap-4">
    {p.cover?<img src={p.cover} alt="" loading="lazy" className="size-16 shrink-0 rounded-lg object-cover"/>
      :<div aria-hidden="true" className="flex size-16 shrink-0 flex-col items-center justify-center rounded-lg bg-ivory text-bur"><span className="text-22 font-semibold leading-none">{p.day}</span><span className="mt-1 text-13">{p.mon}</span></div>}
    <div className="min-w-0"><NewsMeta p={p}/>
      <h3 className="mt-1 font-serif text-17 leading-snug group-hover:text-bur"><Link href={`/news/${p.slug}`} className={stretch}>{p.title}</Link></h3>
      <p className="mt-1 text-13 text-blk/70"><time>{p.full}</time></p></div></Card>);
