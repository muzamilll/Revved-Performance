// Plays the home opening. Every position is worked out from the clock, so it can pause, resume or
// jump to any moment. The story, in seconds:
//   0.7 our car pulls up past the camera · 3 he walks over · 4.5 under the bonnet · 5.6 clouds
//   7 rain, the tent goes up, the goose goes indoors · 8.4 wheel off for the brakes · 11 sun again
//   11.7 laptop plugged in · 13.4 he waits while the goose inspects · 14 the nod · 14.7 the tick
//   15.6 the owner waves without looking round · 16.8 our car leaves
/**
 * @param {SVGSVGElement} root
 * @param {HTMLElement} sky
 * @param {"batteries" | "servicing" | "brakes" | "diagnostics" | "dpf"} [clip] one job on its own, for that service's page
 */
export function createInkScene(root, sky, clip) {
  const $ = (i) => root.querySelector("#ik-" + i),
    I = "#1A1418",
    cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
    sg = (t, a, b) => cl((t - a) / (b - a)),
    mx = (a, b, k) => a + (b - a) * k,
    io = (k) => k * k * (3 - 2 * k),
    ou = (k) => 1 - (1 - k) ** 3,
    inn = (k) => k * k * k,
    bk = (k) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2,
    sin = Math.sin,
    PI = Math.PI;
  const T = 18.3,
    tr = (e, s) => e.setAttribute("transform", s),
    op = (e, v) => {
      e.style.opacity = v;
      e.style.display = v <= 0 ? "none" : "";
    };
  let sd = 5;
  const rn = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
  $("rays").innerHTML = [...Array(10)]
    .map((_, i) => {
      const a = (i * PI) / 5,
        c = Math.cos(a),
        s = sin(a);
      return `<path d="M${c * 26} ${s * 26}L${c * 33} ${s * 33}"/>`;
    })
    .join("");
  $("ups").innerHTML =
    [-46, 22, 128]
      .map(
        (x) =>
          `<rect x="${x - 3}" y="183" width="48" height="44" fill="#fff"/><rect x="${x}" y="186" width="42" height="38" fill="#E9E5DF"/><path d="M${x + 21} 186V224"/>`,
      )
      .join("") +
    '<rect x="-49" y="247" width="40" height="62" fill="#fff"/><rect x="-46" y="250" width="34" height="56" fill="#E9E5DF"/><path d="M-29 250V306"/>';
  const drops = (n) => {
    let d = "";
    for (let i = 0; i < n; i++) {
      const x = rn() * 1160 - 470,
        y = rn() * 480 - 60,
        l = 9 + rn() * 11;
      for (const o of [0, -480]) d += `M${x | 0} ${(y + o) | 0}l${(-l * 0.2).toFixed(1)} ${l | 0}`;
    }
    return `<path d="${d}"/>`;
  };
  $("r1").innerHTML = drops(150);
  $("r2").innerHTML = drops(110);
  const P = [
    [30, 404],
    [96, 430],
    [180, 410],
    [236, 432],
    [-60, 418],
    [-150, 404],
    [-240, 428],
    [-330, 410],
    [290, 408],
    [140, 378],
    [20, 376],
  ];
  $("pud").innerHTML = P.map((p) => `<ellipse cx="${p[0]}" cy="${p[1]}"/>`).join("");
  const pe = [...$("pud").children];
  /* limbs: ink outside, colour inside */
  const limb = (p, w, f) => {
    p.insertAdjacentHTML(
      "beforeend",
      `<path fill="none" stroke="${I}" stroke-width="${w + 2.6}"/><path fill="none" stroke="${f}" stroke-width="${w}"/>`,
    );
    const [a, b] = [...p.children].slice(-2);
    return (d) => {
      a.setAttribute("d", d);
      b.setAttribute("d", d);
    };
  };
  const ik = (ax, ay, bx, by, l, s) => {
    let dx = bx - ax,
      dy = by - ay,
      d = Math.hypot(dx, dy) || 1;
    const m = Math.min(d, l * 2 - 0.1);
    bx = ax + (dx / d) * m;
    by = ay + (dy / d) * m;
    const h = Math.sqrt(l * l - (m * m) / 4) * s;
    return `M${ax} ${ay}Q${(ax + bx) / 2 - (dy / d) * h * 1.7} ${(ay + by) / 2 + (dx / d) * h * 1.7} ${bx} ${by}`;
  };
  /* technician */
  const te = $("tech");
  te.innerHTML =
    '<g id="ik-ta"></g><g id="ik-tl"></g><path id="ik-tt" fill="#1A1418"/><g id="ik-th"><circle r="8" fill="#F6F4F0"/><path d="M-8.500 -1C-9 -12 7.500 -13 8.500 -2Z" fill="#693C56"/><path d="M-8.500 -1.500H8.500" stroke="#693C56" stroke-width="3.400"/></g><g id="ik-tn"><rect x="-13" y="0" width="26" height="16" rx="2" fill="#FFD500"/><path d="M-5 0V-4H5V0" fill="none"/></g><g id="ik-lap"><path d="M-12 0H8L12 -14H-6Z" fill="#fff"/><path d="M-6.500 -3.500H5L7.500 -11H-2.500Z" fill="#FFD500" stroke="none"/><path d="M-12 0H8" stroke-width="3"/></g><g id="ik-bat"><path d="M-5 -8V-11M5 -8V-11" stroke-width="3.4"/><rect x="-11" y="-8" width="22" height="17" rx="1.5" fill="#fff"/><path d="M-11 -8H11V-3H-11Z" fill="#FFD500" stroke-width="1.2"/><path d="M-8 3H-3M3 3H8M5.500 0.500V5.500" stroke-width="1.4"/></g><g id="ik-tz"></g>';
  const aB = limb($("ta"), 6, I),
    lB = limb($("tl"), 8, "#5b5357"),
    lF = limb($("tl"), 8, "#5b5357"),
    aF = limb($("tz"), 6, I);
  $("tl").insertAdjacentHTML("beforeend", '<path id="ik-sh" fill="none" stroke-width="5.500"/>');
  function tech(o) {
    const { x, f, lean, cr, step, h1, h2 } = o,
      y = 368,
      hy = y - 42 + cr * 24,
      hx = x - f * cr * 7,
      sx = hx + f * sin(lean) * 33,
      sy = hy - Math.cos(lean) * 33,
      a = sin(step) * 11 * o.w,
      b = -a,
      la = Math.max(0, Math.cos(step)) * 5 * o.w,
      lb = Math.max(0, -Math.cos(step)) * 5 * o.w;
    const f1 = [x + a + f * cr * 9, y - la],
      f2 = [x + b - f * cr * 12, y - lb];
    lB(ik(hx - 1, hy, f2[0], f2[1], 22, f > 0 ? -1 : 1));
    lF(ik(hx + 1, hy, f1[0], f1[1], 22, f > 0 ? -1 : 1));
    $("sh").setAttribute("d", `M${f1[0]} ${f1[1] + 1}h${f * 6}M${f2[0]} ${f2[1] + 1}h${f * 6}`);
    const nx = -(sy - hy) / 33,
      ny = (sx - hx) / 33,
      w = 8.5,
      W = 9.5;
    $("tt").setAttribute(
      "d",
      `M${hx - nx * w} ${hy - ny * w + 2}L${sx - nx * W} ${sy - ny * W + 5}Q${sx + (sx - hx) * 0.13} ${sy - 5} ${sx + nx * W} ${sy + ny * W + 5}L${hx + nx * w} ${hy + ny * w + 2}Z`,
    );
    tr($("th"), `translate(${sx + (sx - hx) * 0.3 + f * 2} ${sy - 13 + (o.hd || 0)}) scale(${f} 1)`);
    aB(ik(sx - f * 3, sy + 3, h2[0], h2[1], 16.5, f > 0 ? 1 : -1));
    aF(ik(sx + f * 2, sy + 3, h1[0], h1[1], 16.5, f > 0 ? 1 : -1));
  }
  /* goose, facing right; neck follows the head */
  const mk = (host, legs) => {
    const g = $(host);
    g.innerHTML = `<g>${legs ? '<path class="l" stroke="#1A1418" stroke-width="4.200" fill="none"/><path class="l" stroke="#FFD500" stroke-width="2" fill="none"/>' : ""}<path d="M-31 -27C-24 -26 -20 -31 -13 -33C-4 -36 8 -36 13 -28C16 -20 9 -12 -3 -12C-17 -12 -26 -18 -31 -27Z" fill="#fff"/><path class="n" stroke="#1A1418" stroke-width="10.500" fill="none"/><path class="n" stroke="#fff" stroke-width="7.600" fill="none"/><path d="M-22 -25C-15 -17 -6 -18 1 -25" fill="none" stroke-width="1.300"/><g class="h"><path d="M5 -3L15 1.500L4.500 4Z" fill="#FFD500"/><ellipse rx="6.600" ry="6.200" fill="#fff"/><circle cx="2" cy="-.5" r="1.300" fill="#1A1418" stroke="none"/><path d="M-6.500 -3C-6.500 -11 5.500 -12 6.500 -3.500Z" fill="#693C56"/><path d="M-7.500 -3H10" stroke="#1A1418" stroke-width="4"/><path d="M-7.500 -3H10" stroke="#693C56" stroke-width="2"/></g></g>`;
    const q = (s) => [...g.querySelectorAll(s)];
    const n = q(".n"),
      h = q(".h")[0],
      l = q(".l");
    return (x, y, s, f, hx, hy, ha, st = 0, w = 0) => {
      tr(
        g,
        `translate(${x} ${y - Math.abs(sin(st)) * 1.5 * w}) scale(${s * f} ${s}) rotate(${sin(st) * 4 * w})`,
      );
      n.forEach((e) => e.setAttribute("d", `M8 -24C16 -34 ${hx - 7} ${hy + 16} ${hx} ${hy + 2}`));
      tr(h, `translate(${hx} ${hy}) rotate(${ha})`);
      const a = sin(st) * 6 * w;
      l.forEach((e) => e.setAttribute("d", `M-5 -13L${-5 + a} -1H${1 + a}M4 -13L${4 - a} -1H${10 - a}`));
    };
  };
  const G = mk("gout", 1),
    Gf = mk("gfr", 1),
    Gw = mk("gw", 0),
    oa = (($("oarm").innerHTML = ""), limb)($("oarm"), 4.6, "#fff");
  /* where is he, and which way */
  const walk = [
    [3.0, 316],
    [4.5, 112],
    [7.5, 112],
    [8.1, 214],
    [11.3, 214],
    [11.7, 232],
    [13.4, 232],
    [14.9, 322],
  ];
  const at = (t) => {
    let i = 0;
    while (i < walk.length - 2 && t > walk[i + 1][0]) i++;
    const a = walk[i],
      b = walk[i + 1],
      k = sg(t, a[0], b[0]);
    return {
      x: mx(a[1], b[1], b[1] === a[1] ? 0 : k),
      mv: b[1] !== a[1] && k > 0 && k < 1 ? 1 : 0,
      d: Math.sign(b[1] - a[1]),
    };
  };

  /** @param {number} q @param {any} [c] a service page's clip, or nothing for the full story */
  function frame(q, c) {
    if (!c) op($("bat"), 0);
    // q: real time. t holds still while the goose inspects, so the nod gets its own moment
    const t = c ? c.t : q < 13.4 ? q : q < 14.7 ? 13.4 : q - 1.3,
      hold = !c && q >= 13.4 && q < 14.7,
      a = c ? c.a : t, // the weather's own clock, so a clip can stay in one kind of day
      r = c ? c.r : t; // runs on without looping: rain, typing, small movements
    const wet = io(sg(a, 7.0, 7.5)) * (1 - io(sg(a, 11, 11.5))),
      gloom = io(sg(a, 5.6, 7)) * (1 - io(sg(a, 11.2, 12.4)));
    /* sky: sun, cloud, rain, sun */
    const s = 1 - io(sg(a, 5.6, 6.8)) + io(sg(a, 11.4, 12.8));
    tr($("sun"), `translate(${mx(300, 262, 0)} ${mx(150, 66, s)})`);
    tr($("rays"), `rotate(${c ? r * 8 : (q * 144) / T})`);
    op($("sun"), cl(s * 3));
    tr(
      $("c1"),
      `translate(${mx(-40, 22, io(sg(a, 5, 7))) - io(sg(a, 11.2, 13.6)) * 60 + sin(r * 0.6) * 3} 38)`,
    );
    tr($("c2"), `translate(${mx(470, 282, io(sg(a, 4.8, 7))) + io(sg(a, 11.2, 13.6)) * 220} 44)`);
    op($("c1"), cl(io(sg(a, 5.4, 6.6)) * (1 - io(sg(a, 11.2, 12.6)))));
    op($("bolt"), (a > 6.6 && a < 6.7) || (a > 6.8 && a < 7) ? 1 : 0);
    const fl = a > 6.6 && a < 7 ? 0.3 : 0;
    sky.style.opacity = gloom * 0.62 * (1 - fl * 2);
    op($("rain"), wet);
    tr($("r1"), `translate(${-((r * 620) % 480) * 0.2} ${(r * 620) % 480})`);
    tr($("r2"), `translate(${-((r * 480) % 480) * 0.2} ${(r * 480) % 480})`);
    op($("pud"), wet * 0.75);
    pe.forEach((e, i) => {
      const k = (r * 1.5 + i * 0.37) % 1;
      e.setAttribute("rx", 2 + k * 11);
      e.setAttribute("ry", 0.6 + k * 2.8);
      e.style.opacity = 1 - k;
    });
    $("room").setAttribute("fill", gloom > 0.4 ? "#FFE9AE" : "#FFF4D6");
    /* our car: past the camera, stops, later leaves */
    const ux = t < 8 ? -960 * (1 - ou(sg(t, 0.7, 2.5))) : 760 * inn(sg(t, 15.5, 16.9));
    op($("us"), t < 0.7 || t > 16.9 ? 0 : 1);
    tr($("us"), `translate(${ux} ${sin(sg(t, 2.3, 2.9) * PI * 2) * 1.5})`);
    [
      ["u1", 412],
      ["u2", 772],
    ].forEach(([i, x]) => tr($(i), `translate(${x} 412) rotate(${(ux / 46) * 57.3})`));
    const bo = bk(sg(t, 2.7, 3.15)) * (1 - io(sg(t, 15, 15.35)));
    tr(
      $("tg"),
      `translate(${mx(368, 398, cl(bo))} ${mx(250, 196, cl(bo))}) rotate(${-112 * (1 - bo)}) scale(${mx(0.9, 1.4, cl(bo))} 1)`,
    );
    op($("strut"), bo > 0.8 ? 1 : 0);
    /* tent */
    const tp = a < 9 ? bk(sg(a, 7.1, 7.65)) : 1 - inn(sg(a, 11.35, 11.8));
    [$("tb"), $("tf")].forEach((e) => {
      op(e, tp > 0.01 ? 1 : 0);
      tr(e, `translate(210 372) scale(${mx(0.25, 1, cl(tp * 1.3, 0, 1.04))} ${tp}) translate(-210 -372)`);
    });
    /* technician */
    const w = c?.walk || at(t),
      vis = t > 3 && t < 15.05;
    te.style.display = vis ? "" : "none";
    let f = w.mv ? w.d : t < 8 ? 1 : t < 13.4 || hold ? -1 : 1,
      x = w.x,
      b1 = t > 4.5 && t < 7.1,
      b2 = t > 8.1 && t < 11.3,
      b3 = t > 11.7 && t < 13.4;
    const L1 = b1 ? io(sg(t, 4.5, 4.9)) * (1 - io(sg(t, 6.8, 7.1))) : 0,
      L2 = b2 ? io(sg(t, 8.1, 8.45)) * (1 - io(sg(t, 11, 11.3))) : 0;
    const carry = !c && (t < 4.8 || t > 13.4),
      hyy = 368 - 42 + L2 * 24;
    let h1 = [x + f * 3 + (w.mv ? sin(r * 9) * -8 : 0), hyy - 3],
      h2 = [x - f * 2 + (w.mv ? sin(r * 9) * 8 : 0), hyy - 3];
    if (carry) h1 = [x + f * 9, hyy];
    if (b1) {
      h1 = [mx(h1[0], 150 + sin(t * 9) * 4, L1), mx(h1[1], 317 + sin(t * 9 + 1) * 1.5, L1)];
      h2 = [mx(h2[0], 144 + sin(t * 7) * 3, L1), mx(h2[1], 317, L1)];
    }
    const wo = b2 ? io(sg(t, 8.45, 8.95)) * (1 - io(sg(t, 10.45, 10.95))) : 0,
      wx = 163 + wo * 17,
      wy = 350 + wo * 10 - sin(wo * PI) * 5;
    if (b2) {
      const j = wo >= 1 ? sin(t * 13) * 3 : 0;
      h1 = [mx(h1[0], wo >= 1 ? 181 + j : wx + 13, L2), mx(h1[1], wo >= 1 ? 346 : wy - 5, L2)];
      h2 = [mx(h2[0], wo >= 1 ? 184 : wx + 13, L2), mx(h2[1], wo >= 1 ? 353 : wy + 5, L2)];
    }
    if (b3) {
      const busy = c?.turn || c?.shut ? 0 : 1.5,
        low = (c?.turn || 0) * 5;
      h1 = [x - 14 + sin(r * 15) * busy, 310 + low];
      h2 = [x - 10 - sin(r * 15) * busy, 311 + low];
    }
    if (!c && t > 7.1 && t < 7.5) {
      h1 = [x + 13, hyy - 58];
      h2 = [x - 9, hyy - 58];
    }
    const bat = c?.battery;
    if (bat && bat.in < 1) {
      // the new battery: in his hands, then over and down into the engine bay
      const bx = mx(x + f * 19, 153, bat.over),
        by = mx(311, 303, bat.over) + bat.in * 22;
      tr($("bat"), `translate(${bx} ${by}) scale(0.88)`);
      h1 = [bx + f * 5, by + 5];
      h2 = [bx - f * 7, by + 5];
    }
    if (c) op($("bat"), bat && bat.in < 1 ? 1 : 0);
    if (vis)
      tech({
        x,
        f,
        lean: L1 * 0.62 + L2 * 0.35 + (w.mv ? 0.09 : 0.02),
        cr: L2,
        step: r * 9,
        w: w.mv,
        h1,
        h2,
        hd: b1 || b2 ? sin(t * 4) * 0.8 : hold ? sin(q * 2.2) * 0.6 : 0,
      });
    const tl = $("tn");
    tl.style.display = vis && !bat ? "" : "none";
    if (carry) tr(tl, `translate(${h1[0]} ${h1[1] + 6})`);
    else tr(tl, `translate(${mx(121, 122, 1) - 26 + (t > 7.5 ? io(sg(t, 7.5, 8.1)) * 144 : 0)} 354)`);
    if (!carry && t > 7.5 && t < 8.1) tr(tl, `translate(${x - 12} ${336 + 18 * sg(t, 7.95, 8.1)})`);
    if (t >= 8.1 && t < 11.3) tr(tl, "translate(240 354)");
    if (t >= 11.3 && t <= 13.4) tr(tl, "translate(258 356)");
    op($("lap"), b3 ? 1 : 0);
    if (b3) {
      // he turns the screen round for the goose, then folds it shut
      const turn = c?.turn || 0,
        shut = c?.shut || 0;
      tr(
        $("lap"),
        `translate(${x - 14 - turn * 3} ${312 + turn * 5}) scale(${mx(-1, 1, turn) * (1 + turn * 0.3)} ${(1 - shut * 0.85) * (1 + turn * 0.3)})`,
      );
    }
    const ck = b3 ? io(sg(t, 11.75, 12.1)) * (1 - io(sg(t, 13.15, 13.4))) : 0;
    op($("cab"), ck > 0 ? 1 : 0);
    $("cab").setAttribute(
      "d",
      `M${x - 26} 311C${x - 34} 330 196 332 ${mx(x - 26, 190, ck)} ${mx(311, 314, ck)}`,
    );
    op($("bead"), ck >= 1 ? 1 : 0);
    if (ck >= 1) {
      const p = $("cab").getPointAtLength($("cab").getTotalLength() * ((r * 1.6) % 1));
      $("bead").setAttribute("cx", p.x);
      $("bead").setAttribute("cy", p.y);
    }
    /* the customer's car: three jobs */
    const hd = b1 || (t < 7.3 && t > 4.5) ? bk(sg(t, 4.65, 5.05)) * (1 - io(sg(t, 6.9, 7.25))) : 0;
    tr($("hood"), `rotate(${58 * hd} 57 22)`);
    op($("bay"), hd > 0.05 ? 1 : 0);
    op($("disc"), wo > 0.02 ? 1 : 0);
    tr($("w1"), `translate(${wx} ${wy}) rotate(${wo * 150})`);
    tr($("cb"), `rotate(${wo * 1.6} 172 50) translate(0 ${(b3 && ck >= 1 ? sin(r * 60) * 0.35 : 0) + (c?.rev || 0) * sin(r * 70) * 0.9})`);
    const on = c ? c.lights : (t > 13.1 && t < 13.35) || (t > 13.55 && t < 13.8);
    $("hl").setAttribute("fill", on ? "#FFD500" : "#fff");
    op($("beam"), on ? 1 : 0);
    /* owner: never looks round. one lazy wave at the end */
    const wa = sg(t, 14.3, 14.55) * (1 - sg(t, 15.1, 15.35));
    tr($("own"), `translate(0 ${sin(r * 1.8) * 0.35})`);
    oa(
      wa > 0
        ? `M52 291Q${mx(46, 63, wa)} ${mx(302, 286, wa)} ${mx(32, 62 + sin(t * 16) * 2.5, wa)} ${mx(300, 268, wa)}`
        : `M46 292Q42 302 ${32 + (sin(r * 22) > 0.2 ? 1 : 0)} ${300 - (sin(r * 17) > 0.3 ? 1.2 : 0)}`,
    );
    if (c) return signOff(c);
    /* goose: outside, inside, inspection */
    let g1 = t < 7.75,
      g3 = t > 11.9;
    op($("gout"), (t > 7.15 && g1) || (g3 && t < 12.55) ? 1 : 0);
    op($("gfr"), t <= 7.15 || t >= 12.55 ? 1 : 0);
    op($("gw"), !g1 && !g3 ? 1 : 0);
    const dop =
      io(sg(t, 7.15, 7.4)) * (1 - io(sg(t, 7.8, 8.05))) +
      io(sg(t, 11.7, 11.9)) * (1 - io(sg(t, 12.6, 12.85)));
    tr($("door"), `translate(144 0) scale(${1 - dop * 0.86} 1)`);
    if (t <= 7.15) {
      // wanders, watches him work, notices the first drop
      const k = io(sg(t, 0.1, 1.5)),
        u = sg(t, 6.55, 6.7);
      Gf(
        mx(20, 62, k),
        382,
        1,
        1,
        15 + (t > 3 ? sin(t * 1.3) * 1.5 : 0),
        mx(-54, -58, u),
        t > 6.55 ? -32 * u : t > 4.6 ? 10 + sin(t * 5) * 3 : 0,
        t * 11,
        k > 0 && k < 1 ? 1 : 0,
      );
    } else if (g1) {
      const k = sg(t, 7.15, 7.7);
      G(mx(62, 152, k), mx(378, 352, k), mx(1, 0.82, k), 1, 18, -46, 8, t * 24, 1);
    }
    if (!g1 && !g3) {
      const k = ou(sg(t, 8.05, 8.45));
      Gw(
        74 + (1 - k) * 30,
        321 + (1 - k) * 20,
        0.86,
        1,
        15 + sin(t * 1.1) * 1,
        -57 + (t > 8.6 ? Math.max(0, sin(t * 2.6)) * 1.5 : 0),
        t > 10.9 ? -20 : 8 + sin(t * 2.6) * 6,
      );
    }
    if (g3) {
      const k = io(sg(t, 11.95, 12.95)),
        nq = sg(q, 14.05, 14.75),
        nod = nq > 0 && nq < 1 ? sin(nq * PI * 2) ** 2 * (nq < 0.5 ? 1 : 0.75) : 0,
        pk = io(sg(q, 12.95, 13.25)) * (1 - io(sg(q, 13.7, 13.9)));
      const X = mx(152, 88, k) - io(sg(t, 16, 17)) * 68,
        Y = mx(352, 382, k),
        Q = mx(0.82, 1, k),
        back = t > 16;
      (t < 12.55 ? G : Gf)(
        X,
        Y,
        Q,
        k < 1 || back ? -1 : 1,
        15 + pk * 13,
        -54 + pk * 12 + nod * 9 + (t > 16.9 ? 0 : 0),
        pk * (14 + sin(q * 9) * 4) + nod * 34,
        t * 12,
        (k > 0 && k < 1) || back ? 1 : 0,
      );
    }
    const o = bk(sg(q, 14.65, 14.95)) * (1 - inn(sg(q, 17.2, 17.5)));
    op($("ok"), o > 0.01 ? 1 : 0);
    tr($("ok"), `translate(212 266) scale(${Math.max(0.01, o)})`);
  }

  /* every clip ends the same way: the goose leans in, nods, and the tick appears */
  function signOff({ s, r, nod: n, indoors, gx, tick, goose, tickAt }) {
    const p = sg(s, n, n + 0.7),
      nod = p > 0 && p < 1 ? sin(p * PI * 2) ** 2 * (p < 0.5 ? 1 : 0.75) : 0,
      look = io(sg(s, n - 0.9, n - 0.6)) * (1 - io(sg(s, n - 0.25, n - 0.05)));
    op($("gout"), 0);
    op($("gfr"), indoors ? 0 : 1);
    op($("gw"), indoors ? 1 : 0);
    tr($("door"), "translate(144 0)");
    if (indoors)
      Gw(
        74,
        321,
        0.86,
        1,
        15 + sin(r * 1.1) + look * 4,
        -57 + nod * 7,
        8 + sin(r * 2.6) * 6 * (1 - look) + nod * 32,
      );
    else if (goose)
      Gf(
        goose.x,
        382 - (goose.y || 0),
        1,
        goose.face,
        mx(15, 21, goose.up),
        mx(-54, -65, goose.up) + nod * 10,
        mx(8, 4, goose.up) + sin(r * 3) * 3 + nod * 32 + (goose.ha || 0),
        r * (goose.run ? 24 : 11),
        goose.walking,
      );
    else
      Gf(
        gx,
        382,
        1,
        1,
        15 + sin(r * 1.3) * 1.5 * (1 - look) + look * 13,
        -54 + look * 12 + nod * 9,
        8 + sin(r * 3) * 3 + look * 8 + nod * 32,
      );
    const at0 = tickAt || n + 0.6,
      o = bk(sg(s, at0, at0 + 0.3)) * (1 - inn(sg(s, at0 + 1.4, at0 + 1.7)));
    op($("ok"), o > 0.01 ? 1 : 0);
    tr($("ok"), `translate(${tick} 262) scale(${Math.max(0.01, o)})`);
  }

  /* the DPF clip: an exhaust that smokes while he revs it, clearing as the clean works */
  let smoke = () => {};
  if (clip === "dpf") {
    root.querySelector("#ik-car").insertAdjacentHTML(
      "afterend",
      '<rect x="292" y="343" width="12" height="5" rx="1.5" fill="#5b5357"/><g id="ik-puffs" stroke="none">' +
        "<circle/>".repeat(10) +
        '</g><g id="ik-vroom" fill="none" stroke-width="1.4"><path d="M308 338l7-2M309 345h9M308 352l7 2"/></g>' +
        '<g id="ik-fright" fill="none" stroke-width="1.6"><path d="M-6 -10l-4-8M2 -12V-21M10 -9l5-7"/></g>' +
        '<path id="ik-feather" d="M0 0C4 -5 10 -6 14 -4C10 0 4 2 0 0ZM0 0L-3 2" fill="#fff" stroke-width="1"/>',
    );
    const pf = [...$("puffs").children];
    smoke = (s, rev, away) => {
      pf.forEach((e, i) => {
        const L = 1.4,
          age = (((s - 1.4 + (i * L) / pf.length) % L) + L) % L,
          left = s - age,
          k = age / L,
          dirt = 1 - io(sg(left, 3.4, 5.1)),
          on = left > 1.4 && left < 5.5;
        // a light breeze takes it back over the boot, where you can see it
        e.setAttribute("cx", (302 - 30 * k + sin(i * 2.3) * 6 * k).toFixed(1));
        e.setAttribute("cy", (345 - 58 * ou(k) - (i % 3) * 4 * k).toFixed(1));
        e.setAttribute("r", (3 + 15 * ou(k) * mx(0.35, 1, dirt)).toFixed(1));
        e.setAttribute("fill", dirt > 0.5 ? "#5b5357" : "#E9E5DF");
        e.style.opacity = on ? ((1 - k) * mx(0.1, 0.85, dirt)).toFixed(3) : 0;
      });
      const v = $("vroom");
      op(v, rev > 0.5 && sin(run * 30) > -0.2 ? 1 : 0);
      tr(v, `translate(${sin(run * 50) * 1.2} 0)`);
      // a jolt over the goose's head, and one feather left drifting down
      const fr = sin(PI * sg(s, 1.5, 2));
      op($("fright"), fr);
      tr($("fright"), `translate(${mx(300, 270, away) + 14} ${382 - 66 - sin(PI * sg(s, 1.55, 1.85)) * 15}) scale(${0.8 + fr * 0.3})`);
      const fk = sg(s, 1.7, 3.6);
      op($("feather"), fk > 0 && fk < 1 ? 1 - fk * fk : 0);
      tr($("feather"), `translate(${294 + sin(fk * 9) * 8} ${318 + fk * 56}) rotate(${sin(fk * 7) * 30})`);
    };
  }

  /* where a clip is in the full story's time: [clip second, story second] pairs */
  const along = (keys, s) => {
    let i = 0;
    while (i < keys.length - 2 && s > keys[i + 1][0]) i++;
    return mx(keys[i][1], keys[i + 1][1], sg(s, keys[i][0], keys[i + 1][0]));
  };
  const CLIPS = {
    servicing: {
      length: 6.6,
      a: 3.2,
      nod: 4.3,
      gx: 60,
      tick: 212,
      keys: [
        [0, 4.5],
        [0.7, 5.1],
        [3, 6.7],
        [3.6, 7.29],
      ],
    },
    brakes: {
      length: 6.9,
      a: 7, // dry and cloudy; 9 is rain with the tent up

      nod: 4.6,
      gx: 70,
      tick: 168,
      keys: [
        [0, 8.101],
        [1, 9],
        [3.1, 10.4],
        [4, 11.299],
      ],
    },
    diagnostics: {
      length: 9,
      a: 12.35,
      nod: 4.7,
      tick: 172,
      keys: [
        [0, 11.701],
        [0.6, 12.15],
        [2.7, 13.12],
        [3.1, 13.399],
      ],
    },
    dpf: {
      length: 8.4,
      a: 3.2,
      nod: 6.9,
      tick: 196,
      keys: [
        [0, 11.701],
        [0.6, 12.15],
        [8.4, 12.3],
      ],
    },
    batteries: {
      length: 8.8,
      a: 7,
      nod: 5.3,
      gx: 58,
      tick: 212,
      keys: [
        [0, 4.5],
        [1.7, 4.5],
        [2.3, 5.1],
        [4, 6.7],
        [4.6, 7.29],
      ],
    },
  };
  const D = clip ? CLIPS[clip].length : T;
  let run = 0;
  const show = (s) => {
    if (!clip) return frame(s);
    const { keys, ...k } = CLIPS[clip],
      c = { ...k, s, r: run, t: along(keys, s), lights: false };
    if (clip === "diagnostics") {
      // the goose walks over, he shows it the screen, it nods; only then does he pack up
      const there = io(sg(s, 1.2, 2.7)),
        home = io(sg(s, 7.1, 8.6));
      c.goose = {
        x: mx(60, 146, there - home),
        face: s > 7.1 && s < 8.65 ? -1 : 1,
        up: io(sg(s, 2.7, 3.1)) * (1 - io(sg(s, 5.6, 6))),
        walking: (s > 1.2 && s < 2.7) || (s > 7.1 && s < 8.6) ? 1 : 0,
      };
      c.turn = io(sg(s, 3.3, 3.7)) * (1 - io(sg(s, 8.3, 8.6)));
      c.shut = io(sg(s, 5.45, 5.75)) * (1 - io(sg(s, 8.6, 8.95)));
      c.lights = (s > 5.8 && s < 6) || (s > 6.15 && s < 6.4);
      c.tickAt = 5.85;
    }
    if (clip === "dpf") {
      // the goose watches from behind the car; the revving makes it jump and run round the front.
      // Once the smoke has cleared it comes back for a look, nods, and the tick appears
      const away = io(sg(s, 1.85, 3)),
        back = io(sg(s, 5.6, 6.6));
      c.goose = {
        x: mx(mx(300, 84, away), 150, back),
        face: s > 3.05 ? 1 : -1,
        up: io(sg(s, 0.6, 1.1)) * (1 - io(sg(s, 1.5, 1.6))) + io(sg(s, 3.2, 3.6)) * 0.6 * (1 - back),
        y: sin(PI * sg(s, 1.55, 1.85)) * 15,
        ha: -34 * sin(PI * sg(s, 1.5, 2.2)),
        run: s > 1.85 && s < 3 ? 1 : 0,
        walking: (s > 1.85 && s < 3) || (s > 5.6 && s < 6.6) ? 1 : 0,
      };
      c.rev = io(sg(s, 1.4, 1.6)) * (1 - io(sg(s, 5.3, 5.7)));
      smoke(s, c.rev, away);
    }
    if (clip === "batteries") {
      const back = s > 6.2,
        g = back ? io(sg(s, 6.2, 8.2)) : 1 - ou(sg(s, 0, 1.7));
      c.walk = { x: mx(112, 350, g), mv: (back && s < 8.2) || s < 1.6 ? 1 : 0, d: back ? 1 : -1 };
      c.battery = { over: io(sg(s, 2.2, 3)), in: s > 6 ? 1 : inn(sg(s, 3.05, 3.35)) };
      c.lights = s > 4.8 && s < 7.6;
    }
    frame(s, c);
  };

  let t = 0,
    last = 0,
    raf = 0;
  const tick = (n) => {
    const d = Math.min(n - last, 60) / 1000;
    t = (t + d) % D;
    run += d;
    last = n;
    show(t);
    raf = requestAnimationFrame(tick);
  };
  return {
    play() {
      if (!raf) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    },
    pause() {
      cancelAnimationFrame(raf);
      raf = 0;
    },
    /** @param {number} at */
    show(at) {
      t = at;
      run = at;
      show(at);
    },
  };
}
