// Field eligibility and execution skill ownership are separate from ability ratings.
export const SCENE_POLICY=Object.freeze({normalAdmission:.65,highAdmission:.96,maximumPerType:6,minimumSlotGap:3});
const basic=['C04','C07','C11','C26','N01','N02'];
const advanced=['C01','C02','C04','C05','C06','C07','C10','C11','C12','C18','C19','C26','A05','N01','N02','N03','N04'];
export function defaultSceneSkills(player){if(Array.isArray(player?.fixedSceneSkills))return [...player.fixedSceneSkills];return (player?.role?.includes('门将')||player?.num===1)?['S05']:player.num>=9?[...advanced]:[...basic];}
