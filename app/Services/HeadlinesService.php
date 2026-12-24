<?php
namespace App\Services;

use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\{Cache,Http,Log};
use Illuminate\Support\Str;

// Latest business headlines from outside news sites. We show title, short summary and their own
// thumbnail, always linking back to the original story; we never copy the article itself.
class HeadlinesService
{
    public const SOURCES = [
        'bt' => ['name' => 'Business Today', 'site' => 'https://www.businesstoday.com.my', 'feed' => 'https://www.businesstoday.com.my/feed/'],
        'cnbc' => ['name' => 'CNBC', 'site' => 'https://www.cnbc.com/world/', 'feed' => 'https://www.cnbc.com/id/100727362/device/rss/rss.html'],
        // CNN's RSS feeds stopped updating in 2017; its Google News sitemap is current, so we keep the /business/ stories.
        'cnn' => ['name' => 'CNN Business', 'site' => 'https://edition.cnn.com/business', 'feed' => 'https://edition.cnn.com/sitemaps/cnn/news.xml'],
    ];

    public function all(int $take = 6): array
    {
        return collect(self::SOURCES)->map(fn ($s, $key) => [
            'key' => $key, 'name' => $s['name'], 'site' => $s['site'],
            'items' => array_slice($this->items($key), 0, $take),
        ])->values()->all();
    }

    public function items(string $key): array
    {
        $cacheKey = "headlines.$key";
        if (($hit = Cache::get($cacheKey)) !== null) return $hit;
        try {
            $res = Http::timeout(8)->withUserAgent('Mozilla/5.0 (compatible; BizzTheGuide/1.0)')->get(self::SOURCES[$key]['feed']);
            $items = $res->successful() ? $this->parse($key, $res->body()) : [];
        } catch (\Throwable $e) {
            Log::warning("Headlines $key failed: ".$e->getMessage());
            $items = [];
        }
        // A failed fetch is retried after 5 minutes rather than 20
        Cache::put($cacheKey, $items, now()->addMinutes($items ? 20 : 5));
        return $items;
    }

    public function parse(string $key, string $xml): array
    {
        $doc = @simplexml_load_string($xml, 'SimpleXMLElement', LIBXML_NOCDATA | LIBXML_NONET);
        if (! $doc) return [];
        $items = $key === 'cnn' ? $this->sitemap($doc) : $this->rss($doc);
        usort($items, fn ($a, $b) => strcmp($b['date'], $a['date']));
        return $items;
    }

    private function rss(\SimpleXMLElement $doc): array
    {
        $out = [];
        foreach ($doc->channel->item ?? [] as $i) {
            $title = $this->clean((string) $i->title);
            $url = (string) $i->link;
            if ($title === '' || ! Str::startsWith($url, 'https://')) continue;
            $content = (string) ($i->children('content', true)->encoded ?? '').(string) $i->description;
            preg_match('/<img[^>]+src="(https:[^"]+)"/i', $content, $img);
            $out[] = [
                'title' => $title,
                'url' => strtok($url, '?'),
                'date' => $this->date((string) $i->pubDate),
                'image' => $img[1] ?? null,
                'excerpt' => Str::limit($this->clean(strip_tags((string) $i->description)), 180) ?: null,
                'tag' => $this->clean((string) ($i->category[0] ?? '')) ?: null,
            ];
        }
        return $out;
    }

    private function sitemap(\SimpleXMLElement $doc): array
    {
        $out = [];
        foreach ($doc->url as $u) {
            $url = (string) $u->loc;
            if (! preg_match('#^https://www\.cnn\.com/\d{4}/\d{2}/\d{2}/business/(?!video/)#', $url)) continue;
            $news = $u->children('http://www.google.com/schemas/sitemap-news/0.9')->news;
            $img = $u->children('http://www.google.com/schemas/sitemap-image/1.1')->image;
            $out[] = [
                'title' => $this->clean((string) $news->title),
                'url' => $url,
                'date' => $this->date((string) $news->publication_date),
                'image' => $img ? ((string) $img->loc ?: null) : null,
                'excerpt' => null,
                'tag' => null,
            ];
        }
        return $out;
    }

    private function clean(string $s): string
    {
        return trim(preg_replace('/\s+/u', ' ', html_entity_decode($s, ENT_QUOTES | ENT_HTML5, 'UTF-8')));
    }

    private function date(string $s): string
    {
        try { return Carbon::parse($s)->utc()->toIso8601String(); } catch (\Throwable) { return ''; }
    }
}
