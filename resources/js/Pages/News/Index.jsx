import {Head} from '@inertiajs/react';
import Pager,{Chips} from '../../components/Pager';import {EmptyState,PageHeader} from '../../components/kit';import {NewsCard} from '../../components/cards';
export default function Index({posts,categories,filters}){
  return(<><Head title="News"/>
    <PageHeader title="News and articles"/>
    {categories.length>1&&<Chips url="/news" param="category" options={categories} value={filters.category} label="Filter by category"/>}
    <h2 className="sr-only">Articles</h2>
    {posts.data.length>0
      // Newest story leads on the first page (2 columns wide)
      ?<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{posts.data.map((p,i)=>{const lead=i===0&&posts.current_page===1;
        return <div key={p.slug} className={lead?'md:col-span-2':''}><NewsCard p={p} lead={lead}/></div>;})}</div>
      :<EmptyState>No articles yet.</EmptyState>}
    <Pager page={posts}/></>);
}
