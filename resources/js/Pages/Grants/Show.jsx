import {Head,Link} from '@inertiajs/react';
import {Back} from '../../components/icons';import {Button,Card,SampleTag} from '../../components/kit';import {Deadline,SaveGrantButton} from '../../components/cards';
export default function Show({grant:g}){
  return(<div className="mx-auto max-w-3xl"><Head title={g.title}/>
    <Link href="/grants" className="mb-4 -ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-15 text-bur hover:underline"><Back size={18}/>All grants</Link>
    <p className="mb-2 flex flex-wrap items-center gap-2 text-15 text-blk/70">{g.industry&&<span>Industry: {g.industry}</span>}{g.sample&&<SampleTag/>}</p>
    <h1 className="mb-6 font-serif text-28 md:text-40">{g.title}</h1>
    <Card className="mb-8 flex flex-wrap items-center justify-between gap-3"><Deadline g={g}/><SaveGrantButton g={g}/></Card>
    {g.summary&&<p className="mb-8 text-17 text-blk/80">{g.summary}</p>}
    {g.requirements&&<section className="mb-8"><h2 className="mb-2 font-serif text-22">Requirements</h2><p className="whitespace-pre-line text-17 text-blk/80">{g.requirements}</p></section>}
    {g.official_url&&<Button href={g.official_url} external arrow>Apply on the official page</Button>}
    {g.saved&&g.days_left>=0&&<p className="mt-3 text-15 text-blk/70">We will email you 7 days before the deadline.</p>}</div>);
}
