import { $, toast } from "../core/dom.js";
export function initCatchGame() {
  const btn=$("#catch-btn"), score=$("#catch-score");
  if(!btn||!score)return;
  let points=0;
  btn.addEventListener("click",()=>{points+=1+Math.floor(Math.random()*3);score.textContent=`${points} puntos`;if(points%10===0)toast("¡Vas muy bien!");});
}
