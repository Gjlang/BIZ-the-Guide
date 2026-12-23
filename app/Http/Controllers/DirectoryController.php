<?php
namespace App\Http\Controllers;

use App\Models\Company;
use App\Services\{CompanyService,NetworkService};
use Illuminate\Http\Request;
use Inertia\Inertia;

class DirectoryController extends Controller
{
    public function index(Request $request, CompanyService $companies)
    {
        $short = $request->user()->shortlist()->pluck('companies.id')->all();
        return Inertia::render('Directory/Index', [
            'companies' => $companies->directory($request->q, $request->industry, $request->country, $request->boolean('verified'), $request->sort)
                ->paginate(12)->withQueryString()->through(fn ($c) => $c->card($short)),
            'filters' => $request->only('q', 'industry', 'country', 'verified', 'sort'),
            'industries' => Company::whereNotNull('about')->whereNotNull('industry')->distinct()->orderBy('industry')->pluck('industry'),
            'countries' => Company::whereNotNull('about')->whereNotNull('country')->distinct()->orderBy('country')->pluck('country'),
        ]);
    }

    public function show(Request $request, Company $company, NetworkService $network)
    {
        $short = $request->user()->shortlist()->pluck('companies.id')->all();
        $status = $network->statusWith($request->user(), $company);
        // contact details only leave the server for connected members (or the owner)
        $contact = in_array($status, ['connected', 'self']) ? $company->only('website', 'contact_email') : [];
        return Inertia::render('Directory/Show', [
            'company' => $company->card($short) + $company->only('about', 'history', 'ideas', 'activities') + $contact,
            'status' => $status,
            'posts' => $company->posts()->published()->latest('published_at')->take(3)->get()->map->card(),
        ]);
    }

    public function shortlist(Request $request, Company $company, NetworkService $network)
    {
        abort_if($company->user_id === $request->user()->id, 422);
        $on = $network->toggleShortlist($request->user(), $company);
        return back()->with('success', $on ? 'Added to shortlist.' : 'Removed from shortlist.');
    }

    public function bulk(Request $request, NetworkService $network)
    {
        $data = $request->validate(['ids' => 'required|array|max:50', 'ids.*' => 'integer']);
        $n = $network->shortlistMany($request->user(), $data['ids']);
        return back()->with('success', $n.' added to shortlist.');
    }
}
