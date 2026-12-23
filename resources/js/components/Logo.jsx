// The supplied logo (docs/reference/logo.jpeg), only resized to public/images/logo-*.webp. Never redraw it.
export default function Logo({size=40,text=true,className=''}){
  return(<span className={`inline-flex items-center gap-3 ${className}`}>
    <img src="/images/logo-160.webp" srcSet="/images/logo-160.webp 1x, /images/logo-320.webp 2x" width={size} height={size}
      alt={text?'':'Bizz The Guide'} className="rounded-lg" style={{width:size,height:size}}/>
    {text&&<span className="font-serif text-lg text-gold">Bizz The Guide</span>}</span>);
}
