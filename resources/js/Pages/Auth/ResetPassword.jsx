import {Head,useForm} from '@inertiajs/react';import Field from '../../components/Field';import Pill from '../../components/Pill';import {Up} from '../../components/motionBits';
export default function ResetPassword({token,email}){
  const {data,setData,post,processing,errors}=useForm({token,email:email||'',password:'',password_confirmation:''});
  return(<form onSubmit={e=>{e.preventDefault();post('/reset-password');}} noValidate>
    <Head title="Reset password"/>
    <Up as="p" className="label text-gold mb-3">Account help</Up>
    <Up as="h1" className="font-serif text-4xl mb-6">Choose a new password.</Up>
    <Field label="Email address" type="email" value={data.email} onChange={e=>setData('email',e.target.value)} error={errors.email} autoComplete="email" required/>
    <Field label="New password (8+ characters)" type="password" toggle value={data.password} onChange={e=>setData('password',e.target.value)} error={errors.password} autoComplete="new-password" required/>
    <Field label="Confirm password" type="password" value={data.password_confirmation} onChange={e=>setData('password_confirmation',e.target.value)} autoComplete="new-password" required/>
    <Up as="div"><Pill gold type="submit" disabled={processing} className="w-full mt-2">Update password</Pill></Up>
  </form>);
}
