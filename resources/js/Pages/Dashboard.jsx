import {useState} from 'react';import {Deferred,Head,Link,router,usePage} from '@inertiajs/react';
import Tick from '../components/Tick';import {Headlines,HeadlinesLoading} from '../components/Headlines';import {Button,Card,PageHeader,SectionHeader} from '../components/kit';
import {CompanyCard,CompanyName,Deadline,NewsCard,NewsPrimary,NewsThumb} from '../components/cards';
// Small panel for the "needs action" row: title, one link, then a short list or a one-line empty message
const Panel=({title,href,link,empty,children})=>(<Card className="flex flex-col">
  <div className="mb-3 flex items-baseline justify-between gap-3"><h3 className="text-17 font-semibold">{title}</h3>
    <Link href={href} className="inline-flex min-h-11 items-center text-15 font-medium text-bur underline-offset-4 hover:underline">{link}</Link></div>
  {empty?<p className="text-15 text-blk/70">{empty}</p>:children}</Card>);
export default function Dashboard({company,requests,event,news,companies,grants,headlines}){
  const {auth}=usePage().props;const [sel,setSel]=useState([]);
  const others=companies.filter(c=>c.id!==auth.user.company_id).map(c=>c.id);
  const first=auth.user.name?.split(' ')[0];
  const bulk=()=>router.post('/directory/bulk-shortlist',{ids:sel},{preserveScroll:true,onSuccess:()=>setSel([])});
  return(<><Head title="Dashboard"/>
    <PageHeader title={first?`Welcome back, ${first}.`:'Welcome back.'} intro={company}/>
    {!auth.user.has_profile&&<div className="mb-8 flex flex-col gap-3 rounded-xl border border-bur/20 bg-white px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
      <p className="text-15"><span className="font-semibold">Complete your company profile</span> so members can find you in the directory.</p>
      <Button href="/my-company" arrow className="shrink-0 self-start sm:self-auto">Complete profile</Button></div>}

    <section aria-labelledby="action-title" className="mb-12">
      <h2 id="action-title" className="sr-only">Needs your attention</h2>
      <div className="grid gap-4 md:grid-cols-3">
        <Panel title="Connection requests" href="/networking" link="Open networking" empty={requests.length===0&&'No requests waiting.'}>
          <ul className="divide-y divide-blk/10">{requests.map(r=><li key={r.id} className="flex items-center justify-between gap-3 py-2">
            <span className="min-w-0 text-15 font-medium"><CompanyName c={r.company}/></span>
            <Link href="/networking" className="inline-flex min-h-11 shrink-0 items-center text-15 text-bur underline underline-offset-4">Respond<span className="sr-only"> to {r.company.name}</span></Link></li>)}</ul>
        </Panel>
        <Panel title="Grants closing soon" href="/grants" link="All grants" empty={grants.length===0&&'No open grants right now.'}>
          <ul className="divide-y divide-blk/10">{grants.map(g=><li key={g.id} className="py-2">
            <Link href={`/grants/${g.slug}`} className="text-15 font-medium hover:text-bur hover:underline">{g.title}</Link><Deadline g={g}/></li>)}</ul>
        </Panel>
        <Panel title="Next event" href="/events" link="All events" empty={!event&&'No upcoming events.'}>
          {event&&<><p className="text-17 font-medium">{event.title}</p>
            <p className="mt-1 text-15 text-blk/75">{event.date}</p>{event.venue&&<p className="text-15 text-blk/75">{event.venue}</p>}
            <p className={`mt-3 text-15 font-medium ${event.registered?'text-bur':'text-blk/70'}`}>{event.registered?'✓ You are registered':'Not registered yet'}</p></>}
        </Panel>
      </div>
    </section>

    <section aria-labelledby="news-title" className="mb-12">
      <SectionHeader id="news-title" title="Latest news" href="/news" link="View all news"/>
      {news.length===0?<p className="text-15 text-blk/70">No news yet.</p>:<>
      {/* One large primary story beside up to two secondary stories */}
      <div className="grid gap-4 lg:grid-cols-3 lg:grid-rows-2">
        <div className={news.length>1?'lg:col-span-2 lg:row-span-2':'lg:col-span-3 lg:row-span-2'}><NewsPrimary p={news[0]}/></div>
        {news.slice(1,3).map(p=><NewsCard key={p.slug} p={p}/>)}
      </div>
      {/* Then a row of date-thumbnail cards */}
      {news.length>3&&<div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{news.slice(3).map(p=><NewsThumb key={p.slug} p={p}/>)}</div>}</>}
    </section>

    <section aria-labelledby="headlines-title" className="mb-12">
      <SectionHeader id="headlines-title" title="Business headlines"/>
      <p className="-mt-2 mb-5 text-15 text-blk/70">The latest from Business Today, CNBC and CNN Business. Stories open on their site.</p>
      <Deferred data="headlines" fallback={<HeadlinesLoading/>}><Headlines sources={headlines??[]}/></Deferred>
    </section>

    <section aria-labelledby="companies-title">
      <SectionHeader id="companies-title" title="New companies" href="/directory" link="Browse directory">
        {others.length>0&&<div className="flex items-center gap-2 sm:ml-auto">
          <Tick checked={sel.length===others.length} mixed={sel.length>0} onChange={v=>setSel(v?others:[])} label="Select all"/>
          {sel.length>0&&<Button variant="secondary" onClick={bulk}>Shortlist selected ({sel.length})</Button>}</div>}
      </SectionHeader>
      {companies.length===0?<p className="text-15 text-blk/70">No other companies yet.</p>:
      <div className="grid gap-4 sm:grid-cols-2">{companies.map(c=><CompanyCard key={c.id} c={c} selected={sel.includes(c.id)} onSelect={v=>setSel(v?[...sel,c.id]:sel.filter(x=>x!==c.id))}/>)}</div>}
    </section></>);
}
