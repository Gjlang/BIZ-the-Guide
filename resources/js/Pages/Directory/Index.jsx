import {Head,usePage} from '@inertiajs/react';
import AppLayout from '../../Layouts/AppLayout';
import {EmptyState,PageHeader} from '../../components/kit';import CompanyShowcase from '../../components/ui/company-showcase';
export default function Index({companies}){
  const mine=usePage().props.auth.user?.company_id;
  if(companies.length===0)return(<div className="px-4 py-8 md:px-8 xl:px-12"><Head title="Directory"/><PageHeader title="Company directory"/>
    <EmptyState title="No companies yet">Member companies appear here once they complete their profile.</EmptyState></div>);
  // One screen, no scrolling on desktop: the showcase fills everything under the menu
  return(<><Head title="Directory"/>
    <CompanyShowcase companies={companies} mine={mine} title="Company directory" className="flex min-h-[calc(100svh-4rem)] items-center lg:h-[calc(100svh-4rem)]"/></>);
}
Index.layout=page=><AppLayout full>{page}</AppLayout>;
