<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
    <title>Bizz The Guide | {{ $content['tagline'] }}</title>
    <meta name="description" content="Bizz The Guide is a private business community where companies share their story and news, network, form partnerships and discover government grants and events.">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="{{ url('/') }}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="Bizz The Guide">
    <meta property="og:title" content="Bizz The Guide | {{ $content['tagline'] }}">
    <meta property="og:description" content="A private business community for stories, news, networking, grants, events and partnerships.">
    <meta property="og:url" content="{{ url('/') }}">
    <meta property="og:image" content="{{ asset('images/logo-og.jpg') }}">
    <meta property="og:image:alt" content="Bizz The Guide logo">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="Bizz The Guide | {{ $content['tagline'] }}">
    <meta name="twitter:description" content="A private business community for stories, news, networking, grants, events and partnerships.">
    <meta name="twitter:image" content="{{ asset('images/logo-og.jpg') }}">
    <meta name="theme-color" content="#100E0F">
    <link rel="manifest" href="/manifest.webmanifest">
    <link rel="icon" href="/favicon.ico" sizes="32x32">
    <link rel="apple-touch-icon" href="/icons/apple-touch-icon.png">
    <script type="application/ld+json">{!! json_encode(['@context' => 'https://schema.org', '@type' => 'Organization', 'name' => 'Bizz The Guide', 'url' => url('/'), 'logo' => asset('images/logo-og.jpg'), 'slogan' => $content['tagline']], JSON_UNESCAPED_SLASHES) !!}</script>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Jost:wght@400;500&family=Playfair+Display:wght@500;600&display=swap" rel="stylesheet">
    <link rel="preload" as="image" href="/images/logo-160.webp" imagesrcset="/images/logo-160.webp 1x, /images/logo-320.webp 2x" type="image/webp">
    {{-- Hide only what the intro animates, and only when it will run; landing.tsx removes the class. Fallback reveals after 4 s if the script never loads. --}}
    <script>if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('intro');window.__introFallback=setTimeout(function(){document.documentElement.classList.remove('intro')},4000)}</script>
    @vite(['resources/css/app.css', 'resources/js/landing.tsx'])
</head>
<body class="bg-blk text-ivory">
    <a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:text-blk">Skip to content</a>

    <header class="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-4 md:px-12 md:py-6 lg:px-16">
        <a href="{{ url('/') }}" class="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold">
            <img src="/images/logo-160.webp" srcset="/images/logo-160.webp 1x, /images/logo-320.webp 2x" width="64" height="64" alt="Bizz The Guide" class="h-14 w-14 rounded-xl shadow-[0_8px_24px_#0006] md:h-16 md:w-16 lg:h-20 lg:w-20">
        </a>
        <nav aria-label="Account" class="flex items-center gap-2 md:gap-4 text-sm font-medium">
            <a href="{{ route('login') }}" class="inline-flex min-h-11 items-center rounded-full px-4 text-ivory/90 hover:text-gold focus-visible:outline-2 focus-visible:outline-gold">Log in</a>
            <a href="{{ route('join') }}" class="inline-flex min-h-11 items-center rounded-full border border-gold/70 px-5 text-gold hover:bg-gold hover:text-blk focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">Join</a>
        </nav>
    </header>

    <main id="main">
    {{-- Confluence hero (React, landing.tsx). The copy below is the server-rendered fallback: it is what search engines,
         no-JS visitors and reduced-motion users see first, and React replaces it on mount. --}}
    <div id="hero" class="relative min-h-svh bg-blk">
        <div id="hero-fallback" class="flex min-h-svh flex-col justify-between gap-10 px-6 pt-28 pb-12 sm:px-10 md:pt-32 lg:px-16 lg:pt-36">
            <div>
                <p class="mb-5 font-mono text-xs font-semibold tracking-wide text-gold">Bizz The Guide · private business community</p>
                <h1 class="font-serif text-[clamp(2.4rem,min(5.4vw,8.5vh),5.75rem)] font-semibold leading-[0.95] tracking-[-0.035em]">Where Business<span class="block text-gold">Finds Its Way.</span></h1>
            </div>
            <div>
                <p class="max-w-[30rem] text-base leading-relaxed text-ivory/80 sm:text-lg">One trusted place to be seen, build meaningful connections and discover grants, events and partnerships.</p>
                <div class="mt-8 flex flex-wrap gap-3">
                    <a href="{{ route('join') }}" class="inline-flex h-11 items-center rounded-full bg-gold px-6 text-sm font-medium text-blk">Join the community</a>
                    <a href="#explore" class="inline-flex h-11 items-center rounded-full border border-gold/35 px-6 text-sm font-medium">Explore the community</a>
                </div>
            </div>
        </div>
    </div>

    {{-- Global network: copy is server-rendered; landing.tsx loads the animated map (components/ui/world-map.tsx) when it nears the screen. --}}
    {{-- One screen tall. From md up the map fills the section edge to edge (like background-size: cover); text and buttons sit bottom-left, over the empty South Pacific. --}}
    <section id="explore" class="relative flex min-h-svh flex-col justify-between overflow-hidden bg-bur py-10 md:h-svh md:justify-end md:gap-6 md:py-12" aria-labelledby="network-title">
        <div class="map-cover pointer-events-none my-6 md:absolute md:inset-0 md:my-0">
            {{-- reserves the map's 120:56 shape so nothing shifts when it loads --}}
            <div id="world-map" class="aspect-[120/56]" role="img" aria-label="World map with routes from Kuala Lumpur to London, Dubai, Tokyo, Sydney, Johannesburg, New York and São Paulo"></div>
        </div>
        <div class="relative z-10 order-first max-w-xl px-6 text-center sm:px-10 md:max-w-md md:text-left lg:px-16">
            <p class="label mb-3 text-gold">Global network</p>
            <h2 id="network-title" class="font-serif text-[clamp(1.9rem,min(3.2vw,6vh),3rem)] leading-tight text-ivory">One community. <span class="text-gold">Many markets.</span></h2>
            <p class="mx-auto mt-3 max-w-md text-base leading-relaxed text-ivory/80 md:mx-0">From Kuala Lumpur to the world. Share your story, meet partners and find grants and events wherever your business is heading.</p>
        </div>
        <div class="relative z-10 flex flex-wrap items-center justify-center gap-3 px-6 sm:px-10 md:justify-start lg:px-16">
            <a href="{{ route('join') }}" class="pill pill-gold border border-transparent">
                <span class="dot bg-blk text-gold" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M3 8h10m-4-4 4 4-4 4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>
                Join the community
            </a>
            <a href="{{ route('login') }}" class="inline-flex min-h-11 items-center rounded-full border border-gold/40 bg-blk/70 px-6 text-sm font-medium text-ivory hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">Member log in</a>
            <span class="w-full text-center text-xs text-ivory/60 md:text-left">Routes are illustrative.</span>
        </div>
    </section>

    {{-- Partner logo cloud. Logos come from Admin > Partners; a partner without a logo shows its name as a wordmark.
         The row is repeated so the marquee loops without a gap; copies after the first are hidden from screen readers. --}}
    @if ($partners->isNotEmpty())
    @php $row = collect(array_fill(0, (int) ceil(8 / $partners->count()), $partners))->flatten(1); @endphp
    <section class="logo-cloud border-t border-gold/15 bg-blk py-14 md:py-20" aria-labelledby="partners-title">
        <div class="px-6 text-center">
            <p class="label mb-3 text-gold">Our partners</p>
            <h2 id="partners-title" class="font-serif text-[clamp(1.6rem,3vw,2.5rem)] leading-tight text-ivory">Backed by people who open doors.</h2>
        </div>
        <div class="logo-marquee mt-10 overflow-hidden">
            <div class="logo-track flex w-max">
                @foreach ([false, true] as $copy)
                <ul class="flex shrink-0 items-center" @if ($copy) aria-hidden="true" @endif>
                    @foreach ($row as $p)
                    <li class="logo-item px-8 md:px-12" style="--i: {{ $loop->index }}" @if (! $copy && $loop->index >= $partners->count()) aria-hidden="true" @endif>
                        <span class="flex h-14 items-center gap-2 whitespace-nowrap text-ivory/70">
                            @if ($p->logo)
                                <img src="{{ asset($p->logo) }}" alt="{{ $copy || $loop->index >= $partners->count() ? '' : $p->name }}" class="h-10 w-auto max-w-40 object-contain opacity-80 grayscale" loading="lazy" decoding="async">
                            @else
                                <span class="font-serif text-xl md:text-2xl">{{ \Illuminate\Support\Str::after($p->name, 'Sample ') }}</span>
                            @endif
                            @if ($p->is_sample)<span class="rounded-full border border-gold/30 px-2 py-0.5 text-[0.65rem] uppercase tracking-wider text-gold/80">Sample</span>@endif
                        </span>
                    </li>
                    @endforeach
                </ul>
                @endforeach
            </div>
        </div>
    </section>
    @endif
    </main>

    <footer class="flex flex-col gap-1 bg-blk px-6 py-5 text-xs text-ivory/60 sm:flex-row sm:justify-between md:px-12">
        <span>&copy; {{ date('Y') }} Bizz The Guide. {{ $content['tagline'] }}</span>
        <a href="mailto:{{ $content['contact'] }}" class="hover:text-gold">{{ $content['contact'] }}</a>
    </footer>
</body>
</html>
