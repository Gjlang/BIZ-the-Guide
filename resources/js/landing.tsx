import { lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import DataConfluenceHero from '@/components/ui/data-confluence-hero';

// The map and its data load only when the section comes near the screen.
const WorldMap = lazy(() => import('@/components/ui/world-map'));

declare global { interface Window { __introFallback?: number } }

const phone = matchMedia('(max-width: 767px)').matches;

const TAGS = [
    { id: 'GRANT', label: 'export readiness' },
    { id: 'NEWS', label: 'member stories' },
    { id: 'EVENT', label: 'networking evening' },
    { id: 'PARTNER', label: 'embassy trade desk' },
    { id: 'COMPANY', label: 'new members' },
    { id: 'ROUNDTABLE', label: 'grants briefing' },
];

const KL = { lat: 3.139, lng: 101.6869, label: 'Kuala Lumpur' };
const ROUTES = [
    { start: KL, end: { lat: 51.5074, lng: -0.1278, label: 'London' } },
    { start: KL, end: { lat: 25.2048, lng: 55.2708, label: 'Dubai' } },
    { start: KL, end: { lat: 35.6762, lng: 139.6503, label: 'Tokyo' } },
    { start: KL, end: { lat: -33.8688, lng: 151.2093, label: 'Sydney' } },
    { start: KL, end: { lat: -26.2041, lng: 28.0473, label: 'Johannesburg' } },
    { start: KL, end: { lat: 40.7128, lng: -74.006, label: 'New York' } },
    { start: KL, end: { lat: -23.5505, lng: -46.6333, label: 'São Paulo' } },
];

// Canvas tag widths are measured, so wait for the web fonts (capped so a slow font never blocks the page).
Promise.race([document.fonts?.ready, new Promise((r) => setTimeout(r, 1200))]).then(() => {
    window.clearTimeout(window.__introFallback); // this script now owns the reveal

    const hero = document.getElementById('hero');
    if (hero) {
        createRoot(hero).render(
            <DataConfluenceHero
                className="bizz-hero dark min-h-svh"
                accentColor="#D4AF6A"
                eyebrow="Bizz The Guide · private business community"
                titleLines={['Where Business', 'Finds Its Way.']}
                description="One trusted place to be seen, build meaningful connections and discover grants, events and partnerships."
                primaryAction={{ label: 'Join the community', href: '/join' }}
                secondaryAction={{ label: 'Explore the community', href: '#explore' }}
                tags={TAGS}
                tributaries={phone ? 6 : 11}
                flowSpeed={1}
                groundPoints={phone ? 12 : 28}
                depthBlur={phone ? 6 : 11}
                glow={2}
                cameraTravel={950}
                showTags
            />,
        );
    }
    document.documentElement.classList.remove('intro');
});

const slot = document.getElementById('world-map');
if (slot) {
    const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        createRoot(slot).render(<Suspense fallback={null}><WorldMap dots={ROUTES} /></Suspense>);
    }, { rootMargin: '400px 0px' });
    io.observe(slot);
}

// Starts the logo cloud's entrance (CSS does the rest) when it scrolls into view.
const cloud = document.querySelector('.logo-cloud');
if (cloud) {
    const io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        cloud.classList.add('in');
    }, { threshold: 0.25 });
    io.observe(cloud);
}
