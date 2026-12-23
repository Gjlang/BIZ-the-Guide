import {Head,Link} from '@inertiajs/react';
import Pager,{Chips} from '../../components/Pager';import {EmptyState,PageHeader} from '../../components/kit';import {GrantCard} from '../../components/cards';
export default function Index({grants,industries,filters}){
  return(<><Head title="Grants"/>
    <PageHeader title="Government grants" intro={<>Open grants, soonest deadline first. Save one and we email you 7 days before it closes. Saved grants are on <Link href="/shortlist" className="text-bur underline underline-offset-4">your shortlist</Link>.</>}/>
    {industries.length>1&&<Chips url="/grants" param="industry" options={industries} value={filters.industry} label="Filter by industry"/>}
    <h2 className="sr-only">Open grants</h2>
    {grants.data.length>0
      ?<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{grants.data.map(g=><GrantCard key={g.id} g={g}/>)}</div>
      :<EmptyState title="No open grants match">Try another industry, or check back soon.</EmptyState>}
    <Pager page={grants}/></>);
}
