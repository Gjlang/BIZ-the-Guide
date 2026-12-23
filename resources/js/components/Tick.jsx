import {motion} from 'motion/react';
// Checkbox whose tick draws itself; the label is the 44 px touch target, the ring shows keyboard focus
export default function Tick({checked,onChange,label,srLabel}){
  return(<label className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 cursor-pointer select-none">
    <input type="checkbox" className="peer sr-only" checked={checked} onChange={e=>onChange(e.target.checked)} aria-label={srLabel}/>
    <span className={`grid place-items-center w-5 h-5 rounded border transition-colors peer-focus-visible:ring-4 peer-focus-visible:ring-gold/50 ${checked?'bg-bur border-bur':'bg-white border-blk/30'}`}>
      <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" aria-hidden="true"><motion.path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#D4AF6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" initial={false} animate={{pathLength:checked?1:0}} transition={{duration:.25}}/></svg>
    </span>{label&&<span className="text-xs">{label}</span>}</label>);
}
