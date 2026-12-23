import {Head,router,usePage} from '@inertiajs/react';import Pill from '../../components/Pill';import {Up} from '../../components/motionBits';
export default function VerifyEmail({email}){
  const {status}=usePage().props;
  return(<div><Head title="Verify email"/>
    <Up as="p" className="label text-gold mb-3">One last step</Up>
    <Up as="h1" className="font-serif text-4xl mb-4">Check your inbox.</Up>
    <Up as="p" className="text-sm text-ivory/75 mb-6">We sent a verification link to <strong className="text-ivory">{email}</strong>. Click it to continue to your company profile.</Up>
    {status&&<p role="status" className="mb-4 rounded-xl bg-ivory/10 px-4 py-3 text-sm text-gold">{status}</p>}
    <Up as="div" className="flex flex-wrap items-center gap-3"><Pill gold onClick={()=>router.post('/verify-email/send')}>Resend email</Pill>
      <button type="button" onClick={()=>router.post('/logout')} className="inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-gold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-gold">Log out</button></Up>
  </div>);
}
