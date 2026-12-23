import {Head,router,usePage} from '@inertiajs/react';import {Button} from '../../components/kit';import {Up} from '../../components/motionBits';
export default function VerifyEmail({email}){
  const {status}=usePage().props;
  return(<div><Head title="Verify email"/>
    <Up as="h1" className="font-serif text-28 md:text-40 mb-4">Check your inbox.</Up>
    <Up as="p" className="text-15 text-ivory/75 mb-6">We sent a verification link to <strong className="text-ivory">{email}</strong>. Click it to continue to your company profile.</Up>
    {status&&<p role="status" className="mb-4 rounded-lg bg-ivory/10 px-4 py-3 text-15 text-gold">{status}</p>}
    <Up as="div" className="flex flex-wrap items-center gap-3"><Button variant="gold" onClick={()=>router.post('/verify-email/send')}>Resend email</Button>
      <button type="button" onClick={()=>router.post('/logout')} className="inline-flex min-h-11 items-center rounded-lg px-4 text-15 font-medium text-gold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-gold">Log out</button></Up>
  </div>);
}
