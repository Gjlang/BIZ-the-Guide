import {Link,router} from '@inertiajs/react';
const text=l=>l.label.replace('&laquo; ','').replace(' &raquo;','');
// Laravel paginator links as 44 px pills
export default function Pager({page}){
  if(page.last_page<=1)return null;
  return(<nav aria-label="Pages" className="mt-10 flex flex-wrap justify-center gap-2">{page.links.map((l,i)=>l.url
    ?<Link key={i} href={l.url} preserveScroll aria-current={l.active?'page':undefined} className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-4 text-sm transition-colors ${l.active?'bg-bur text-ivory':'bg-white hover:bg-gold/20'}`}>{text(l)}</Link>
    :<span key={i} aria-hidden="true" className="inline-flex min-h-11 min-w-11 items-center justify-center px-4 text-sm text-blk/30">{text(l)}</span>)}</nav>);
}
// Single-choice filter chips that keep the URL in sync
export function Chips({url,param,options,value,label}){
  const go=v=>router.get(url,v?{[param]:v}:{},{preserveState:true,preserveScroll:true,replace:true});
  return(<div role="group" aria-label={label} className="mb-8 flex flex-wrap gap-2">{[['All',''],...options.map(o=>[o,o])].map(([t,v])=>{const on=(value||'')===v;
    return <button key={t} type="button" aria-pressed={on} onClick={()=>go(v)} className={`min-h-11 rounded-full px-5 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-gold ${on?'bg-bur text-ivory':'bg-white hover:bg-gold/20'}`}>{t}</button>;})}</div>);
}
