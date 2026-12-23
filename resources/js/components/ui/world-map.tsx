import { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import DottedMap from 'dotted-map/without-countries';
// Pre-computed once with `npm run world-map` (full dotted-map is ~350 KB; this lighter build only reads the points)
import mapData from '@/data/world-map.json';

/*
 * World map with animated routes. Same idea as the 21st.dev "Map" component
 * (dots = start/end pairs), written for this project so it needs no paid unlock:
 * the dotted map is rendered once to an image, arcs and pins sit on an SVG overlay
 * in the same 120 × 56 coordinate space, and city labels are HTML so they stay readable.
 */

export interface MapPoint {
    lat: number;
    lng: number;
    label?: string;
}

export interface WorldMapProps {
    dots: { start: MapPoint; end: MapPoint }[];
    /** Arc and pin colour. */
    lineColor?: string;
    /** Colour of the land dots. */
    dotColor?: string;
    className?: string;
}

const W = 120;
const H = 56;

export default function WorldMap({ dots, lineColor = '#D4AF6A', dotColor = 'rgba(243,232,215,0.22)', className = '' }: WorldMapProps) {
    const reduced = useReducedMotion();

    const { image, routes, pins } = useMemo(() => {
        const map = new DottedMap({ map: mapData as never });
        const svg = map.getSVG({ radius: 0.22, color: dotColor, shape: 'circle', backgroundColor: 'transparent' });
        const at = (p: MapPoint) => map.getPin({ lat: p.lat, lng: p.lng })!;
        const routes = dots.map(({ start, end }) => {
            const a = at(start);
            const b = at(end);
            // Arc bows upwards by a share of its length, like a flight path.
            const lift = Math.hypot(b.x - a.x, b.y - a.y) * 0.28;
            // Capped so long routes (e.g. to the Americas) stay inside the map.
            const d = `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${Math.max(4, Math.min(a.y, b.y) - lift)} ${b.x} ${b.y}`;
            return { d, a, b };
        });
        // One pin per distinct city.
        const seen = new Map<string, { x: number; y: number; label?: string }>();
        dots.forEach(({ start, end }, i) => {
            for (const [p, xy] of [
                [start, routes[i]!.a],
                [end, routes[i]!.b],
            ] as const) {
                const key = `${xy.x}:${xy.y}`;
                if (!seen.has(key)) seen.set(key, { x: xy.x, y: xy.y, label: p.label });
            }
        });
        return { image: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`, routes, pins: [...seen.values()] };
    }, [dots, dotColor]);

    return (
        <div className={`relative aspect-[120/56] w-full ${className}`}>
            <img src={image} alt="" aria-hidden="true" draggable={false} className="pointer-events-none absolute inset-0 h-full w-full select-none" />
            <svg viewBox={`0 0 ${W} ${H}`} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full">
                {/* "as never": motion 11 types omit SVG pathLength on motion.path */}
                {routes.map((r, i) => (
                    <motion.path
                        key={r.d}
                        d={r.d}
                        fill="none"
                        stroke={lineColor}
                        strokeOpacity={0.85}
                        strokeWidth={0.22}
                        strokeLinecap="round"
                        initial={reduced ? false : ({ pathLength: 0 } as never)}
                        whileInView={{ pathLength: 1 } as never}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 1.4, delay: 0.25 * i, ease: [0.22, 1, 0.36, 1] }}
                    />
                ))}
                {/* A pointer travels from the hub out along each route once its arc is drawn (native SVG, no JS loop). */}
                {!reduced &&
                    routes.map((r, i) => (
                        <circle key={`t-${r.d}`} r={0.55} fill="#F3E8D7" opacity={0}>
                            <animateMotion path={r.d} dur="2.6s" begin={`${1.4 + 0.25 * i}s`} repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines="0.22 1 0.36 1" />
                            <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.85;1" dur="2.6s" begin={`${1.4 + 0.25 * i}s`} repeatCount="indefinite" />
                        </circle>
                    ))}
                {pins.map((p, n) => (
                    <g key={`${p.x}:${p.y}`} transform={`translate(${p.x} ${p.y})`}>
                        {!reduced && (
                            <motion.circle
                                r={n === 0 ? 2.4 : 1.4}
                                fill={lineColor}
                                initial={{ scale: 0.3, opacity: 0.6 }}
                                animate={{ scale: 1.6, opacity: 0 }}
                                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                            />
                        )}
                        <circle r={n === 0 ? 1.1 : 0.75} fill={lineColor} stroke={n === 0 ? '#F3E8D7' : 'none'} strokeWidth={0.25} />
                    </g>
                ))}
            </svg>
            {/* The first pin is the hub (every route starts there): its label sits below in gold so it reads as the origin. */}
            {pins.map((p, n) =>
                p.label ? (
                    <span
                        key={`l-${p.x}:${p.y}`}
                        aria-hidden="true"
                        className={`pointer-events-none absolute hidden -translate-x-1/2 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium sm:block ${
                            n === 0 ? 'translate-y-[55%] bg-gold text-blk' : '-translate-y-[160%] border border-gold/30 bg-blk/80 text-ivory'
                        }`}
                        style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
                    >
                        {p.label}
                    </span>
                ) : null,
            )}
        </div>
    );
}
