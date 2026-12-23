import {useId,useState} from 'react';import {motion} from 'motion/react';import {up} from './motionBits';
// Shared text input: 8 px radius, visible focus ring, error state
export const input="w-full min-h-11 rounded-lg border border-blk/25 bg-white px-4 py-2.5 text-17 text-blk outline-none placeholder:text-blk/60 hover:border-blk/45 focus:border-bur focus:ring-4 focus:ring-gold/40 aria-[invalid=true]:border-red-700 disabled:opacity-60";
export default function Field({label,error,toggle,hint,as='input',...p}){
  const [show,setShow]=useState(false);const Tag=as;const id=useId();const err=error?`${id}-err`:undefined;const h=hint?`${id}-hint`:undefined;
  return(<motion.div variants={up} className="mb-4">
    <label htmlFor={id} className="mb-1.5 block text-15 font-medium">{label}</label>
    <div className="relative"><Tag id={id} {...p} type={toggle&&show?'text':p.type} aria-invalid={error?true:undefined} aria-describedby={[h,err].filter(Boolean).join(' ')||undefined} className={`${input} ${toggle?'pr-20':''}`}/>
      {toggle&&<button type="button" onClick={()=>setShow(!show)} aria-pressed={show} aria-label={show?'Hide password':'Show password'}
        className="absolute inset-y-0 right-1 my-auto h-11 rounded-lg px-3 text-15 font-medium text-bur hover:bg-bur/5 focus-visible:outline-2 focus-visible:outline-gold">{show?'Hide':'Show'}</button>}</div>
    {hint&&<p id={h} className="mt-1.5 text-13 opacity-75">{hint}</p>}
    {error&&<p id={err} role="alert" className="mt-1.5 text-15 text-red-700">{error}</p>}</motion.div>);
}
