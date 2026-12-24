<?php
namespace Database\Seeders;

use App\Models\{Event,Grant,Partner,Post,Setting,User};
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    // Bluedale Integrated partner page, from bluedale.com.my (Bluedale Group of Companies)
    private const BLUEDALE_PAGE = [
        'slug' => 'bluedale-integrated',
        'tagline' => 'Total media solutions: media, advertising and digital marketing.',
        'about' => 'Part of the Bluedale Group of Companies. We secure prime media placements through savvy negotiation, so clients save on budget and promote their products effectively.',
        'website' => 'https://bluedale.com.my',
        'address' => "No. 31-2, Block F2, Level 2, Jalan PJU 1/42a, Dataran Prima, 47301 Petaling Jaya, Selangor",
        'phone' => '+603-7886 9219', 'mobile' => '+6012-220 0622', 'email' => 'enquiry@bluedale.com.my',
        'hours' => '9.00am to 6.00pm, Monday to Friday',
        'services' => '[{"title":"Media Consultation","description":"A total media solution across media, advertising and digital marketing.","items":[]},{"title":"Advertising Agency","description":"Grow your business by advertising through the right channels.","items":["TV","Newspaper","Digital advertorial","Radio"]},{"title":"Web and App Development","description":"Ask for a free website analysis, then upgrade your design and content for better SEO ranking.","items":[]},{"title":"Social Media Marketing","description":"Free social media consultation, with artwork editing and a monthly performance report.","items":["Facebook","Instagram","YouTube","LinkedIn"]},{"title":"YouTube Management","description":"Too busy to run your channel, or out of content ideas? We plan and manage it for you.","items":[]},{"title":"Google My Business Management","description":"An up-to-date business profile helps you rank in Google Search and be seen on Google Maps.","items":[]},{"title":"Copywriting","description":"Content is king. Make a strong first impression on social media and your website, and reach a wider audience.","items":[]},{"title":"Event Management","description":"Small and large events, planned and run end to end.","items":["Press releases","Exhibitions","Annual dinners","Workshops","Product launches","Fashion shows"]},{"title":"Also available","description":"TikTok management, outdoor billboards and advertising programmes.","items":[]}]',
    ];

    public function run(): void
    {
        // CHANGE THIS PASSWORD right after the first login
        User::updateOrCreate(['email' => 'admin@example.com'], [
            'name' => 'Admin', 'password' => 'ChangeMe-12345', 'role' => 'admin', 'email_verified_at' => now(),
        ]);

        $this->call(NewsSeeder::class);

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

        // Partners (real). Logos are in public/uploads/partners, as supplied.
        $partners = [
            ['Bluedale Integrated', 'bluedale-integrated.png', 'Specialize in securing prime media placements through savvy negotiations, ensuring budget savings and effective product promotion.'],
            ['Bluedale Media', 'bluedale-media.png', "We offer expert global branding advice for clients' products, ensuring strategy alignment and a strong return on investment focus."],
            ['Bluedale Publishing', 'bluedale-publishing.png', 'Offering publishing resources including press release writing, translations, and travel guides.'],
            ['BD Ventures', 'bd-ventures.png', 'We oversee, schedule, and coordinate advertising, business, and social activities of all sizes.'],
        ];
        foreach ($partners as [$name, $logo, $description]) {
            Partner::updateOrCreate(['name' => $name], ['logo' => 'uploads/partners/'.$logo, 'description' => $description, 'is_sample' => false]);
        }
        Partner::where('name', 'Bluedale Integrated')->update(self::BLUEDALE_PAGE);
        $this->call(BluedaleCompaniesSeeder::class);

        foreach (['tagline' => 'Where Business Finds Its Way.', 'contact_email' => 'hello@example.com'] as $k => $v) {
            Setting::firstOrCreate(['key' => $k], ['value' => $v]);
        }
    }
}
