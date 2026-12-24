<?php
namespace Tests\Feature;

use App\Services\HeadlinesService;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

class HeadlinesTest extends TestCase
{
    public function test_reads_rss_and_cnn_sitemap_and_survives_a_failed_source(): void
    {
        Http::fake([
            'www.businesstoday.com.my/*' => Http::response('<rss xmlns:content="http://purl.org/rss/1.0/modules/content/"><channel>
                <item><title>Old &amp; slow</title><link>https://bt.example/old?utm_source=rss</link><pubDate>Wed, 23 Dec 2026 01:00:00 +0000</pubDate><category><![CDATA[Finance]]></category><description><![CDATA[<img src="https://bt.example/a.jpg"/> Short text]]></description></item>
                <item><title>Newest</title><link>https://bt.example/new</link><pubDate>Thu, 24 Dec 2026 01:00:00 +0000</pubDate></item>
                <item><title>Bad link</title><link>javascript:alert(1)</link></item></channel></rss>'),
            'www.cnbc.com/*' => Http::response('down', 500),
            'edition.cnn.com/*' => Http::response('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
                <url><loc>https://www.cnn.com/2026/12/23/business/trade-truce</loc><news:news><news:publication_date>2026-12-23T10:00:00Z</news:publication_date><news:title>Trade truce</news:title></news:news><image:image><image:loc>https://cnn.example/t.jpg</image:loc></image:image></url>
                <url><loc>https://www.cnn.com/2026/12/23/business/video/clip</loc><news:news><news:title>A video</news:title></news:news></url>
                <url><loc>https://www.cnn.com/2026/12/23/weather/storm</loc><news:news><news:title>Storm</news:title></news:news></url></urlset>'),
        ]);

        [$bt, $cnbc, $cnn] = app(HeadlinesService::class)->all();

        $this->assertSame(['Newest', 'Old & slow'], array_column($bt['items'], 'title'));
        $old = $bt['items'][1];
        $this->assertSame('https://bt.example/old', $old['url']);
        $this->assertSame('https://bt.example/a.jpg', $old['image']);
        $this->assertSame('Finance', $old['tag']);
        $this->assertSame('Short text', $old['excerpt']);
        $this->assertSame([], $cnbc['items']);
        $this->assertSame(['Trade truce'], array_column($cnn['items'], 'title'));
        $this->assertSame('https://cnn.example/t.jpg', $cnn['items'][0]['image']);
    }
}
