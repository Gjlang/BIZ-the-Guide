import {Head,Link,router} from '@inertiajs/react';
import ScrollLogo from '../../components/ui/scroll-logo';import {Back} from '../../components/icons';import {Button,Card,SampleTag} from '../../components/kit';
import {CompanyName,NewsCard,ShortlistButton} from '../../components/cards';
const LABEL={pending_sent:'Request sent',connected:'✓ Connected'};
// Company profile, laid out as scroll sections with the company's logo gliding between them
export default function Show({company:c,status,posts}){
  const connect=()=>router.post(`/networking/connect/${c.id}`,{},{preserveScroll:true});
  const contact=c.contact_email||c.website;
  const action=status==='self'?<Button href="/my-company" key="a">Edit my company</Button>
    :status==='none'?<Button onClick={connect} arrow key="a">Connect</Button>
    :status==='pending_received'?<Button href="/networking" key="a">Respond in networking</Button>
    :status==='no_company'?<Button href="/my-company" key="a">Complete profile to connect</Button>
    :<span key="a" className="inline-flex min-h-11 items-center text-15 font-medium text-bur">{LABEL[status]}</span>;
  const actions=[action,status!=='self'&&<ShortlistButton key="s" c={c}/>].filter(Boolean);
  const story=[['History',c.history],['Ideas',c.ideas],['Recent activities',c.activities]].filter(([,v])=>v).map(([title,description])=>({title,description}));
  const sections=[
    {id:'intro',badge:c.industry||'Company',title:<CompanyName c={c}/>,subtitle:c.tagline,
      before:<p className="mt-4 flex flex-wrap items-center gap-2 text-15 text-blk/70">{c.location}{c.verified&&<span>· Verified member</span>}{c.sample&&<SampleTag/>}</p>,
      children:c.tags.length>0&&<ul className="mt-6 flex flex-wrap gap-2" aria-label="Tags">{c.tags.map(t=><li key={t} className="rounded-full bg-white px-3 py-1 text-13">{t}</li>)}</ul>,
      actions},
    c.about&&{id:'about',badge:'About',title:'About us',description:c.about},
    story.length>0&&{id:'story',badge:'Our story',title:'Our story',align:'right',features:story},
    {id:'contact',badge:'Contact',title:'Get in touch',align:'center',
      children:contact?<Card className="mx-auto mt-8 max-w-xl text-left"><ul>
          {c.contact_email&&<li><a className="inline-flex min-h-11 items-center break-all text-17 text-bur underline underline-offset-4" href={`mailto:${c.contact_email}`}>{c.contact_email}</a></li>}
          {c.website&&<li><a className="inline-flex min-h-11 items-center break-all text-17 text-bur underline underline-offset-4" href={c.website} target="_blank" rel="noopener noreferrer">{c.website}<span className="sr-only"> (opens in a new tab)</span></a></li>}</ul></Card>
        :<p className="mx-auto mt-6 max-w-md text-17 text-blk/75">{status==='self'?'Add a contact email or website to your profile.':'Contact details are shared once you are connected.'}</p>,
      actions:!contact&&status!=='self'&&status!=='connected'?[action]:null},
    posts.length>0&&{id:'news',badge:'News',title:`News from ${c.name}`,align:'center',
      children:<div className="mt-8 grid gap-4 text-left md:grid-cols-2">{posts.map(p=><NewsCard key={p.slug} p={p}/>)}</div>},
  ].filter(Boolean);
  return(<><Head title={c.name}/>
    <Link href="/directory" className="-ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-15 text-bur hover:underline"><Back size={18}/>Directory</Link>
    <ScrollLogo embedded sections={sections} logo={c.logo} initial={c.initial} name={c.name}/></>);
}
