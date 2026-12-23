import {useRef,useState} from 'react';import {Head,Link,router} from '@inertiajs/react';
import {Button,Card,EmptyState,PageHeader,SampleTag,SectionHeader} from '../components/kit';import {CompanyMark,CompanyName} from '../components/cards';
const act=(id,accept)=>router.post(`/networking/${id}/respond`,{accept},{preserveScroll:true});
const Row=({c,children})=>(<Card as="li" className="flex flex-col gap-3 sm:flex-row sm:items-center">
  <div className="flex min-w-0 flex-1 items-center gap-3"><CompanyMark c={c}/>
    <div className="min-w-0"><Link href={`/directory/${c.slug}`} className="text-17 font-semibold hover:text-bur hover:underline"><CompanyName c={c}/></Link>
      <p className="text-13 text-blk/70">{[c.industry,c.location].filter(Boolean).join(' · ')}</p></div>{c.sample&&<SampleTag/>}</div>
  <div className="flex flex-wrap items-center gap-2">{children}</div></Card>);
export default function Networking({hasCompany,incoming,sent,connected,notifications}){
  const tabs=[['requests','Requests',incoming,'No requests waiting.'],['connected','Connected',connected,'No connections yet. Open a company in the directory and choose Connect.'],['sent','Sent',sent,'No requests waiting for a reply.']];
  const [tab,setTab]=useState(incoming.length?'requests':'connected');const refs=useRef({});
  // Arrow keys move between tabs (WAI-ARIA tabs pattern)
  const key=e=>{const i=tabs.findIndex(t=>t[0]===tab);const n=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(!n)return;
    const next=tabs[(i+n+tabs.length)%tabs.length][0];setTab(next);refs.current[next]?.focus();};
  const [,,items,empty]=tabs.find(t=>t[0]===tab);
  return(<><Head title="Networking"/>
    <PageHeader title="Networking" intro="Connect with members from any company page in the directory. Once connected, you can see each other's contact details."/>
    {notifications.length>0&&<section aria-labelledby="note-title" className="mb-10">
      <SectionHeader id="note-title" title="Recent activity"/>
      <ul className="divide-y divide-blk/10 rounded-xl bg-white">{notifications.map(n=><li key={n.id}>
        <Link href={n.url||'/networking'} className="flex min-h-11 items-start gap-3 px-5 py-3 hover:bg-bur/5 focus-visible:outline-2 focus-visible:outline-gold">
          <span className={`mt-2 size-2 shrink-0 rounded-full ${n.unread?'bg-bur':'bg-transparent'}`} aria-hidden="true"/>
          <span className="flex-1 text-15">{n.unread&&<span className="sr-only">New: </span>}{n.message}</span>
          <span className="shrink-0 text-13 text-blk/70">{n.when}</span></Link></li>)}</ul></section>}
    {!hasCompany?<EmptyState title="Complete your profile to start connecting" actions={<Button href="/my-company" arrow>Complete profile</Button>}>
        Members connect company to company, so you need a company profile first.</EmptyState>
    :<>
      <div role="tablist" aria-label="Connections" className="mb-5 flex gap-1 border-b border-blk/10">{tabs.map(([id,label,list])=>
        <button key={id} ref={el=>refs.current[id]=el} role="tab" id={`tab-${id}`} aria-selected={tab===id} aria-controls="tab-panel" tabIndex={tab===id?0:-1} onClick={()=>setTab(id)} onKeyDown={key}
          className={`-mb-px min-h-11 rounded-t-lg border-b-2 px-4 text-15 font-medium focus-visible:outline-2 focus-visible:outline-gold ${tab===id?'border-bur text-bur':'border-transparent text-blk/70 hover:text-blk'}`}>
          {label} <span className={`ml-1 rounded-full px-2 py-0.5 text-13 ${tab===id?'bg-bur text-ivory':'bg-blk/5'}`}>{list.length}</span></button>)}</div>
      <div role="tabpanel" id="tab-panel" aria-labelledby={`tab-${tab}`}>
        {items.length===0?<EmptyState>{empty}</EmptyState>:<ul className="space-y-3">{items.map(i=><Row key={i.id} c={i.company}>
          {tab==='requests'&&<><Button onClick={()=>act(i.id,true)}>Accept<span className="sr-only"> {i.company.name}</span></Button>
            <Button variant="secondary" onClick={()=>act(i.id,false)}>Decline<span className="sr-only"> {i.company.name}</span></Button></>}
          {tab==='connected'&&<Button href={`/directory/${i.company.slug}`} variant="secondary">View contact details<span className="sr-only">: {i.company.name}</span></Button>}
          {tab==='sent'&&<span className="text-15 text-blk/70">Waiting for reply</span>}</Row>)}</ul>}
      </div></>}</>);
}
