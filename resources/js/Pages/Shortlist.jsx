import {Head,Link} from '@inertiajs/react';import {motion} from 'motion/react';
import PageTitle from '../components/PageTitle';import {CompanyCard,GrantCard} from '../components/cards';import {stagger,up} from '../components/motionBits';
const Group=({title,count,children,empty,cta})=>(<section className="mb-12" aria-label={title}>
  <div className="mb-5 flex items-baseline justify-between gap-3 border-b border-blk/10 pb-2"><h2 className="font-serif text-2xl">{title} <span className="text-base text-blk/60">({count})</span></h2>{cta}</div>
  {count>0?<motion.div variants={stagger(.06,.2)} initial="hidden" animate="show" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{children}</motion.div>
    :<p className="rounded-2xl border border-dashed border-blk/20 p-6 text-sm text-blk/60">{empty}</p>}</section>);
const More=({href,children})=><Link href={href} className="label inline-flex min-h-11 items-center text-bur hover:text-blk">{children}</Link>;
export default function Shortlist({companies,grants}){
  return(<><Head title="My shortlist"/>
    <p className="label text-bur mb-3">Saved for later</p><PageTitle className="mb-10">My shortlist</PageTitle>
    <Group title="Companies" count={companies.length} cta={<More href="/directory">Browse directory</More>}
      empty={<>No companies yet. Use Shortlist on any company in the <Link href="/directory" className="text-bur underline underline-offset-4">directory</Link>.</>}>
      {companies.map(c=><motion.div key={c.id} variants={up}><CompanyCard c={c}/></motion.div>)}</Group>
    <Group title="Saved grants" count={grants.length} cta={<More href="/grants">All grants</More>}
      empty={<>No saved grants. Save one on any <Link href="/grants" className="text-bur underline underline-offset-4">grant page</Link> to get a reminder before it closes.</>}>
      {grants.map(g=><motion.div key={g.id} variants={up}><GrantCard g={g}/></motion.div>)}</Group></>);
}
