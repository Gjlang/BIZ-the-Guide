import {useRef,useState} from 'react';import {Head,Link,router} from '@inertiajs/react';
import PageTitle from '../../components/PageTitle';import Pill from '../../components/Pill';import Pager from '../../components/Pager';import {input} from '../../components/Field';import {CompanyCard} from '../../components/cards';import useScrollReveal from '../../components/useScrollReveal';
export default function Index({companies,filters,industries}){
  const ref=useRef(null);const [q,setQ]=useState(filters.q||'');
  useScrollReveal(ref,[companies.current_page,companies.data.length]);
  const go=p=>router.get('/directory',{q:q||undefined,industry:filters.industry,...p},{preserveState:true,replace:true});
  const filtered=filters.q||filters.industry;
  return(<div ref={ref}><Head title="Directory"/>
    <p className="label text-bur mb-3">Members</p><PageTitle className="mb-8">Company directory</PageTitle>
    <form role="search" onSubmit={e=>{e.preventDefault();go({q:q||undefined});}} className="mb-4 grid gap-3 sm:grid-cols-[1fr_auto_auto]">
      <input type="search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Search by name or description" aria-label="Search companies" className={input}/>
      <select value={filters.industry||''} onChange={e=>go({industry:e.target.value||undefined})} aria-label="Industry" className={`${input} sm:w-56`}>
        <option value="">All industries</option>{industries.map(i=><option key={i}>{i}</option>)}</select>
      <Pill dark type="submit" className="justify-self-start">Search</Pill></form>
    <div className="mb-6 flex min-h-11 flex-wrap items-center gap-x-4 text-sm text-blk/70">
      <p aria-live="polite">{companies.total} {companies.total===1?'company':'companies'}{filtered&&' found'}</p>
      {filtered&&<Link href="/directory" className="inline-flex min-h-11 items-center text-bur underline underline-offset-4">Clear filters</Link>}</div>
    <h2 className="sr-only">Results</h2>
    {companies.data.length>0
      ?<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{companies.data.map(c=><CompanyCard key={c.id} c={c}/>)}</div>
      :<p className="rounded-2xl border border-dashed border-blk/20 p-8 text-center text-blk/60">No companies match your search.</p>}
    <Pager page={companies}/>
  </div>);
}
