// The DPF page's story. Inside the customer's car, then outside on the same drive as every other loop,
// then inside again. In seconds:
//   0.5 night on the drive: the DPF light comes on · 1.8 the camera moves to the dealer's quote on the dash
//   4.8 outside: the DPF clip (he plugs in, revs it, the smoke clears, the goose runs, comes back, nods)
//   13.2 inside, morning: a hand folds the quote into the glovebox · 16.2 the days go by on the screen
//   18.6 the light has stayed off: "Still off."
import { createInkScene } from "./animate";

const I = "#1A1418",
  Y = "#FFD500",
  P = "#693C56",
  G = "#E9E5DF",
  M = "#5b5357",
  C = "#F6F4F0";
const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  sg = (t, a, b) => cl((t - a) / (b - a)),
  mx = (a, b, k) => a + (b - a) * k,
  io = (k) => k * k * (3 - 2 * k),
  ou = (k) => 1 - (1 - k) ** 3,
  sin = Math.sin,
  PI = Math.PI,
  bump = (t, a, b) => sin(PI * sg(t, a, b));
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
  mixc = (a, b, k) => "rgb(" + hex(a).map((v, i) => Math.round(mx(v, hex(b)[i], k))).join(",") + ")";
const sans = "font-family:var(--font-instrument),var(--font-inter),sans-serif;font-weight:600",
  hand = "font-family:var(--font-caveat),cursive;font-weight:600";
const limb = (id, w, f) =>
  `<g id="${id}"><path fill="none" stroke="${I}" stroke-width="${w + 2.6}"/><path fill="none" stroke="${f}" stroke-width="${w}"/></g>`;

export const DPF_LENGTH = 21.6;
const OUT_FROM = 4.8,
  OUT_TO = 13.2;

/* the car's interior: driver's seat, looking out at the house on the drive */
const INSIDE = `<g stroke="${I}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" fill="${C}">
<g id="dq-in"><g id="dq-cam">
  <rect id="dq-sky" x="-80" y="-60" width="560" height="280" stroke="none"/>
  <g id="dq-moon" transform="translate(318 58)"><circle r="10" fill="#FFF4D6"/><circle id="dq-bite" cx="5" cy="-3" r="8.5" stroke="none"/></g>
  <g id="dq-sun" transform="translate(318 58)"><circle r="14" fill="#FFE98A"/></g>
  <!-- the house from the drive: same house, same purple door -->
  <path d="M-20 200V96H250V200Z"/>
  <path d="M-34 96L0 50H224L262 96Z" fill="${G}"/>
  <rect x="-36" y="93" width="300" height="6" rx="2" fill="#fff"/>
  <rect class="dq-win" x="24" y="112" width="44" height="38" fill="${G}"/><path d="M46 112V150"/>
  <rect class="dq-win" x="150" y="112" width="44" height="38" fill="${G}"/><path d="M172 112V150"/>
  <rect x="96" y="134" width="30" height="66" fill="#fff"/><rect x="100" y="138" width="22" height="62" fill="${P}"/><rect x="104" y="144" width="14" height="16" rx="1" fill="#FFF0C9"/>
  <path d="M90 130H132L128 124H94Z" fill="${G}"/>
  <path d="M276 200V118H352V200Z"/><path d="M268 118L288 90H340L360 118Z" fill="${G}"/><rect class="dq-win" x="292" y="134" width="14" height="14" fill="#fff"/><rect class="dq-win" x="322" y="134" width="14" height="14" fill="#fff"/>
  <path d="M-20 178C-10 168 4 168 10 176C18 166 32 166 38 176C46 168 58 168 64 178V200H-20Z"/>
  <!-- glass edge, pillars, mirror -->
  <path d="M-80 -60H480V24C330 10 60 10 -80 24Z" fill="${I}"/>
  <path d="M-80 24C-10 22 10 22 22 24L-12 222H-80ZM480 24C400 22 380 22 368 24L402 222H480Z" fill="${I}"/>
  <path d="M195 20V34" stroke-width="3"/>
  <rect x="160" y="32" width="70" height="20" rx="8" fill="${I}"/><rect x="165" y="36" width="60" height="12" rx="5" fill="${M}" stroke="none"/>
  <!-- the dealer's quote, propped against the glass -->
  <g id="dq-note" transform="translate(296 178) rotate(-5)">
    <rect x="-40" y="-56" width="80" height="60" fill="#fff"/>
    <rect x="-40" y="-56" width="80" height="13" fill="${P}"/>
    <text x="0" y="-46.5" text-anchor="middle" fill="#fff" stroke="none" font-size="7" style="${sans};letter-spacing:.1em">DEALER QUOTE</text>
    <text x="0" y="-28" text-anchor="middle" fill="${I}" stroke="none" font-size="13" style="${hand}">New DPF</text>
    <text x="0" y="-6" text-anchor="middle" fill="${I}" stroke="none" font-size="22" style="${hand}">£1,800</text>
  </g>
  <!-- dashboard -->
  <path d="M-80 214C80 180 310 180 480 214V480H-80Z" fill="${G}"/>
  <path d="M-20 220C90 198 300 198 410 220" fill="none" stroke-width="1"/>
  <path d="M52 236C60 206 200 206 208 236Z" fill="${I}"/>
  <rect x="58" y="224" width="144" height="68" rx="18" fill="#241B20"/>
  <circle cx="98" cy="258" r="25" fill="#2E2429" stroke="${M}"/><circle cx="162" cy="258" r="25" fill="#2E2429" stroke="${M}"/>
  <path id="dq-ticks" stroke="${M}" stroke-width="1.3" fill="none"/>
  <path id="dq-n1" d="M98 258L84 247" stroke="${C}" stroke-width="2" fill="none"/>
  <path id="dq-n2" d="M162 258L153 243" stroke="${C}" stroke-width="2" fill="none"/>
  <circle cx="98" cy="258" r="2.6" fill="${C}" stroke="none"/><circle cx="162" cy="258" r="2.6" fill="${C}" stroke="none"/>
  <circle id="dq-glow" cx="130" cy="280" r="12" fill="${Y}" stroke="none"/>
  <g id="dq-dpf" transform="translate(130 280) scale(1.1)" fill="none" stroke-width="1.5">
    <rect x="-8" y="-5.5" width="16" height="11" rx="3"/><path d="M-8 0H-12M8 0H12"/>
    <path d="M-3.5 -1.5h.1M0 1.5h.1M3.5 -1.5h.1M-3.5 2.5h.1M3.5 2.5h.1" stroke-width="2.2"/>
  </g>
  <!-- centre: vents and the screen with the day on it -->
  <rect x="224" y="226" width="30" height="16" rx="4" fill="${M}"/><rect x="296" y="226" width="30" height="16" rx="4" fill="${M}"/>
  <path d="M228 231H250M228 236H250M300 231H322M300 236H322" stroke="${G}" stroke-width="1.2"/>
  <rect x="226" y="250" width="98" height="52" rx="7" fill="#241B20"/>
  <rect id="dq-scr" x="231" y="255" width="88" height="42" rx="4" fill="#2E2429" stroke="none"/>
  <text id="dq-day" x="275" y="274" text-anchor="middle" fill="${C}" stroke="none" font-size="12" style="${sans};letter-spacing:.06em">MON</text>
  <text id="dq-time" x="275" y="290" text-anchor="middle" fill="${G}" stroke="none" font-size="10" style="${sans}">22:47</text>
  <!-- glovebox -->
  <rect x="334" y="300" width="90" height="56" rx="9" fill="#2E2429"/>
  <g id="dq-lid"><rect x="334" y="300" width="90" height="56" rx="9" fill="${G}"/><rect x="352" y="314" width="28" height="7" rx="3.5" fill="${M}"/></g>
  <g id="dq-fold"><rect x="-15" y="-7" width="30" height="14" fill="#fff"/><path d="M-15 0H15" fill="none" stroke-width="1"/></g>
  <!-- the steering wheel, dials seen through it -->
  <path d="M130 300C116 300 108 316 104 338L70 360M130 300C144 300 152 316 156 338L190 360" fill="none" stroke="${I}" stroke-width="13"/>
  <path d="M130 300C116 300 108 316 104 338L70 360M130 300C144 300 152 316 156 338L190 360" fill="none" stroke="${M}" stroke-width="10"/>
  <ellipse cx="130" cy="342" rx="26" ry="22" fill="${M}"/><ellipse cx="130" cy="342" rx="12" ry="9" fill="#4A3F45" stroke="none"/>
  <circle cx="130" cy="300" r="104" fill="none" stroke="${I}" stroke-width="19"/>
  <circle cx="130" cy="300" r="104" fill="none" stroke="${M}" stroke-width="16"/>
  <!-- a hand, in the morning -->
  ${limb("dq-arm", 17, "#fff")}
  <g id="dq-hand"><circle r="9" fill="${C}"/><path d="M-9 4C-5 10 5 10 9 4" fill="none" stroke-width="1.1"/></g>
  <text id="dq-still" x="130" y="204" text-anchor="middle" fill="${I}" stroke="${C}" stroke-width="9" paint-order="stroke" font-size="34" style="${sans};letter-spacing:-.045em">Still off.</text>
</g></g>
<rect id="dq-veil" x="-80" y="-80" width="560" height="560" stroke="none"/>
</g>`;

/**
 * @param {SVGSVGElement} out the drive, drawn by the shared ink scene
 * @param {HTMLElement} sky its weather layer
 * @param {SVGSVGElement} inside the car's interior, laid over it
 */
export function createDpfStory(out, sky, inside) {
  const ext = createInkScene(out, sky, "dpf");
  inside.innerHTML = INSIDE;
  const $ = (i) => inside.querySelector("#dq-" + i),
    tr = (e, s) => e.setAttribute("transform", s),
    at = (e, k, v) => e.setAttribute(k, v),
    op = (e, v) => {
      e.style.opacity = v;
      e.style.display = v <= 0 ? "none" : "";
    };
  let d = "";
  for (const cx of [98, 162])
    for (let i = 0; i < 9; i++) {
      const a = PI * (0.8 + (i * 1.4) / 8);
      d += `M${(cx + Math.cos(a) * 19).toFixed(1)} ${(258 + sin(a) * 19).toFixed(1)}L${(cx + Math.cos(a) * 23).toFixed(1)} ${(258 + sin(a) * 23).toFixed(1)}`;
    }
  at($("ticks"), "d", d);
  const wins = [...inside.querySelectorAll(".dq-win")],
    arm = [...$("arm").children],
    days = ["MON", "TUE", "WED", "THU", "FRI", "SAT"],
    times = ["22:47", "08:12", "17:40", "07:55", "18:20", "10:05"];
  at($("veil"), "fill", C);

  const show = (s) => {
    const t = ((s % DPF_LENGTH) + DPF_LENGTH) % DPF_LENGTH;
    // which side of the glass we're on
    const outside = io(sg(t, OUT_FROM - 0.3, OUT_FROM)) * (1 - io(sg(t, OUT_TO, OUT_TO + 0.3)));
    op($("in"), 1 - outside);
    op(
      $("veil"),
      Math.max(bump(t, OUT_FROM - 0.4, OUT_FROM + 0.3), bump(t, OUT_TO - 0.1, OUT_TO + 0.5)) * 0.7 +
        io(sg(t, DPF_LENGTH - 0.6, DPF_LENGTH)) +
        (1 - io(sg(t, 0, 0.4))),
    );
    if (outside > 0) ext.show(cl(t - OUT_FROM, 0, OUT_TO - OUT_FROM - 0.01));
    if (outside >= 1) return;

    // night, then mornings and evenings as the week goes by
    const morning = t > OUT_TO;
    let night = morning ? 0 : 1;
    for (let k = 0; k < 5; k++) night = Math.max(night, bump(t, 16.2 + k * 0.48, 16.68 + k * 0.48) * 0.85);
    const skyc = mixc("#EFEBE6", "#3A2C34", night);
    at($("sky"), "fill", skyc);
    at($("bite"), "fill", skyc);
    op($("moon"), night);
    op($("sun"), 1 - night);
    wins.forEach((w, i) => at(w, "fill", night > 0.5 ? (i % 2 ? "#FFF0C9" : "#FFE9AE") : i > 1 ? "#fff" : G));

    // the light: on at night, and not again
    const on = !morning ? sg(t, 0.5, 0.55) * (t < 0.95 ? (sin(t * 55) > 0 ? 1 : 0.15) : 1) : 0;
    op($("glow"), on * (0.24 + 0.08 * sin(t * 4)));
    at($("dpf"), "stroke", on > 0.5 ? Y : "#4A3F45");
    tr($("n1"), `rotate(${morning ? 16 * io(sg(t, 13.6, 14.4)) : 0} 98 258)`);
    tr($("n2"), `rotate(${morning ? 9 * io(sg(t, 13.6, 14.4)) : 0} 162 258)`);

    // the camera: settle on the light, then go over to the quote and hold it there
    let cx = 195,
      cy = 230,
      z = 1;
    if (!morning) {
      const a = io(sg(t, 0.4, 1.6)),
        b = io(sg(t, 1.8, 3.0));
      z = mx(mx(1, 1.22, a), 1.55, b);
      cx = mx(mx(195, 130, a), 292, b);
      cy = mx(mx(230, 268, a), 150, b);
    } else {
      // over to the glovebox for the quote, then in close on the dials
      const g = io(sg(t, 13.2, 13.8)) * (1 - io(sg(t, 16.0, 16.8))),
        e = io(sg(t, 17.6, 19.6));
      z = mx(mx(1, 1.08, g), 1.38, e);
      cx = mx(mx(195, 262, g), 130, e);
      cy = mx(mx(230, 250, g), 236, e);
    }
    tr($("cam"), `translate(195 195) scale(${z}) translate(${-cx} ${-cy})`);

    // the hand folds the quote and puts it in the glovebox
    const reach = io(sg(t, 13.8, 14.4)),
      lift = io(sg(t, 14.4, 14.7)),
      fold = io(sg(t, 14.7, 15.0)),
      drop = io(sg(t, 15.0, 15.45)),
      away = io(sg(t, 15.6, 16.1)),
      lid = io(sg(t, 14.6, 14.9)) * (1 - io(sg(t, 15.5, 15.8)));
    tr($("lid"), `translate(0 ${356 * lid * 0.55}) scale(1 ${1 - lid * 0.55})`);
    const qx = (a, c, b, k) => (1 - k) ** 2 * a + 2 * (1 - k) * k * c + k * k * b,
      nx = mx(qx(296, 330, 379, drop), 296, 0),
      ny = qx(mx(178, 164, lift), 250, 330, drop);
    tr($("note"), `translate(${t > OUT_TO ? nx : 296} ${t > OUT_TO ? ny : 178}) rotate(${-5 + lift * 8})`);
    op($("note"), t < OUT_TO || fold < 1 ? 1 - fold : 0);
    tr($("fold"), `translate(${nx} ${ny}) rotate(${mx(4, 0, drop)})`);
    op($("fold"), t > OUT_TO && fold > 0 && drop < 1 ? fold : 0);
    const holding = t > 14.4 && t < 15.45,
      hx = holding ? nx + 10 : mx(440, 304, reach) + away * 140,
      hy = holding ? ny - 4 : mx(260, 170, reach) + away * 60;
    tr($("hand"), `translate(${hx} ${hy})`);
    op($("hand"), morning && t < 16.2 ? 1 : 0);
    arm.forEach((p) => at(p, "d", `M480 ${hy + 70}Q${hx + 46} ${hy + 58} ${hx + 8} ${hy + 6}`));
    op($("arm"), morning && t < 16.2 ? 1 : 0);

    // the days on the screen
    let n = 0;
    for (let k = 0; k < 5; k++) if (t >= 16.44 + k * 0.48) n = k + 1;
    $("day").textContent = morning ? days[Math.min(n + 1, 5)] : days[0];
    $("time").textContent = morning ? times[Math.min(n + 1, 5)] : times[0];
    $("day").style.opacity = $("time").style.opacity = String(1 - 0.6 * (bump(t, 16.2, 18.6) > 0 ? Math.abs(sin(t * 6.5)) * 0.4 : 0));

    const still = ou(sg(t, 18.6, 19.3));
    op($("still"), still);
    tr($("still"), `translate(0 ${(1 - still) * 8})`);
  };

  let clock = 0,
    last = 0,
    raf = 0;
  const loop = (now) => {
    clock = (clock + Math.min(0.05, (now - last) / 1000)) % DPF_LENGTH;
    last = now;
    show(clock);
    raf = requestAnimationFrame(loop);
  };
  show(0);
  return {
    play() {
      if (raf) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    },
    pause() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
    /** @param {number} at */
    show(at) {
      clock = at;
      show(at);
    },
  };
}
