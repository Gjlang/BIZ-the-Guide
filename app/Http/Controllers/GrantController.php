<?php
namespace App\Http\Controllers;

use App\Models\Grant;
use App\Services\GrantService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class GrantController extends Controller
{
    public function index(Request $request)
    {
        $saved = $request->user()->savedGrants()->pluck('grants.id')->all();
        return Inertia::render('Grants/Index', [
            'grants' => Grant::where('deadline', '>=', today())->when($request->industry, fn ($q, $i) => $q->where('industry', $i))
                ->orderBy('deadline')->paginate(9)->withQueryString()->through(fn ($g) => $g->card($saved)),
            'industries' => Grant::whereNotNull('industry')->distinct()->orderBy('industry')->pluck('industry'),
            'filters' => $request->only('industry'),
        ]);
    }

    public function show(Request $request, Grant $grant)
    {
        $saved = $request->user()->savedGrants()->pluck('grants.id')->all();
        return Inertia::render('Grants/Show', ['grant' => $grant->card($saved) + $grant->only('requirements', 'official_url')]);
    }

    public function save(Request $request, Grant $grant, GrantService $grants)
    {
        $saved = $request->user()->savedGrants()->whereKey($grant->id)->exists();
        abort_if(! $saved && $grant->deadline->isPast() && ! $grant->deadline->isToday(), 422, 'This grant has closed.'); // removing is always allowed
        $on = $grants->toggleSave($request->user(), $grant);
        return back()->with('success', $on ? 'Saved. We will email you before it closes.' : 'Removed from saved grants.');
    }
}
