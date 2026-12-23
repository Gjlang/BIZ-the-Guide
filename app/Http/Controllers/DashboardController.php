<?php
namespace App\Http\Controllers;

use App\Models\{Company,Post};
use App\Services\GrantService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke(Request $request, GrantService $grants)
    {
        $user = $request->user();
        $short = $user->shortlist()->pluck('companies.id')->all();
        $saved = $user->savedGrants()->pluck('grants.id')->all();
        return Inertia::render('Dashboard', [
            'company' => $user->company?->name,
            'news' => Post::published()->latest('published_at')->take(4)->get()->map->card(),
            'companies' => Company::whereNotNull('about')->where('user_id', '!=', $user->id)->latest()->take(4)->get()->map(fn ($c) => $c->card($short)),
            'grants' => $grants->upcoming(3)->map(fn ($g) => $g->card($saved)),
        ]);
    }
}
