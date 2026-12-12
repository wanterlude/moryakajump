  const duelSnowBrushes = new WeakMap();
  function duelSnowBrush(c) {
    let brush = duelSnowBrushes.get(c);
    if (brush) return brush;
    const p = duelContourBrush(c);
    const edge = "rgba(23,66,91,.62)", fur = duelFrostPaint(c, "yeti.coat", -52, 35, "#ffffff", "#edfaff", "#b2dae9");
    const blue = duelFrostPaint(c, "yeti.hands", -16, 44, "#e5f7ff", "#b8ddeb", "#75a9c1");
    brush = { p, edge, fur, blue };
    duelSnowBrushes.set(c, brush);
    return brush;
  }
  const duelStoneBrushes = new WeakMap();
  function duelStoneBrush(c) {
    let brush = duelStoneBrushes.get(c);
    if (brush) return brush;
    const p = duelContourBrush(c);
    const edge = "rgba(12,37,55,.62)", rock = duelFrostPaint(c, "guardian.rock", -42, 37, "#a7bdc8", "#577589", "#29495e"), silver = "#97b6c8", gold = duelFrostPaint(c, "guardian.gold", -50, 42, "#ffe8bb", "#d1b77f", "#fff1cf");
    const blueIce = duelFrostPaint(c, "guardian.snow", -52, -26, "#f5fcff", "#c5e1ed", "#77a7bd");
    brush = { p, edge, rock, silver, gold, blueIce };
    duelStoneBrushes.set(c, brush);
    return brush;
  }
  function duelSnowCoat(c) {
    const { p, blue, edge, fur } = duelSnowBrush(c);
    c.lineJoin = "round";
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      p("M9 29 L36 26 L42 49 Q50 62 34 64 H15 Q6 60 9 29", blue, edge, 2);
      p("M14 53 Q23 45 39 52 L43 59 H15Z", "#3b7094");
      p("M18 61 L21 54 L24 61 M27 61 L30 53 L33 61 M36 60 L38 54 L41 60", fur);
      c.restore();
    }
    p("M-49 -7 Q-47 -40 0 -45 Q47 -40 49 -7 L41 25 L44 37 L30 31 L25 46 L16 39 L0 52 L-16 39 L-25 46 L-30 31 L-44 37 L-41 25Z", blue, edge, 2);
    p("M-36 -16 H36 L32 26 L24 20 L18 37 L10 29 L0 44 L-12 30 L-20 36 L-22 22 L-32 26Z", fur);
  }
  function duelSnowArm(c) {
    const { p, blue, edge, fur } = duelSnowBrush(c);
    c.lineJoin = "round";
    p("M28 -22 Q54 -42 72 -14 L80 3 L72 0 L77 20 L66 15 L58 32 L34 20 L31 8 L24 13Z", blue, edge, 2);
    p("M26 -16 Q49 -42 68 -15 L73 -5 L59 -11 L63 2 L48 -5 L39 11 L36 0 L27 4Z", fur);
  }
  function duelSnowFist(c) {
    const { p, blue, edge, fur } = duelSnowBrush(c);
    c.lineJoin = "round";
    p("M36 6 L53 -3 L72 3 L80 22 L72 40 L51 46 L34 36 L29 19Z", "#669ab2", edge, 2);
    p("M33 14 L38 4 L55 -3 L71 4 L77 16 L67 11 L63 19 L54 10 L45 18 L43 10Z", fur);
    p("M34 22 L43 18 L49 29 L48 39 L39 36Z M46 18 L56 16 L61 29 L58 40 L51 40 L52 29Z M60 19 L70 17 L74 27 L68 36 L62 38 L65 29Z", blue, edge);
    p("M31 19 L40 16 L47 24 L42 30 L32 27Z", "#dcfaff", edge);
  }
  function duelSnowHead(c) {
    const { p, blue, edge, fur } = duelSnowBrush(c);
    c.lineJoin = "round";
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      p("M20 -51 C36 -84 69 -68 55 -41 Q47 -28 37 -41 Q53 -42 44 -54 Q39 -60 30 -39Z", "#6aaac3", edge, 2);
      p("M24 -54 Q43 -80 56 -57 Q43 -67 31 -48Z M46 -56 L55 -52 L54 -47Z", "#9cf5ff");
      c.restore();
    }
    p("M-33 -34 Q-41 -50 -21 -53 Q-24 -58 -26 -62 Q-17 -62 -9 -58 Q-6 -65 -12 -70 Q1 -69 7 -61 Q19 -68 25 -63 L20 -56 Q42 -53 33 -34 Q34 -20 41 -13 L32 -16 Q31 -6 35 0 L23 -5 Q23 4 19 10 L11 4 Q10 13 0 20 Q-10 15 -12 6 L-20 11 L-24 -5 L-35 2 Q-32 -6 -32 -16 L-41 -12Z", fur, edge, 2);
    p("M-32 -22 L-20 -17 L-26 -8 L-14 -12 L-17 2 L-7 -4 L0 11 L8 -5 L16 1 L15 -11 L28 -8 L21 -17 L32 -22 L26 -4 L19 -7 L17 7 L10 1 L0 16 L-11 3 L-20 8 L-22 -6 L-31 -2Z", blue);
    const muzzle = duelFrostPaint(c, "yeti.face", -50, -10, "#5586a2", "#84b5c8", "#d9eff6");
    p("M-29 -36 Q-28 -51 0 -41 Q29 -52 29 -34 Q28 -19 13 -15 Q0 -9 -13 -15 Q-29 -20 -29 -36Z", muzzle);
  }
  function duelStoneBody(c) {
    const { p, rock, edge, silver, gold } = duelStoneBrush(c);
    c.lineJoin = "round";
    p("M-48 -22 L0 -41 L48 -22 L34 25 L18 51 L0 68 L-18 51 L-34 25Z", rock, edge, 3);
    p("M-36 14 L0 34 L36 14 L28 36 L0 62 L-28 36Z", edge, silver);
    p("M-25 34 L0 47 L25 34 L0 52Z", gold);
  }
  function duelStoneShoulder(c, rune) {
    const { p, rock, edge, blueIce } = duelStoneBrush(c);
    c.lineJoin = "round";
    p("M29 -19 L45 -59 L51 -36 L72 -56 L67 -23Z", "#8fc1d8", edge, 2);
    p("M45 -57 L45 -27 L34 -29Z M71 -54 L59 -28 L50 -33Z", "#c3e2ef");
    p("M29 -28 L56 -41 L82 -24 L77 -4 L53 7 L32 -2Z", rock, edge, 3);
    p("M30 -27 Q50 -48 63 -37 L82 -24 L57 -28 L42 -16Z", blueIce);
    p("M57 -28 L82 -24 L76 -7 L51 3Z", "#446377");
    p("M57 -9 L66 -22 L73 -20 L67 -12 L72 -13 L59 -4 L64 -14Z", rune);
  }
  function duelStoneFist(c) {
    const { p, rock, edge, silver, gold } = duelStoneBrush(c);
    c.lineJoin = "round";
    p("M44 8 L79 -3 L84 23 L73 43 L50 39 L40 24Z", rock, edge, 3);
    p("M45 9 L78 0 L81 10 L47 19Z", silver);
    p("M47 13 L80 4 L80 8 L47 17Z", gold);
    p("M46 26 L54 22 L57 38 L50 36Z M57 21 L66 18 L67 40 L60 39Z M69 17 L81 13 L78 29 L71 38Z", "#647f91", edge);
  }
  function duelStoneHelmet(c, variant) {
    const { p, rock, edge, silver, gold } = duelStoneBrush(c);
    c.lineJoin = "round";
    const defeated = variant >= 3;
    const level = variant % 3;
    const rune = defeated ? "#586b81" : level === 2 ? DUEL_PHASE_COLORS[2] : "#f2cd84";
    p("M-42 -17 L0 -4 L42 -17 L32 14 L0 40 L-32 14Z", "#344e64", gold, 2);
    p("M-40 -15 L-14 -5 L-23 4 L-32 11Z M40 -15 L14 -5 L23 4 L32 11Z", silver);
    p("M0 -10 L20 10 L0 34 L-20 10Z", rock, gold, 2);
    p("M0 -4 L13 10 L0 28 L-13 10Z", rune);
    p("M0 1 L8 10 L0 22 L-8 10Z", edge);
    p("M0 5 L4 10 L0 17 L-4 10Z", "#fff4b7");
    if (level) p("M-17 10 L-32 1 L-29 8 L-37 7 L-26 13 L-29 6Z M17 10 L31 4 L27 11 L34 11 L24 16 L27 8Z", rune);
    // Шлем и ледяная корона.
    p("M-28 -44 L-16 -65 L0 -72 L16 -65 L28 -44 L24 -16 L0 1 L-24 -16Z", rock, edge, 3);
    p("M-23 -45 H23 L18 -19 L0 -6 L-18 -19Z", edge);
    p("M-25 -39 L-13 -23 L-14 -12 L-25 -19Z M25 -39 L13 -23 L14 -12 L25 -19Z", silver);
    if (!defeated) p("M-19 -37 L-4 -32 L-7 -28 L-16 -31Z M19 -37 L4 -32 L7 -28 L16 -31Z", rune);
    p("M-26 -45 L-35 -73 L-15 -57 L0 -88 L15 -57 L35 -73 L26 -45 L0 -34Z", "#7eadc4", edge, 2);
    p("M0 -85 L0 -40 L-12 -57Z M-33 -70 L-18 -55 L-25 -47Z M33 -70 L18 -55 L25 -47Z", "#c5f6ff");
    p("M-29 -51 L0 -42 L29 -51 L24 -42 L4 -34 L0 -13 L-4 -34 L-24 -42Z", gold, edge);
    p("M0 -63 L8 -51 L0 -39 L-8 -51Z", rune, edge);
  }
  function duelSnowBeast(c, t, tension, defeated, look) {
    const { p, edge, fur } = duelSnowBrush(c);
    c.lineJoin = "round";
    const lift = defeated ? -6 : Math.sin(tension * Math.PI * .83) * 25;
    duelPart(c, "snow.coat", -52, -48, 104, 115, duelSnowCoat);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      c.translate(0, Math.sin(t / 19 + side) * 2 - lift * .3);
      duelPart(c, "snow.arm", 21, -44, 62, 79, duelSnowArm);
      c.translate(-lift * .7, -lift);
      c.rotate(-.07 * side * Math.sin(t / 19));
      duelPart(c, "snow.fist", 26, -6, 57, 55, duelSnowFist);
      c.restore();
    }
    c.save();
    c.translate(look * 3, Math.sin(t / 22) * 2);
    duelPart(c, "snow.head", -64, -77, 128, 100, duelSnowHead);
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      if (!defeated && t % 210 >= 8) {
        c.fillStyle = "#f6ffff";
        c.beginPath();
        c.ellipse(15,-34,8,7,0,0,Math.PI * 2);
        c.fill();
        c.save();
        c.translate(look * side * 2, 0);
        c.fillStyle = "#46b6d3";
        c.beginPath();
        c.arc(14,-34,5.4,0,Math.PI * 2);
        c.fill();
        c.fillStyle = "#204865";
        c.beginPath();
        c.arc(14,-34,3.4,0,Math.PI * 2);
        c.fill();
        c.fillStyle = "#fff";
        c.beginPath();
        c.arc(12,-36,1.6,0,Math.PI * 2);
        c.fill();
        c.restore();
      }
      p("M1 -37 Q16 -50 31 -48 Q26 -41 16 -40 L4 -34Z", fur, "rgba(46,102,136,.44)");
      c.restore();
    }
    p("M-8 -27 Q0 -32 8 -27 L3 -22 H-3Z", edge);
    c.translate(0,-18);
    c.scale(1,1 + tension * .65);
    p("M-16 0 Q0 -7 16 0 Q0 19 -16 0", "#45546a", edge);
    p("M-8 6 Q0 1 8 6 Q0 12 -8 6", "#d99ea9");
    p("M-14 -1 L-10 7 L-7 -2 M14 -1 L10 7 L7 -2", fur);
    c.restore();
  }
  function duelStoneArmor(c, level) {
    duelPart(c, "stone.helmet" + level, -46, -92, 92, 136, duelStoneHelmet, level);
  }
  function duelStoneGuardian(c, t, tension, defeated, accent) {
    const { p, edge, silver } = duelStoneBrush(c);
    c.lineJoin = "round";
    const rune = defeated ? "#586b81" : duelState.level === 2 ? accent : "#f2cd84";
    // При фоновом прогреве готовим и остальные фазы, пока бой не начался.
    if (c !== ctx) {
      duelStoneArmor(c, 0);
      duelStoneArmor(c, 2);
      duelPart(c, "stone.shoulder" + DUEL_PHASE_COLORS[2], 26, -62, 60, 72, duelStoneShoulder, DUEL_PHASE_COLORS[2]);
    }
    const pulse = defeated ? 0 : .45 + tension * .4 + Math.sin(t / 16) * .14;
    c.save();
    c.translate(0, Math.sin(t / 26) * 3);
    duelPart(c, "stone.body", -52, -44, 104, 116, duelStoneBody);
    for (const side of [-1,1]) {
      c.save();
      c.scale(side, 1);
      const shift = Math.sin(t / 18 + side) * 3;
      c.translate(0, shift - tension * 8);
      if (defeated) duelStoneShoulder(c, rune);
      else duelPart(c, "stone.shoulder" + rune, 26, -62, 60, 72, duelStoneShoulder, rune);
      c.translate(5 * tension, 5 + shift - tension * 13);
      duelPart(c, "stone.fist", 37, -6, 50, 52, duelStoneFist);
      c.translate(5 * Math.sin(t / 20), 5 * Math.sin(t / 13));
      p("M90 1 L97 8 L92 20 L86 13Z M39 49 L46 54 L40 64 L34 55Z", silver, edge);
      c.restore();
    }
    const variant = duelState.level + (defeated ? 3 : 0);
    if (defeated) duelStoneHelmet(c, variant);
    else duelStoneArmor(c, variant);
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = pulse;
    duelDrawGlow(c, 0, 10, 30, rune);
    c.restore();
  }
  function duelSnowShadow(c) {
    // Холодная подложка: отделяет белую шерсть от светлой арены.
    const silhouette = duelBossPaint(c, "yeti.silhouette", () => {
      const g = c.createRadialGradient(0, 0, 18, 0, 2, 108);
      g.addColorStop(0, "rgba(8,32,50,0.36)");
      g.addColorStop(0.62, "rgba(8,32,50,0.18)");
      g.addColorStop(1, "rgba(8,32,50,0)");
      return g;
    });
    c.fillStyle = silhouette;
    c.beginPath();
    c.arc(0, 2, 108, 0, Math.PI * 2);
    c.fill();

    // Тень и морозная аура
    const shade = duelBossPaint(c, "yeti.shade", () => {
      const g = c.createRadialGradient(0, 54, 8, 0, 58, 92);
      g.addColorStop(0, "rgba(8,34,54,0.3)");
      g.addColorStop(0.7, "rgba(8,34,54,0.1)");
      g.addColorStop(1, "rgba(8,34,54,0)");
      return g;
    });
    c.fillStyle = shade;
    c.beginPath();
    c.ellipse(0, 58, 82, 22, 0, 0, Math.PI * 2);
    c.fill();
  }
  function duelYetiBody(c) {
    const t = duelState.frame;
    const tension = duelTelegraphTension();
    const accent = DUEL_PHASE_COLORS[duelState.level] || DUEL_PHASE_COLORS[0];
    const avalanche = duelBossKind() === "avalanche";
    const defeated = duelState.over && duelState.won;
    const breathe = 1 + Math.sin(t / 46) * 0.02;
    const look = duelClamp((duelState.px + DUEL_PLAYER_HALF - duelState.bx) / 150, -1, 1);
    c.save();
    c.translate(duelState.bx, duelState.by + (defeated ? 14 : 0));
    if (defeated) c.rotate(-0.1);
    c.scale(breathe, breathe);

    duelPart(c, "yeti.shadow", -110, -108, 220, 220, duelSnowShadow);
    c.save();
    c.globalCompositeOperation = "lighter";
    c.globalAlpha = 0.08 + tension * 0.08;
    duelDrawGlow(c, 0, 0, 82, "#9fe3ff");
    c.globalAlpha = 0.06;
    duelDrawGlow(c, 0, 40, 54, accent);
    c.restore();

    if (avalanche) duelStoneGuardian(c, t, tension, defeated, accent);
    else duelSnowBeast(c, t, tension, defeated, look);
    // Вспышка при попадании
    if (duelState.flash > 0) {
      c.save();
      c.globalAlpha = Math.min(0.6, duelState.flash / 18 * 0.5);
      c.fillStyle = "#ffffff";
      c.beginPath();
      c.ellipse(0, 10, 50, 56, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
      if (duelState.flash > 8) {
        c.save();
        c.globalAlpha = Math.min(0.55, (duelState.flash - 8) / 12);
        c.strokeStyle = accent;
        c.lineWidth = 2.6;
        c.beginPath();
        c.arc(0, 0, 58 + (18 - duelState.flash) * 4.5, 0, Math.PI * 2);
        c.stroke();
        c.restore();
      }
    }
    c.restore();
  }