import {Link,usePage} from '@inertiajs/react';import {motion} from 'motion/react';
import Logo from '../components/Logo';import {stagger} from '../components/motionBits';
const navLink='inline-flex min-h-11 items-center rounded-lg px-4 focus-visible:outline-2 focus-visible:outline-gold';
export default function AuthLayout({children}){
  const {url,props}=usePage();const signedIn=!!props.auth?.user; // e.g. on Verify email: offer no Log in / Join
  // One screen from md up (header, panels, footer fit 100svh); phones scroll as usual.
  return(<div className="flex min-h-svh flex-col bg-blk md:h-svh">
    <header className="flex items-center justify-between px-4 py-2 md:px-8">
      {/* Plain link: the home page is Blade, not Inertia, so it needs a full page load (an Inertia Link would show it in a modal) */}
      <a href="/" className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"><Logo size={40}/></a>
      {!signedIn&&<nav aria-label="Account" className="flex items-center gap-2 text-15 font-medium">
        {!url.startsWith('/login')&&<Link href="/login" className={`${navLink} text-ivory/90 hover:text-gold`}>Log in</Link>}
        {!url.startsWith('/join')&&<Link href="/join" className={`${navLink} border border-gold/70 text-gold hover:bg-gold hover:text-blk`}>Join</Link>}</nav>}</header>
    <main className="grid flex-1 md:min-h-0 md:grid-cols-[5fr_7fr]">
      {/* Tagline, not a heading: each form page has its own h1. Shown at once, no word-by-word reveal. */}
      <div className="flex flex-col justify-center bg-ivory px-6 py-8 text-blk md:px-12">
        <p className="font-serif text-28 md:text-40">Where Business<br/><span className="italic text-bur">Finds Its Way.</span></p>
        <p className="mt-3 hidden max-w-sm text-15 text-blk/75 sm:block">A private community for business owners to be seen, connect and find what's next.</p>
      </div>
      <div className="auth-form flex items-center justify-center bg-bur px-6 py-10 text-ivory md:min-h-0 md:overflow-y-auto md:p-8">
        <motion.div key={url} variants={stagger(.05,.1)} initial="hidden" animate="show" className="w-full max-w-md">{children}</motion.div></div>
    </main>
    <footer className="flex justify-between gap-4 bg-blk px-4 py-3 text-13 text-ivory/70 md:px-8"><span>© {new Date().getFullYear()} Bizz The Guide</span><span>A private community for business</span></footer>
  </div>);
}
