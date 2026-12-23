import {Head,router} from '@inertiajs/react';
import {Button,Card,EmptyState,PageHeader,SampleTag,SectionHeader} from '../components/kit';
export default function Events({events,partners}){
  const toggle=e=>router.post(`/events/${e.id}/register`,{},{preserveScroll:true});
  return(<><Head title="Events and partners"/>
    <PageHeader title="Events and partners"/>
    <section aria-labelledby="events-title" className="mb-12">
      <SectionHeader id="events-title" title="Upcoming events"/>
      {events.length>0?<ul className="grid gap-4 md:grid-cols-2">{events.map(e=>(<Card as="li" key={e.id} className="flex gap-4">
        <div className="flex h-18 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-bur text-ivory" aria-hidden="true"><span className="text-28 font-semibold leading-none">{e.day}</span><span className="mt-1 text-13">{e.month}</span></div>
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-start justify-between gap-2"><h3 className="text-17 font-semibold leading-snug">{e.title}</h3>{e.sample&&<SampleTag/>}</div>
          <p className="mt-1 text-15 text-blk/75">{e.date}</p>
          {e.venue&&<p className="text-15 text-blk/75">{e.venue}</p>}
          {e.summary&&<p className="mt-2 text-15 text-blk/75">{e.summary}</p>}
          <div className="mt-4 flex flex-wrap items-center gap-3">{e.registered
            ?<><span className="inline-flex items-center gap-1.5 text-15 font-medium text-bur">✓ Registered</span>
              <Button variant="ghost" onClick={()=>toggle(e)}>Cancel registration<span className="sr-only">: {e.title}</span></Button></>
            :<Button onClick={()=>toggle(e)}>Register<span className="sr-only">: {e.title}</span></Button>}</div></div></Card>))}</ul>
      :<EmptyState>No upcoming events. Check back soon.</EmptyState>}</section>
    <section aria-labelledby="partners-title">
      <SectionHeader id="partners-title" title="Partners"/>
      {partners.length>0?<ul className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-3">{partners.map(p=>(<li key={p.id} className="flex min-h-14 min-w-0 items-center gap-3 border-b border-blk/10 py-2">
        {p.logo&&<img src={p.logo} alt="" className="size-10 rounded-lg bg-white object-contain"/>}
        <div className="min-w-0 flex-1">{p.website
          ?<a href={p.website} target="_blank" rel="noopener noreferrer" className="text-15 font-medium hover:text-bur hover:underline">{p.name}<span className="sr-only"> (opens in a new tab)</span></a>
          :<span className="text-15 font-medium">{p.name}</span>}
          {p.description&&<p className="truncate text-13 text-blk/70">{p.description}</p>}</div>
        {p.sample&&<SampleTag/>}</li>))}</ul>
      :<EmptyState>No partners listed yet.</EmptyState>}</section></>);
}
