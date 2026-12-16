import { ideas } from './new-experiments.js';
import './app.js';
import { createIcons, Copy, CircleHelp, Info, Maximize2, Minimize2, RotateCcw, Download, Play, Pencil, X } from 'lucide';
const icons={Copy,CircleHelp,Info,Maximize2,Minimize2,RotateCcw,Download,Play,Pencil,X};
function icon(selector,name){document.querySelectorAll(selector).forEach(el=>{el.innerHTML=`<i data-lucide="${name}"></i>`})}
icon('.rail-guide','circle-help');icon('.info-toggle','info');icon('.guide-close','x');
icon('#sand-reset,#paint-clear,#planet-random,#sketch-clear,#galaxy-clear,#fireworks-clear,#gravity-action,#aquarium-action,#volcano-action','rotate-ccw');
icon('#paint-save,#galaxy-save','download');icon('#sketch-live','play');icon('#sketch-edit','pencil');icon('.copy-prompt','copy');icon('.expand-workspace','maximize-2');
createIcons({icons});
document.querySelectorAll('.copy-prompt').forEach(button=>button.addEventListener('click',()=>setTimeout(()=>{button.innerHTML='<i data-lucide="copy"></i>';createIcons({icons})},1700)));
let modulePromise;
function activate(){const id=location.hash.slice(1);if(!ideas.some(x=>x.id===id))return;modulePromise ||= import('./sketches.js');modulePromise.then(m=>m.mountSketch(id)).catch(error=>{console.error(error);const mount=document.querySelector(`#${id} .p5-mount`);mount.textContent='Could not load this experiment. Please refresh and try again.'})}
window.addEventListener('hashchange',activate);activate();
