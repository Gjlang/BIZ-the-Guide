<?php
namespace Database\Seeders;

use App\Models\{Company,Event,Grant,Partner,Post,Setting,User};
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // CHANGE THIS PASSWORD right after the first login
        User::updateOrCreate(['email' => 'admin@example.com'], [
            'name' => 'Admin', 'password' => 'ChangeMe-12345', 'role' => 'admin', 'email_verified_at' => now(),
        ]);

        $companies = [
            ['Batik.co (Sample)', 'Heritage Craft', 'Jakarta', 'Indonesia', ['Export Retail', 'B2B Supply'], true],
            ['Meridian Advisory (Sample)', 'Advisory', 'Singapore', 'Singapore', ['Consulting'], true],
            ['Harbor Logistics (Sample)', 'Logistics', 'Kuala Lumpur', 'Malaysia', ['Freight', 'Warehousing'], false],
            ['Greenleaf Foods (Sample)', 'Food & Beverage', 'Penang', 'Malaysia', ['Export', 'Organic'], false],
            ['Atlas Digital (Sample)', 'Technology', 'Bangkok', 'Thailand', ['Software', 'Automation'], true],
        ];
        foreach ($companies as $i => [$name, $industry, $city, $country, $tags, $verified]) {
            $user = User::firstOrCreate(['email' => 'sample'.($i + 1).'@example.com'], [
                'name' => 'Sample Member '.($i + 1), 'password' => Str::random(24), 'role' => 'member', 'email_verified_at' => now(),
            ]);
            Company::updateOrCreate(['user_id' => $user->id], [
                'name' => $name, 'slug' => Str::slug($name), 'industry' => $industry, 'city' => $city, 'country' => $country,
                'tagline' => 'Sample profile for prototype navigation.',
                'about' => 'Sample company description. Replace with real member content.',
                'history' => 'Sample history: founded as a family business and grown across the region.',
                'ideas' => 'Sample idea: joint showcases with partner companies.',
                'activities' => 'Sample activities: trade missions and partner events.',
                'tags' => $tags, 'is_verified' => $verified, 'is_sample' => true,
            ]);
        }

        $posts = [
            ['Trade & Export', 'Sample Article: Regional Heritage Brands Expand Cross-Border Distribution', 'Illustrative member story highlighting joint logistics and embassy trade showcase partnerships.'],
            ['Policy Brief', 'Sample Article: Q1 Innovation Voucher Criteria Updated for SMEs', 'Summary of sample eligibility requirements for manufacturing and sustainability applicants.'],
            ['Member Story', 'Sample Article: How a Family Workshop Found Its First Overseas Buyer', 'An example of the story format members can publish.'],
        ];
        foreach ($posts as $i => [$cat, $title, $excerpt]) {
            Post::updateOrCreate(['slug' => Str::slug($title)], [
                'category' => $cat, 'title' => $title, 'excerpt' => $excerpt, 'body' => $excerpt."\n\nThis is sample content for the prototype. Replace it from the admin panel.",
                'status' => 'published', 'published_at' => now()->subDays($i + 1), 'is_sample' => true,
            ]);
        }

        $grants = [
            ['Export Market Readiness Grant', 'Trade', 40, 'Sample industry grant for trade missions and international certification.'],
            ['Green Operations Transition Fund', 'Manufacturing', 55, 'Sample capital support for energy-efficient manufacturing upgrades.'],
            ['Digital Adoption Voucher', 'Technology', 10, 'Sample voucher for software and automation adoption.'],
        ];
        foreach ($grants as [$title, $industry, $days, $summary]) {
            Grant::updateOrCreate(['slug' => Str::slug($title)], [
                'title' => $title, 'industry' => $industry, 'summary' => $summary,
                'requirements' => "Sample requirements:\n- Registered local business\n- Active for at least 12 months\n- Application form and supporting documents",
                'deadline' => now()->addDays($days)->toDateString(), 'official_url' => 'https://example.com', 'is_sample' => true,
            ]);
        }

        foreach ([['Sample Members Networking Evening', 21, 'Kuala Lumpur'], ['Sample Grants Briefing Roundtable', 35, 'Online']] as [$t, $d, $venue]) {
            Event::updateOrCreate(['slug' => Str::slug($t)], [
                'title' => $t, 'summary' => 'Sample event for prototype navigation.', 'venue' => $venue,
                'starts_at' => now()->addDays($d)->setTime(18, 30), 'is_sample' => true,
            ]);
        }

        Partner::updateOrCreate(['name' => 'Sample Embassy Trade Desk'], ['description' => 'Sample partner: trade showcase support.', 'is_sample' => true]);
        Partner::updateOrCreate(['name' => 'Sample Craft Association'], ['description' => 'Sample partner: heritage craft export programmes.', 'is_sample' => true]);
        Partner::updateOrCreate(['name' => 'Sample Halal Export Council'], ['description' => 'Sample partner: certification and export guidance.', 'is_sample' => true]);
        Partner::updateOrCreate(['name' => 'Sample SME Growth Fund'], ['description' => 'Sample partner: early-stage funding for members.', 'is_sample' => true]);
        Partner::updateOrCreate(['name' => 'Sample ASEAN Logistics Hub'], ['description' => 'Sample partner: shipping and fulfilment across the region.', 'is_sample' => true]);
        Partner::updateOrCreate(['name' => 'Sample Creative Trade Network'], ['description' => 'Sample partner: design and media services for exporters.', 'is_sample' => true]);

        foreach (['tagline' => 'Where Business Finds Its Way.', 'contact_email' => 'hello@example.com'] as $k => $v) {
            Setting::firstOrCreate(['key' => $k], ['value' => $v]);
        }
    }
}
