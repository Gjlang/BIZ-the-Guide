import {Head,Link} from '@inertiajs/react';import PageTitle from '../../components/PageTitle';import {Back} from '../../components/icons';
export default function Show({post}){
  return(<article className="mx-auto max-w-2xl"><Head title={post.title}/>
    <Link href="/news" className="mb-6 -ml-2 inline-flex min-h-11 items-center gap-2 px-2 text-sm text-bur hover:text-blk"><Back size={18}/>All news</Link>
    <p className="label text-bur mb-3">{[post.sample&&'Sample',post.category].filter(Boolean).join(' · ')}</p>
    <PageTitle className="mb-4">{post.title}</PageTitle>
    <p className="mb-8 text-sm text-blk/60"><time>{post.published}</time>{post.company&&<> · <Link href={`/directory/${post.company_slug}`} className="text-bur underline underline-offset-4">{post.company}</Link></>}</p>
    {post.excerpt&&<p className="mb-6 font-serif text-xl leading-relaxed text-blk/80">{post.excerpt}</p>}
    <div className="whitespace-pre-line text-lg leading-relaxed text-blk/80">{post.body}</div>
    <Link href="/news" className="mt-12 inline-flex min-h-11 items-center gap-2 text-bur underline underline-offset-4"><Back size={18}/>Back to all news</Link></article>);
}
