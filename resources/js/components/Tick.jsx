import {useEffect,useRef} from 'react';
// Checkbox with clear unchecked (empty box), checked (tick) and mixed (dash) states. The label is the 44 px touch target.
export default function Tick({checked,mixed,onChange,label,srLabel}){
  const ref=useRef(null);
  useEffect(()=>{if(ref.current)ref.current.indeterminate=!!mixed&&!checked;},[mixed,checked]); // screen readers announce "mixed"
  const on=checked||mixed;
  return(<label className="relative z-10 inline-flex min-h-11 min-w-11 cursor-pointer select-none items-center justify-center gap-2">
    <input ref={ref} type="checkbox" className="peer sr-only" checked={!!checked} onChange={e=>onChange(e.target.checked)} aria-label={srLabel}/>
    <span aria-hidden="true" className={`grid size-5 place-items-center rounded-[5px] border-2 peer-focus-visible:ring-4 peer-focus-visible:ring-gold/60 ${on?'border-bur bg-bur':'border-blk/45 bg-white peer-hover:border-bur'}`}>
      {checked?<svg viewBox="0 0 16 16" className="size-3.5"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#F3E8D7" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        :mixed?<span className="h-0.5 w-2.5 rounded bg-ivory"/>:null}
    </span>{label&&<span className="text-15">{label}</span>}</label>);
}
