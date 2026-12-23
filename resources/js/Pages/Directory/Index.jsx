import {useEffect,useRef,useState} from 'react';import {Head,router,usePage} from '@inertiajs/react';
import Pager from '../../components/Pager';import Tick from '../../components/Tick';import {input} from '../../components/Field';
import {Button,EmptyState,PageHeader} from '../../components/kit';import {CompanyCard} from '../../components/cards';
const select=`${input} pr-8`;
export default function Index({companies,filters,industries,countries}){
  const [q,setQ]=useState(filters.q||'');const [sel,setSel]=useState([]);const first=useRef(true);
  const go=p=>router.get('/directory',{...filters,q:q||undefined,...p,page:undefined},{preserveState:true,preserveScroll:true,replace:true,onSuccess:()=>setSel([])});
  // Filter as the member types (after a short pause)
  useEffect(()=>{if(first.current){first.current=false;return;}const t=setTimeout(()=>go({q:q||undefined}),300);return()=>clearTimeout(t);},[q]);
  const filtered=filters.q||filters.industry||filters.country||filters.verified;
  const mine=usePage().props.auth.user?.company_id;const ids=companies.data.filter(c=>c.id!==mine).map(c=>c.id);
  const bulk=()=>router.post('/directory/bulk-shortlist',{ids:sel},{preserveScroll:true,onSuccess:()=>setSel([])});
  const clear=()=>{setQ('');router.get('/directory',{},{preserveScroll:true,replace:true});};
  return(<><Head title="Directory"/>
    <PageHeader title="Company directory" intro="Find member companies by name, industry or location."/>
    <form role="search" onSubmit={e=>e.preventDefault()} className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
      <div><label htmlFor="dir-q" className="mb-1.5 block text-15 font-medium">Search</label>
        <input id="dir-q" type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Company name or what they do" className={input}/></div>
      <div><label htmlFor="dir-ind" className="mb-1.5 block text-15 font-medium">Industry</label>
        <select id="dir-ind" value={filters.industry||''} onChange={e=>go({industry:e.target.value||undefined})} className={select}>
          <option value="">All industries</option>{industries.map(i=><option key={i}>{i}</option>)}</select></div>
      <div><label htmlFor="dir-loc" className="mb-1.5 block text-15 font-medium">Location</label>
        <select id="dir-loc" value={filters.country||''} onChange={e=>go({country:e.target.value||undefined})} className={select}>
          <option value="">All locations</option>{countries.map(c=><option key={c}>{c}</option>)}</select></div>
      <div><label htmlFor="dir-sort" className="mb-1.5 block text-15 font-medium">Sort by</label>
        <select id="dir-sort" value={filters.sort||''} onChange={e=>go({sort:e.target.value||undefined})} className={select}>
          <option value="">Name (A to Z)</option><option value="newest">Newest members</option></select></div>
    </form>
    <div className="mb-6 flex min-h-11 flex-wrap items-center gap-x-4 gap-y-2">
      <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-15">
        <input type="checkbox" className="size-5 accent-bur" checked={!!filters.verified} onChange={e=>go({verified:e.target.checked?1:undefined})}/>Verified only</label>
      <p aria-live="polite" className="text-15 text-blk/70">{companies.total} {companies.total===1?'company':'companies'}</p>
      {filtered&&<button type="button" onClick={clear} className="inline-flex min-h-11 items-center rounded-lg px-2 text-15 font-medium text-bur underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-gold">Clear filters</button>}
      {ids.length>0&&<div className="flex items-center gap-2 sm:ml-auto">
        <Tick checked={sel.length===ids.length} mixed={sel.length>0} onChange={v=>setSel(v?ids:[])} label="Select all"/>
        <Button variant="secondary" onClick={bulk} disabled={sel.length===0}>Shortlist selected{sel.length>0&&` (${sel.length})`}</Button></div>}
    </div>
    <h2 className="sr-only">Results</h2>
    {companies.data.length>0
      ?<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{companies.data.map(c=><CompanyCard key={c.id} c={c} selected={sel.includes(c.id)} onSelect={v=>setSel(v?[...sel,c.id]:sel.filter(x=>x!==c.id))}/>)}</div>
      :<EmptyState title="No companies match" actions={filtered&&<Button variant="secondary" onClick={clear}>Clear filters</Button>}>Try a different name, or widen the industry or location.</EmptyState>}
    <Pager page={companies}/></>);
}
