<?php
namespace Database\Seeders;

use App\Models\Post;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

// Bizz The Guide news, written in our own words from public reports (source linked in each post).
// Cover photos are CC0 (free to use, no credit needed) from Wikimedia Commons, rawpixel and StockSnap via Openverse.
class NewsSeeder extends Seeder
{
    private const WIKI = 'https://upload.wikimedia.org/wikipedia/commons/thumb/';
    private const RAW = 'https://images.rawpixel.com/editor_1024/';

    public function run(): void
    {
        $posts = [
            ['Markets', 'Bursa Malaysia Rises Ahead Of The Christmas Break', 9,
                self::WIKI.'c/cb/Kuala_Lumpur_Skyline_at_dusk.jpg/1280px-Kuala_Lumpur_Skyline_at_dusk.jpg',
                'The FBM KLCI added 8.46 points, or 0.55%, to 1,545.23 at midday on 24 December as investors bought selected blue chips.',
                "The FBM KLCI added 8.46 points, or 0.55%, to 1,545.23 at midday on 24 December, as investors bought selected blue-chip shares before the Christmas break.\n\nThe wider market was more cautious. Gainers and losers were almost even, at 359 and 364, with 438 counters unchanged.\n\nWhat it means for members: a steady benchmark into the year end, but with buying concentrated in the larger names.\n\nSource: Business Today, https://www.businesstoday.com.my/2026/12/24/bursa-extends-christmas-eve-rally-klci-up-0-55-at-midday/"],
            ['Economy', 'Leading Index Points To Continued Growth, Says DOSM', 8,
                self::RAW.'czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvbnMxODE5LWltYWdlLWt3dnduMWU2LmpwZw.jpg',
                "Malaysia's Leading Index rose 1.1% year on year to 116.6 points in October, a sign the economy should keep growing in the coming months.",
                "The Department of Statistics Malaysia (DOSM) says the economy should keep growing in the coming months. Its Leading Index rose 1.1% year on year to 116.6 points in October.\n\nDOSM points to steady demand for semiconductors, stronger spending at home and more investment activity.\n\nSource: Business Today, https://www.businesstoday.com.my/2026/12/24/october-leading-index-signals-continued-economic-growth-trajectory-dosm-report-shows/"],
            ['Policy', 'Social Media Age Checks For Under-16s Start On 1 January', 7,
                self::RAW.'czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMjQwODQ4LWltYWdlLWt6MmUyNXJhLmpwZw.jpg',
                'From 1 January 2027, users must be at least 16 to hold accounts on YouTube, Facebook, Instagram and TikTok, with age checks phased in until 31 March.',
                "Malaysia will require users to be at least 16 to own accounts on YouTube, Facebook, Instagram and TikTok, starting 1 January 2027.\n\nThe platforms will add age checks in several layers. The rollout is phased over three months and ends on 31 March, under the Child Protection Code of the Online Safety Act 2025. It was announced jointly by the Ministry of Communications, MCMC, Google, Meta and TikTok.\n\nFor businesses that market on social media, younger audiences on these platforms will shrink as the checks take effect.\n\nSource: Business Today, https://www.businesstoday.com.my/2026/12/24/malaysia-to-enforce-minimum-age-of-16-for-social-media-accounts-from-jan-1-2027/"],
            ['Sustainability', "Malaysia Approves Its First Diesel-To-Electric Bus Conversions", 6,
                self::WIKI.'4/4f/2013_in_Bonn._BYD_ebus_%28electrical_bus%29._Bus_facing_left_1._Spielvogel.JPG/1280px-2013_in_Bonn._BYD_ebus_%28electrical_bus%29._Bus_facing_left_1._Spielvogel.JPG',
                'JPJ has approved the first three buses converted from diesel to electric, so they can be registered and used on public roads.',
                "The Road Transport Department (JPJ) has approved Malaysia's first three buses converted from diesel to electric power. After passing the required inspections, they can now be registered and used on public roads.\n\nNanoMalaysia Bhd, an agency under the Ministry of Science, Technology and Innovation, said approval was granted on 11 November 2026.\n\nConverting existing buses, rather than replacing them, could give fleet operators a cheaper route to cleaner transport.\n\nSource: Business Today, https://www.businesstoday.com.my/2026/12/24/jpj-approves-malaysias-first-three-diesel-to-electric-bus-conversions/"],
            ['Corporate', 'Verdant Solar Plans Special Share Issue Of Up To RM21 Million', 5,
                self::WIKI.'2/2c/Fixed_Tilt_Solar_panel_at_Canterbury_Municipal_Building_Canterbury_New_Hampshire.jpg/1280px-Fixed_Tilt_Solar_panel_at_Canterbury_Municipal_Building_Canterbury_New_Hampshire.jpg',
                'Verdant Solar Holdings proposes up to 116.81 million new shares for Bumiputera investors, which could raise RM21.03 million.',
                "Verdant Solar Holdings Bhd has proposed a special issue of up to 116.81 million new shares to Bumiputera investors, which could raise up to RM21.03 million.\n\nThe solar energy company says the money would fund expansion and working capital. The issue is mainly meant to meet the Bumiputera equity condition set when it listed.\n\nSource: Business Today, https://www.businesstoday.com.my/2026/12/24/verdant-solar-proposes-special-share-issue-to-raise-up-to-rm21-million/"],
            ['Markets', 'Carlsberg Malaysia Shares Rise After Sapporo Joint Venture', 4,
                'https://cdn.stocksnap.io/img-thumbs/960w/BI0OXVDDLY.jpg',
                "Carlsberg Brewery Malaysia rose 1.37% to RM13.32 after Carlsberg Group completed its US\$643 million joint venture with Japan's Sapporo Breweries.",
                "Shares in Carlsberg Brewery Malaysia Bhd rose 18 sen, or 1.37%, to RM13.32 in the afternoon of 24 December.\n\nThe move followed the completion of Carlsberg Group's US\$643 million joint venture with Japan's Sapporo Breweries. The previous close was RM13.14.\n\nSource: Business Today, https://www.businesstoday.com.my/2026/12/24/stock-today-carlsberg-malaysia-gains-1-37-after-sapporo-jv-completion/"],
            ['Global Trade', 'US And China Extend Their Trade Truce By Six Months', 3,
                self::RAW.'cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTEyL2ZsNTI0NDkwMTI4NjItaW1hZ2UuanBn.jpg',
                'The United States and China have extended their trade truce to 10 July, while the US weighs a bill to tighten AI chip export controls.',
                "The United States and China have agreed to extend their trade truce to 10 July. At the same time, the US President is considering legislation to tighten export controls on AI chips.\n\nFor exporters in the region, the extension gives a little more certainty for the first half of 2027, though chip controls remain a risk to watch.\n\nSource: CNBC, https://www.cnbc.com/2026/12/23/trump-china-trade-truce-extension-bessent-greer.html"],
            ['Technology', 'AI Is Speeding Up Cyberattacks, Experts Warn For 2027', 2,
                self::RAW.'czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxNTk1Mjc0LWltYWdlLWt3dnZwdHVxLmpwZw.jpg',
                'Attackers used AI to move faster in 2026, and security experts expect a tougher year ahead.',
                "Cybersecurity experts say AI helped attackers work faster in 2026, and they expect 2027 to be a harder test for defenders.\n\nFor smaller companies, the basics matter more than ever: keep software updated, use two-step sign-in, and train staff to spot convincing fake messages.\n\nSource: CNBC, https://www.cnbc.com/2026/12/24/ai-cyberattacks-hackers-defense-2027-outlook.html"],
        ];

        foreach ($posts as [$cat, $title, $hour, $cover, $excerpt, $body]) {
            Post::updateOrCreate(['slug' => Str::slug($title)], [
                'category' => $cat, 'title' => $title, 'excerpt' => $excerpt, 'body' => $body, 'cover' => $cover,
                'status' => 'published', 'published_at' => now()->subHours(10 - $hour), 'is_sample' => false,
            ]);
        }
    }
}
