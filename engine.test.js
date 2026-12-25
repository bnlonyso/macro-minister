import { test } from "node:test";
import assert from "node:assert/strict";
import { start, next, resolve, calculate } from "./engine.js";
import { cards, lessons } from "./course.js";
test("Bilingual curriculum", () => {
  assert.equal(new Set(cards.map((c) => c[2])).size, 16);
  assert.equal(lessons.flat().length, 15);
  for (const l of lessons.flat())
    assert.equal(l.split("|").filter(Boolean).length, 4);
  cards.forEach((c, i) => {
    assert.ok(lessons[i >> 1][c[0]]);
    for (const v of c.slice(2, 6))
      assert.equal(v.split("|").filter(Boolean).length, 2);
  });
});
test("Full years without duplicate cards", () => {
  for (let k = 0; k < 200; k++) {
    let g = start();
    assert.equal(new Set(g.deck).size, 12);
    assert.equal(new Set(g.deck.map((i) => i >> 1)).size, 8);
    for (const id of g.deck) {
      assert.ok(!g.done);
      g = resolve(g, cards[id], g.sides[g.turn]);
      assert.ok(g.values.every((v) => v > 0 && v <= 100));
      assert.equal(resolve(g, cards[id], 0), g);
      g = next(g);
    }
    assert.ok(g.done);
    assert.equal(g.history.length, 12);
  }
});
test("Each crisis ends the game immediately", () => {
  for (let i = 0; i < 4; i++) {
    const g = start();
    g.values[i] = 1;
    const end = resolve(
      g,
      cards.find((c) => c[7][i] < 0),
      1 - g.sides[0],
    );
    assert.equal(end.values[i], 0);
    assert.ok(end.done);
    assert.equal(next(end), end);
  }
});
test("Compound interest, annuity and zero rate", () => {
  assert.deepEqual(calculate(12000, 0, 12), [0, 1000]);
  assert.deepEqual(
    calculate(100000, 12, 12).map((x) => x.toFixed(2)),
    ["12682.50", "8884.88"],
  );
});
