<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ShortlistController extends Controller
{
    public function __invoke(Request $request)
    {
        $user = $request->user();
        $companies = $user->shortlist()->orderByPivot('created_at', 'desc')->get();
        $grants = $user->savedGrants()->orderBy('deadline')->get();
        return Inertia::render('Shortlist', [
            'companies' => $companies->map(fn ($c) => $c->card($companies->pluck('id')->all())),
            'grants' => $grants->map(fn ($g) => $g->card($grants->pluck('id')->all())),
        ]);
    }
}
