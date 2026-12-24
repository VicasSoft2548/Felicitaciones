import { $, toast } from "../core/dom.js";
export function initMemoryGame() {
  const board=$("#memory-board"), reset=$("#memory-reset");if(!board||!reset)return;
  const symbols=["🎄","🎁","⭐","❄️","🕯️","🔔","🍬","🦌"];
  let first=null,lock=false,matches=0;
  function start(){
    board.replaceChildren();first=null;lock=false;matches=0;
    [...symbols,...symbols].sort(()=>Math.random()-.5).forEach((symbol,index)=>{
      const b=document.createElement("button");b.className="memory-card";b.type="button";b.textContent="？";b.dataset.symbol=symbol;b.dataset.index=index;
      b.addEventListener("click",()=>{
        if(lock||b.dataset.open==="1"||b===first)return;
        b.textContent=symbol;b.dataset.open="1";
        if(!first){first=b;return;}
        if(first.dataset.symbol===symbol){first=null;matches++;if(matches===8)toast("¡Completaste la memoria!");}
        else{lock=true;const previous=first;first=null;setTimeout(()=>{for(const item of [previous,b]){item.textContent="？";item.dataset.open="0";}lock=false;},650);}
      });
      board.append(b);
    });
  }
  reset.addEventListener("click",start);start();
}
