import {useEffect,useState} from 'react';import {Head,Link,useForm} from '@inertiajs/react';import {motion} from 'motion/react';
import PageTitle from '../../components/PageTitle';import Field from '../../components/Field';import Pill from '../../components/Pill';import {stagger,up} from '../../components/motionBits';
const Section=({title,hint,children})=>(<motion.fieldset variants={up} className="mb-8 rounded-2xl bg-white p-5 shadow-sm md:p-7">
  <legend className="sr-only">{title}</legend><h2 className="font-serif text-2xl" aria-hidden="true">{title}</h2>{hint&&<p className="text-sm text-blk/60 mt-1">{hint}</p>}
  <motion.div variants={stagger(.04,0)} className="mt-5">{children}</motion.div></motion.fieldset>);
export default function Edit({company,welcome}){
  const c=company||{};
  const {data,setData,post,processing,errors}=useForm({name:c.name||'',industry:c.industry||'',city:c.city||'',country:c.country||'',tagline:c.tagline||'',about:c.about||'',history:c.history||'',ideas:c.ideas||'',activities:c.activities||'',website:c.website||'',contact_email:c.contact_email||'',tags:c.tags||'',logo:null});
  const [preview,setPreview]=useState(c.logo);
  useEffect(()=>{if(!data.logo)return;const u=URL.createObjectURL(data.logo);setPreview(u);return()=>URL.revokeObjectURL(u);},[data.logo]);
  const f=(k,label,extra={})=><Field label={label} value={data[k]} onChange={e=>setData(k,e.target.value)} error={errors[k]} {...extra}/>;
  const area=(k,label,extra)=>f(k,label,{as:'textarea',rows:4,...extra});
  return(<div className="mx-auto max-w-3xl"><Head title="My Company"/>
    <p className="label text-bur mb-3">{welcome?'Optional step':'Company profile'}</p>
    <PageTitle className="mb-3">{welcome?'Tell us about your company.':'My company'}</PageTitle>
    <p className="text-blk/70 mb-8 max-w-xl">{welcome?'Members find you in the directory once you add an About section. You can skip this and finish later.':'Keep your profile current so other members can find you. Your website and contact email are shown only to members you are connected with.'}
      {c.slug&&!welcome&&<> <Link href={`/directory/${c.slug}`} className="text-bur underline underline-offset-4">View your profile</Link></>}</p>
    <motion.form variants={stagger(.08,.3)} initial="hidden" animate="show" onSubmit={e=>{e.preventDefault();post('/my-company',{forceFormData:true,preserveScroll:true});}} noValidate>
      <Section title="The basics">
        {f('name','Company name',{required:true,autoComplete:'organization',maxLength:120})}
        {f('tagline','One-line tagline',{maxLength:160,placeholder:'What you do, in a sentence'})}
        <div className="grid gap-x-4 md:grid-cols-3">{f('industry','Industry',{maxLength:80})}{f('city','City',{autoComplete:'address-level2',maxLength:80})}{f('country','Country',{autoComplete:'country-name',maxLength:80})}</div>
        {f('tags','Tags (comma separated, up to 8)',{maxLength:200,placeholder:'e.g. Export, Food, Retail'})}
        <motion.div variants={up} className="mb-2">
          <p className="block text-sm font-medium mb-1.5" id="logo-label">Logo</p>
          <div className="flex items-center gap-4">
            {preview?<img src={preview} alt="Logo preview" className="h-16 w-16 rounded-xl object-cover ring-1 ring-blk/10"/>
              :<span aria-hidden="true" className="grid h-16 w-16 place-items-center rounded-xl bg-bur font-serif text-2xl text-gold">{(data.name||'?').charAt(0).toUpperCase()}</span>}
            <label className="inline-flex min-h-11 cursor-pointer items-center rounded-full border border-blk/20 px-5 text-sm transition-colors hover:border-gold focus-within:outline-2 focus-within:outline-gold">
              {preview?'Change logo':'Upload logo'}
              <input type="file" accept="image/png,image/jpeg,image/webp" aria-labelledby="logo-label" aria-describedby="logo-hint" aria-invalid={errors.logo?true:undefined} className="sr-only" onChange={e=>e.target.files[0]&&setData('logo',e.target.files[0])}/></label>
          </div>
          <p id="logo-hint" className="text-xs text-blk/60 mt-2">PNG, JPG or WebP, up to 2 MB.</p>
          {errors.logo&&<p role="alert" className="text-sm text-red-700 mt-1.5">{errors.logo}</p>}</motion.div>
      </Section>
      <Section title="Your story" hint="About is required to appear in the directory. The rest is optional.">
        {area('about','About',{maxLength:3000})}{area('history','History',{maxLength:5000})}{area('ideas','Ideas',{maxLength:5000})}{area('activities','Recent activities',{maxLength:5000})}
      </Section>
      <Section title="Contact" hint="Shown only to members you are connected with.">
        <div className="grid gap-x-4 md:grid-cols-2">{f('website','Website',{type:'url',placeholder:'https://',autoComplete:'url',maxLength:190})}{f('contact_email','Contact email',{type:'email',autoComplete:'email',maxLength:190})}</div>
      </Section>
      <motion.div variants={up} className="flex flex-wrap items-center gap-4">
        <Pill dark type="submit" done={processing} disabled={processing}>{processing?'Saving…':'Save profile'}</Pill>
        {welcome&&<Link href="/dashboard" className="inline-flex min-h-11 items-center px-2 text-bur underline underline-offset-4">Skip for now</Link>}</motion.div>
    </motion.form></div>);
}
