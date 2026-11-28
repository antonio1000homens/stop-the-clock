export const margins=Object.freeze([60,30,15]);
export const speed=350;
export function errorFromNoon(angle){return Math.abs(((angle%360+540)%360)-180);}
export function isHit(angle,stage){return errorFromNoon(angle)<=margins[stage];}
export class Game {
  constructor(){this.reset();}
  reset(){this.state='idle';this.stage=0;this.angles=[180,180,180];this.results=[];this.startedAt=0;}
  start(now){this.reset();this.state='running';this.startedAt=now;}
  tick(now){if(this.state==='running')this.angles[this.stage]=(180+Math.max(0,now-this.startedAt)*speed/1000)%360;}
  press(now){
    if(this.state!=='running'){this.start(now);return;}
    this.tick(now);
    this.results.push(isHit(this.angles[this.stage],this.stage));
    this.stage++;
    if(this.stage===3)this.state='finished';
    else this.startedAt=now;
  }
  get hits(){return this.results.filter(Boolean).length;}
}
