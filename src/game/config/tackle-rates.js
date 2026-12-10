// Win rates are equal-ability references. Foul rates apply when a challenge is checked.
const standing = Object.freeze({ win: 0.35, foul: 0.11 });
const slides = Object.freeze({
  front: Object.freeze({ win: 0.45, foul: 0.25 }),
  'rear-side': Object.freeze({ win: 0.42, foul: 0.30 }),
  rear: Object.freeze({ win: 0.38, foul: 0.35 }),
});

export function tackleRates(slide, sector) {
  if (!slide) return standing;
  return slides[sector] ?? slides.front;
}
