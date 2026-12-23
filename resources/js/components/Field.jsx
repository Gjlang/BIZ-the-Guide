import {useId,useState} from 'react';import {motion} from 'motion/react';import {up} from './motionBits';
export const input="w-full rounded-xl border border-blk/20 bg-white/70 px-4 py-3 text-blk outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/30 aria-[invalid=true]:border-red-700";
export default function Field({label,error,toggle,as='input',...p}){
  const [show,setShow]=useState(false);const Tag=as;const id=useId();const err=error?`${id}-err`:undefined;
  return(<motion.div variants={up} className="mb-4">
    <label htmlFor={id} className="block text-sm font-medium mb-1.5">{label}</label>
    <div className="relative"><Tag id={id} {...p} type={toggle&&show?'text':p.type} aria-invalid={error?true:undefined} aria-describedby={err} className={`${input} ${toggle?'pr-20':''}`}/>
      {toggle&&<button type="button" onClick={()=>setShow(!show)} aria-pressed={show} aria-label={show?'Hide password':'Show password'}
        className="absolute inset-y-0 right-1 my-auto h-11 rounded-lg px-3 text-sm font-medium text-bur hover:bg-bur/5 focus-visible:outline-2 focus-visible:outline-gold">{show?'Hide':'Show'}</button>}</div>
    {error&&<p id={err} role="alert" className="text-sm text-red-700 mt-1.5">{error}</p>}</motion.div>);
}
