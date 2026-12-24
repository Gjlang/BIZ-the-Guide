<?php

namespace Database\Seeders;

use App\Models\{Company,User};
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

// Bluedale Group companies in the member directory. Each is owned by a placeholder login
// (an .invalid address that can never receive mail, random password). To hand a company over,
// change its user's email in Admin > Users; they then set a password with "Forgot password".
class BluedaleCompaniesSeeder extends Seeder
{
    public function run(): void
    {
        $common = ['city' => 'Petaling Jaya', 'country' => 'Malaysia', 'website' => 'https://bluedale.com.my', 'contact_email' => 'enquiry@bluedale.com.my', 'is_sample' => false];
        $companies = [
            'bluedale-integrated' => ['Bluedale Integrated', 'Media and Advertising', ['Media', 'Advertising', 'Digital marketing'],
                'Specialize in securing prime media placements through savvy negotiations, ensuring budget savings and effective product promotion.',
                "Part of the Bluedale Group of Companies. A total media solution across media, advertising and digital marketing: media consultation, TV, newspaper, radio and digital advertorials, web and app development, social media and YouTube management, Google My Business, copywriting and event management.\n\nOffice: No. 31-2, Block F2, Level 2, Jalan PJU 1/42a, Dataran Prima, 47301 Petaling Jaya, Selangor. Open 9.00am to 6.00pm, Monday to Friday."],
            'bluedale-media' => ['Bluedale Media', 'Branding', ['Branding', 'Strategy'],
                "We offer expert global branding advice for clients' products, ensuring strategy alignment and a strong return on investment focus.",
                "Part of the Bluedale Group of Companies. We offer expert global branding advice for clients' products, ensuring strategy alignment and a strong return on investment focus."],
            'bluedale-publishing' => ['Bluedale Publishing', 'Publishing', ['Press releases', 'Translation', 'Travel guides'],
                'Offering publishing resources including press release writing, translations, and travel guides.',
                'Part of the Bluedale Group of Companies. Offering publishing resources including press release writing, translations, and travel guides.'],
            'bd-ventures' => ['BD Ventures', 'Events and Activities', ['Advertising', 'Events'],
                'We oversee, schedule, and coordinate advertising, business, and social activities of all sizes.',
                'Part of the Bluedale Group of Companies. We oversee, schedule, and coordinate advertising, business, and social activities of all sizes.'],
        ];
        foreach ($companies as $slug => [$name, $industry, $tags, $tagline, $about]) {
            $user = User::firstOrCreate(['email' => $slug.'@placeholder.invalid'], [
                'name' => $name, 'password' => Str::random(40), 'role' => 'member', 'email_verified_at' => now(),
            ]);
            Company::updateOrCreate(['user_id' => $user->id], $common + [
                'name' => $name, 'slug' => $slug, 'industry' => $industry, 'tags' => $tags,
                'tagline' => $tagline, 'about' => $about, 'logo' => 'uploads/logos/'.$slug.'.png',
            ]);
        }
    }
}
