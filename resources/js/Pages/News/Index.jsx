import {useRef} from 'react';import {Head} from '@inertiajs/react';
import PageTitle from '../../components/PageTitle';import Pager,{Chips} from '../../components/Pager';import {FeaturedNewsCard} from '../../components/cards';import useScrollReveal from '../../components/useScrollReveal';
export default function Index({posts,categories,filters}){
  const ref=useRef(null);useScrollReveal(ref,[posts.current_page,filters.category]);
  return(<div ref={ref}><Head title="News"/>
    <p className="label text-bur mb-3">Community</p><PageTitle className="mb-8">News and articles</PageTitle>
    {categories.length>1&&<Chips url="/news" param="category" options={categories} value={filters.category} label="Filter by category"/>}
    <h2 className="sr-only">Articles</h2>
    {posts.data.length>0
      // Newest story leads on the first page (2 columns wide); the rest use the same card at grid size
      ?<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{posts.data.map((p,i)=>{const lead=i===0&&posts.current_page===1;
        return <div key={p.slug} data-reveal className={lead?'md:col-span-2':''}><FeaturedNewsCard p={p} small={!lead} cover={lead?"aspect-[16/9] md:aspect-[21/9]":undefined}/></div>;})}</div>
      :<p className="rounded-2xl border border-dashed border-blk/20 p-8 text-center text-blk/60">No articles yet.</p>}
    <Pager page={posts}/></div>);
}
