export function initSnow() {
  const canvas = document.querySelector("#snow-canvas");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx) return;
  let width=0,height=0,flakes=[];
  const resize=()=>{
    const ratio=Math.min(devicePixelRatio||1,2);
    width=innerWidth;height=innerHeight;
    canvas.width=width*ratio;canvas.height=height*ratio;
    canvas.style.width=width+"px";canvas.style.height=height+"px";
    ctx.setTransform(ratio,0,0,ratio,0,0);
    flakes=Array.from({length:Math.min(100,Math.floor(width/12))},()=>({x:Math.random()*width,y:Math.random()*height,r:1+Math.random()*2.5,s:.4+Math.random()*1.1,w:Math.random()*1.2}));
  };
  let frame;
  const draw=()=>{
    ctx.clearRect(0,0,width,height);ctx.fillStyle="rgba(255,255,255,.75)";
    for(const f of flakes){ctx.beginPath();ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();f.y+=f.s;f.x+=Math.sin(f.y*.01)*f.w;if(f.y>height+5){f.y=-5;f.x=Math.random()*width;}}
    frame=requestAnimationFrame(draw);
  };
  resize();addEventListener("resize",resize);draw();
  return ()=>{cancelAnimationFrame(frame);removeEventListener("resize",resize);};
}
