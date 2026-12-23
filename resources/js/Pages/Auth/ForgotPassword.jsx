import {Head,Link,useForm,usePage} from '@inertiajs/react';import Field from '../../components/Field';import {Button} from '../../components/kit';import {Up} from '../../components/motionBits';
export default function ForgotPassword(){
  const {status}=usePage().props;const {data,setData,post,processing,errors}=useForm({email:''});
  return(<form onSubmit={e=>{e.preventDefault();post('/forgot-password');}} noValidate>
    <Head title="Forgot password"/>
    <Up as="h1" className="font-serif text-28 md:text-40 mb-3">Forgot password?</Up>
    <Up as="p" className="text-15 text-ivory/75 mb-6">Enter your email and we will send a reset link.</Up>
    {status&&<p role="status" className="mb-4 rounded-lg bg-ivory/10 px-4 py-3 text-15 text-gold">{status}</p>}
    <Field label="Email address" type="email" value={data.email} onChange={e=>setData('email',e.target.value)} error={errors.email} autoComplete="email" required/>
    <Up as="div"><Button variant="gold" type="submit" loading={processing} className="w-full mt-2">Send reset link</Button></Up>
    <Up as="p" className="text-center text-15 mt-6"><Link href="/login" className="font-medium text-gold underline-offset-4 hover:underline">Back to log in</Link></Up>
  </form>);
}
