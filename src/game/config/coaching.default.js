// Team settings, independent from abilities and execution success rates.
export const COACHING_DEFAULTS=Object.freeze({familiarity:Object.freeze([0,0]),discipline:Object.freeze([0,0])});
export const COACHING_LEVELS=Object.freeze([-2,-1,0,1,2]);
export const COACHING_NUMBERS=Object.freeze({
 familiarity:Object.freeze({'-2':0,'-1':.4,'0':.6,'1':.8,'2':1}),
 discipline:Object.freeze({'-2':.2,'-1':.4,'0':.6,'1':.8,'2':.96})
});
export function validateCoaching(input=COACHING_DEFAULTS){
 const out={};for(const key of ['familiarity','discipline']){
  if(!Array.isArray(input[key])||input[key].length!==2||input[key].some(v=>!COACHING_LEVELS.includes(v)))throw new TypeError('阵容熟悉程度和纪律须为双方−2到2五档');
  out[key]=[...input[key]];
 }return out;
}
// Compatibility adapter only: former chemistry consumers retain their 1..5 tables.
export function coordinationLevels(settings){return settings.familiarity.map(v=>v+3);}
