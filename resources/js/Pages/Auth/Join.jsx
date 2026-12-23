import {Head,Link,useForm} from '@inertiajs/react';import Field from '../../components/Field';import Pill from '../../components/Pill';import {Up} from '../../components/motionBits';
export default function Join(){
  const {data,setData,post,processing,errors}=useForm({name:'',company_name:'',email:'',password:'',password_confirmation:'',terms:false});
  const set=k=>e=>setData(k,e.target.value);
  return(<form onSubmit={e=>{e.preventDefault();post('/join');}} noValidate>
    <Head title="Join"/>
    <Up as="p" className="label text-gold mb-3">Join the community</Up>
    <Up as="h1" className="font-serif text-4xl mb-4">Create your account.</Up>
    <Field label="Your name" value={data.name} onChange={set('name')} error={errors.name} autoComplete="name" required/>
    <Field label="Company name" value={data.company_name} onChange={set('company_name')} error={errors.company_name} autoComplete="organization" required/>
    <Field label="Email address" type="email" value={data.email} onChange={set('email')} error={errors.email} autoComplete="email" required/>
    <div className="grid gap-x-4 sm:grid-cols-2">
    <Field label="Password (8+ chars)" type="password" toggle value={data.password} onChange={set('password')} error={errors.password} autoComplete="new-password" required/>
    <Field label="Confirm password" type="password" value={data.password_confirmation} onChange={set('password_confirmation')} autoComplete="new-password" required/>
    </div>
    <Up className="text-sm mb-6"><label className="inline-flex min-h-11 items-center gap-2"><input type="checkbox" className="h-4 w-4 accent-gold" checked={data.terms} onChange={e=>setData('terms',e.target.checked)} aria-invalid={errors.terms?true:undefined}/>I agree to the terms and privacy policy</label>{errors.terms&&<p role="alert" className="text-red-300">{errors.terms}</p>}</Up>
    <Up as="div"><Pill gold type="submit" done={processing} disabled={processing} className="w-full">{processing?'Creating your account…':'Create account'}</Pill></Up>
    <Up as="p" className="text-center text-sm mt-6">Already a member? <Link href="/login" className="font-medium text-gold underline-offset-4 hover:underline">Log in</Link></Up>
  </form>);
}
