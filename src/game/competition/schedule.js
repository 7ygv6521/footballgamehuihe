// Club IDs belong to a career and remain stable when the venue changes.
export function createSeasonSchedule(clubs, random) {
  if (clubs.length !== 10 || new Set(clubs).size !== 10 || clubs.some(id => id == null))
    throw new Error('一个赛季需要十支不同的球队');
  // Draw the cup first so the established seeds keep their cup opponents.
  const cupOpening = cupOpeningDraw(clubs, random);
  const seats = [...clubs];
  shuffle(seats, random);
  return { leagueRounds: leagueSchedule(seats), cupOpening };
}

function shuffle(draw, random) {
  for (let i=draw.length-1;i>0;i--) {
    const j = Math.floor(random()*(i+1));
    [draw[i],draw[j]]=[draw[j],draw[i]];
  }
}

// Each row describes a seat in the rotating draw, not a club ID.
// 1 = home. Complementary opponents in every round, 4/5 home dates in
// each half, no triple runs even across the mirrored return leg.
const home = [
  '100101010',
  '101010101',
  '010101001',
  '101010110',
  '010100101',
  '101011010',
  '010010101',
  '101101010',
  '011010101',
  '010101010'
];
function leagueSchedule(clubs) {
  const seat = new Map(clubs.map((club,i)=>[club,i]));
  const ring = [...clubs];
  const firstLeg = [];
  for (let round = 0; round < clubs.length - 1; round++) {
    const fixtures = [];
    for (let i = 0; i < clubs.length / 2; i++) {
      const left = ring[i], right = ring[ring.length - 1 - i];
      fixtures.push(home[seat.get(left)][round] === '0' ? [right,left] : [left,right]);
    }
    firstLeg.push(fixtures);
    ring.splice(1, 0, ring.pop());
  }
  return firstLeg.concat(firstLeg.map(round=>round.map(([home,away])=>[away,home])));
}

// The caller stores this draw once. Byes occupy separate pairings.
function cupOpeningDraw(clubs, random) {
  const draw = [...clubs];
  shuffle(draw, random);
  const slots = 2 ** Math.ceil(Math.log2(draw.length));
  const byes = slots - draw.length;
  const opening = [];
  for (let i=0;i<byes;i++) opening.push([draw.pop(),null]);
  while (draw.length) opening.push([draw.pop(),draw.pop()]);
  // Place byes throughout the bracket so the draw order cannot privilege club IDs.
  shuffle(opening, random);
  return opening;
}

export function createDivisionRounds(clubs, random) {
  if (clubs.length !== 10 || new Set(clubs).size !== 10 || clubs.some(id => id == null))
    throw new Error('每个级别需要十支不同的球队');
  const seats = [...clubs];
  shuffle(seats, random);
  return leagueSchedule(seats);
}

// 30-club 6-round Seeded National FA Cup:
// - Q1 (round 0): 16 clubs (all 10 Div-2 + bottom 6 Div-1) -> 8 matches -> 8 winners
// - Q2 (round 1): 8 Q1 winners + top 4 Div-1 -> 12 clubs -> 6 matches -> 6 winners
// - R16 (round 2): 6 Q2 winners + all 10 Div-0 -> 16 clubs -> 8 matches (Div-0 seeds avoid facing each other as much as possible, lower-tier gets home advantage vs Div-0!)
// - QF (round 3): 8 -> 4 matches
// - SF (round 4): 4 -> 2 matches
// - Final (round 5): 2 -> 1 match
export function createSeededCupDraw({ div0, div1Top4, div1Bot6, div2 }, random) {
  const q1Pool = [...div2, ...div1Bot6];
  if (q1Pool.length !== 16 || div1Top4.length !== 4 || div0.length !== 10) {
    throw new Error('30队分级保送杯赛签位数量无效');
  }
  const d2 = [...div2];
  const d1b = [...div1Bot6];
  shuffle(d2, random);
  shuffle(d1b, random);
  const q1Pairs = [];
  // Pair the 6 Div-1 bottom clubs against 6 Div-2 clubs (Div-2 at home for giant-killing drama!), remaining 4 Div-2 play each other
  for (let i = 0; i < 6; i++) q1Pairs.push([d2.pop(), d1b.pop()]);
  while (d2.length >= 2) q1Pairs.push([d2.pop(), d2.pop()]);
  shuffle(q1Pairs, random);

  const q2Byes = [...div1Top4];
  shuffle(q2Byes, random);
  const r16Byes = [...div0];
  shuffle(r16Byes, random);
  return { q1Pairs, q2Byes, r16Byes };
}

export function pairCupNextRound(winners, incomingByes, random, { lowerHome = false } = {}) {
  const w = [...winners];
  const b = [...incomingByes];
  shuffle(w, random);
  shuffle(b, random);
  const pairs = [];
  // Pair incoming higher-tier seeds against qualifiers first so qualifiers get giant-killing clashes!
  while (w.length && b.length) {
    const qual = w.pop(), seed = b.pop();
    pairs.push(lowerHome ? [qual, seed] : (random() < 0.5 ? [qual, seed] : [seed, qual]));
  }
  const rem = [...w, ...b];
  while (rem.length >= 2) pairs.push([rem.pop(), rem.pop()]);
  shuffle(pairs, random);
  return pairs;
}

