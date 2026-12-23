import {Head,Link,useForm,usePage} from '@inertiajs/react';import Field from '../../components/Field';import Pill from '../../components/Pill';import {Up} from '../../components/motionBits';
export default function ForgotPassword(){
  const {status}=usePage().props;const {data,setData,post,processing,errors}=useForm({email:''});
  return(<form onSubmit={e=>{e.preventDefault();post('/forgot-password');}} noValidate>
    <Head title="Forgot password"/>
    <Up as="p" className="label text-gold mb-3">Account help</Up>
    <Up as="h1" className="font-serif text-4xl mb-3">Forgot password?</Up>
    <Up as="p" className="text-sm text-ivory/75 mb-6">Enter your email and we will send a reset link.</Up>
    {status&&<p role="status" className="mb-4 rounded-xl bg-ivory/10 px-4 py-3 text-sm text-gold">{status}</p>}
    <Field label="Email address" type="email" value={data.email} onChange={e=>setData('email',e.target.value)} error={errors.email} autoComplete="email" required/>
    <Up as="div"><Pill gold type="submit" disabled={processing} className="w-full mt-2">Send reset link</Pill></Up>
    <Up as="p" className="text-center text-sm mt-6"><Link href="/login" className="font-medium text-gold underline-offset-4 hover:underline">Back to log in</Link></Up>
  </form>);
}
