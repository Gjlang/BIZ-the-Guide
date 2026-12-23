import {Head,Link,router} from '@inertiajs/react';import {motion} from 'motion/react';
import PageTitle from '../components/PageTitle';import Pill from '../components/Pill';import {CompanyMark,VerifiedBadge} from '../components/cards';import {stagger,up} from '../components/motionBits';
const act=(id,accept)=>router.post(`/networking/${id}/respond`,{accept},{preserveScroll:true});
const Row=({c,children})=>(<motion.li variants={up} className="card flex flex-col gap-4 text-blk sm:flex-row sm:items-center">
  <div className="flex min-w-0 flex-1 items-center gap-3"><CompanyMark c={c}/>
    <div className="min-w-0"><Link href={`/directory/${c.slug}`} className="font-medium hover:text-bur">{c.name}</Link> {c.verified&&<VerifiedBadge/>}
      <p className="text-xs text-blk/60">{[c.industry,c.location,c.sample&&'Sample'].filter(Boolean).join(' · ')}</p></div></div>
  <div className="flex flex-wrap items-center gap-2">{children}</div></motion.li>);
const Sec=({title,items,empty,children})=>(<section className="mb-12" aria-label={title}>
  <h2 className="mb-4 border-b border-blk/10 pb-2 font-serif text-2xl">{title} <span className="text-base text-blk/60">({items.length})</span></h2>
  {items.length>0?<motion.ul variants={stagger(.06,.2)} initial="hidden" animate="show" className="space-y-3">{items.map(children)}</motion.ul>
    :<p className="rounded-2xl border border-dashed border-blk/20 p-5 text-sm text-blk/60">{empty}</p>}</section>);
export default function Networking({hasCompany,incoming,sent,connected,notifications}){
  return(<div className="mx-auto max-w-3xl"><Head title="Networking"/>
    <p className="label text-bur mb-3">Your connections</p><PageTitle className="mb-3">Networking</PageTitle>
    <p className="mb-10 max-w-xl text-blk/70">Connect with members from any company page in the <Link href="/directory" className="text-bur underline underline-offset-4">directory</Link>. Once connected, you can see each other's contact details.</p>
    {!hasCompany&&<div className="mb-10 flex flex-col gap-4 rounded-2xl bg-bur p-6 text-ivory sm:flex-row sm:items-center sm:justify-between">
      <p>Add your company profile to start connecting.</p><Pill gold href="/my-company" className="shrink-0 self-start sm:self-auto">Add company</Pill></div>}
    {notifications.length>0&&<section className="mb-12" aria-label="Notifications">
      <h2 className="mb-4 border-b border-blk/10 pb-2 font-serif text-2xl">Notifications</h2>
      <ul className="divide-y divide-blk/10 rounded-2xl bg-white shadow-sm">{notifications.map(n=><li key={n.id}>
        <Link href={n.url||'/networking'} className="flex min-h-11 items-start gap-3 px-5 py-3 hover:bg-gold/10">
          <span className={`mt-2 h-2 w-2 shrink-0 rounded-full ${n.unread?'bg-gold':'bg-transparent'}`} aria-hidden="true"/>
          <span className="flex-1 text-sm">{n.unread&&<span className="sr-only">New: </span>}{n.message}</span>
          <span className="shrink-0 text-xs text-blk/60">{n.when}</span></Link></li>)}</ul></section>}
    <Sec title="Requests to you" items={incoming} empty="No requests waiting.">{i=><Row key={i.id} c={i.company}>
      <Pill dark onClick={()=>act(i.id,true)} className="text-sm">Accept</Pill>
      <button onClick={()=>act(i.id,false)} className="min-h-11 rounded-full border border-blk/20 px-5 text-sm transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-gold">Decline<span className="sr-only"> {i.company.name}</span></button></Row>}</Sec>
    <Sec title="Connected" items={connected} empty="No connections yet.">{i=><Row key={i.id} c={i.company}>
      <Link href={`/directory/${i.company.slug}`} className="inline-flex min-h-11 items-center text-sm text-bur underline underline-offset-4">View contact details<span className="sr-only">: {i.company.name}</span></Link></Row>}</Sec>
    <Sec title="Requests you sent" items={sent} empty="No pending requests.">{i=><Row key={i.id} c={i.company}>
      <span className="inline-flex min-h-11 items-center rounded-full bg-bur/10 px-4 text-sm text-bur">Waiting for reply</span></Row>}</Sec></div>);
}
