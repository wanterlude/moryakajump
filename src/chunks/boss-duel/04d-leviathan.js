  function duelLerpWidth(widths, u) {
    const m = widths.length - 1;
    const pos = Math.max(0, Math.min(m, u * m));
    const i = Math.floor(pos);
    const f = pos - i;
    const a = widths[i];
    const b = widths[Math.min(m, i + 1)];
    return a + (b - a) * f;
  }
  function duelSmoothPath(pts, per) {
    const out = [];
    const n = pts.length;
    for (let i = 0; i < n - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[Math.min(n - 1, i + 2)];
      for (let k = 0; k < per; k++) {
        const u = k / per;
        const u2 = u * u;
        const u3 = u2 * u;
        out.push([
          0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * u + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * u2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * u3),
          0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * u + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * u2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * u3)
        ]);
      }
    }
    if (n > 1) out.push([pts[n - 1][0], pts[n - 1][1]]);
    return out;
  }
  function duelLeviathanCrystal(c, x, y, h, w, lean, tint) {
    c.save();
    c.translate(x, y);
    c.rotate(lean);
    const tipY = -h;
    c.fillStyle = duelBossPaint(c, "crystal." + h + "." + w, () => {
      const grad = c.createLinearGradient(0, tipY, w * 0.5, 0);
      grad.addColorStop(0, "#ffffff");
      grad.addColorStop(0.4, "#d6f6ff");
      grad.addColorStop(0.78, "#8ecfe8");
      grad.addColorStop(1, "#4d93b4");
      return grad;
    });
    c.beginPath();
    c.moveTo(-w / 2, 0);
    c.lineTo(0, tipY);
    c.lineTo(w / 2, 0);
    c.quadraticCurveTo(0, -3, -w / 2, 0);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(255,255,255,0.85)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(-w * 0.42, 0);
    c.lineTo(0, tipY);
    c.stroke();
    c.strokeStyle = "rgba(22,72,100,0.4)";
    c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(w * 0.42, 0);
    c.lineTo(0, tipY);
    c.stroke();
    if (tint) {
      c.save();
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 0.5;
      duelDrawGlow(c, 0, tipY, 3.4, tint);
      c.restore();
    }
    c.restore();
  }
  function duelLeviathanBackdrop(c, t, tension, accent) {
    c.save();
    const pulse = 1 + Math.sin(t / 52) * 0.02;
    const core = c.createRadialGradient(0, -8, 8, 0, -8, 112 * pulse);
    core.addColorStop(0, "rgba(4,15,29,0.34)");
    core.addColorStop(0.42, "rgba(6,24,43,0.2)");
    core.addColorStop(0.78, "rgba(8,30,52,0.06)");
    core.addColorStop(1, "rgba(8,30,52,0)");
    c.fillStyle = core;
    c.beginPath();
    c.ellipse(0, -12, 112 * pulse, 90 * pulse, 0, 0, Math.PI * 2);
    c.fill();
    // Лёгкое свечение вокруг силуэта.
    c.save();
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = 0.08 + 0.03 * Math.sin(t / 46);
    const rim = c.createRadialGradient(0, 16, 26, 0, 16, 96 * pulse);
    rim.addColorStop(0, "rgba(120,222,255,0)");
    rim.addColorStop(0.72, "rgba(120,222,255,0)");
    rim.addColorStop(0.9, "rgba(140,228,255,0.16)");
    rim.addColorStop(1, "rgba(120,222,255,0)");
    c.fillStyle = rim;
    c.beginPath();
    c.ellipse(0, 12, 98 * pulse, 78 * pulse, 0, 0, Math.PI * 2);
    c.fill();
    c.restore();
    c.restore();
    // Холодные лучи за короной.
    c.save();
    c.globalCompositeOperation = "lighter";
    for (let i = 0; i < 3; i++) {
      const a = -2.4 + i * 0.22 + Math.sin(t / 90 + i) * 0.03;
      const len = 120 + i * 26 + tension * 18;
      const grad = c.createLinearGradient(0, -46, Math.cos(a) * len, -46 + Math.sin(a) * len);
      grad.addColorStop(0, "rgba(190,240,255,0.22)");
      grad.addColorStop(1, "rgba(190,240,255,0)");
      c.strokeStyle = grad;
      c.lineWidth = 16 - i * 4;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(0, -46);
      c.lineTo(Math.cos(a) * len, -46 + Math.sin(a) * len);
      c.stroke();
    }
    c.restore();
  }
  function duelLeviathanSplash(c, t, x, wl, accent) {
    c.save();
    c.globalAlpha = 0.85;
    // Тёмное мокрое пятно на воде.
    const wet = c.createRadialGradient(x, wl + 4, 4, x, wl + 4, 26);
    wet.addColorStop(0, "rgba(8,32,54,0.32)");
    wet.addColorStop(1, "rgba(8,32,54,0)");
    c.fillStyle = wet;
    c.beginPath();
    c.ellipse(x, wl + 4, 26, 8, 0, 0, Math.PI * 2);
    c.fill();
    // Отражённый холодный свет.
    c.save();
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = 0.5;
    duelDrawGlow(c, x, wl, 38, "#bfeeff");
    c.restore();
    // Пенные дуги-волны вокруг змея.
    for (let i = 0; i < 3; i++) {
      const rr = 13 + i * 11;
      const a0 = t / 34 + i * 1.4;
      c.strokeStyle = "rgba(240,252,255,0.72)";
      c.lineWidth = 3.2 - i * 0.7;
      c.lineCap = "round";
      c.beginPath();
      c.ellipse(x, wl - 2 + Math.sin(a0) * 1.6, rr, rr * 0.42, 0, Math.PI * 0.12, Math.PI * 0.88);
      c.stroke();
      c.beginPath();
      c.ellipse(x, wl - 2 - Math.sin(a0) * 1.6, rr, rr * 0.42, 0, Math.PI * 1.12, Math.PI * 1.88);
      c.stroke();
    }
    // Брызги.
    c.fillStyle = "rgba(255,255,255,0.9)";
    for (let i = 0; i < 7; i++) {
      const ph = t / 16 + i * 1.9;
      const dx = x + Math.cos(ph) * (16 + (i % 3) * 8);
      const dy = wl - Math.abs(Math.sin(ph)) * 13 - 3;
      c.beginPath();
      c.arc(dx, dy, 1.5 + (i % 2), 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }
  // Контуры одной половины ледяной маски зеркально отражаются вокруг переносицы.
  function duelLeviathanHead(c, t, tension, accent, look, blink, defeated) {
    const charge = defeated ? 1 : Math.min(1, tension * 1.45);
    const ice = "#d6fbff", edge = "rgba(12,49,71,.7)", light = "#9bd8ed";
    const rune = duelState.level ? accent : light;
    const paint = duelContourBrush(c);
    const armor = duelBossPaint(c, "leviathan.armor", () => {
      const g = c.createLinearGradient(0, -46, 0, 29);
      g.addColorStop(0, "#a2dbeb");
      g.addColorStop(.45, "#548eac");
      g.addColorStop(1, "#23465c");
      return g;
    });
    c.save();
    c.lineJoin = "round";
    const breath = 1 + Math.sin(t / 54) * .015;
    c.scale(breath, breath);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      // Плавники раскрываются при заряде.
      c.rotate(.06 * Math.sin(t / 22) - charge * .18);
      paint("M25 -18 L78 -38 Q62 -18 66 -8 L73 -10 Q54 4 57 17 L64 15 L34 36 Z", "#5285a0", edge);
      paint("M32 -8 L78 -38 L50 -13 Z M32 3 L73 -10 L48 3 Z M32 16 L64 15 L44 24 Z", light);
      paint("M35 -10 L74 -35 L53 -26 Z M33 4 L68 -9 L49 -6 Z", ice);
      c.restore();
      c.save();
      c.scale(side, 1);
      paint("M13 -34 Q49 -47 58 -83 Q66 -44 32 -21 Z", "#7baec5", edge, 2);
      paint("M14 -35 Q49 -47 58 -83 L48 -44 L25 -28 Z", ice);
      paint("M30 -31 L48 -44 L58 -83 Q56 -48 43 -35 Z", "#b4dce8");
      paint("M10 -36 L24 -66 L29 -35 Z", light, edge);
      paint("M10 -36 L24 -66 L20 -37 Z", ice);
      c.restore();
    }
    // Внутренняя часть пасти растягивается вместе с нижней челюстью.
    c.save();
    c.scale(1, 1 + charge * .65);
    paint("M-32 6 Q0 -3 32 6 L22 30 Q0 54 -22 30 Z", "#283a50", edge, 2);
    paint("M-16 32 Q0 16 16 32 Q0 44 -16 32", "#b4778a");
    c.restore();
    c.save();
    c.translate(0, charge * 24);
    paint("M-26 20 L-17 30 Q0 37 17 30 L26 20 L21 39 L0 50 L-21 39 Z", "#6396ae", edge, 2);
    paint("M-20 35 L0 40 L20 35 L0 49 Z", "#abd3e4");
    paint("M-18 29 L-15 19 L-10 31 L-6 24 L-3 32 H3 L6 24 L10 31 L15 19 L18 29 Q0 38 -18 29", ice);
    c.restore();
    paint("M0 -51 L28 -37 L42 -18 L34 13 L22 11 L10 19 H-10 L-22 11 L-34 13 L-42 -18 L-28 -37 Z", armor, edge, 2);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      paint("M27 -4 L46 -15 L40 4 L49 1 L29 28 L33 12 L21 6 Z", "#83b7ca", edge);
      paint("M28 -1 L46 -15 L36 0 Z M32 10 L49 1 L29 28 Z", ice);
      paint("M7 14 L11 26 L15 13 L21 38 L28 8 Z", "#fcffff", edge, 1);
      paint("M21 36 L22 14 L27 10 Z", "#8fdcea");
      paint("M5 -15 L34 -28 Q35 -5 14 -5 Z", edge);
      if (!blink && !defeated) {
        paint("M9 -15 L31 -24 Q28 -2 9 -15", "#e0ad65");
        paint("M12 -15 L29 -22 Q25 -8 12 -15", "#fff0bd");
        c.fillStyle = "#30162b";
        c.beginPath();
        c.ellipse(21 + side * look * .7, -16, 1.8, 5, .15, 0, Math.PI * 2);
        c.fill();
      }
      paint("M4 -16 L15 -34 L31 -36 L50 -45 L35 -25 L9 -13 Z", "#96c9dc", edge);
      paint("M6 -17 L15 -34 L31 -36 L50 -45 L34 -31 L18 -27 Z", ice);
      paint("M4 -10 L16 0 L31 1 L23 14 L7 18 Z", "#558aa3", edge);
      paint("M12 3 L26 4 L19 10 Z", edge);
      paint("M26 3 L35 7 L28 8 Z", rune);
      c.restore();
    }
    paint("M0 -61 L13 -36 L6 -16 L14 4 L0 18 L-14 4 L-6 -16 L-13 -36 Z", armor, edge);
    paint("M0 -59 L12 -36 L0 -18 L-12 -36 Z", rune, ice);
    paint("M0 -55 V-23 L-9 -36 Z M0 -14 L0 14 L-11 4 Z", ice);
    paint("M0 -52 L5 -36 L0 -28 L-5 -36 Z", "#497e99");
    if (charge > 0 && !defeated) {
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = charge * .8;
      duelDrawGlow(c, 0, -36, 29, rune);
    }
    c.restore();
  }
  function duelLeviathanPlate(c, variant, plate = duelContourBrush(c)) {
    const level = variant >> 1;
    const accent = DUEL_PHASE_COLORS[level];
    c.lineJoin = "round";
    const scalePaint = duelFrostPaint(c, "leviathan.scales", -10, 20, "#568ba7", "#bbddea", "#5087a4");
    if (variant & 1) {
      plate("M-12 -7 L-36 19 L-13 12Z", "#8ec2d6", "rgba(12,49,71,.44)", 2);
      plate("M-12 -7 L-36 19 L-17 6Z", "#e7ffff");
    }
    plate("M-20 -13 H20 L20 9 L9 18 L-7 22 L-20 11Z", scalePaint, "rgba(10,52,77,.46)", 2);
    plate("M-19 -9 L-7 -4 L-7 20 L-19 10Z", "#609db8");
    plate("M5 -9 L19 -10 L19 8 L8 17 L-6 21Z", "rgba(189,225,239,.58)");
    plate("M19 3 L19 8 L8 17 L-6 21 L8 13Z", "rgba(242,252,255,.62)");
    plate("M-17 5 L-7 10 L3 6 L-7 16Z", level ? duelHexToRgba(accent, .48) : "#c2edf6");
  }
  function duelLeviathanBody(c) {
    const t = duelState.frame;
    const tension = duelTelegraphTension();
    const accent = DUEL_PHASE_COLORS[duelState.level] || DUEL_PHASE_COLORS[0];
    const level = duelState.level || 0;
    const defeated = duelState.over && duelState.won;
    const breathe = 1 + Math.sin(t / 38) * 0.032;
    const look = duelClamp((duelState.px + DUEL_PLAYER_HALF - duelState.bx) / 150, -1, 1) * 4;
    const blink = !defeated && t % 240 < 8;
    c.save();
    c.translate(duelState.bx, duelState.by + (defeated ? 16 : 0) + Math.sin(t / 34) * 2.5);
    if (defeated) c.rotate(-0.07 + Math.sin(t / 40) * 0.01);
    c.scale(breathe, breathe);

    const wl = DUEL_HORIZON - duelState.by;

    // Контрастная подложка: тёмная полынья и холодные лучи за короной.
    duelLeviathanBackdrop(c, t, tension, accent);

    // ---- Сегментированное тело-змей, восходящее из моря ----
    const sway = Math.sin(t / 55) * 3 + (defeated ? 5 : 0);
    const ptsC = [
      [-3, 8],
      [-20, 24],
      [-38, 42],
      [-52, 66],
      [-54, 92],
      [-40, 116],
      [-16, 134],
      [10, 150],
      [36, 168],
      [58, 190],
      [72, 212],
      [84, 234]
    ];
    const widths = [46, 47, 46, 44, 41, 38, 35, 31, 26, 21, 17, 13];
    // Живая змеиная волна: фаза бежит по телу, амплитуда растёт к хвосту.
    for (let i = 0; i < ptsC.length; i++) {
      const k = i / (ptsC.length - 1);
      const ph = t / 24 - i * 0.62;
      ptsC[i][0] += Math.sin(ph) * (2.2 + k * 6.5);
      ptsC[i][1] += Math.cos(ph) * (1.2 + k * 2.6) + sway * k;
    }
    const path = duelSmoothPath(ptsC, 4);
    const segs = [];
    for (let i = 0; i < path.length - 1; i++) {
      const a = path[i];
      const b = path[i + 1];
      const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
      const u = i / Math.max(1, path.length - 2);
      segs.push({ x: a[0], y: a[1], ang, w: duelLerpWidth(widths, u) });
    }
    const plate = duelContourBrush(c);
    // Пластины перекрываются от хвоста к голове и поворачиваются по касательной.
    for (let s = segs.length - 1; s >= 0; s -= 2) {
      const q = segs[s];
      c.save();
      const sin = Math.sin(q.ang), cos = Math.cos(q.ang);
      c.transform(sin * q.w / 40, -cos * q.w / 40, cos * .9, sin * .9, q.x, q.y);
      c.globalAlpha = Math.max(.22, 1 - Math.max(0, q.y - wl) / 56);
      const variant = level * 2 + (s % 4 === 3 && q.y < wl ? 1 : 0);
      // Под водой прозрачность применяется к каждому слою отдельно.
      if (q.y > wl || (c === ctx && !duelLightEffects)) duelLeviathanPlate(c, variant, plate);
      else duelPart(c, "leviathan." + variant, -39, -16, 62, 41, duelLeviathanPlate, variant);
      c.restore();
    }
    // ---- Всплеск на линии воды ----
    let entry = null;
    for (let i = 0; i < segs.length; i++) {
      if (segs[i].y >= wl - 6) { entry = segs[i]; break; }
    }
    if (entry) duelLeviathanSplash(c, t, entry.x, wl, accent);

    // ---- Гирька ледяной фазы: кристаллы на теле ----
    for (let i = 0; i < level; i++) {
      const q = segs[Math.min(segs.length - 1, 6 + i * 5)];
      if (!q) continue;
      duelLeviathanCrystal(c, q.x + Math.sin(q.ang) * q.w * 0.4, q.y + Math.cos(q.ang) * q.w * 0.4, 13 + i * 4, 6, Math.sin(q.ang) * 0.3, accent);
    }

    // ---- Голова (покачивается независимо от тела) ----
    c.save();
    c.translate(Math.sin(t / 39) * 2.6, Math.sin(t / 31) * 3.2);
    c.rotate(Math.sin(t / 47) * 0.035);
    duelLeviathanHead(c, t, tension, accent, look, blink, defeated);
    c.restore();

    // ---- Орбитальные осколки и пузырьки ----
    for (let i = 0; i < 7; i++) {
      const a = t / 130 + i * 0.9;
      const r = 88 + Math.sin(t / 46 + i) * 9;
      c.save();
      c.translate(Math.cos(a) * r, Math.sin(a) * r * 0.5 + 10);
      c.rotate(a * 1.5);
      c.fillStyle = "rgba(226,250,255,0.34)";
      c.beginPath();
      c.moveTo(0, -4.8);
      c.lineTo(1.6, 0);
      c.lineTo(0, 4.8);
      c.lineTo(-1.6, 0);
      c.closePath();
      c.fill();
      c.restore();
    }
    for (let i = 0; i < 5; i++) {
      const a = t / 24 + i * 1.3;
      const r = 60 + (i % 3) * 14;
      const bx = Math.cos(a * 0.7) * r;
      const by = -70 + Math.abs(Math.sin(a)) * 22 + i * 6;
      c.save();
      c.globalCompositeOperation = "lighter";
      c.globalAlpha = 0.5;
      duelDrawGlow(c, bx, by, 3, "#dffcff");
      c.globalAlpha = 0.9;
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.arc(bx, by, 1.6, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }

    // ---- Вспышка при попадании ----
    if (duelState.flash > 0) {
      const flash = duelState.flash / 18;
      c.save();
      c.globalAlpha = Math.min(0.55, flash * 0.45);
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.ellipse(0, -18, 46, 40, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
      if (duelState.flash > 8) {
        c.save();
        c.globalAlpha = Math.min(0.55, (duelState.flash - 8) / 12);
        c.strokeStyle = accent;
        c.lineWidth = 2.6;
        c.beginPath();
        c.arc(0, -14, 60 + (18 - duelState.flash) * 4.5, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }
    }
    c.restore();
  }
