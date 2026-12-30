// The DPF page's loop, in close-ups. Same ink, car, technician and goose as the other loops, closer in:
// the other pages show that we come to you, this one shows the job. In seconds:
//   0 the dash at night, the dealer's quote beside the dials · 0.6 the DPF light comes on
//   3 the back of the car: he reads it on the laptop · 4.6 puts the cleaner in at the exhaust · 6.9 revs it, smoke,
//     the goose bolts · 9.1 the soot reading drops, he nods at it · 9.6 the goose comes back, they both nod
//   11.5 he shuts the laptop · 12.4 the dash in daylight, quote gone, light off · 13.4 "Still off."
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
  bk = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2,
  sin = Math.sin,
  cos = Math.cos,
  PI = Math.PI,
  bump = (t, a, b) => sin(PI * sg(t, a, b));
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)),
  mixc = (a, b, k) => "rgb(" + hex(a).map((v, i) => Math.round(mx(v, hex(b)[i], k))).join(",") + ")";
const sans = "font-family:var(--font-instrument),var(--font-inter),sans-serif;font-weight:600",
  hand = "font-family:var(--font-caveat),cursive;font-weight:600";
const ink2 = (w, f, extra = "") =>
  `<path fill="none" stroke="${I}" stroke-width="${w + 2.6}" ${extra}/><path fill="none" stroke="${f}" stroke-width="${w}" ${extra}/>`;

export const DPF_LENGTH = 16.4;
const CUT1 = 3,
  CUT2 = 12.4,
  GROUND = 336,
  S = 1.45; // the technician's size against the other loops

/* the dash: the same frame at night and the next morning */
const DASH = `<g id="dz-dash">
  <rect id="dz-sky" x="-20" y="-20" width="430" height="150" stroke="none"/>
  <g id="dz-moon" transform="translate(320 52)"><circle r="11" fill="#FFF4D6"/><circle id="dz-bite" cx="5" cy="-3" r="9" stroke="none"/></g>
  <g id="dz-sun" transform="translate(320 52)"><circle r="14" fill="#FFE98A"/></g>
  <path d="M-20 130C120 106 270 106 410 130V410H-20Z" fill="${C}"/>
  <path d="M0 146C120 126 270 126 390 146" fill="none" stroke-width="1"/>
  <path d="M62 166C70 140 250 140 258 166" fill="none"/>
  <rect x="66" y="160" width="188" height="104" rx="26" fill="#fff"/>
  <circle cx="118" cy="208" r="36" fill="${C}"/><circle cx="202" cy="208" r="36" fill="${C}"/>
  <path id="dz-ticks" fill="none" stroke-width="1.3"/>
  <path id="dz-n1" d="M118 208L94 192" stroke="${P}" stroke-width="2.6" fill="none"/>
  <path id="dz-n2" d="M202 208L186 186" stroke="${P}" stroke-width="2.6" fill="none"/>
  <circle cx="118" cy="208" r="3.4" fill="${I}" stroke="none"/><circle cx="202" cy="208" r="3.4" fill="${I}" stroke="none"/>
  <circle id="dz-glow" cx="160" cy="246" r="18" fill="${Y}" stroke="none"/>
  <g transform="translate(160 246) scale(1.5)" fill="none">
    <g id="dz-dpfl" stroke-width="1.4"><rect x="-8" y="-5.5" width="16" height="11" rx="3"/><path d="M-8 0H-12M8 0H12"/><path d="M-3.5 -1.5h.1M0 1.5h.1M3.5 -1.5h.1M-3.5 2.5h.1M3.5 2.5h.1" stroke-width="2.2"/></g>
  </g>
  <g id="dz-note" transform="translate(318 222) rotate(-6)">
    <rect x="-50" y="-40" width="100" height="74" fill="#fff"/>
    <rect x="-50" y="-40" width="100" height="16" fill="${P}"/>
    <text x="0" y="-28.5" text-anchor="middle" fill="#fff" stroke="none" font-size="8.5" style="${sans};letter-spacing:.1em">DEALER QUOTE</text>
    <text x="0" y="-5" text-anchor="middle" fill="${I}" stroke="none" font-size="17" style="${hand}">New DPF</text>
    <text x="0" y="24" text-anchor="middle" fill="${I}" stroke="none" font-size="29" style="${hand}">£1,800</text>
  </g>
  ${ink2(11, C, 'd="M10 410A150 150 0 0 1 310 410"')}
  <text id="dz-still" x="195" y="92" text-anchor="middle" fill="${I}" stroke="${C}" stroke-width="8" paint-order="stroke" font-size="44" style="${sans};letter-spacing:-.045em">Still off.</text>
</g>`;

/* the back of the car on the drive */
const CAR = `<g transform="translate(-139 184) scale(2.2)">
  <path d="M23 36H59V50H23ZM123 36H159V50H123Z" fill="${I}" stroke="none"/>
  <path d="M5 45C2 36 6 30 15 27.5C30 23.5 45 22.5 57 21C70 9 82 3 101 2.5C126 1.5 146 5 160 19.5C171 22 178 28 177.5 43C177.5 48 176 50 172 50L159 50A18 16.5 0 0 0 123 50L59 50A18 16.5 0 0 0 23 50L9 50C6 49.5 5 48 5 45Z" fill="${Y}" stroke-width=".7"/>
  <path d="M66 20.5C76 11.5 86 7.5 102 7L106 7V20.5Z" fill="#fff" stroke-width=".7"/>
  <path d="M111 7C130 6.5 142 9.5 153 20.5H111Z" fill="#fff" stroke-width=".7"/>
  <path d="M108.5 22V46M116 27H124" fill="none" stroke-width=".5"/>
  <path d="M171 24.5C176 27 178 31 177.5 35L172 33Z" fill="#FFF0C9" stroke-width=".7"/>
  <path d="M168 44H178" fill="none" stroke-width=".6"/>
  <g transform="translate(141 50)"><circle r="14.5" fill="${I}" stroke-width=".7"/><circle r="8.6" stroke-width=".7"/><path d="M0 -8V8M-7 -4L7 4M-7 4L7 -4" stroke-width=".5"/><circle r="2" fill="${I}" stroke="none"/></g>
</g>`;
const DRIVE = `<g id="dz-drive" style="display:none">
  <rect x="-20" y="-20" width="430" height="480" fill="${C}" stroke="none"/>
  <path d="M300 64C306 46 330 44 340 56C348 38 384 40 392 58C404 54 414 62 412 74H300Z" fill="#fff" stroke="${G}"/>
  <path d="M-20 236V206C-14 196 0 194 8 202C14 192 30 192 36 202C44 194 58 194 64 204C72 196 86 196 92 204C100 196 114 196 120 204C128 196 142 196 148 204C156 196 170 196 176 204C184 196 198 196 204 204C212 196 226 196 232 204C240 196 254 196 260 204C268 196 282 196 288 204C296 196 310 196 316 204C324 196 338 196 344 204C352 196 366 196 372 204C380 196 394 196 410 206V236Z"/>
  <path d="M-20 236H410" fill="none"/>
  <path d="M-20 356H410V460H-20Z" fill="${G}" stroke="none"/><path d="M-20 356H410" fill="none"/>
  <path id="dz-cab" d="M110 334C100 330 98 310 104 292" fill="none" stroke-width="1.7"/><circle id="dz-bead" r="2.8" fill="${Y}" stroke-width="1.2"/>
  <g id="dz-shake">${CAR}
    <rect x="236" y="288" width="24" height="8" rx="2.5" fill="${M}"/><ellipse cx="260" cy="292" rx="2.2" ry="4" fill="${I}" stroke="none"/>
  </g>
  <g id="dz-puffs" stroke="none">${"<circle/>".repeat(12)}</g>
  <g id="dz-vroom" fill="none" stroke-width="1.6"><path d="M270 280l9-4M272 292h12M270 304l9 4"/></g>
  <g transform="translate(150 338) scale(1.3)">
    <g id="dz-lid">
      <path d="M-24 -9L-27 -50H27L24 -9Z" fill="${I}"/>
      <path d="M-21 -13L-23.5 -46H23.5L21 -13Z" fill="#fff" stroke="none"/>
      <text x="-17" y="-34" fill="${M}" stroke="none" font-size="6.5" style="${sans};letter-spacing:.08em">SOOT</text>
      <rect x="-17" y="-29" width="34" height="7" rx="2" fill="${G}" stroke-width=".9"/>
      <rect id="dz-bar" x="-17" y="-29" width="0" height="7" rx="2" fill="${P}" stroke="none"/>
      <path d="M-16 -17H6" fill="none" stroke="${G}" stroke-width="1.8"/>
    </g>
    <path d="M-32 0H32L26 -9H-26Z" fill="#fff"/>
    <path d="M-21 -6.6H21M-22.5 -4.4H22.5M-24 -2.2H17" fill="none" stroke="${G}" stroke-width="1.4"/>
    <path d="M18 -2.6H25L25.6 -1H17.6Z" fill="${G}" stroke-width=".8"/>
  </g>
  <g transform="translate(0 ${GROUND}) scale(${S})">
    <g id="dz-ta">${ink2(6, I)}</g><g id="dz-tl">${ink2(8, M)}${ink2(8, M)}<path id="dz-sh" fill="none" stroke-width="5.5"/></g>
    <path id="dz-tt" fill="${I}"/>
    <g id="dz-th"><circle r="8" fill="${C}"/><path d="M-8.5 -1C-9 -12 7.5 -13 8.5 -2Z" fill="${P}"/><path d="M-8.5 -1.5H8.5" stroke="${P}" stroke-width="3.4"/></g>
    <g id="dz-btl"><rect x="-4.5" y="-8" width="9" height="15" rx="2" fill="#fff" stroke-width="1"/><rect x="-2.5" y="-11" width="5" height="3.5" fill="${P}" stroke-width="1"/><path d="M-4.5 -1H4.5" stroke="${P}" stroke-width="2.4" fill="none"/></g>
    <g id="dz-tz">${ink2(6, I)}</g>
  </g>
  <g id="dz-hose"><path id="dz-hp" fill="none" stroke="${M}" stroke-width="2.4"/>${`<circle r="2.8" fill="${Y}" stroke-width="1"/>`.repeat(3)}</g>
  <path id="dz-feather" d="M0 0C5 -6 13 -7 18 -5C13 0 5 3 0 0ZM0 0L-4 3" fill="#fff" stroke-width="1"/>
  <g id="dz-fright" fill="none" stroke-width="1.8"><path d="M-8 -12l-5-10M3 -15V-27M14 -11l7-9"/></g>
  <g id="dz-goose"></g>
  <g id="dz-ok"><circle r="21" fill="${Y}"/><path d="M-9.5 .5L-3 7L10 -7" fill="none" stroke-width="4.4"/></g>
</g>`;

/** @param {SVGSVGElement} root */
export function createDpfStory(root) {
  root.innerHTML = `<g stroke="${I}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" fill="${C}"><g id="dz-cam">${DASH}${DRIVE}</g><rect id="dz-veil" x="-20" y="-20" width="430" height="430" fill="${C}" stroke="none"/></g>`;
  const $ = (i) => root.querySelector("#dz-" + i),
    tr = (e, s) => e.setAttribute("transform", s),
    at = (e, k, v) => e.setAttribute(k, v),
    op = (e, v) => {
      e.style.opacity = v;
      e.style.display = v <= 0 ? "none" : "";
    };

  let d = "";
  for (const cx of [118, 202])
    for (let i = 0; i < 11; i++) {
      const a = PI * (0.78 + (i * 1.44) / 10),
        r1 = i % 5 ? 27 : 24;
      d += `M${(cx + cos(a) * r1).toFixed(1)} ${(208 + sin(a) * r1).toFixed(1)}L${(cx + cos(a) * 31).toFixed(1)} ${(208 + sin(a) * 31).toFixed(1)}`;
    }
  at($("ticks"), "d", d);

  /* technician: the same build as the other loops, drawn larger (feet at 0) */
  const paths = (g) => [...g.children].filter((e) => e.tagName === "path");
  const setL = (ps) => (dd) => ps.forEach((p) => at(p, "d", dd));
  const legs = paths($("tl"));
  const aB = setL(paths($("ta"))),
    lB = setL([legs[0], legs[1]]),
    lF = setL([legs[2], legs[3]]),
    aF = setL(paths($("tz")));
  const ik = (ax, ay, bx, by, l, s) => {
    const dx = bx - ax,
      dy = by - ay,
      dd = Math.hypot(dx, dy) || 1,
      m = Math.min(dd, l * 2 - 0.1);
    bx = ax + (dx / dd) * m;
    by = ay + (dy / dd) * m;
    const h = Math.sqrt(l * l - (m * m) / 4) * s;
    return `M${ax} ${ay}Q${(ax + bx) / 2 - (dy / dd) * h * 1.7} ${(ay + by) / 2 + (dx / dd) * h * 1.7} ${bx} ${by}`;
  };
  const local = (p) => [p[0] / S, (p[1] - GROUND) / S];
  function tech({ x, f, lean, cr, step, w, h1, h2, hf = f, hr = 0 }) {
    x /= S;
    const hy = -42 + cr * 24,
      hx = x - f * cr * 7,
      sx = hx + f * sin(lean) * 33,
      sy = hy - cos(lean) * 33,
      a = sin(step) * 11 * w,
      la = Math.max(0, cos(step)) * 5 * w,
      lb = Math.max(0, -cos(step)) * 5 * w;
    const f1 = [x + a + f * cr * 9, -la],
      f2 = [x - a - f * cr * 12, -lb];
    lB(ik(hx - 1, hy, f2[0], f2[1], 22, f > 0 ? -1 : 1));
    lF(ik(hx + 1, hy, f1[0], f1[1], 22, f > 0 ? -1 : 1));
    at($("sh"), "d", `M${f1[0]} ${f1[1] + 1}h${f * 6}M${f2[0]} ${f2[1] + 1}h${f * 6}`);
    const nx = -(sy - hy) / 33,
      ny = (sx - hx) / 33;
    at(
      $("tt"),
      "d",
      `M${hx - nx * 8.5} ${hy - ny * 8.5 + 2}L${sx - nx * 9.5} ${sy - ny * 9.5 + 5}Q${sx + (sx - hx) * 0.13} ${sy - 5} ${sx + nx * 9.5} ${sy + ny * 9.5 + 5}L${hx + nx * 8.5} ${hy + ny * 8.5 + 2}Z`,
    );
    tr($("th"), `translate(${sx + (sx - hx) * 0.3 + f * 2} ${sy - 13}) scale(${hf} 1) rotate(${hr})`);
    const p1 = local(h1),
      p2 = local(h2);
    aB(ik(sx - f * 3, sy + 3, p2[0], p2[1], 16.5, f > 0 ? 1 : -1));
    aF(ik(sx + f * 2, sy + 3, p1[0], p1[1], 16.5, f > 0 ? 1 : -1));
    return p1;
  }

  /* goose: the same drawing as the other loops */
  const gEl = $("goose");
  gEl.innerHTML = `<g><path class="l" stroke="${I}" stroke-width="4.2" fill="none"/><path class="l" stroke="${Y}" stroke-width="2" fill="none"/><path d="M-31 -27C-24 -26 -20 -31 -13 -33C-4 -36 8 -36 13 -28C16 -20 9 -12 -3 -12C-17 -12 -26 -18 -31 -27Z" fill="#fff"/><path class="n" stroke="${I}" stroke-width="10.5" fill="none"/><path class="n" stroke="#fff" stroke-width="7.6" fill="none"/><path d="M-22 -25C-15 -17 -6 -18 1 -25" fill="none" stroke-width="1.3"/><g class="h"><path d="M5 -3L15 1.5L4.5 4Z" fill="${Y}"/><ellipse rx="6.6" ry="6.2" fill="#fff"/><circle cx="2" cy="-.5" r="1.3" fill="${I}" stroke="none"/><path d="M-6.5 -3C-6.5 -11 5.5 -12 6.5 -3.5Z" fill="${P}"/><path d="M-7.5 -3H10" stroke="${I}" stroke-width="4"/><path d="M-7.5 -3H10" stroke="${P}" stroke-width="2"/></g></g>`;
  const gn = [...gEl.querySelectorAll(".n")],
    gh = gEl.querySelector(".h"),
    gl = [...gEl.querySelectorAll(".l")];
  const goose = (x, y, s, f, hx, hy, ha, st = 0, w = 0) => {
    tr(gEl, `translate(${x} ${y - Math.abs(sin(st)) * 1.5 * w}) scale(${s * f} ${s}) rotate(${sin(st) * 4 * w})`);
    gn.forEach((e) => at(e, "d", `M8 -24C16 -34 ${hx - 7} ${hy + 16} ${hx} ${hy + 2}`));
    tr(gh, `translate(${hx} ${hy}) rotate(${ha})`);
    const a = sin(st) * 6 * w;
    gl.forEach((e) => at(e, "d", `M-5 -13L${-5 + a} -1H${1 + a}M4 -13L${4 - a} -1H${10 - a}`));
  };

  const puffs = [...$("puffs").children],
    beads = [...$("hose").querySelectorAll("circle")],
    dpfParts = [...$("dpfl").children];

  const show = (s) => {
    const t = ((s % DPF_LENGTH) + DPF_LENGTH) % DPF_LENGTH;
    op($("veil"), 1 - io(sg(t, 0, 0.35)) + io(sg(t, DPF_LENGTH - 0.45, DPF_LENGTH)));
    const drive = t >= CUT1 && t < CUT2;
    op($("dash"), drive ? 0 : 1);
    op($("drive"), drive ? 1 : 0);

    if (!drive) {
      const morning = t >= CUT2,
        skyc = morning ? "#F1EEE9" : "#D9C9D3";
      at($("sky"), "fill", skyc);
      at($("bite"), "fill", skyc);
      op($("moon"), morning ? 0 : 1);
      op($("sun"), morning ? 1 : 0);
      // the light flickers on at night; in the morning it stays off
      const on = morning ? 0 : sg(t, 0.6, 0.62) * (t < 1.05 ? (sin(t * 52) > 0 ? 1 : 0.2) : 1);
      op($("glow"), on * (0.3 + 0.08 * sin(t * 4)));
      at($("dpfl"), "stroke", on > 0.5 ? I : "#C9C1BC");
      at(dpfParts[0], "fill", on > 0.5 ? Y : "none");
      op($("note"), morning ? 0 : 1);
      tr($("n1"), `rotate(${morning ? 14 : 0} 118 208)`);
      tr($("n2"), `rotate(${morning ? 8 : 0} 202 208)`);
      const still = ou(sg(t, 13.4, 14.1));
      op($("still"), morning ? still : 0);
      tr($("still"), `translate(0 ${(1 - still) * 8})`);
      // a slow push in: on the light at night, on the dials in the morning
      const z = morning ? 1 + 0.06 * io(sg(t, CUT2, DPF_LENGTH)) : 1 + 0.08 * io(sg(t, 0.4, 3));
      tr($("cam"), `translate(160 215) scale(${z}) translate(-160 -215)`);
      return;
    }
    tr($("cam"), "translate(195 195) scale(1.3) translate(-200 -264)");

    /* ---- the job ---- */
    const u = t - CUT1; // 0 .. 9.4
    let x = 86,
      f = 1,
      cr = 1,
      lean = 0.42,
      w = 0,
      hf = 1,
      hr = 10,
      h1 = [150, 328],
      h2 = [136, 329];
    const step = u * 9,
      typing = sin(u * 15) * 1.5;
    if (u < 1.6) {
      // reading it on the laptop
      // reading it: fingers on the keys, head down at the screen
      h1 = [150 + typing, 328 - Math.max(0, sin(u * 15)) * 2];
      h2 = [136 - typing, 329 - Math.max(0, -sin(u * 15)) * 2];
    } else if (u < 2.0) {
      // over to the back wheel with the bottle
      const k = io(sg(u, 1.6, 2.0));
      x = mx(86, 296, k);
      cr = 1 - bump(u, 1.6, 2.0) * 0.8;
      w = k > 0 && k < 1 ? 1 : 0;
      f = 1;
      h1 = [x + 14, 262 + cr * 30];
      h2 = [x - 6, 270 + cr * 30];
    } else if (u < 3.5) {
      // the cleaner goes in at the exhaust
      x = 296;
      f = -1;
      lean = 0.45;
      h1 = [270 + sin(u * 3) * 1.5, 300];
      h2 = [278, 306];
    } else if (u < 3.9) {
      // to the driver's door
      const k = io(sg(u, 3.5, 3.9));
      x = mx(296, 70, k);
      cr = 1 - io(sg(u, 3.5, 3.7));
      w = k > 0 && k < 1 ? 1 : 0;
      lean = 0.05;
      h1 = [x - 8, 262];
      h2 = [x + 4, 266];
    } else if (u < 5.6) {
      // revving it, one hand in through the open door
      x = 70;
      cr = 0;
      lean = 0.2;
      h1 = [50 + sin(u * 20), 226];
      h2 = [64, 262];
    } else if (u < 6.0) {
      // back to the laptop
      const k = io(sg(u, 5.6, 6.0));
      x = mx(70, 86, k);
      cr = io(sg(u, 5.8, 6.0));
      w = k > 0 && k < 1 ? 1 : 0;
      f = 1;
      h1 = [x + 8, 268 + cr * 50];
      h2 = [x - 4, 270 + cr * 50];
    } else {
      // the reading drops; a tap, a nod at the screen, a look at the goose, then the lid
      const tap = bump(u, 6.75, 6.95),
        nod = bump(u, 6.95, 7.25) + bump(u, 7.7, 8.0) * 0.8,
        turn = io(sg(u, 7.35, 7.55)) * (1 - io(sg(u, 8.15, 8.35))),
        shut = io(sg(u, 8.5, 8.95));
      const t1 = u < 6.75 ? typing * 0.6 : 0;
      h1 = [150 + t1, 328 - tap * 9];
      h2 = [136 - t1, 329];
      if (u > 8.35) {
        h1 = [mx(150, 152, shut), mx(328, 274 + shut * 52, io(sg(u, 8.35, 8.5)))];
        h2 = [134, 330];
      }
      hf = 1;
      hr = 10 + nod * 14 - turn * 22;
    }
    if (u >= 1.6 && u < 6.0) {
      hf = f;
      hr = 0;
    }
    const hd = tech({ x, f, lean, cr, step, w, h1, h2, hf, hr });
    const shutLid = io(sg(u, 8.5, 8.95));
    tr($("lid"), `translate(0 -9) scale(1 ${1 - 0.86 * shutLid}) translate(0 9)`);

    // the bottle and its hose
    const btl = u > 1.6 && u < 3.55;
    op($("btl"), btl ? 1 : 0);
    if (btl) tr($("btl"), `translate(${hd[0]} ${hd[1] - 4}) rotate(${u > 2 ? -60 : 0})`);
    const hoseOn = u > 2.05 && u < 3.45;
    op($("hose"), hoseOn ? 1 : 0);
    if (hoseOn) {
      const hp = $("hp"),
        bx = hd[0] * S - 6,
        by = GROUND + hd[1] * S - 4;
      at(hp, "d", `M${bx} ${by}C${bx - 6} ${by + 26} 252 318 259 293`);
      const L = hp.getTotalLength();
      beads.forEach((b, i) => {
        const p = hp.getPointAtLength(L * ((u * 0.9 + i / 3) % 1));
        at(b, "cx", p.x.toFixed(1));
        at(b, "cy", p.y.toFixed(1));
      });
    }
    // the soot reading: high, and low once it's done; the cable's bead
    const soot = io(sg(u, 0.3, 1.0)) * 0.9 * (1 - io(sg(u, 6.1, 6.7)) * 0.85);
    at($("bar"), "width", (38 * soot).toFixed(1));
    $("bar").style.opacity = u > 0.3 && u < 1.6 && sin(u * 14) < -0.6 ? 0.4 : 1;
    op($("cab"), u < 8.9 ? 1 : 0);
    op($("bead"), u < 8.9 ? 1 : 0);
    const cab = $("cab"),
      cp = cab.getPointAtLength(cab.getTotalLength() * ((u * 1.4) % 1));
    at($("bead"), "cx", cp.x.toFixed(1));
    at($("bead"), "cy", cp.y.toFixed(1));

    // revving: the car shakes and the exhaust smokes, grey first, then clean
    const rev = io(sg(u, 3.9, 4.1)) * (1 - io(sg(u, 5.4, 5.7)));
    tr($("shake"), `translate(${sin(u * 61) * 0.8 * rev} ${sin(u * 73) * 1.1 * rev})`);
    op($("vroom"), rev > 0.5 && sin(u * 26) > -0.3 ? 1 : 0);
    tr($("vroom"), `translate(${sin(u * 40) * 1.5} 0)`);
    puffs.forEach((e, i) => {
      const L = 1.6,
        age = (((u - 3.9 + (i * L) / puffs.length) % L) + L) % L,
        left = u - age,
        k = age / L,
        dirt = 1 - io(sg(left, 4.6, 5.6)),
        on = left > 3.9 && left < 5.7;
      at(e, "cx", (264 + 88 * ou(k) + sin(i * 2.1) * 6 * k).toFixed(1));
      at(e, "cy", (292 - 62 * k - (i % 3) * 5 * k).toFixed(1));
      at(e, "r", (4 + 20 * ou(k) * mx(0.35, 1, dirt)).toFixed(1));
      at(e, "fill", mixc(G, M, dirt));
      e.style.opacity = on ? ((1 - k) * mx(0.12, 0.9, dirt)).toFixed(3) : 0;
    });

    // the goose watches from behind the car, bolts when he revs it, creeps back and approves
    const jump = sin(PI * sg(u, 4.0, 4.3)),
      bolt = io(sg(u, 4.3, 5.0)),
      back = io(sg(u, 6.6, 7.3)),
      gx = mx(mx(352, 480, bolt), 312, back),
      gface = u < 4.25 || u > 6.5 ? -1 : 1,
      look = io(sg(u, 7.3, 7.6)),
      np = sg(u, 7.5, 8.1),
      nod = np > 0 && np < 1 ? sin(np * PI * 2) ** 2 * (np < 0.5 ? 1 : 0.75) : 0,
      walking = (u > 4.3 && u < 5.0) || (u > 6.6 && u < 7.3) ? 1 : 0;
    goose(
      gx,
      GROUND + 2 - jump * 18,
      1.4,
      gface,
      15 + look * 6 + sin(u * 1.3) * (1 - jump),
      -54 - look * 4 + nod * 9 - jump * 6,
      8 + sin(u * 2.2) * 3 - jump * 30 + look * 18 + nod * 32,
      u * (u > 4.3 && u < 5 ? 26 : 11),
      walking,
    );
    const fr = sin(PI * sg(u, 3.95, 4.45));
    op($("fright"), fr);
    tr($("fright"), `translate(${gx - 20} ${GROUND - 96 - jump * 18}) scale(${0.9 + fr * 0.3})`);
    const fk = sg(u, 4.2, 6.2);
    op($("feather"), fk > 0 && fk < 1 ? 1 - fk * fk : 0);
    tr($("feather"), `translate(${336 + sin(fk * 8) * 12} ${250 + fk * 80}) rotate(${sin(fk * 6) * 35}) scale(1.4)`);
    op($("ok"), u > 7.7 ? 1 : 0);
    tr($("ok"), `translate(286 204) scale(${Math.max(0.01, bk(sg(u, 7.7, 8.0)))})`);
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
    /** @param {number} a */
    show(a) {
      clock = a;
      show(a);
    },
  };
}
