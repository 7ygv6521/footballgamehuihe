// Club IDs belong to a career and remain stable when the venue changes.
export function createSeasonSchedule(clubs, random) {
  if (clubs.length !== 10 || new Set(clubs).size !== 10 || clubs.some(id => id == null))
    throw new Error('一个赛季需要十支不同的球队');
  return { leagueRounds: leagueSchedule(clubs), cupOpening: cupOpeningDraw(clubs, random) };
}

function leagueSchedule(clubs) {
  const ring = [...clubs];
  const firstLeg = [];
  for (let round = 0; round < clubs.length - 1; round++) {
    const fixtures = [];
    for (let i = 0; i < clubs.length / 2; i++) {
      const left = ring[i], right = ring[ring.length - 1 - i];
      fixtures.push(i === 0 && round % 2 ? [right,left] : [left,right]);
    }
    firstLeg.push(fixtures);
    ring.splice(1, 0, ring.pop());
  }
  return firstLeg.concat(firstLeg.map(round=>round.map(([home,away])=>[away,home])));
}

// The caller stores this draw once. Byes occupy separate pairings.
function cupOpeningDraw(clubs, random) {
  const draw = [...clubs];
  for (let i=draw.length-1;i>0;i--) {
    const j = Math.floor(random()*(i+1));
    [draw[i],draw[j]]=[draw[j],draw[i]];
  }
  const slots = 2 ** Math.ceil(Math.log2(draw.length));
  const byes = slots - draw.length;
  const opening = [];
  for (let i=0;i<byes;i++) opening.push([draw.pop(),null]);
  while (draw.length) opening.push([draw.pop(),draw.pop()]);
  // Place byes throughout the bracket so the draw order cannot privilege club IDs.
  for (let i=opening.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1));
    [opening[i],opening[j]]=[opening[j],opening[i]];
  }
  return opening;
}
