import {Head} from '@inertiajs/react';import ScrollLogo from '../../components/ui/scroll-logo';import {Button} from '../../components/kit';
// Public partner page: hero, services (split in two when long), contact
export default function Show({partner:p}){
  const enquire=p.email?<Button href={`mailto:${p.email}`} arrow key="e">Enquire now</Button>:null;
  const site=p.website?<Button href={p.website} external variant="secondary" key="w">Visit website</Button>:null;
  const svc=p.services||[];const half=svc.length>4?Math.ceil(svc.length/2):svc.length;
  const contact=[['Address',p.address],['Phone',p.phone&&<a href={`tel:${p.phone.replace(/[^+\d]/g,'')}`}>{p.phone}</a>],['Mobile',p.mobile&&<a href={`tel:${p.mobile.replace(/[^+\d]/g,'')}`}>{p.mobile}</a>],
    ['Email',p.email&&<a href={`mailto:${p.email}`}>{p.email}</a>],['Opening hours',p.hours]].filter(([,v])=>v);
  const sections=[
    {id:'intro',badge:'Partner',title:p.name,subtitle:p.tagline,description:p.about||p.description,actions:[enquire,site].filter(Boolean)},
    svc.length>0&&{id:'services',badge:'Services',title:'What we do',features:svc.slice(0,half)},
    svc.length>half&&{id:'more-services',badge:'More services',title:'And more',align:'right',features:svc.slice(half)},
    contact.length>0&&{id:'contact',badge:'Contact',title:'Get in touch',align:'center',
      children:<dl className="mx-auto mt-8 grid max-w-xl gap-4 rounded-xl border border-blk/10 bg-white/90 p-6 text-left sm:grid-cols-[auto_1fr] sm:gap-x-6">{contact.map(([k,v])=><div key={k} className="contents">
        <dt className="text-13 font-medium text-blk/70 sm:pt-0.5">{k}</dt><dd className="text-17 [&_a]:text-bur [&_a]:underline [&_a]:underline-offset-4">{v}</dd></div>)}</dl>,
      actions:[enquire,site].filter(Boolean)},
  ].filter(Boolean);
  return(<><Head title={p.name}><meta name="description" content={p.tagline||p.description||''}/></Head>
    {/* Plain link: the home page is Blade, so it needs a full page load */}
    <a href="/#partners-title" className="fixed left-4 top-4 z-50 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white/90 px-4 text-15 font-medium text-blk shadow-sm hover:text-bur focus-visible:outline-2 focus-visible:outline-gold md:left-8">← Bizz The Guide</a>
    <ScrollLogo sections={sections} logo={p.logo} name={p.name}/></>);
}
Show.layout=page=>page; // full-screen page, no member navigation
