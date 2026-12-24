import {Head,Link} from '@inertiajs/react';import {Back} from '../../components/icons';import {SampleTag} from '../../components/kit';
export default function Show({post}){
  return(<article className="mx-auto max-w-3xl"><Head title={post.title}/>
    <Link href="/news" className="mb-4 -ml-2 inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-15 text-bur hover:underline"><Back size={18}/>All news</Link>
    <p className="mb-2 flex flex-wrap items-center gap-2 text-15"><span className="font-medium text-bur">{post.category}</span>{post.sample&&<SampleTag/>}</p>
    <h1 className="mb-3 font-serif text-28 md:text-40">{post.title}</h1>
    <p className="mb-8 text-15 text-blk/70"><time>{post.published}</time>{post.company&&<> · <Link href={`/directory/${post.company_slug}`} className="text-bur underline underline-offset-4">{post.company}</Link></>}</p>
    {post.cover&&<img src={post.cover} alt="" className="mb-8 aspect-[16/9] w-full rounded-xl object-cover"/>}
    {post.excerpt&&<p className="mb-6 font-serif text-22 text-blk/80">{post.excerpt}</p>}
    <div className="whitespace-pre-line text-17 text-blk/80">{post.body}</div>
    <Link href="/news" className="mt-12 inline-flex min-h-11 items-center gap-2 text-15 text-bur underline underline-offset-4"><Back size={18}/>Back to all news</Link></article>);
}
