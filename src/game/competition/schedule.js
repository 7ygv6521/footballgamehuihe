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
