import {useEffect,useState} from 'react';import {Head,Link,useForm} from '@inertiajs/react';import {motion} from 'motion/react';
import Field from '../../components/Field';import {Button,PageHeader} from '../../components/kit';import {stagger,up} from '../../components/motionBits';
const Section=({title,hint,children})=>(<motion.fieldset variants={up} className="mb-6 rounded-xl bg-white p-5 md:p-7">
  <legend className="sr-only">{title}</legend><h2 className="font-serif text-22" aria-hidden="true">{title}</h2>{hint&&<p className="mt-1 text-15 text-blk/70">{hint}</p>}
  <motion.div variants={stagger(.04,0)} className="mt-5">{children}</motion.div></motion.fieldset>);
export default function Edit({company,welcome}){
  const c=company||{};
  const {data,setData,post,processing,errors}=useForm({name:c.name||'',industry:c.industry||'',city:c.city||'',country:c.country||'',tagline:c.tagline||'',about:c.about||'',history:c.history||'',ideas:c.ideas||'',activities:c.activities||'',website:c.website||'',contact_email:c.contact_email||'',tags:c.tags||'',logo:null});
  const [preview,setPreview]=useState(c.logo);
  useEffect(()=>{if(!data.logo)return;const u=URL.createObjectURL(data.logo);setPreview(u);return()=>URL.revokeObjectURL(u);},[data.logo]);
  const f=(k,label,extra={})=><Field label={label} value={data[k]} onChange={e=>setData(k,e.target.value)} error={errors[k]} {...extra}/>;
  const area=(k,label,extra)=>f(k,label,{as:'textarea',rows:4,...extra});
  return(<div className="mx-auto max-w-3xl"><Head title="My company"/>
    <PageHeader title={welcome?'Tell us about your company.':'My company'} intro={<>{welcome?'Members find you in the directory once you add an About section. You can skip this and finish later.':'Keep your profile current so other members can find you. Your website and contact email are shown only to members you are connected with.'}
      {c.slug&&!welcome&&<> <Link href={`/directory/${c.slug}`} className="text-bur underline underline-offset-4">View your profile</Link></>}</>}/>
    <motion.form variants={stagger(.08,.3)} initial="hidden" animate="show" onSubmit={e=>{e.preventDefault();post('/my-company',{forceFormData:true,preserveScroll:true});}} noValidate>
      <Section title="The basics">
        {f('name','Company name',{required:true,autoComplete:'organization',maxLength:120})}
        {f('tagline','One-line tagline',{maxLength:160,placeholder:'What you do, in a sentence'})}
        <div className="grid gap-x-4 md:grid-cols-3">{f('industry','Industry',{maxLength:80})}{f('city','City',{autoComplete:'address-level2',maxLength:80})}{f('country','Country',{autoComplete:'country-name',maxLength:80})}</div>
        {f('tags','Tags (comma separated, up to 8)',{maxLength:200,placeholder:'e.g. Export, Food, Retail'})}
        <motion.div variants={up} className="mb-2">
          <p className="mb-1.5 block text-15 font-medium" id="logo-label">Logo</p>
          <div className="flex items-center gap-4">
            {preview?<img src={preview} alt="Logo preview" className="size-16 rounded-lg bg-white object-contain ring-1 ring-blk/10"/>
              :<span aria-hidden="true" className="grid size-16 place-items-center rounded-lg bg-bur text-22 font-semibold text-ivory">{(data.name||'?').charAt(0).toUpperCase()}</span>}
            <label className="inline-flex min-h-11 cursor-pointer items-center rounded-lg border border-blk/25 bg-white px-5 text-15 font-medium hover:border-bur hover:text-bur focus-within:outline-2 focus-within:outline-gold">
              {preview?'Change logo':'Upload logo'}
              <input type="file" accept="image/png,image/jpeg,image/webp" aria-labelledby="logo-label" aria-describedby="logo-hint" aria-invalid={errors.logo?true:undefined} className="sr-only" onChange={e=>e.target.files[0]&&setData('logo',e.target.files[0])}/></label>
          </div>
          <p id="logo-hint" className="mt-2 text-13 text-blk/70">PNG, JPG or WebP, up to 2 MB.</p>
          {errors.logo&&<p role="alert" className="mt-1.5 text-15 text-red-700">{errors.logo}</p>}</motion.div>
      </Section>
      <Section title="Your story" hint="About is required to appear in the directory. The rest is optional.">
        {area('about','About',{maxLength:3000})}{area('history','History',{maxLength:5000})}{area('ideas','Ideas',{maxLength:5000})}{area('activities','Recent activities',{maxLength:5000})}
      </Section>
      <Section title="Contact" hint="Shown only to members you are connected with.">
        <div className="grid gap-x-4 md:grid-cols-2">{f('website','Website',{type:'url',placeholder:'https://',autoComplete:'url',maxLength:190})}{f('contact_email','Contact email',{type:'email',autoComplete:'email',maxLength:190})}</div>
      </Section>
      <motion.div variants={up} className="flex flex-wrap items-center gap-4">
        <Button type="submit" arrow loading={processing}>{processing?'Saving…':'Save profile'}</Button>
        {welcome&&<Link href="/dashboard" className="inline-flex min-h-11 items-center rounded-lg px-2 text-15 text-bur underline underline-offset-4">Skip for now</Link>}</motion.div>
    </motion.form></div>);
}
