const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

test("Круг всегда выпускает минимум три разные снежинки в сторону игровой зоны", () => {
  const core = fs.readFileSync(path.join(__dirname, "01-duel-core.js"), "utf8");
  const { state, styles, fire, canHit, patterns } = new Function(core + `
    return { state: duelState, styles: DUEL_BOSS_STYLE, fire: duelFireAttack,
      canHit: duelRayCanHit, patterns: [DUEL_PATTERNS_KRAKEN, DUEL_PATTERNS_YETI,
        DUEL_PATTERNS_STORM, DUEL_PATTERNS_AVALANCHE] };`)();
  patterns.forEach((levels, index) => levels.forEach((attacks, level) => {
    if (!attacks.includes("ring")) return;
    const { swayAmp, bobAmp } = styles[index];
    for (const bx of [200 - swayAmp, 200, 200 + swayAmp]) {
      for (const by of [158 - bobAmp, 158, 158 + bobAmp]) {
        for (let degree = 0; degree < 360; degree++) {
          const bullets = [{ own: true }, { kind: "snowflake" }];
          Object.assign(state, { index, level, bx, by, bullets });
          fire({ attack: "ring", gap: degree * Math.PI / 180 });
          const volley = bullets.slice(2);
          assert.ok(volley.length >= 3);
          assert.equal(new Set(volley.map(b => b.vx / b.vy)).size, volley.length);
          for (const b of volley) {
            assert.equal(b.kind, "snowflake");
            const speed = Math.hypot(b.vx, b.vy);
            assert.ok(canHit(bx, by, b.vx / speed, b.vy / speed, b.r));
          }
        }
      }
    }
  }));
});
