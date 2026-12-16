'use strict';
// All three experiments are self-contained and run locally in the browser.
const sandCanvas=document.querySelector('#sand-canvas'),sc=sandCanvas.getContext('2d');
const W=120,H=67,grid=new Uint8Array(W*H),colors=['#0c0d17','#d9cb8a','#66bae3','#797a8d','#ff794e'];
let material=1,painting=false;
function point(canvas,e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*canvas.width,y:(e.clientY-r.top)/r.height*canvas.height}}
function paintSand(e){const p=point(sandCanvas,e),x=Math.floor(p.x/sandCanvas.width*W),y=Math.floor(p.y/sandCanvas.height*H);for(let dy=-3;dy<=3;dy++)for(let dx=-3;dx<=3;dx++){let xx=x+dx,yy=y+dy;if(dx*dx+dy*dy<=9&&xx>=0&&xx<W&&yy>=0&&yy<H)grid[yy*W+xx]=material}}
sandCanvas.addEventListener('pointerdown',e=>{painting=true;sandCanvas.setPointerCapture(e.pointerId);paintSand(e)});sandCanvas.addEventListener('pointermove',e=>{if(painting)paintSand(e)});sandCanvas.addEventListener('pointerup',()=>painting=false);sandCanvas.addEventListener('pointercancel',()=>painting=false);
document.querySelectorAll('[data-material]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#materials .active').classList.remove('active');b.classList.add('active');material={erase:0,sand:1,water:2,stone:3,lava:4}[b.dataset.material]}));document.querySelector('#sand-reset').addEventListener('click',()=>grid.fill(0));
function sandTick(){for(let y=H-2;y>=0;y--){const reverse=Math.random()<.5;for(let n=0;n<W;n++){let x=reverse?W-1-n:n,i=y*W+x,v=grid[i];if(!v||v===3)continue;if(v===4){let near=[i-1,i+1,i-W,i+W];if(near.some((j,k)=>j>=0&&j<grid.length&&(k>1||Math.floor(j/W)===y)&&grid[j]===2)){grid[i]=3;continue}if(Math.random()<.75)continue}let targets=[i+W],dir=Math.random()<.5?-1:1;for(const d of [dir,-dir])if(x+d>=0&&x+d<W)targets.push(i+W+d);if(v===2||v===4)for(const d of [dir,-dir])if(x+d>=0&&x+d<W)targets.push(i+d);for(const j of targets){if(grid[j]===0||(v===1&&grid[j]===2)){grid[i]=grid[j];grid[j]=v;break}}}}sc.fillStyle=colors[0];sc.fillRect(0,0,sandCanvas.width,sandCanvas.height);const cw=sandCanvas.width/W,ch=sandCanvas.height/H;for(let i=0;i<grid.length;i++)if(grid[i]){sc.fillStyle=colors[grid[i]];sc.fillRect((i%W)*cw,Math.floor(i/W)*ch,Math.ceil(cw),Math.ceil(ch))}requestAnimationFrame(sandTick)}sandTick();
const pc=document.querySelector('#paint-canvas'),pctx=pc.getContext('2d');let color='#b4ff71',drawing=false,last=null;
function stroke(a,b){const cx=pc.width/2,cy=pc.height/2;for(let k=0;k<4;k++){pctx.save();pctx.translate(cx,cy);pctx.rotate(k*Math.PI/2);for(const mirror of [1,-1]){pctx.save();pctx.scale(mirror,1);pctx.beginPath();pctx.moveTo(a.x-cx,a.y-cy);pctx.lineTo(b.x-cx,b.y-cy);pctx.strokeStyle=color;pctx.globalAlpha=.75;pctx.lineWidth=1.5;pctx.lineCap='round';pctx.shadowBlur=12;pctx.shadowColor=color;pctx.stroke();pctx.restore()}pctx.restore()}}
pc.addEventListener('pointerdown',e=>{drawing=true;last=point(pc,e);pc.setPointerCapture(e.pointerId)});pc.addEventListener('pointermove',e=>{if(!drawing)return;let p=point(pc,e);stroke(last,p);last=p});pc.addEventListener('pointerup',()=>drawing=false);pc.addEventListener('pointercancel',()=>drawing=false);
document.querySelectorAll('[data-color]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.swatch.active').classList.remove('active');b.classList.add('active');color=b.dataset.color}));document.querySelector('#paint-clear').addEventListener('click',()=>pctx.clearRect(0,0,pc.width,pc.height));document.querySelector('#paint-save').addEventListener('click',()=>{const out=document.createElement('canvas');out.width=pc.width;out.height=pc.height;const c=out.getContext('2d');c.fillStyle='#0c0d17';c.fillRect(0,0,out.width,out.height);c.drawImage(pc,0,0);const a=document.createElement('a');a.download='light-weaver.png';a.href=out.toDataURL('image/png');a.click()});
const planet=document.querySelector('#planet-canvas'),ctx=planet.getContext('2d');let theme='ocean',seed=1;const palettes={ocean:['#174e78','#52d6ce','#9be0bf','#b9dfff'],volcanic:['#3e254a','#e76342','#ffb56b','#f8d298'],alien:['#3b315c','#a090ef','#c5f77d','#ece7ff']};
function random(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}function circle(x,y,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
function drawPlanet(){const p=palettes[theme];ctx.fillStyle='#0c0d17';ctx.fillRect(0,0,720,400);for(let i=0;i<85;i++){const x=random()*720,y=random()*400;circle(x,y,random()*1.2+.3,`rgba(220,220,255,${.2+random()*.7})`)}const x=360,y=210,r=135;ctx.save();ctx.shadowColor=p[1];ctx.shadowBlur=40;circle(x,y,r,p[0]);ctx.restore();ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.clip();for(let i=0;i<23;i++){ctx.fillStyle=i%2?p[1]:p[2];ctx.globalAlpha=.45+random()*.3;ctx.beginPath();const xx=x-r+random()*r*2,yy=y-r+random()*r*2;ctx.ellipse(xx,yy,20+random()*95,5+random()*17,random()*.5,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=.22;for(let i=0;i<10;i++)circle(x-r+random()*r*2,y-r+random()*r*2,3+random()*10,'#13162b');ctx.globalAlpha=1;let shade=ctx.createLinearGradient(x-r,y-r,x+r,y+r);shade.addColorStop(0,'#ffffff30');shade.addColorStop(.5,'#00000000');shade.addColorStop(1,'#050611bb');ctx.fillStyle=shade;ctx.fillRect(x-r,y-r,r*2,r*2);ctx.restore();ctx.strokeStyle='#ffffff44';ctx.beginPath();ctx.ellipse(x,y,220,67,-.24,0,Math.PI*2);ctx.stroke();circle(544,137,18,p[3]);circle(538,132,5,'#ffffff44');}
function newPlanet(){seed=(Math.random()*4294967296)>>>0;drawPlanet()}document.querySelectorAll('[data-theme]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#themes .active').classList.remove('active');b.classList.add('active');theme=b.dataset.theme;newPlanet()}));document.querySelector('#planet-random').addEventListener('click',newPlanet);newPlanet();

// Keep all canvases mounted so switching experiments preserves the work in each.
const experiments=[...document.querySelectorAll('.experiment')];
const experimentLinks=[...document.querySelectorAll('.experiment-nav a')];
function selectExperiment(id){
  if(!experiments.some(section=>section.id===id))return false;
  experiments.forEach(section=>{section.hidden=section.id!==id});
  experimentLinks.forEach(link=>{if(link.hash==='#'+id)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current')});
  return true;
}
function selectFromHash(){
  const id=location.hash.slice(1);
  selectExperiment(id);
}
selectExperiment(experiments.some(section=>section.id===location.hash.slice(1))?location.hash.slice(1):'sand');
window.addEventListener('hashchange',selectFromHash);
experimentLinks.forEach(link=>link.addEventListener('click',()=>{if(link.hash===location.hash)selectFromHash()}));
document.querySelectorAll('.expand-workspace').forEach(button=>button.addEventListener('click',()=>{
  const expanded=button.closest('.experiment').classList.toggle('is-expanded');
  button.setAttribute('aria-expanded',String(expanded));
  button.textContent=expanded?'Show the breakdown ⤡':'Expand play area ⤢';
}));

// Sketch to Life: preserve the drawing as a sprite, then move it around a little scene.
const sketch=document.querySelector('#sketch-canvas'),sk=sketch.getContext('2d');
const sketchArt=document.createElement('canvas');sketchArt.width=720;sketchArt.height=400;const sa=sketchArt.getContext('2d');
let sketchMode='edit',sketchDown=false,sketchLast=null,sketchTarget={x:360,y:200},sketchPos={x:360,y:200},sketchScore=0;
let orbs=Array.from({length:6},()=>({x:40+Math.random()*640,y:40+Math.random()*320}));
function sketchRender(){sk.clearRect(0,0,720,400);if(sketchMode==='edit'){sk.drawImage(sketchArt,0,0);requestAnimationFrame(sketchRender);return}sk.fillStyle='#101222';sk.fillRect(0,0,720,400);sk.fillStyle='#ffffff55';for(let i=0;i<45;i++)sk.fillRect((i*137)%720,(i*83)%400,2,2);sketchPos.x+=(sketchTarget.x-sketchPos.x)*.06;sketchPos.y+=(sketchTarget.y-sketchPos.y)*.06;for(const orb of orbs){sk.beginPath();sk.arc(orb.x,orb.y,8,0,Math.PI*2);sk.fillStyle='#c7ff76';sk.shadowBlur=18;sk.shadowColor='#c7ff76';sk.fill();sk.shadowBlur=0;if(Math.hypot(orb.x-sketchPos.x,orb.y-sketchPos.y)<30){orb.x=40+Math.random()*640;orb.y=40+Math.random()*320;sketchScore++}}sk.drawImage(sketchArt,sketchPos.x-144,sketchPos.y-80,288,160);sk.fillStyle='#fff';sk.font='15px sans-serif';sk.fillText('ENERGY  '+sketchScore,20,30);requestAnimationFrame(sketchRender)}sketchRender();
sketch.addEventListener('pointerdown',e=>{sketch.setPointerCapture(e.pointerId);sketchDown=true;sketchLast=point(sketch,e);if(sketchMode==='live')sketchTarget=sketchLast});
sketch.addEventListener('pointermove',e=>{const p=point(sketch,e);if(sketchMode==='live'){sketchTarget=p;return}if(!sketchDown)return;sa.strokeStyle='#c7ff76';sa.lineWidth=6;sa.lineCap='round';sa.lineJoin='round';sa.beginPath();sa.moveTo(sketchLast.x,sketchLast.y);sa.lineTo(p.x,p.y);sa.stroke();sketchLast=p});
sketch.addEventListener('pointerup',()=>sketchDown=false);sketch.addEventListener('pointercancel',()=>sketchDown=false);
document.querySelector('#sketch-live').addEventListener('click',()=>{if(!sa.getImageData(0,0,720,400).data.some((v,i)=>i%4===3&&v)){sa.strokeStyle='#c7ff76';sa.lineWidth=8;sa.strokeRect(275,130,170,140);sa.beginPath();sa.arc(325,185,10,0,7);sa.arc(395,185,10,0,7);sa.stroke()}sketchMode='live'});
document.querySelector('#sketch-edit').addEventListener('click',()=>sketchMode='edit');document.querySelector('#sketch-clear').addEventListener('click',()=>{sa.clearRect(0,0,720,400);sketchMode='edit';sketchScore=0});

// Galaxy Paint: softly layered stars remain on the canvas until cleared.
const galaxy=document.querySelector('#galaxy-canvas'),gc=galaxy.getContext('2d');let galaxyColor='#b9a8ff',galaxyDown=false;
function galaxyPaint(e){const p=point(galaxy,e);for(let i=0;i<14;i++){let x=p.x+(Math.random()-.5)*75,y=p.y+(Math.random()-.5)*75,r=Math.random()*2.4+.3;gc.globalAlpha=Math.random()*.65+.15;gc.fillStyle=galaxyColor;gc.beginPath();gc.arc(x,y,r,0,7);gc.fill()}gc.globalAlpha=.045;gc.fillStyle=galaxyColor;gc.beginPath();gc.arc(p.x,p.y,28,0,7);gc.fill();gc.globalAlpha=1}
galaxy.addEventListener('pointerdown',e=>{galaxyDown=true;galaxy.setPointerCapture(e.pointerId);galaxyPaint(e)});galaxy.addEventListener('pointermove',e=>{if(galaxyDown)galaxyPaint(e)});galaxy.addEventListener('pointerup',()=>galaxyDown=false);galaxy.addEventListener('pointercancel',()=>galaxyDown=false);
document.querySelectorAll('[data-galaxy]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('[data-galaxy].active').classList.remove('active');b.classList.add('active');galaxyColor=b.dataset.galaxy}));document.querySelector('#galaxy-clear').addEventListener('click',()=>gc.clearRect(0,0,720,400));document.querySelector('#galaxy-save').addEventListener('click',()=>{const out=document.createElement('canvas');out.width=720;out.height=400;const c=out.getContext('2d');c.fillStyle='#0c0d17';c.fillRect(0,0,720,400);c.drawImage(galaxy,0,0);const a=document.createElement('a');a.download='galaxy-paint.png';a.href=out.toDataURL('image/png');a.click()});

// Fireworks: bounded particle effects with an optional automatic show.
const fireworks=document.querySelector('#fireworks-canvas'),fc=fireworks.getContext('2d');let sparks=[],autoShow=false,lastBurst=0;
function burst(x,y){const hue=Math.random()*360;for(let i=0;i<70;i++){const a=Math.random()*Math.PI*2,s=1+Math.random()*4;sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:50+Math.random()*35,hue})}if(sparks.length>1000)sparks.splice(0,sparks.length-1000)}
function fireFrame(now){fc.fillStyle='rgba(12,13,23,.25)';fc.fillRect(0,0,720,400);if(autoShow&&now-lastBurst>1100&&!document.querySelector('#fireworks').hidden){burst(80+Math.random()*560,60+Math.random()*240);lastBurst=now}sparks=sparks.filter(p=>p.life>0);for(const p of sparks){p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.993;p.life--;fc.fillStyle='hsla('+p.hue+',100%,75%,'+Math.min(1,p.life/30)+')';fc.fillRect(p.x,p.y,3,3)}requestAnimationFrame(fireFrame)}requestAnimationFrame(fireFrame);
fireworks.addEventListener('pointerdown',e=>{const p=point(fireworks,e);burst(p.x,p.y)});document.querySelector('#fireworks-auto').addEventListener('click',e=>{autoShow=!autoShow;e.currentTarget.textContent='Auto show: '+(autoShow?'on':'off')});document.querySelector('#fireworks-clear').addEventListener('click',()=>{sparks=[];fc.clearRect(0,0,720,400)});

// Application shell: keep the experiments mounted so their state survives navigation.
const appShell=document.createElement('div');appShell.className='app-shell';
const appRail=document.createElement('aside');appRail.className='app-rail';
appRail.innerHTML='<a class="app-brand" href="#sand" aria-label="Make Believe home" title="Make Believe">✳</a><div class="rail-label">PLAY</div>';
const nav=document.querySelector('.experiment-nav');appRail.append(nav);
const guideButton=document.createElement('button');guideButton.type='button';guideButton.className='rail-guide icon-button';guideButton.title='How to build your own';guideButton.setAttribute('aria-label',guideButton.title);guideButton.innerHTML='<span aria-hidden="true">?</span>';appRail.append(guideButton);
const appMain=document.createElement('main');appMain.className='app-main';
const appHeader=document.createElement('header');appHeader.className='app-header';appHeader.innerHTML='<div><div class="app-kicker">MAKE / BELIEVE <span>✳</span> CREATIVE LAB</div><h1 class="app-title"></h1></div><div class="header-actions"><span class="app-subtitle"></span><button type="button" class="info-toggle icon-button" aria-label="Show or hide the breakdown" title="Show or hide the breakdown">ⓘ</button></div>';
const appStage=document.createElement('div');appStage.className='app-stage';
experiments.forEach(section=>appStage.append(section));appMain.append(appHeader,appStage);appShell.append(appRail,appMain);document.body.prepend(appShell);
const titles={sand:['Element Lab','A tiny world of falling elements'],paint:['Light Weaver','Draw once. Let symmetry do the rest.'],planet:['Pocket Planet','A whole world, different every time.'],sketch:['Sketch to Life','Draw a character. Bring it to life.'],galaxy:['Galaxy Paint','Turn a gesture into a small universe.'],fireworks:['Fireworks Conductor','Launch your own light show.'],gravity:['Gravity Playground','Launch comets into an orbital dance.'],aquarium:['Alien Aquarium','Fill a little world with strange life.'],volcano:['Volcano Island','Wake a sleeping island.']};
const navIcons={sand:'◩',paint:'✳',planet:'◉',sketch:'✎',galaxy:'✦',fireworks:'✺',gravity:'◎',aquarium:'◈',volcano:'▲'};
experimentLinks.forEach(link=>{const id=link.hash.slice(1);link.title=titles[id][0];link.setAttribute('aria-label',titles[id][0]);link.innerHTML='<span aria-hidden="true">'+navIcons[id]+'</span><span class="nav-name">'+titles[id][0]+'</span>'});
function updateAppTitle(){const section=experiments.find(x=>!x.hidden);if(!section)return;const [title,subtitle]=titles[section.id];appHeader.querySelector('.app-title').textContent=title;appHeader.querySelector('.app-subtitle').textContent=subtitle}
updateAppTitle();window.addEventListener('hashchange',updateAppTitle);
document.querySelector('.info-toggle').addEventListener('click',()=>{const section=experiments.find(x=>!x.hidden);if(!section)return;const button=section.querySelector('.expand-workspace');button.click()});
const iconMap={
 'sand':'⠿','water':'≋','stone':'◆','lava':'♨','erase':'⌫',
 'sand-reset':'↺','paint-clear':'↺','paint-save':'↓','planet-random':'↻',
 'sketch-live':'▶','sketch-edit':'✎','sketch-clear':'↺',
 'galaxy-clear':'↺','galaxy-save':'↓','fireworks-auto':'✺','fireworks-clear':'↺'
};
document.querySelectorAll('.controls button').forEach(button=>{
 const label=button.getAttribute('aria-label')||button.textContent.trim();button.title=label;button.setAttribute('aria-label',label);
 if(button.classList.contains('swatch'))return;
 let icon=iconMap[button.id]||iconMap[button.dataset.material];
 if(button.dataset.theme){icon={ocean:'◉',volcanic:'♨',alien:'✦'}[button.dataset.theme]}
 if(button.dataset.galaxy){icon='●';button.style.setProperty('--button-color',button.dataset.galaxy)}
 if(!icon)icon='•';button.dataset.icon=icon;button.textContent=icon;button.classList.add('icon-button');
});
document.querySelectorAll('.expand-workspace').forEach(button=>{button.title='Expand play area';button.setAttribute('aria-label','Expand play area');button.innerHTML='⤢';button.classList.add('icon-button')});
// Existing handlers update text; restore compact icon and accessible state after each click.
document.querySelectorAll('.expand-workspace').forEach(button=>button.addEventListener('click',()=>{const active=button.getAttribute('aria-expanded')==='true';button.title=active?'Show breakdown':'Expand play area';button.setAttribute('aria-label',button.title);button.textContent=active?'⤡':'⤢'}));
const autoButton=document.querySelector('#fireworks-auto');autoButton.addEventListener('click',()=>{autoButton.title='Automatic show: '+(autoShow?'on':'off');autoButton.setAttribute('aria-label',autoButton.title);autoButton.textContent='✺';autoButton.classList.toggle('active',autoShow)});
document.querySelectorAll('.lesson details').forEach(details=>{const copy=document.createElement('button');copy.type='button';copy.className='icon-button copy-prompt';copy.title='Copy build prompt';copy.setAttribute('aria-label',copy.title);copy.innerHTML='⧉';details.append(copy);copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(details.querySelector('.prompt').textContent.trim());copy.textContent='✓';copy.title='Copied';setTimeout(()=>{copy.textContent='⧉';copy.title='Copy build prompt'},1600)}catch{copy.title='Copy failed — select the prompt text';copy.setAttribute('aria-label',copy.title)}})});
const guide=document.querySelector('#build');const guideDialog=document.createElement('dialog');guideDialog.className='guide-dialog';guideDialog.setAttribute('aria-label','How to build your own');const guideClose=document.createElement('button');guideClose.className='icon-button guide-close';guideClose.type='button';guideClose.title='Close guide';guideClose.setAttribute('aria-label',guideClose.title);guideClose.textContent='×';guideDialog.append(guideClose,guide);document.body.append(guideDialog);guideButton.addEventListener('click',()=>guideDialog.showModal());guideClose.addEventListener('click',()=>guideDialog.close());guideDialog.addEventListener('click',e=>{if(e.target===guideDialog)guideDialog.close()});

// Keep the canvas visible first on small screens; the info icon opens the breakdown.
if(matchMedia('(max-width: 1000px)').matches){
 experiments.forEach(section=>{section.classList.add('is-expanded');const b=section.querySelector('.expand-workspace');b.setAttribute('aria-expanded','true');b.title='Show breakdown';b.setAttribute('aria-label',b.title);b.textContent='⤡'});
}
// Expose selection to assistive technology as well as the visible active state.
function syncToolStates(){document.querySelectorAll('[data-material],[data-color],[data-theme],[data-galaxy],#fireworks-auto').forEach(button=>button.setAttribute('aria-pressed',String(button.classList.contains('active'))))}
document.querySelectorAll('[data-material],[data-color],[data-theme],[data-galaxy],#fireworks-auto').forEach(button=>button.addEventListener('click',syncToolStates));syncToolStates();
