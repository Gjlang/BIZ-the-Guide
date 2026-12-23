import {Head} from '@inertiajs/react';
import {Button,EmptyState,PageHeader,SectionHeader} from '../components/kit';import {CompanyCard,GrantCard} from '../components/cards';
export default function Shortlist({companies,grants}){
  const none=companies.length===0&&grants.length===0;
  return(<><Head title="My shortlist"/>
    <PageHeader title="My shortlist" intro="Companies and grants you saved to come back to."/>
    {none?<EmptyState title="Nothing saved yet" actions={<><Button href="/directory">Browse companies</Button><Button href="/grants" variant="secondary">See open grants</Button></>}>
        Use Shortlist on a company, or Save on a grant, and it appears here. Saved grants also get a reminder email 7 days before they close.</EmptyState>
    :<>
      <section aria-labelledby="sl-companies" className="mb-12">
        <SectionHeader id="sl-companies" title={`Companies (${companies.length})`} href="/directory" link="Browse directory"/>
        {companies.length>0?<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{companies.map(c=><CompanyCard key={c.id} c={c}/>)}</div>
          :<EmptyState actions={<Button href="/directory" variant="secondary">Browse companies</Button>}>No companies saved yet.</EmptyState>}</section>
      <section aria-labelledby="sl-grants">
        <SectionHeader id="sl-grants" title={`Saved grants (${grants.length})`} href="/grants" link="All grants"/>
        {grants.length>0?<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{grants.map(g=><GrantCard key={g.id} g={g}/>)}</div>
          :<EmptyState actions={<Button href="/grants" variant="secondary">See open grants</Button>}>No grants saved yet. Saved grants get a reminder email 7 days before they close.</EmptyState>}</section>
    </>}</>);
}
