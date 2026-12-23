<?php
namespace App\Http\Controllers;

use App\Models\{Company,Connection};
use App\Services\NetworkService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class NetworkingController extends Controller
{
    public function index(Request $request)
    {
        $mine = $request->user()->company;
        $rows = $mine ? Connection::with(['requester', 'receiver'])
            ->where(fn ($q) => $q->where('requester_id', $mine->id)->orWhere('receiver_id', $mine->id))->latest()->get() : collect();
        $item = fn ($c, $other) => ['id' => $c->id, 'company' => $other->card()];
        $user = $request->user();
        $notes = $user->notifications()->latest()->take(10)->get()->map(fn ($n) => [
            'id' => $n->id, 'message' => $n->data['message'] ?? '', 'url' => $n->data['url'] ?? null,
            'when' => $n->created_at->diffForHumans(), 'unread' => $n->read_at === null,
        ]);
        $user->unreadNotifications()->update(['read_at' => now()]); // opening this page clears the header badge
        return Inertia::render('Networking', [
            'notifications' => $notes,
            'hasCompany' => (bool) $mine,
            'incoming' => $rows->where('status', 'pending')->where('receiver_id', $mine?->id)->map(fn ($c) => $item($c, $c->requester))->values(),
            'sent' => $rows->where('status', 'pending')->where('requester_id', $mine?->id)->map(fn ($c) => $item($c, $c->receiver))->values(),
            'connected' => $rows->where('status', 'accepted')->map(fn ($c) => $item($c, $c->requester_id === $mine->id ? $c->receiver : $c->requester))->values(),
        ]);
    }

    public function connect(Request $request, Company $company, NetworkService $network)
    {
        return back()->with('success', $network->connect($request->user(), $company));
    }

    public function respond(Request $request, Connection $connection, NetworkService $network)
    {
        $data = $request->validate(['accept' => 'required|boolean']);
        return back()->with('success', $network->respond($connection, $request->user(), $data['accept']));
    }
}
