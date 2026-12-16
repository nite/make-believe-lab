import p5 from 'p5';

export function mountSketch(id) {
 const mount=document.querySelector(`#${id} .p5-mount`);
 if(mount.dataset.mounted)return;
 mount.dataset.mounted='true';
 new p5(p=>{
  let items=[], start=null, stars=[];
  const rand=(a,b)=>p.random(a,b);
  const seed=()=>Array.from({length:75},()=>({x:rand(0,720),y:rand(0,400),r:rand(1,3)}));
  function fish(x=rand(30,690),y=rand(80,350)){return {x,y,s:rand(12,28),v:rand(.5,1.5)*(rand(0,1)>.5?1:-1),h:rand(145,310),phase:rand(0,6)}}
  function erupt(){for(let i=0;i<65;i++)items.push({x:360,y:218,vx:rand(-3.4,3.4),vy:rand(-8,-2),life:rand(45,95),h:rand(5,55)});items=items.slice(-500)}
  function reset(){if(id==='gravity')items=[];if(id==='aquarium')items=Array.from({length:9},()=>fish());if(id==='volcano')erupt()}
  p.setup=()=>{p.createCanvas(720,400);p.colorMode(p.HSB,360,100,100,100);stars=seed();reset();document.querySelector(`#${id}-action`).addEventListener('click',reset)};
  p.draw=()=>{
   if(document.querySelector(`#${id}`).hidden)return;
   p.background(id==='aquarium'?205:235,55,8);
   p.noStroke();stars.forEach(s=>{p.fill(id==='aquarium'?190:220,20,80,30);p.circle(s.x,s.y,s.r)});
   if(id==='gravity'){
    p.fill(55,70,100,15);p.circle(360,200,70);p.fill(50,45,100);p.circle(360,200,24);
    items.forEach(c=>{let dx=360-c.x,dy=200-c.y,d=Math.max(18,Math.hypot(dx,dy)),f=120/(d*d);c.vx+=dx/d*f;c.vy+=dy/d*f;c.x+=c.vx;c.y+=c.vy;c.trail.push([c.x,c.y]);if(c.trail.length>65)c.trail.shift();p.noFill();p.stroke(c.h,70,100,55);p.strokeWeight(2);p.beginShape();c.trail.forEach(t=>p.vertex(...t));p.endShape();p.noStroke();p.fill(c.h,50,100);p.circle(c.x,c.y,6);if(d<14||c.x< -200||c.x>920||c.y< -200||c.y>600)c.dead=true});items=items.filter(c=>!c.dead);
    if(start){p.stroke(55,40,100,70);p.line(start.x,start.y,p.mouseX,p.mouseY);p.noStroke()}
   }
   if(id==='aquarium'){
    p.fill(190,50,40,25);for(let j=0;j<8;j++)p.ellipse(j*100,400,80,70);
    items.forEach(f=>{f.x+=f.v;if(f.x< -60)f.x=780;if(f.x>780)f.x=-60;p.push();p.translate(f.x,f.y+Math.sin(p.frameCount*.025+f.phase)*8);p.scale(Math.sign(f.v),1);p.noStroke();p.fill(f.h,60,90,85);p.ellipse(0,0,f.s*2,f.s);p.triangle(-f.s*.75,0,-f.s*1.6,-f.s*.6*Math.sin(p.frameCount*.12+f.phase),-f.s*1.6,f.s*.6);p.fill(0,0,100);p.circle(f.s*.45,-f.s*.12,4);p.pop()});
   }
   if(id==='volcano'){
    p.fill(220,50,22);p.ellipse(360,340,540,75);p.fill(235,40,25);p.triangle(180,330,320,210,540,330);p.triangle(320,210,400,210,540,330);p.fill(8,80,80);p.ellipse(360,215,80,16);
    items.forEach(c=>{c.x+=c.vx;c.y+=c.vy;c.vy+=.095;c.life--;p.fill(c.h,90,100,Math.min(100,c.life*2));p.circle(c.x,c.y,Math.max(2,c.life/12))});items=items.filter(c=>c.life>0);
   }
  };
  const inside=()=>p.mouseX>=0&&p.mouseX<=720&&p.mouseY>=0&&p.mouseY<=400&&!document.querySelector(`#${id}`).hidden;
  p.mousePressed=()=>{if(!inside())return;if(id==='gravity')start={x:p.mouseX,y:p.mouseY};if(id==='aquarium'&&items.length<60)items.push(fish(p.mouseX,p.mouseY));if(id==='volcano')erupt();return false};
  p.mouseReleased=()=>{if(id==='gravity'&&start){items.push({x:start.x,y:start.y,vx:(p.mouseX-start.x)*.035,vy:(p.mouseY-start.y)*.035,h:rand(0,360),trail:[]});start=null;return false}};
 },mount);
}
