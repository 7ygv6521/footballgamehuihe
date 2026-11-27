// Retired at the user's request. Older clients receive an empty migration list.
export async function GET(){return Response.json({matches:[],retired:true},{headers:{'Cache-Control':'no-store'}});}
export async function POST(){return Response.json({error:'旧历史整理已关闭；只保留最近5场比赛的滚动记录。',retired:true},{status:410,headers:{'Cache-Control':'no-store'}});}
