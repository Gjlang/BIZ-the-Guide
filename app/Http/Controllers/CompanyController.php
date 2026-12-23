<?php
namespace App\Http\Controllers;

use App\Services\CompanyService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CompanyController extends Controller
{
    public function edit(Request $request)
    {
        $c = $request->user()->company;
        return Inertia::render('Company/Edit', [
            'company' => $c ? $c->only('name', 'slug', 'industry', 'city', 'country', 'tagline', 'about', 'history', 'ideas', 'activities', 'website', 'contact_email') + ['tags' => implode(', ', $c->tags ?? []), 'logo' => $c->logo_url] : null,
            'welcome' => $request->boolean('welcome'),
        ]);
    }

    // A member can only ever edit their own company (it is looked up from the logged-in user)
    public function update(Request $request, CompanyService $companies)
    {
        $data = $request->validate([
            'name' => 'required|string|max:120', 'industry' => 'nullable|string|max:80', 'city' => 'nullable|string|max:80',
            'country' => 'nullable|string|max:80', 'tagline' => 'nullable|string|max:160', 'about' => 'nullable|string|max:3000',
            'history' => 'nullable|string|max:5000', 'ideas' => 'nullable|string|max:5000', 'activities' => 'nullable|string|max:5000',
            'website' => 'nullable|url:http,https|max:190', 'contact_email' => 'nullable|email|max:190', 'tags' => 'nullable|string|max:200',
            'logo' => 'nullable|image|mimes:png,jpg,jpeg,webp|max:2048',
        ]);
        $companies->save($request->user(), collect($data)->except('logo')->all(), $request->file('logo'));
        return redirect()->route('dashboard')->with('success', 'Company profile saved.');
    }
}
