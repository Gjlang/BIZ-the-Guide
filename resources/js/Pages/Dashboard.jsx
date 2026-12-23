import {useState} from 'react';import {Head,Link,router,usePage} from '@inertiajs/react';import {motion} from 'motion/react';
import Pill from '../components/Pill';import PageTitle from '../components/PageTitle';import Tick from '../components/Tick';
import {CompactNewsCard,CompanyCard,FeaturedNewsCard,GrantCard} from '../components/cards';import {stagger,up} from '../components/motionBits';
const Col=({title,href,children,right})=>(<motion.section variants={stagger(.1,.4)} initial="hidden" animate="show" className="space-y-4" aria-label={title}>
  <div className="flex min-h-11 justify-between items-center gap-3 border-b border-blk/10 pb-2"><h2 className="font-serif text-2xl">{title}</h2>
    {right||<Link href={href} className="label inline-flex min-h-11 items-center text-bur hover:text-blk">View all<span className="sr-only"> {title}</span></Link>}</div>{children}</motion.section>);
const Empty=({children})=><p className="rounded-2xl border border-dashed border-blk/20 p-5 text-sm text-blk/60">{children}</p>;
export default function Dashboard({company,news,companies,grants}){
  const {auth}=usePage().props;const [sel,setSel]=useState([]);
  const all=sel.length===companies.filter(c=>c.id!==auth.user.company_id).length&&sel.length>0;
  const first=auth.user.name?.split(' ')[0];
  const bulk=()=>router.post('/directory/bulk-shortlist',{ids:sel},{preserveScroll:true,onSuccess:()=>setSel([])});
  return(<>
    <Head title="Dashboard"/>
    <div className="mb-10">
      <motion.p variants={up} initial="hidden" animate="show" className="label text-bur mb-3">Member overview{company&&` · ${company}`}</motion.p>
      <PageTitle>{first?`Welcome back, ${first}.`:'Welcome back.'}</PageTitle>
      {auth.user.role==='admin'&&<p className="text-blk/70 mt-3 max-w-md text-sm">Sample items are labelled. Replace them with real content in the admin panel.</p>}
    </div>
    {!auth.user.has_profile&&<motion.div variants={up} initial="hidden" animate="show" className="mb-10 flex flex-col gap-5 rounded-2xl bg-bur p-6 text-ivory shadow-lg sm:flex-row sm:items-center sm:justify-between md:p-8">
      <div><p className="label text-gold mb-2">One step left</p><h2 className="font-serif text-2xl md:text-3xl">Complete your company profile</h2>
        <p className="text-ivory/80 text-sm mt-2 max-w-md">Your company appears in the directory once it has an About section.</p></div>
      <Pill gold href="/my-company" className="shrink-0 self-start sm:self-auto">Complete profile</Pill></motion.div>}
    {/* News: one featured story beside a list of compact ones (blog-grid layout) */}
    <motion.section variants={stagger(.1,.3)} initial="hidden" animate="show" aria-labelledby="news-title" className="mb-14">
      <div className="mb-6 flex items-end justify-between gap-4 border-b border-blk/10 pb-3">
        <div><p className="label text-bur mb-1">From the community</p><h2 id="news-title" className="font-serif text-3xl md:text-4xl">Latest news</h2></div>
        <Link href="/news" className="label inline-flex min-h-11 items-center text-bur hover:text-blk">View all<span className="sr-only"> news</span></Link></div>
      {news.length===0?<Empty>No news yet.</Empty>:
      <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
        <motion.div variants={up} className={news.length>1?'lg:col-span-3':'lg:col-span-5'}><FeaturedNewsCard p={news[0]}/></motion.div>
        {news.length>1&&<div className="flex flex-col gap-2 lg:col-span-2">
          <p className="label px-3 pb-1 text-blk/50">More stories</p>
          {news.slice(1).map(p=><motion.div key={p.slug} variants={up} className="border-b border-blk/10 pb-2 last:border-0"><CompactNewsCard p={p}/></motion.div>)}
          <Link href="/news" className="group mt-auto inline-flex min-h-11 items-center gap-2 self-start px-3 text-sm font-medium text-bur">Browse all news<span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></Link>
        </div>}
      </div>}
    </motion.section>
    <div className="grid gap-12 lg:grid-cols-3 lg:gap-8">
      <div className="lg:col-span-2">
      <Col title="New companies" right={companies.length>0&&<div className="flex items-center gap-1">
        <Tick checked={all} onChange={v=>setSel(v?companies.filter(c=>c.id!==auth.user.company_id).map(c=>c.id):[])} label="Select all"/>
        {sel.length>0&&<Pill dark onClick={bulk} className="text-sm">Shortlist {sel.length}</Pill>}</div>}>
        <div className="grid gap-4 sm:grid-cols-2">{companies.map(c=><motion.div key={c.id} variants={up}><CompanyCard c={c} selected={sel.includes(c.id)} onSelect={v=>setSel(v?[...sel,c.id]:sel.filter(x=>x!==c.id))}/></motion.div>)}</div>
        {companies.length===0&&<Empty>No other companies yet.</Empty>}
        {companies.length>0&&<div className="flex flex-wrap gap-x-5"><Link href="/directory" className="label inline-flex min-h-11 items-center text-bur hover:text-blk">Browse the directory</Link>
          <Link href="/shortlist" className="label inline-flex min-h-11 items-center text-bur hover:text-blk">My shortlist</Link></div>}</Col>
      </div>
      <Col title="Grant deadlines" href="/grants">{grants.map(g=><motion.div key={g.id} variants={up}><GrantCard g={g}/></motion.div>)}
        {grants.length===0&&<Empty>No open grants right now.</Empty>}</Col>
    </div></>);
}
