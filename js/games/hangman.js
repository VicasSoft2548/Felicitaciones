import { $, toast } from "../core/dom.js";
export function initHangmanGame(){
 const wordEl=$("#hangman-word"),attemptEl=$("#hangman-attempts"),lettersEl=$("#hangman-letters"),reset=$("#hangman-reset");
 if(!wordEl||!attemptEl||!lettersEl||!reset)return;
 const words=["NAVIDAD","ESPERANZA","SINERGIA","FAMILIA","ALEGRIA","UNIDAD"];let word="",used=new Set(),mistakes=0;
 function render(){
  wordEl.textContent=[...word].map(c=>used.has(c)?c:"_").join(" ");
  attemptEl.textContent=`Errores: ${mistakes}/6`;
  lettersEl.replaceChildren();
  "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ".split("").forEach(letter=>{const b=document.createElement("button");b.textContent=letter;b.disabled=used.has(letter)||mistakes>=6||[...word].every(c=>used.has(c));b.addEventListener("click",()=>{used.add(letter);if(!word.includes(letter))mistakes++;if([...word].every(c=>used.has(c)))toast("¡Lo lograste!");if(mistakes>=6)toast(`La palabra era ${word}`);render();});lettersEl.append(b);});
 }
 function start(){word=words[Math.floor(Math.random()*words.length)];used=new Set();mistakes=0;render();}
 reset.addEventListener("click",start);start();
}
