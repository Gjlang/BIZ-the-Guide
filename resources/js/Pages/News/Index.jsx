import {Head,Link} from '@inertiajs/react';
import Pager,{Chips} from '../../components/Pager';import {EmptyState,PageHeader,SampleTag} from '../../components/kit';
// Newspaper layout for Bizz The Guide's own posts: side stories | top story | latest list
const href=p=>`/news/${p.slug}`;
const Meta=({p})=>(<p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-13 text-blk/65">
  <span>{p.full}</span><span aria-hidden>·</span><span>{p.read} min read</span>{p.sample&&<SampleTag/>}</p>);
function Photo({p,className=''}){
  return(<div className={`relative overflow-hidden rounded-xl ${className}`}>
    {p.cover?<img src={p.cover} alt="" loading="lazy" decoding="async" className="size-full object-cover"/>
      // No cover photo: a burgundy panel so every story keeps the same shape
      :<div className="flex size-full items-center justify-center bg-bur"><span className="font-serif text-28 text-gold/80">Bizz</span></div>}
    {p.category&&<span className="absolute bottom-0 left-0 bg-blk px-2 py-0.5 text-13 font-medium uppercase tracking-wide text-ivory">{p.category}</span>}
  </div>);
}
function Story({p,top}){
  return(<article className="relative">
    <Photo p={p} className={top?'aspect-[16/10]':'aspect-[16/9]'}/>
    <h3 className={`mt-3 font-serif leading-tight ${top?'text-28 md:text-40':'text-22'}`}>
      <Link href={href(p)} className="after:absolute after:inset-0 hover:text-bur hover:underline">{p.title}</Link></h3>
    <Meta p={p}/>
    {p.excerpt&&<p className={`mt-2 text-blk/75 ${top?'text-17':'line-clamp-3 text-15'}`}>{p.excerpt}</p>}
  </article>);
}
function Latest({p}){
  return(<li className="relative flex items-start gap-3 py-3">
    <div className="min-w-0 flex-1">
      <Link href={href(p)} className="block font-serif text-17 font-semibold leading-snug after:absolute after:inset-0 hover:text-bur hover:underline">{p.title}</Link>
      <Meta p={p}/></div>
    {p.cover&&<img src={p.cover} alt="" loading="lazy" decoding="async" className="size-16 shrink-0 rounded-full object-cover"/>}
  </li>);
}
const Column=({title,className='',children})=>(<section className={`min-w-0 ${className}`}>
  <h2 className="mb-4 border-t-4 border-bur pt-3 font-serif text-22">{title}</h2>{children}</section>);

export default function Index({posts,categories,filters}){
  const [top,...rest]=posts.data;const side=rest.slice(0,2),list=rest.slice(2);
  return(<><Head title="News"/>
    <PageHeader title="News and articles" intro="News from Bizz The Guide and our members."/>
    {categories.length>1&&<Chips url="/news" param="category" options={categories} value={filters.category} label="Filter by category"/>}
    {!top?<EmptyState>No articles yet.</EmptyState>:
    <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr_1fr] lg:gap-8">
      <Column title="Top story" className="lg:order-2"><Story p={top} top/></Column>
      {side.length>0&&<Column title="More stories" className="lg:order-1"><div className="space-y-8">{side.map(p=><Story key={p.slug} p={p}/>)}</div></Column>}
      {list.length>0&&<Column title="Latest" className="lg:order-3"><ul className="divide-y divide-blk/10">{list.map(p=><Latest key={p.slug} p={p}/>)}</ul></Column>}
    </div>}
    <Pager page={posts}/></>);
}
