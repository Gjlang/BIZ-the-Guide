<?php
namespace App\Http\Controllers;

use App\Models\{Partner, Setting};

class LandingController extends Controller
{
    // Blade view with full SEO meta tags; React animates it as an island
    public function __invoke()
    {
        return view('landing', ['content' => [
            'tagline' => Setting::get('tagline', 'Where Business Finds Its Way.'),
            'contact' => Setting::get('contact_email', 'hello@example.com'),
        ], 'partners' => Partner::orderBy('name')->get(['name', 'logo', 'website', 'is_sample'])]);
    }
}
