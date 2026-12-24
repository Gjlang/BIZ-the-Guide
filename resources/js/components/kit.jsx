import {Link} from '@inertiajs/react';
// Shared building blocks for the member area. Buttons and inputs use an 8 px radius, cards 12 px; pills are for filters and tags only.

const base='inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-15 font-medium select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:translate-y-px disabled:pointer-events-none disabled:opacity-60';
const variants={
  primary:'bg-bur text-ivory hover:bg-[#4A1221]',
  gold:'bg-gold text-blk hover:bg-[#E2C48A]',            // main action on a dark background
  secondary:'border border-blk/25 bg-white text-blk hover:border-bur hover:text-bur',
  ghost:'text-bur hover:bg-bur/5',
};
const Arrow=()=><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Spinner=()=><span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"/>;

// arrow: only for the one main action on a page. loading: shows a spinner, disables the button and sets aria-busy.
export function Button({href,external,variant='primary',arrow,loading,disabled,type='button',className='',children,...p}){
  const cls=`group ${base} ${variants[variant]} ${className}`;
  const body=<>{loading&&<Spinner/>}{children}{arrow&&!loading&&<Arrow/>}</>;
  if(external)return <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...p}>{body}<span className="sr-only"> (opens in a new tab)</span></a>;
  if(href&&/^(mailto|tel):/.test(href))return <a href={href} className={cls} {...p}>{body}</a>; // not an Inertia page visit
  if(href)return <Link href={href} className={cls} {...p}>{body}</Link>;
  return <button type={type} disabled={disabled||loading} aria-busy={loading||undefined} className={cls} {...p}>{body}</button>;
}

export const Card=({as:Tag='div',className='',...p})=><Tag className={`card text-blk ${className}`} {...p}/>;

// Page title with an optional intro line and actions. No reveal mask, so descenders are never clipped.
export function PageHeader({title,intro,children}){
  return(<header className="mb-8 flex flex-wrap items-end justify-between gap-4">
    <div className="max-w-2xl"><h1 className="font-serif text-28 md:text-40">{title}</h1>
      {intro&&<p className="mt-2 text-17 text-blk/75">{intro}</p>}</div>
    {children}</header>);
}

// Section title with one link on the right (e.g. "View all news")
export function SectionHeader({id,title,href,link,children}){
  return(<div className="mb-4 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-1">
    <h2 id={id} className="font-serif text-22">{title}</h2>
    {children}{href&&<Link href={href} className="inline-flex min-h-11 items-center text-15 font-medium text-bur underline-offset-4 hover:underline">{link}</Link>}</div>);
}

export function EmptyState({title,children,actions,className=''}){
  return(<div className={`rounded-xl border border-blk/10 bg-white px-6 py-8 text-center ${className}`}>
    {title&&<p className="text-17 font-medium">{title}</p>}
    {children&&<p className="mx-auto mt-1 max-w-md text-15 text-blk/70">{children}</p>}
    {actions&&<div className="mt-5 flex flex-wrap justify-center gap-3">{actions}</div>}</div>);
}

// One small tag per demo item
export const SampleTag=({dark})=><span className={`inline-flex shrink-0 items-center rounded-full px-2 py-0.5 text-13 ${dark?'bg-ivory/10 text-ivory/85':'bg-blk/5 text-blk/70'}`}>Sample</span>;
