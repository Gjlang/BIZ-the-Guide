import {Head,Link,router} from '@inertiajs/react';
import {Back} from '../../components/icons';import {Button,Card,SampleTag} from '../../components/kit';
import {CompanyMark,CompanyName,NewsCard,ShortlistButton} from '../../components/cards';
const LABEL={pending_sent:'Request sent',connected:'✓ Connected'};
const Block=({t,v})=>v?<section className="mb-8"><h2 className="mb-2 font-serif text-22">{t}</h2><p className="whitespace-pre-line text-17 text-blk/80">{v}</p></section>:null;
export default function Show({company:c,status,posts}){
  const connect=()=>router.post(`/networking/connect/${c.id}`,{},{preserveScroll:true});
  const contact=c.contact_email||c.website;
  return(<div className="max-w-3xl"><Head title={c.name}/>
    <Link href="/directory" className="mb-4 -ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-15 text-bur hover:underline"><Back size={18}/>Directory</Link>
    <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center">
      <CompanyMark c={c} size="size-20 text-28"/>
      <div className="min-w-0">
        <h1 className="font-serif text-28 md:text-40"><CompanyName c={c}/></h1>
        <p className="mt-1 flex flex-wrap items-center gap-2 text-15 text-blk/70">{[c.industry,c.location].filter(Boolean).join(' · ')}{c.verified&&<span>· Verified member</span>}{c.sample&&<SampleTag/>}</p>
        {c.tagline&&<p className="mt-2 text-17 text-blk/80">{c.tagline}</p>}</div></header>
    {c.tags.length>0&&<ul className="mb-6 flex flex-wrap gap-2" aria-label="Tags">{c.tags.map(t=><li key={t} className="rounded-full bg-white px-3 py-1 text-13">{t}</li>)}</ul>}
    <div className="mb-10 flex flex-wrap items-center gap-3">
      {status==='self'?<Button href="/my-company">Edit my company</Button>
        :status==='none'?<Button onClick={connect} arrow>Connect</Button>
        :status==='pending_received'?<Button href="/networking">Respond in networking</Button>
        :status==='no_company'?<Button href="/my-company">Complete profile to connect</Button>
        :<span className="inline-flex min-h-11 items-center text-15 font-medium text-bur">{LABEL[status]}</span>}
      {status!=='self'&&<ShortlistButton c={c}/>}</div>
    <Block t="About" v={c.about}/><Block t="History" v={c.history}/><Block t="Ideas" v={c.ideas}/><Block t="Recent activities" v={c.activities}/>
    {contact?<Card className="mb-8"><h2 className="mb-2 font-serif text-22">Contact</h2>
        <ul>{c.contact_email&&<li><a className="inline-flex min-h-11 items-center break-all text-17 text-bur underline underline-offset-4" href={`mailto:${c.contact_email}`}>{c.contact_email}</a></li>}
          {c.website&&<li><a className="inline-flex min-h-11 items-center break-all text-17 text-bur underline underline-offset-4" href={c.website} target="_blank" rel="noopener noreferrer">{c.website}<span className="sr-only"> (opens in a new tab)</span></a></li>}</ul></Card>
      :status!=='self'&&status!=='connected'&&<p className="mb-8 rounded-xl bg-white px-5 py-4 text-15 text-blk/75">Contact details are shared once you are connected.</p>}
    {posts.length>0&&<section><h2 className="mb-4 font-serif text-22">News from {c.name}</h2><div className="grid gap-4">{posts.map(p=><NewsCard key={p.slug} p={p}/>)}</div></section>}</div>);
}
