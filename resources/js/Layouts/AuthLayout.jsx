import {Link,usePage} from '@inertiajs/react';import {motion} from 'motion/react';import Logo from '../components/Logo';import BackgroundPaths from '../components/ui/background-paths';import {ease,stagger} from '../components/motionBits';
const word={hidden:{y:'110%'},show:{y:0,transition:{duration:.8,ease}}};
const navLink='inline-flex min-h-11 items-center rounded-full px-4 focus-visible:outline-2 focus-visible:outline-gold';
export default function AuthLayout({children}){
  const {url,props}=usePage();const signedIn=!!props.auth?.user; // e.g. on Verify email: offer no Log in / Join
  // One screen from md up (header, panels, footer fit 100svh); phones scroll as usual.
  return(<div className="min-h-svh flex flex-col bg-blk md:h-svh">
    <header className="flex items-center justify-between px-4 py-2 md:px-8">
      {/* Plain link: the home page is Blade, not Inertia, so it needs a full page load (an Inertia Link would show it in a modal) */}
      <a href="/" className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"><Logo size={40}/></a>
      {!signedIn&&<nav aria-label="Account" className="flex items-center gap-1 text-sm font-medium md:gap-3">
        <Link href="/login" className={`${navLink} ${url.startsWith('/login')?'text-gold':'text-ivory/90 hover:text-gold'}`}>Log in</Link>
        <Link href="/join" className={`${navLink} border border-gold/70 px-5 text-gold hover:bg-gold hover:text-blk`}>Join</Link></nav>}</header>
    <main className="flex-1 grid md:min-h-0 md:grid-cols-2">
      <div className="relative isolate overflow-hidden bg-ivory text-bur flex flex-col items-center justify-center text-center px-6 py-8 md:p-10">
        <BackgroundPaths/>
        <div className="mb-4 rounded-2xl shadow-[0_18px_40px_#5B172955] md:mb-6"><Logo size={112} text={false} className="[&_img]:rounded-2xl [&_img]:size-20! md:[&_img]:size-28!"/></div>
        <p className="label text-bur/80 mb-4 hidden sm:block">The private business community</p>
        {/* Tagline, not a heading: each form page has its own h1 */}
        <motion.p variants={stagger(.1,.5)} initial="hidden" animate="show" className="font-serif text-4xl md:text-[clamp(2.5rem,min(4.5vw,7vh),3.75rem)] text-blk leading-tight">
          <span className="block overflow-hidden">{['Where','Business'].map(w=><motion.span key={w} variants={word} className="inline-block mr-3">{w}</motion.span>)}</span>
          <span className="block overflow-hidden italic text-bur pb-1">{['Finds','Its','Way.'].map(w=><motion.span key={w} variants={word} className="inline-block mr-3">{w}</motion.span>)}</span></motion.p>
        <motion.span initial={{scaleX:0}} animate={{scaleX:1}} transition={{delay:1.4,duration:.8,ease}} className="block h-px w-40 bg-gold mt-3 origin-left" aria-hidden="true"/>
        <p className="text-blk/75 mt-6 max-w-sm text-sm hidden sm:block">A trusted place to be seen, build meaningful connections, and discover what's next for your business.</p>
      </div>
      <div className="auth-form bg-bur text-ivory flex items-center justify-center px-6 py-10 md:min-h-0 md:overflow-y-auto md:p-8">
        <motion.div key={url} variants={stagger(.08,.4)} initial="hidden" animate="show" className="w-full max-w-md">{children}</motion.div></div>
    </main>
    <footer className="flex justify-between gap-4 px-4 py-3 text-xs bg-blk text-ivory/70 md:px-8"><span>© {new Date().getFullYear()} Bizz The Guide</span><span className="text-gold">A private community for business</span></footer>
  </div>);
}
