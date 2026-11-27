export const FREQUENCY={"version":"v459-pruned-scenes","rareIds":["A05","C01","C02","C05","C06","C10","C12","C17","C18","C19","C20","C21","N03","N04"],"rareAdmissionMultiplier":2,"rareCompetitionWeight":2,"mangaWeight":0.15,"maximumMangaPerMatch":6,"repetition":{"teamWindow":6,"actorWindow":12,"teamCost":0.9,"actorCost":0.7}};
export const isRare=id=>FREQUENCY.rareIds.includes(id);
