import {useEffect} from 'react';import {Head,Link,useForm,usePage} from '@inertiajs/react';import {motion,useAnimationControls} from 'motion/react';
import Field from '../../components/Field';import Pill from '../../components/Pill';import {Up} from '../../components/motionBits';
export default function Login(){
  const {status}=usePage().props;
  const {data,setData,post,processing,errors,reset}=useForm({email:'',password:'',remember:false});
  const shake=useAnimationControls();
  useEffect(()=>{if(errors.email||errors.password){shake.start({x:[0,-10,10,-8,8,0],transition:{duration:.4}});sessionStorage.removeItem('bizz_wipe');}},[errors]);
  const submit=e=>{e.preventDefault();sessionStorage.setItem('bizz_wipe','1');post('/login',{onFinish:()=>reset('password')});};
  return(<motion.form onSubmit={submit} animate={shake} noValidate>
    <Head title="Sign in"/>
    <Up as="p" className="label text-gold mb-3">Member access</Up>
    <Up as="h1" className="font-serif text-5xl mb-3">Welcome back.</Up>
    <Up as="p" className="text-sm text-ivory/75 mb-6">Sign in to your private business community.</Up>
    {status&&<p role="status" className="mb-4 rounded-xl bg-ivory/10 px-4 py-3 text-sm text-gold">{status}</p>}
    <Field label="Email address" type="email" placeholder="you@company.com" value={data.email} onChange={e=>setData('email',e.target.value)} error={errors.email} autoComplete="email" required/>
    <Field label="Password" type="password" toggle placeholder="Enter your password" value={data.password} onChange={e=>setData('password',e.target.value)} error={errors.password} autoComplete="current-password" required/>
    <Up className="flex items-center justify-between text-sm mb-6"><label className="inline-flex min-h-11 items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-gold" checked={data.remember} onChange={e=>setData('remember',e.target.checked)}/>Remember me</label><Link href="/forgot-password" className="inline-flex min-h-11 items-center font-medium text-gold underline-offset-4 hover:underline">Forgot password?</Link></Up>
    <Up as="div"><Pill gold type="submit" done={processing} disabled={processing} className="w-full">{processing?'Signing in…':'Sign in'}</Pill></Up>
    <Up as="p" className="text-center text-sm mt-6">New to Bizz The Guide? <Link href="/join" className="font-medium text-gold underline-offset-4 hover:underline">Join the community</Link></Up>
  </motion.form>);
}
