import {Head,Link,router} from '@inertiajs/react';import {motion} from 'motion/react';
import PageTitle from '../../components/PageTitle';import Pill from '../../components/Pill';import {Back} from '../../components/icons';
import {CompanyMark,NewsCard,ShortlistButton,VerifiedBadge} from '../../components/cards';import {stagger,up} from '../../components/motionBits';
const LABEL={none:'Connect',pending_sent:'Request sent',pending_received:'Respond in Networking',connected:'Connected',no_company:'Add your company first'};
const Block=({t,v})=>v?<motion.section variants={up} className="mb-8"><h2 className="font-serif text-2xl mb-2">{t}</h2><p className="whitespace-pre-line leading-relaxed text-blk/80">{v}</p></motion.section>:null;
export default function Show({company:c,status,posts}){
  const connect=()=>router.post(`/networking/connect/${c.id}`,{},{preserveScroll:true});
  const contact=c.contact_email||c.website;
  return(<div className="mx-auto max-w-3xl"><Head title={c.name}/>
    <Link href="/directory" className="mb-6 -ml-2 inline-flex min-h-11 items-center gap-2 px-2 text-sm text-bur hover:text-blk"><Back size={18}/>Directory</Link>
    <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center">
      <CompanyMark c={c} size="w-20 h-20 text-4xl"/>
      <div className="min-w-0">
        <p className="label text-bur mb-2">{[c.industry,c.sample&&'Sample'].filter(Boolean).join(' · ')}</p>
        <PageTitle>{c.name}</PageTitle>
        {c.verified&&<p className="mt-2 inline-flex items-center gap-1.5 text-sm text-blk/70"><VerifiedBadge/>Verified member</p>}
        {(c.location||c.tagline)&&<p className="mt-2 text-blk/70">{[c.location,c.tagline].filter(Boolean).join(' · ')}</p>}</div></header>
    {c.tags.length>0&&<ul className="mb-8 flex flex-wrap gap-2" aria-label="Tags">{c.tags.map(t=><li key={t} className="rounded-full bg-white px-3 py-1 text-xs">{t}</li>)}</ul>}
    <div className="mb-10 flex flex-wrap items-center gap-3">
      {status==='self'?<Pill dark href="/my-company">Edit my company</Pill>
        :status==='none'?<Pill dark onClick={connect}>Connect</Pill>
        :status==='pending_received'?<Pill dark href="/networking">Respond in Networking</Pill>
        :status==='no_company'?<Pill dark href="/my-company">Add your company first</Pill>
        :<span className="inline-flex min-h-11 items-center rounded-full bg-bur/10 px-5 text-sm text-bur">{LABEL[status]}</span>}
      {status!=='self'&&<ShortlistButton c={c}/>}</div>
    <motion.div variants={stagger(.08,.3)} initial="hidden" animate="show">
      <Block t="About" v={c.about}/><Block t="History" v={c.history}/><Block t="Ideas" v={c.ideas}/><Block t="Recent activities" v={c.activities}/>
      {contact&&<motion.section variants={up} className="mb-8 rounded-2xl bg-white p-6 shadow-sm"><h2 className="font-serif text-2xl mb-3">Contact</h2>
        <ul className="space-y-1">{c.contact_email&&<li><a className="inline-flex min-h-11 items-center text-bur underline underline-offset-4 break-all" href={`mailto:${c.contact_email}`}>{c.contact_email}</a></li>}
          {c.website&&<li><a className="inline-flex min-h-11 items-center text-bur underline underline-offset-4 break-all" href={c.website} target="_blank" rel="noopener noreferrer">{c.website}<span className="sr-only"> (opens in a new tab)</span></a></li>}</ul></motion.section>}
      {!contact&&status!=='self'&&status!=='connected'&&<motion.p variants={up} className="mb-8 rounded-2xl border border-dashed border-blk/20 p-5 text-sm text-blk/60">Contact details are shared once you are connected.</motion.p>}
    </motion.div>
    {posts.length>0&&<section><h2 className="font-serif text-2xl mb-3">News from {c.name}</h2><div className="space-y-4">{posts.map(p=><NewsCard key={p.slug} p={p}/>)}</div></section>}</div>);
}
