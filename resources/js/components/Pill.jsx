import {Link} from '@inertiajs/react';
const Arrow=()=><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
const Check=()=><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3.5 8.5 3 3 6-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
// done: the round icon morphs from arrow to check (e.g. while a sign-in is going through)
export default function Pill({href,onClick,gold,dark,done,children,type='button',className='',disabled}){
  const cls=`pill ${gold?'pill-gold border border-transparent':dark?'pill-dark border border-transparent':'pill-out'} ${className}`;
  const dot=<span className={`dot ${gold?'bg-blk text-gold':'bg-gold text-blk'}`} aria-hidden="true">{done?<Check/>:<Arrow/>}</span>;
  return href?<Link href={href} className={cls}>{dot}{children}</Link>:<button type={type} onClick={onClick} disabled={disabled} aria-busy={done||undefined} className={cls}>{dot}{children}</button>;
}
