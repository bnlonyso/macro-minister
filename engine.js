function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
export function start() {
  const pairs = Array.from({ length: 8 }, (_, i) =>
    shuffle([2 * i, 2 * i + 1]),
  );
  const deck = shuffle([
    ...pairs.map((p) => p[0]),
    ...shuffle(pairs.map((p) => p[1])).slice(0, 4),
  ]);
  return {
    deck,
    sides: deck.map(() => Math.floor(Math.random() * 2)),
    values: [50, 50, 50, 50],
    history: [],
    turn: 0,
  };
}
export function resolve(g, card, side) {
  if (g.delta || g.done) return g;
  const good = side === g.sides[g.turn];
  const values = g.values.map((v, i) =>
    Math.max(0, Math.min(100, v + card[good ? 6 : 7][i])),
  );
  return {
    ...g,
    values,
    delta: values.map((v, i) => v - g.values[i]),
    history: [...g.history, { topic: g.deck[g.turn] >> 1, good }],
    done: values.includes(0),
  };
}
export function next(g) {
  if (!g.delta || g.done) return g;
  return g.turn === 11
    ? { ...g, done: true }
    : { ...g, turn: g.turn + 1, delta: null };
}
export function calculate(p, r, n) {
  const i = r / 1200;
  const exponent = n * Math.log1p(i);
  return [
    p * Math.expm1(exponent),
    i ? (p * i) / -Math.expm1(-exponent) : p / n,
  ];
}
