import { $, toast } from "../core/dom.js";
export function initTriviaGame(){
 const q=$("#trivia-question"),opts=$("#trivia-options"),feedback=$("#trivia-feedback"),next=$("#trivia-next");
 if(!q||!opts||!feedback||!next)return;
 const questions=[
  {q:"¿Qué se celebra el 25 de diciembre?",a:["Navidad","Año Nuevo","Día del Trabajo"],correct:0},
  {q:"¿Qué valor representa compartir y ayudar?",a:["Envidia","Solidaridad","Orgullo"],correct:1},
  {q:"¿Qué mes inicia el año 2027?",a:["Diciembre","Febrero","Enero"],correct:2},
  {q:"¿Qué elemento suele decorar el árbol navideño?",a:["Estrellas","Sombrillas","Conchas"],correct:0}
 ];let index=0;
 function render(){const item=questions[index%questions.length];q.textContent=item.q;feedback.textContent="";opts.replaceChildren();item.a.forEach((answer,i)=>{const b=document.createElement("button");b.className="btn btn-outline";b.textContent=answer;b.addEventListener("click",()=>{feedback.textContent=i===item.correct?"¡Correcto!":"Inténtalo en la siguiente pregunta.";if(i===item.correct)toast("¡Respuesta correcta!");[...opts.children].forEach(x=>x.disabled=true);});opts.append(b);});}
 next.addEventListener("click",()=>{index++;render();});render();
}
