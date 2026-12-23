import {useRef} from 'react';import {Head,Link} from '@inertiajs/react';
import PageTitle from '../../components/PageTitle';import Pager,{Chips} from '../../components/Pager';import {GrantCard} from '../../components/cards';import useScrollReveal from '../../components/useScrollReveal';
export default function Index({grants,industries,filters}){
  const ref=useRef(null);useScrollReveal(ref,[grants.current_page,filters.industry]);
  return(<div ref={ref}><Head title="Grants"/>
    <p className="label text-bur mb-3">Open now, soonest deadline first</p><PageTitle className="mb-3">Government grants</PageTitle>
    <p className="mb-8 max-w-xl text-blk/70">Save a grant and we email you a reminder 7 days before it closes. Your saved grants are on <Link href="/shortlist" className="text-bur underline underline-offset-4">your shortlist</Link>.</p>
    {industries.length>1&&<Chips url="/grants" param="industry" options={industries} value={filters.industry} label="Filter by industry"/>}
    <h2 className="sr-only">Open grants</h2>
    {grants.data.length>0
      ?<div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{grants.data.map(g=><GrantCard key={g.id} g={g}/>)}</div>
      :<p className="rounded-2xl border border-dashed border-blk/20 p-8 text-center text-blk/60">No open grants match.</p>}
    <Pager page={grants}/></div>);
}
