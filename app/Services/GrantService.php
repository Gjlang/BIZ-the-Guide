<?php
namespace App\Services;

use App\Models\{Grant,User};
use App\Notifications\GrantDeadlineReminder;

class GrantService
{
    public function upcoming(int $limit = 0)
    {
        return Grant::where('deadline', '>=', today())->orderBy('deadline')->when($limit, fn ($q) => $q->limit($limit))->get();
    }

    public function toggleSave(User $user, Grant $grant): bool
    {
        return count($user->savedGrants()->toggle($grant->id)['attached']) > 0;
    }

    /** Emails members whose saved grant closes within 7 days. Returns how many were sent. */
    public function sendReminders(): int
    {
        $sent = 0;
        $grants = Grant::whereBetween('deadline', [today(), today()->addDays(7)])->with('savers')->get();
        foreach ($grants as $grant) {
            foreach ($grant->savers as $user) {
                if ($user->pivot->reminded_at || ! $user->hasVerifiedEmail()) continue;
                $user->notify(new GrantDeadlineReminder($grant));
                $grant->savers()->updateExistingPivot($user->id, ['reminded_at' => now()]);
                $sent++;
            }
        }
        return $sent;
    }
}
