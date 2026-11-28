import {Game,margins,speed,minSpeed,maxSpeed,speedStep} from './game.mjs';
const speedKey='stop-the-clock.speed';
function loadSpeed(){try{const value=localStorage.getItem(speedKey);return value===null||value.trim()===''?speed:Number(value);}catch{return speed;}}
const game=new Game(loadSpeed()), $=id=>document.getElementById(id), clocks=[],lights=[];
let wins=0,games=0,frame=0;
const speedInput=$('speed');
speedInput.min=minSpeed;speedInput.max=maxSpeed;speedInput.step=speedStep;
function renderSpeed(){speedInput.value=game.speed;$('speed-value').textContent=game.speed+'°/s · '+(360/game.speed).toFixed(2)+' s/rev';speedInput.disabled=game.state==='running';$('speed-default').disabled=speedInput.disabled;}
function changeSpeed(value){game.setSpeed(value);try{localStorage.setItem(speedKey,String(game.speed));}catch{}renderSpeed();}
speedInput.addEventListener('input',()=>changeSpeed(speedInput.valueAsNumber));
$('speed-default').addEventListener('click',()=>{changeSpeed(speed);$('action').focus();});
const point=(a,r)=>[100+Math.sin(a*Math.PI/180)*r,100-Math.cos(a*Math.PI/180)*r];
for(let i=0;i<3;i++){
 const m=margins[i],a=point(-m,86),b=point(m,86),c=point(m,69),d=point(-m,69);
 let marks='';
 for(let j=0;j<60;j++){const p=point(j*6,j%5===0?73:80),q=point(j*6,84);marks+='<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+q[0]+'" y2="'+q[1]+'" stroke="'+(j%5===0?'#a5b4c9':'#44546b')+'" stroke-width="'+(j%5===0?2.6:1)+'"/>';}
 for(let j=1;j<=12;j++){const p=point(j*30,59);marks+='<text x="'+p[0]+'" y="'+p[1]+'" fill="#e1e9f7" font-size="13" font-weight="700" text-anchor="middle" dominant-baseline="central">'+j+'</text>';}
 const el=document.createElement('article');el.className='clock';
 el.innerHTML='<div class="label">'+(i+1)+' · '+['EASY','MEDIUM','HARD'][i]+'</div><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="96" fill="#0c1320" stroke="#64758e" stroke-width="3"/><path d="M '+a.join(' ')+' A 86 86 0 0 1 '+b.join(' ')+' L '+c.join(' ')+' A 69 69 0 0 0 '+d.join(' ')+' Z" fill="#28cf83" opacity=".85"/>'+marks+'<g class="hand"><path d="M 100 16 L 105 101 L 100 116 L 95 101 Z" fill="#ffda80"/></g><circle cx="100" cy="100" r="7" fill="#f6ce70" stroke="#152032" stroke-width="2"/></svg><div class="range">'+['10 – 2','11 – 1','11:30 – 12:30'][i]+' · '+m*2+'°</div><div class="status">WAITING</div>';
 $('clocks').append(el);clocks.push(el);const light=document.createElement('span');light.className='light';$('lights').append(light);lights.push(light);
}
function paint(){clocks.forEach((el,i)=>el.querySelector('.hand').setAttribute('transform','rotate('+game.angles[i]+' 100 100)'));}
function render(){
 renderSpeed();paint();
 clocks.forEach((el,i)=>{const cls=i<game.results.length?(game.results[i]?'hit':'miss'):game.state==='running'&&i===game.stage?'active':'';el.className='clock '+cls;el.querySelector('.status').textContent=({hit:'✓ HIT',miss:'✕ MISSED',active:'● SPINNING'})[cls]||'WAITING';lights[i].className='light '+(i<game.results.length?cls:'');});
 $('message').textContent=game.state==='idle'?'Ready to play?':game.state==='running'?'Stop clock '+(game.stage+1):game.hits===3?'🏆 JACKPOT!':game.hits+' / 3 clocks hit';
 $('hint').textContent=game.state==='running'?'Press Space when the hand reaches the green zone.':game.state==='finished'?(game.hits===3?'Perfect timing!':'Try again to hit all three winning zones.'):'One clock at a time. Stop each hand in the green zone.';
 $('action').textContent=game.state==='idle'?'START GAME':game.state==='running'?'STOP CLOCK '+(game.stage+1):'PLAY AGAIN';
 $('stats').textContent='Games won: '+wins+' / '+games;
}
function animate(t){if(game.state==='running'){game.tick(t);paint();frame=requestAnimationFrame(animate);}}
function action(){cancelAnimationFrame(frame);game.press(performance.now());if(game.state==='finished'){games++;if(game.hits===3)wins++;}render();if(game.state==='running')frame=requestAnimationFrame(animate);}
$('action').addEventListener('click',action);
$('reset').addEventListener('click',()=>{cancelAnimationFrame(frame);game.reset();render();$('action').focus();});
window.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&e.target!==$('reset')&&e.target!==$('speed-default')){e.preventDefault();if(!e.repeat)action();}});
render();
