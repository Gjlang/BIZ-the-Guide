<?php
namespace App\Http\Controllers;

use App\Models\Partner;
use Inertia\Inertia;

class PartnerController extends Controller
{
    // Public partner page (no login needed: partners are shown on the home page)
    public function show(Partner $partner)
    {
        abort_unless($partner->has_page, 404);
        return Inertia::render('Partner/Show', ['partner' => $partner->only(
            'name', 'tagline', 'description', 'about', 'website', 'address', 'phone', 'mobile', 'email', 'hours',
        ) + [
            'logo' => $partner->logo ? asset($partner->logo) : null,
            'services' => collect($partner->services ?? [])->map(fn ($s) => [
                'title' => $s['title'] ?? '', 'description' => $s['description'] ?? '', 'items' => array_values($s['items'] ?? []),
            ])->values(),
        ]]);
    }
}
