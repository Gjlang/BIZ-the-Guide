<?php
namespace App\Services;

use App\Models\{Company,Connection,User};
use App\Notifications\ConnectionUpdate;

class NetworkService
{
    public function statusWith(User $user, Company $other): string
    {
        $mine = $user->company;
        if (! $mine) return 'no_company';
        if ($mine->id === $other->id) return 'self';
        $c = Connection::where(fn ($q) => $q->where('requester_id', $mine->id)->where('receiver_id', $other->id))
            ->orWhere(fn ($q) => $q->where('requester_id', $other->id)->where('receiver_id', $mine->id))->latest('id')->first(); // newest row wins after a decline
        if (! $c) return 'none';
        if ($c->status === 'accepted') return 'connected';
        if ($c->status === 'pending') return $c->requester_id === $mine->id ? 'pending_sent' : 'pending_received';
        return 'none';
    }

    public function connect(User $user, Company $target): string
    {
        if ($this->statusWith($user, $target) !== 'none') return 'Connection not possible.';
        Connection::updateOrCreate(
            ['requester_id' => $user->company->id, 'receiver_id' => $target->id],
            ['status' => 'pending']
        );
        $target->user->notify(new ConnectionUpdate($user->company->name.' wants to connect with you.', route('networking')));
        return 'Connection request sent.';
    }

    public function respond(Connection $connection, User $user, bool $accept): string
    {
        abort_unless($connection->receiver->user_id === $user->id && $connection->status === 'pending', 403);
        $connection->update(['status' => $accept ? 'accepted' : 'declined']);
        if ($accept) {
            $connection->requester->user->notify(new ConnectionUpdate($connection->receiver->name.' accepted your request.', route('networking')));
        }
        return $accept ? 'Connected.' : 'Request declined.';
    }

    public function toggleShortlist(User $user, Company $company): bool
    {
        return count($user->shortlist()->toggle($company->id)['attached']) > 0;
    }

    public function shortlistMany(User $user, array $ids): int
    {
        $ids = Company::whereIn('id', $ids)->where('user_id', '!=', $user->id)->pluck('id')->all();
        $user->shortlist()->syncWithoutDetaching($ids);
        return count($ids);
    }
}
