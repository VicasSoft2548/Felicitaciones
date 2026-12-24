import { $, toast } from "../core/dom.js";
export function initTicTacToe(){
 const board=$("#ttt-board"),status=$("#ttt-status"),reset=$("#ttt-reset");if(!board||!status||!reset)return;
 let cells,turn,done;
 function start(){cells=Array(9).fill("");turn="X";done=false;status.textContent="Turno: X";board.replaceChildren();cells.forEach((_,i)=>{const b=document.createElement("button");b.type="button";b.addEventListener("click",()=>play(i,b));board.append(b);});}
 function play(i,b){if(done||cells[i])return;cells[i]=turn;b.textContent=turn;const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];if(wins.some(line=>line.every(n=>cells[n]===turn))){status.textContent=`¡Ganó ${turn}!`;done=true;toast(status.textContent);return;}if(cells.every(Boolean)){status.textContent="Empate";done=true;return;}turn=turn==="X"?"O":"X";status.textContent=`Turno: ${turn}`;}
 reset.addEventListener("click",start);start();
}
