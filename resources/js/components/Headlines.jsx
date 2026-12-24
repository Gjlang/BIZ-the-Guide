// Outside business headlines (Business Today, CNBC, CNN), one column per source.
// Every story links to the source site in a new tab; images are the source's own thumbnails.
export function ago(iso,now=Date.now()){
  if(!iso)return '';const m=Math.round((now-new Date(iso))/60000);
  if(m<1)return 'Just now';if(m<60)return `${m} min ago`;
  const h=Math.round(m/60);if(h<24)return `${h} ${h===1?'hour':'hours'} ago`;
  const d=Math.round(h/24);return d<7?`${d} ${d===1?'day':'days'} ago`:new Date(iso).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
}
const Out=({href,className='',children,...p})=><a href={href} target="_blank" rel="noopener noreferrer" className={className} {...p}>{children}<span className="sr-only"> (opens in a new tab)</span></a>;
const Img=({src,className})=><img src={src} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" className={`object-cover ${className}`}/>;

function Lead({i}){
  // No photo in the feed (CNBC): a dark feature card instead
  if(!i.image)return(<article className="relative rounded-xl bg-blk p-6 text-ivory">
    <p className="text-13 text-gold">{ago(i.date)}</p>
    <h4 className="mt-2 font-serif text-22 leading-snug"><Out href={i.url} className="after:absolute after:inset-0 hover:underline">{i.title}</Out></h4>
    {i.excerpt&&<p className="mt-3 text-15 text-ivory/80">{i.excerpt}</p>}</article>);
  return(<article className="relative">
    <div className="relative overflow-hidden rounded-xl bg-blk/5"><Img src={i.image} className="aspect-[16/10] w-full"/>
      {i.tag&&<span className="absolute bottom-0 left-0 bg-blk px-2 py-0.5 text-13 font-medium uppercase tracking-wide text-ivory">{i.tag}</span>}</div>
    <h4 className="mt-3 font-serif text-22 leading-snug"><Out href={i.url} className="after:absolute after:inset-0 hover:text-bur hover:underline">{i.title}</Out></h4>
    <p className="mt-1 text-13 text-blk/65">{ago(i.date)}</p>
    {i.excerpt&&<p className="mt-2 line-clamp-3 text-15 text-blk/75">{i.excerpt}</p>}</article>);
}

function Row({i}){
  return(<li className="relative flex items-start gap-3 py-3">
    <div className="min-w-0 flex-1">
      <p className="flex items-center gap-2 text-13 text-blk/65"><span aria-hidden className="size-1.5 rounded-full bg-gold"/>{ago(i.date)}</p>
      <Out href={i.url} className="mt-0.5 block text-15 font-medium leading-snug after:absolute after:inset-0 hover:text-bur hover:underline">{i.title}</Out>
    </div>
    {i.image&&<Img src={i.image} className="size-16 shrink-0 rounded-lg bg-blk/5"/>}</li>);
}

export function Headlines({sources}){
  return(<div className="grid gap-10 lg:grid-cols-3 lg:gap-8">{sources.map(s=><div key={s.key} className="min-w-0">
    <div className="mb-3 flex items-baseline justify-between gap-3 border-t-4 border-bur pt-3">
      <h3 className="font-serif text-22">{s.name}</h3>
      <Out href={s.site} className="inline-flex min-h-11 items-center text-15 font-medium text-bur underline-offset-4 hover:underline">Visit site</Out></div>
    {s.items.length===0?<p className="text-15 text-blk/70">Couldn't load headlines right now. Try again later.</p>:<>
      <Lead i={s.items[0]}/>
      <ul className="mt-2 divide-y divide-blk/10">{s.items.slice(1).map(i=><Row key={i.url} i={i}/>)}</ul></>}
  </div>)}</div>);
}

export const HeadlinesLoading=()=>(<div className="grid gap-10 lg:grid-cols-3 lg:gap-8" aria-busy="true">
  <p className="sr-only">Loading headlines…</p>
  {[0,1,2].map(k=><div key={k} className="animate-pulse motion-reduce:animate-none">
    <div className="mb-3 h-11 border-t-4 border-bur/30"/><div className="aspect-[16/10] rounded-xl bg-blk/10"/>
    <div className="mt-3 h-6 w-4/5 rounded bg-blk/10"/><div className="mt-2 h-4 w-1/3 rounded bg-blk/10"/></div>)}</div>);
