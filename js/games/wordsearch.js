import { $, toast } from "../core/dom.js";
export function initWordSearch(){
 const grid=$("#wordsearch-grid"),wordsEl=$("#wordsearch-words"),reset=$("#wordsearch-reset");if(!grid||!wordsEl||!reset)return;
 const words=["PAZ","AMOR","LUZ","UNION"];const size=8;let found=new Set(),selected=[];
 function start(){
  found=new Set();selected=[];const letters=Array.from({length:size*size},()=>String.fromCharCode(65+Math.floor(Math.random()*26)));
  const placements=[{w:"PAZ",r:0,c:0,dr:0,dc:1},{w:"AMOR",r:2,c:1,dr:1,dc:0},{w:"LUZ",r:0,c:6,dr:1,dc:0},{w:"UNION",r:6,c:1,dr:0,dc:1}];
  for(const p of placements)[...p.w].forEach((ch,i)=>letters[(p.r+i*p.dr)*size+p.c+i*p.dc]=ch);
  grid.replaceChildren();letters.forEach((letter,index)=>{const b=document.createElement("button");b.type="button";b.textContent=letter;b.dataset.index=index;b.addEventListener("click",()=>select(b));grid.append(b);});
  renderWords();
 }
 function select(button){const idx=Number(button.dataset.index);if(selected.includes(idx)){selected=selected.filter(n=>n!==idx);button.classList.remove("selected");return;}selected.push(idx);button.classList.add("selected");const sequence=selected.map(n=>grid.children[n].textContent).join("");const reverse=[...sequence].reverse().join("");const match=words.find(w=>!found.has(w)&&(sequence===w||reverse===w));if(match){found.add(match);selected.forEach(n=>grid.children[n].classList.remove("selected"));selected=[];renderWords();toast(`Encontraste ${match}`);if(found.size===words.length)toast("¡Sopa completada!");}else if(selected.length>=5){selected.forEach(n=>grid.children[n].classList.remove("selected"));selected=[];}}
 function renderWords(){wordsEl.replaceChildren();words.forEach(w=>{const s=document.createElement("span");s.textContent=w;s.className=found.has(w)?"found":"";wordsEl.append(s);});}
 reset.addEventListener("click",start);start();
}
