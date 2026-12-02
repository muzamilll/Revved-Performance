"use client";

import * as React from "react";

// Software solutions hero: a dark instrument cluster. Warning lights come on, the screen updates,
// the lights go out one by one, the needles sweep, and the screen reads "All clear".
// Plays when it scrolls into view and loops while it stays on screen. Pure SVG + CSS (composited opacity/transform, no filters).

const AMBER = "#F5A524";
const LOOP_MS = 8500;   // 5.5s of story, then 3s resting on "All clear"
const RED = "#E5484D";

// Dial geometry (viewBox 400 x 500). Two dials tucked behind a centre screen, cropped at the edges.
const DIALS = [
  { id: "speed", cx: 88, cy: 232, rest: 0 },
  { id: "revs", cx: 312, cy: 232, rest: 27 },   // idle, just off the stop
];
const R = 104;
const START = 135;   // degrees, clockwise from +x (SVG)
const SWEEP = 270;

function polar(cx: number, cy: number, r: number, deg: number) {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
}

function Ticks({ cx, cy }: { cx: number; cy: number }) {
  const ticks = [];
  for (let i = 0; i <= 40; i++) {
    const deg = START + (SWEEP * i) / 40;
    const major = i % 5 === 0;
    const [x1, y1] = polar(cx, cy, R - (major ? 14 : 7), deg);
    const [x2, y2] = polar(cx, cy, R - 1, deg);
    ticks.push(
      <line
        key={i}
        x1={x1} y1={y1} x2={x2} y2={y2}
        stroke={i >= 34 ? "rgba(229,72,77,0.85)" : "rgba(244,242,240,0.7)"}
        strokeWidth={major ? 2.2 : 1}
        strokeLinecap="round"
      />,
    );
  }
  return <g>{ticks}</g>;
}

// Warning lights, in the order they go out. Each sits in a 24x24 box.
const LIGHTS: { key: string; color: string; off: number; icon: React.ReactNode }[] = [
  {
    key: "abs",
    color: AMBER,
    off: 2.1,
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" fill="none" strokeWidth="1.8" />
        <path d="M3 6.5a10.5 10.5 0 0 0 0 11M21 6.5a10.5 10.5 0 0 1 0 11" fill="none" strokeWidth="1.6" strokeLinecap="round" />
        <text x="12" y="14.6" textAnchor="middle" fontSize="7" fontWeight="800" fontFamily="system-ui, sans-serif" stroke="none">ABS</text>
      </>
    ),
  },
  {
    key: "warning",
    color: AMBER,
    off: 2.55,
    icon: (
      <>
        <path d="M12 3.2 21.5 20H2.5Z" fill="none" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M12 9.5v5" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="12" cy="17.3" r="1.25" stroke="none" />
      </>
    ),
  },
  {
    key: "battery",
    color: RED,
    off: 3.0,
    icon: (
      <>
        <rect x="2.5" y="7" width="19" height="12.5" rx="1.5" fill="none" strokeWidth="1.9" />
        <path d="M6 7V5h3v2M15 7V5h3v2" fill="none" strokeWidth="1.6" />
        <path d="M5.5 13h4M15 13h4M17 11v4" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  {
    key: "engine",
    color: AMBER,
    off: 3.5,   // the last one, and the slowest to fade
    icon: (
      <path
        d="M4.5 10.5h1.8V8.2h3V6.6h5.4v1.6h2.2l2 2.1h1.4V8.8h1.4v7.6h-1.4v-1.6h-1.4l-2.6 2.6H9.6l-2-2H6.3v1.8H4.5Z M1.8 10.8v4.6"
        fill="none"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    ),
  },
];

export function ClusterAllClear({ label = "An instrument cluster: the warning lights go out one by one and the screen reads All clear." }: { label?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [run, setRun] = React.useState(0);   // 0 = not started; each new number replays it

  // Plays when it comes into view, then replays every few seconds while it stays on screen.
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Reduced motion: the CSS shows the finished "All clear" state, nothing to play
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting);
        if (visible && !timer) {
          setRun((r) => r + 1);
          timer = setInterval(() => setRun((r) => r + 1), LOOP_MS);
        } else if (!visible && timer) {
          clearInterval(timer);
          timer = undefined;
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      if (timer) clearInterval(timer);
    };
  }, []);
  const play = run > 0;

  const lightsY = 392;
  const spacing = 64;
  const firstX = 200 - (spacing * (LIGHTS.length - 1)) / 2;

  return (
    <div ref={ref} className={`cluster hero-art relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#0B0609] ${play ? "is-playing" : ""}`}>
      <style>{CSS}</style>
      <svg key={run} viewBox="0 0 400 500" className="absolute inset-0 h-full w-full" role="img" aria-label={label}>
        <defs>
          <radialGradient id="cl-bg" cx="50%" cy="44%" r="70%">
            <stop offset="0%" stopColor="#2A1522" />
            <stop offset="60%" stopColor="#12090F" />
            <stop offset="100%" stopColor="#0B0609" />
          </radialGradient>
          <radialGradient id="cl-face" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1C0F17" />
            <stop offset="100%" stopColor="#0E070B" />
          </radialGradient>
          <radialGradient id="cl-plum" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#B0688F" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#693C56" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cl-amber" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={AMBER} stopOpacity="0.45" />
            <stop offset="100%" stopColor={AMBER} stopOpacity="0" />
          </radialGradient>
          <radialGradient id="cl-red" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={RED} stopOpacity="0.5" />
            <stop offset="100%" stopColor={RED} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cl-hood" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#000" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="400" height="500" fill="url(#cl-bg)" />

        {/* The cluster wakes up */}
        <g className="cl-wake">
          {DIALS.map((d) => (
            <g key={d.id}>
              <circle cx={d.cx} cy={d.cy} r={R + 10} fill="url(#cl-face)" stroke="rgba(244,242,240,0.08)" strokeWidth="1.5" />
              <circle cx={d.cx} cy={d.cy} r={R + 4} fill="none" stroke="rgba(176,104,143,0.35)" strokeWidth="1" />
              <Ticks cx={d.cx} cy={d.cy} />
            </g>
          ))}
        </g>

        {/* Needles: sweep up and settle, like a fresh start */}
        {DIALS.map((d, i) => (
          <g key={d.id} className="cl-needle" style={{ transformOrigin: `${d.cx}px ${d.cy}px`, "--rest": `${d.rest}deg`, "--d": `${i * 0.08}s` } as React.CSSProperties}>
            {(() => {
              const [tx, ty] = polar(d.cx, d.cy, R - 12, START);
              const [bx, by] = polar(d.cx, d.cy, 14, START + 180);
              return <line x1={bx} y1={by} x2={tx} y2={ty} stroke="#F4F2F0" strokeWidth="2.6" strokeLinecap="round" />;
            })()}
            <circle cx={d.cx} cy={d.cy} r="9" fill="#1A0E15" stroke="rgba(244,242,240,0.35)" strokeWidth="1.2" />
          </g>
        ))}

        {/* Centre screen, sitting over the inner edges of the dials */}
        <rect x="142" y="150" width="116" height="164" rx="14" fill="#0D070B" stroke="rgba(244,242,240,0.12)" strokeWidth="1.2" />
        <g className="cl-allclear-glow">
          <ellipse cx="200" cy="232" rx="110" ry="110" fill="url(#cl-plum)" />
        </g>

        {/* Screen: updating */}
        <g className="cl-updating">
          <text x="200" y="222" textAnchor="middle" fill="rgba(244,242,240,0.8)" fontSize="11" fontWeight="600" letterSpacing="1.6" fontFamily="system-ui, sans-serif">UPDATING</text>
          <rect x="166" y="236" width="68" height="3" rx="1.5" fill="rgba(244,242,240,0.12)" />
          <rect className="cl-progress" x="166" y="236" width="68" height="3" rx="1.5" fill="#B0688F" />
        </g>

        {/* Screen: all clear */}
        <g className="cl-allclear">
          <circle cx="200" cy="212" r="17" fill="none" stroke="#E3C2D3" strokeWidth="2" />
          <path d="M192 212.5l5.5 5.5 10.5-11" fill="none" stroke="#E3C2D3" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="200" y="256" textAnchor="middle" fill="#F4F2F0" fontSize="15" fontWeight="700" letterSpacing="0.4" fontFamily="system-ui, sans-serif">All clear</text>
        </g>

        {/* Warning lights */}
        {LIGHTS.map((l, i) => {
          const x = firstX + i * spacing;
          const on = 0.55 + i * 0.14;
          return (
            <g key={l.key} transform={`translate(${x} ${lightsY})`}>
              <circle r="15" fill="none" stroke="rgba(244,242,240,0.06)" strokeWidth="1" />
              <g className="cl-on" style={{ "--on": `${on}s` } as React.CSSProperties}>
                <g className={`cl-off ${l.key === "engine" ? "cl-off-slow" : ""}`} style={{ "--off": `${l.off}s` } as React.CSSProperties}>
                  <circle r="30" fill={l.color === RED ? "url(#cl-red)" : "url(#cl-amber)"} className="cl-pulse" />
                  <g transform="translate(-12 -12)" stroke={l.color} fill={l.color} color={l.color}>
                    {l.icon}
                  </g>
                </g>
              </g>
            </g>
          );
        })}

        {/* Cowl shadow over the top of the cluster */}
        <path d="M0 0H400V120C320 78 80 78 0 120Z" fill="url(#cl-hood)" />
        <path d="M-10 122C80 76 320 76 410 122" fill="none" stroke="rgba(176,104,143,0.22)" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

const CSS = `
.cluster .cl-wake { opacity: .35; }
.cluster .cl-on { opacity: .1; }
.cluster .cl-updating, .cluster .cl-allclear, .cluster .cl-allclear-glow { opacity: 0; }
.cluster .cl-progress { transform-box: fill-box; transform-origin: left center; transform: scaleX(0); }
.cluster .cl-needle { transform: rotate(var(--rest)); }

.cluster.is-playing .cl-wake { animation: cl-fade-in .8s ease-out .1s both; }
.cluster.is-playing .cl-on { animation: cl-light-on .25s ease-out var(--on) both; }
.cluster.is-playing .cl-off { animation: cl-light-off .55s ease-in var(--off) both; }
.cluster.is-playing .cl-off-slow { animation-duration: 1.1s; }
.cluster.is-playing .cl-pulse { animation: cl-pulse 1.1s ease-in-out .6s 3 alternate both; }
.cluster.is-playing .cl-updating { animation: cl-updating 2.7s ease-in-out 1.15s both; }
.cluster.is-playing .cl-progress { animation: cl-progress 2.2s cubic-bezier(.4,.1,.3,1) 1.3s both; }
.cluster.is-playing .cl-needle { animation: cl-sweep 1.15s cubic-bezier(.45,0,.25,1) calc(3.95s + var(--d)) both; }
.cluster.is-playing .cl-allclear { animation: cl-fade-in .7s ease-out 4.75s both; }
.cluster.is-playing .cl-allclear-glow { animation: cl-fade-in 1.2s ease-out 4.7s both; }

@keyframes cl-fade-in { from { opacity: var(--from, 0); } to { opacity: 1; } }
.cluster.is-playing .cl-wake { --from: .35; }
@keyframes cl-light-on { from { opacity: .1; } to { opacity: 1; } }
@keyframes cl-light-off { from { opacity: 1; } to { opacity: .1; } }
@keyframes cl-pulse { from { opacity: 1; } to { opacity: .45; } }
@keyframes cl-updating { 0% { opacity: 0; } 12% { opacity: 1; } 85% { opacity: 1; } 100% { opacity: 0; } }
@keyframes cl-progress { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes cl-sweep {
  0% { transform: rotate(var(--rest)); }
  48% { transform: rotate(270deg); }
  100% { transform: rotate(var(--rest)); }
}

@media (prefers-reduced-motion: reduce) {
  .cluster .cl-wake, .cluster.is-playing .cl-wake { animation: none; opacity: 1; }
  .cluster .cl-on, .cluster.is-playing .cl-on { animation: none; opacity: .1; }
  .cluster .cl-off, .cluster .cl-pulse, .cluster .cl-needle, .cluster .cl-progress { animation: none !important; }
  .cluster .cl-updating, .cluster.is-playing .cl-updating { animation: none; opacity: 0; }
  .cluster .cl-allclear, .cluster .cl-allclear-glow, .cluster.is-playing .cl-allclear, .cluster.is-playing .cl-allclear-glow { animation: none; opacity: 1; }
}
`;
