<?php
namespace App\Http\Controllers;

use App\Models\{Company,Connection,Event,Post};
use App\Services\{GrantService,HeadlinesService};
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __invoke(Request $request, GrantService $grants, HeadlinesService $headlines)
    {
        $user = $request->user();
        $short = $user->shortlist()->pluck('companies.id')->all();
        $saved = $user->savedGrants()->pluck('grants.id')->all();
        $mine = $user->company;
        $event = Event::where('starts_at', '>=', now())->orderBy('starts_at')->first();
        return Inertia::render('Dashboard', [
            'company' => $mine?->name,
            'requests' => $mine ? Connection::with('requester')->where('receiver_id', $mine->id)->where('status', 'pending')->latest()->take(3)->get()
                ->map(fn ($c) => ['id' => $c->id, 'company' => $c->requester->card()]) : [],
            'event' => $event ? [
                'title' => $event->title, 'venue' => $event->venue, 'date' => $event->starts_at->format('D j M Y, H:i T'),
                'registered' => $user->events()->whereKey($event->id)->exists(),
            ] : null,
            'news' => Post::published()->latest('published_at')->take(7)->get()->map->card(),
            'companies' => Company::whereNotNull('about')->where('user_id', '!=', $user->id)->latest()->take(4)->get()->map(fn ($c) => $c->card($short)),
            'grants' => $grants->upcoming(3)->map(fn ($g) => $g->card($saved)),
            // Deferred: the page shows first, then the outside headlines load in
            'headlines' => Inertia::defer(fn () => $headlines->all()),
        ]);
    }
}
