/* ---------------- layer + map registry ---------------- */
const MAPS=[];
const mk=(id,name,sx,sy,o)=>Object.assign({id,name,sx,sy,on:true,grp:'Back'},o||{});
function addMap(M){M.i=MAPS.length;MAPS.push(M);return M}
