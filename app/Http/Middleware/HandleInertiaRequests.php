<?php
namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function share(Request $request): array
    {
        $user = $request->user();
        return [
            ...parent::share($request),
            'auth' => fn () => ['user' => $user ? [ // lazy: a page may mark notifications read before render
                'id' => $user->id, 'name' => $user->name, 'role' => $user->role,
                'company_id' => $user->company?->id,
                'has_profile' => (bool) $user->company?->about,
                'unread' => $user->unreadNotifications()->count(),
            ] : null],
            'flash' => ['success' => fn () => $request->session()->get('success')],
            'status' => fn () => $request->session()->get('status'),
        ];
    }
}
