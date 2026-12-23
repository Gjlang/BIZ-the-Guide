import {Link,router} from '@inertiajs/react';
const text=l=>l.label.replace('&laquo; ','').replace(' &raquo;','');
// Laravel paginator links as 44 px buttons
export default function Pager({page}){
  if(page.last_page<=1)return null;
  return(<nav aria-label="Pages" className="mt-10 flex flex-wrap justify-center gap-2">{page.links.map((l,i)=>l.url
    ?<Link key={i} href={l.url} preserveScroll aria-current={l.active?'page':undefined} className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg px-4 text-15 focus-visible:outline-2 focus-visible:outline-gold ${l.active?'bg-bur text-ivory':'border border-blk/15 bg-white hover:border-bur'}`}>{text(l)}</Link>
    :<span key={i} aria-hidden="true" className="inline-flex min-h-11 min-w-11 items-center justify-center px-4 text-15 text-blk/60">{text(l)}</span>)}</nav>);
}
// Single-choice filter chips that keep the URL in sync (pills: filters only)
export function Chips({url,param,options,value,label}){
  const go=v=>router.get(url,v?{[param]:v}:{},{preserveState:true,preserveScroll:true,replace:true});
  return(<div role="group" aria-label={label} className="mb-6 flex flex-wrap gap-2">{[['All',''],...options.map(o=>[o,o])].map(([t,v])=>{const on=(value||'')===v;
    return <button key={t} type="button" aria-pressed={on} onClick={()=>go(v)} className={`min-h-11 rounded-full border px-5 text-15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${on?'border-bur bg-bur text-ivory':'border-blk/15 bg-white hover:border-bur'}`}>{t}</button>;})}</div>);
}
