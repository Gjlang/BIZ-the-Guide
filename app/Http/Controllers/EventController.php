<?php
namespace App\Http\Controllers;

use App\Models\{Event,Partner};
use Illuminate\Http\Request;
use Inertia\Inertia;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $mine = $request->user()->events()->pluck('events.id')->all();
        return Inertia::render('Events', [
            'events' => Event::where('starts_at', '>=', now())->orderBy('starts_at')->get()->map(fn ($e) => [
                'id' => $e->id, 'title' => $e->title, 'summary' => $e->summary, 'venue' => $e->venue,
                'date' => $e->starts_at->format('D j M Y, H:i T'), 'day' => $e->starts_at->format('j'), 'month' => $e->starts_at->format('M'), 'sample' => $e->is_sample, 'registered' => in_array($e->id, $mine),
            ]),
            'partners' => Partner::orderBy('name')->get()->map(fn ($p) => [
                'id' => $p->id, 'name' => $p->name, 'description' => $p->description, 'website' => $p->website, 'sample' => $p->is_sample,
                'logo' => $p->logo ? asset($p->logo) : null,
            ]),
        ]);
    }

    public function register(Request $request, Event $event)
    {
        $registered = $request->user()->events()->whereKey($event->id)->exists();
        abort_if(! $registered && $event->starts_at->isPast(), 422, 'This event has already started.'); // cancelling is always allowed
        $on = count($request->user()->events()->toggle($event->id)['attached']) > 0;
        return back()->with('success', $on ? 'You are registered.' : 'Registration cancelled.');
    }
}
