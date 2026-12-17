"use strict";
class ChristmasFX {
 constructor(canvas){
  this.canvas=canvas;this.ctx=canvas.getContext("2d");this.width=0;this.height=0;
  this.sparks=Array.from({length:1440},(_,i)=>({a:i*2.399963,s:.4+.6*(Math.sin(i*78.233)*.5+.5),lag:(i%9)*.06,hue:i%3}));
  this.flurries=Array.from({length:820},(_,i)=>({x:((i*.61803398875)%1),y:((i*.754877666)%1),r:.7+(i%7)*.2,speed:10+(i%11)*3.4,phase:i*2.399963}));
  this.bursts=[];this.decor=new ChristmasDecor();this.snowPulse=-100;
  this.snowSprite=document.createElement("canvas");this.snowSprite.width=this.snowSprite.height=24;
  const sc=this.snowSprite.getContext("2d"),soft=sc.createRadialGradient(12,12,0,12,12,12);
  soft.addColorStop(0,"rgba(246,250,255,.92)");soft.addColorStop(.25,"rgba(231,242,255,.58)");soft.addColorStop(.65,"rgba(219,237,255,.12)");soft.addColorStop(1,"rgba(219,237,255,0)");sc.fillStyle=soft;sc.fillRect(0,0,24,24);
 }
 celebrate(x,y,time){this.bursts.push({x,y,time});if(this.bursts.length>6)this.bursts.shift()}
 reset(){this.bursts=[];this.snowPulse=-100}
 canTouch(x,y){return this.decor.hits.some(o=>Math.hypot(x-o.x,y-o.y)<o.r)}
 touch(x,y,time){
  if(!this.canTouch(x,y))return false;
  this.celebrate(x,y,time);this.snowPulse=time;return true;
 }
 draw(time,finale,view,lights,introTime=time){
  const canvas=this.canvas,c=this.ctx,w=view.w,h=view.h,dpr=Math.min(devicePixelRatio||1,1.25);
  if(w!==this.width||h!==this.height||dpr!==this.dpr){this.dpr=dpr;canvas.width=w*dpr;canvas.height=h*dpr;this.width=w;this.height=h}
  c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);c.globalCompositeOperation="lighter";
  const unit=h/(2*view.zoom),cx=w*.5,cy=h*.5;
  const project=(x,y)=>[cx+x*unit,cy-((y-26)/view.zoom+view.shift)*h*.5];
  function glow(x,y,r,color,alpha){
   const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+alpha+")");g.addColorStop(.25,color+(alpha*.35)+")");g.addColorStop(1,color+"0)");c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2)
  }
  glow(w*.50,h*.38,h*.53,"rgba(40,80,170,",.10);
  glow(w*.26,h*.66,h*.40,"rgba(80,30,150,",.09);
  glow(w*.75,h*.72,h*.34,"rgba(20,130,150,",.08);
  this.decor.draw(c,time,view,lights,glow,this.snowPulse);
  const snowGust=Math.sin(Math.PI*Math.max(0,Math.min(1,(time-this.snowPulse)/2.8)))*18;
  // Foreground flakes, soft out-of-focus snow and diamond dust have independent winds.
  for(let i=0;i<this.flurries.length;i++){
   const p=this.flurries[i],x=(p.x*w+Math.sin(time*.42+p.phase)*(10+p.speed*.3)+snowGust*Math.sin(p.phase)+w)%w,y=(p.y*h+time*p.speed)%(h+36)-18;
   if(Math.abs(y-project(0,-265)[1])<34&&Math.abs(x-cx)<Math.min(220,w*.48))continue;
   const edge=Math.min(1,Math.abs(x-cx)/(w*.40)+.48),opacity=(.24+.25*Math.sin(p.phase+time*.8)**2)*edge;
   c.save();c.translate(x,y);c.rotate(time*.15+p.phase);
   if(i%7===0){c.globalAlpha=opacity*1.3;c.drawImage(this.snowSprite,-p.r*2.4,-p.r*2.4,p.r*4.8,p.r*4.8)}
   else if(i%8===0){
    c.beginPath();for(let arm=0;arm<6;arm++){const a=arm*Math.PI/3,dx=Math.cos(a)*p.r*1.7,dy=Math.sin(a)*p.r*1.7;c.moveTo(0,0);c.lineTo(dx,dy)}
    c.strokeStyle="rgba(198,233,255,"+opacity+")";c.lineWidth=.55;c.stroke();
   }else{c.fillStyle="rgba(205,228,248,"+opacity+")";c.beginPath();c.arc(0,0,p.r*.48,0,Math.PI*2);c.fill()}
   c.restore();
  }
  // The flying sleigh leaves a fine, warm wake through the cool night.
  for(let i=0;i<130;i++){
   const t=time-i*.013,a=t*.36-1,flip=Math.cos(a)/Math.sqrt(Math.cos(a)**2+.015),scale=Math.max(.58,Math.min(1,w/h*1.04));
   const x=-132*scale*flip+Math.sin(a)*Math.max(15,Math.min(190,w/h*view.zoom-155*scale));
   const z=Math.cos(a)*45,y=132+Math.sin(a*2)*22-15*scale;
   const depth=850/(850-y*Math.sin(.1)-z*Math.cos(.1));
   const sx=cx+x*depth*unit+Math.sin(i*17)*i*.10,sy=cy-((y*Math.cos(.1)-z*Math.sin(.1)-26)*depth/view.zoom+view.shift)*h*.5+Math.cos(i*13)*i*.07;
   c.fillStyle="rgba(255,198,117,"+((1-i/130)*.58)+")";c.beginPath();c.arc(sx,sy,.4+(i%4)*.16,0,Math.PI*2);c.fill();
  }
  // Fine auroral curtains travel across the far edges of the scene.
  for(const side of [-1,1]){
   for(let band=0;band<16;band++){
    c.beginPath();
    for(let i=0;i<=40;i++){
     const u=i/40,x=cx+side*w*(.29+.055*Math.sin(u*6.28+time*.22)+.026*Math.sin(u*11-time*.13)+band*.0015);
     const y=h*(.09+u*.85)+Math.sin(u*9+band*.13+time*.4)*8;
     i?c.lineTo(x,y):c.moveTo(x,y)
    }
    c.strokeStyle=side>0?"rgba(50,197,209,.018)":"rgba(142,72,209,.022)";c.lineWidth=3;c.stroke()
   }
  }
  // A spectral light disc anchors the tree without using a static floor.
  const [bx,by]=project(0,-204);
  // Two dotted rails follow the same perspective as the miniature express.
  for(const offset of [-3,3]){
   c.beginPath();
   for(let j=0;j<=160;j++){
    const a=j/160*Math.PI*2,x=Math.sin(a)*(Math.min(232,w/h*view.zoom-35)+offset),z=Math.cos(a)*(55+offset),y=-193;
    const wy=y*Math.cos(.1)-z*Math.sin(.1),wz=y*Math.sin(.1)+z*Math.cos(.1),depth=850/(850-wz);
    const sx=cx+x*depth*unit,sy=cy-((wy-26)*depth/view.zoom+view.shift)*h*.5;
    j?c.lineTo(sx,sy):c.moveTo(sx,sy);
   }
   c.strokeStyle="rgba(192,197,214,.20)";c.lineWidth=.65;c.setLineDash([1,3]);c.stroke();c.setLineDash([]);
  }
  for(let ring=0;ring<4;ring++){
   c.beginPath();c.ellipse(bx,by,(177+ring*9)*unit,(21+ring*3)*unit,0,time*.12+ring*.8,time*.12+ring*.8+5.3);
   c.strokeStyle=ring%2?"rgba(189,80,232,.19)":"rgba(80,214,237,.24)";c.lineWidth=.8;c.stroke()
  }
  if(lights&&introTime>4.5){
   const [sx,sy]=project(0,254),strength=Math.min(1,(introTime-4.5)*1.7);
   glow(sx,sy,42*unit,"rgba(98,197,255,",.30*strength);
   c.strokeStyle="rgba(165,219,255,"+(.22*strength)+")";c.lineWidth=.7;
   c.beginPath();c.moveTo(sx-37*unit,sy);c.lineTo(sx+37*unit,sy);c.stroke()
  }
  // Arrival: spiral comet paths converge into the growing tree.
  if(introTime<6.6){
   const finish=Math.max(0,1-introTime/6.6);
   for(let j=0;j<7;j++){
    const a=introTime*1.7+j*Math.PI*2/7,r=(30+finish*270)*unit;
    const x=cx+Math.cos(a)*r,y=h*.82-introTime*h*.10+Math.sin(a)*r*.24;
    for(let k=25;k>=0;k--){const b=a-k*.033;
     c.fillStyle=(j%2?"rgba(176,101,255,":"rgba(95,231,255,")+((1-k/26)*.65)+")";
     c.beginPath();c.arc(cx+Math.cos(b)*r,y+(Math.sin(b)-Math.sin(a))*r*.24,(1-k/35)*1.8,0,Math.PI*2);c.fill()}
    glow(x,y,26,"rgba(86,186,255,",.22);
   }
  }
  if(finale>=0 && finale<6.8){
   const impact=Math.max(0,1-finale/.75);
   if(impact>0)glow(cx,h*.39,Math.max(w,h)*.65,"rgba(112,184,240,",impact*.22);
   const centers=[[.25,.27],[.76,.22],[.50,.09],[.17,.55],[.83,.52]];
   centers.forEach(([px,py],j)=>{
    const age=finale-j*.32;if(age<0||age>3.8)return;
    const expansion=(1-Math.exp(-age*1.3))*Math.min(w*.22,h*.27),fade=Math.max(0,1-age/3.8);
    glow(w*px,h*py+age*age*8,Math.max(1,expansion),j%2?"rgba(208,93,222,":"rgba(75,180,255,",fade*.12);
    for(let i=j;i<this.sparks.length;i+=5){
     const p=this.sparks[i],tail=Math.max(0,age-.13);
     const r=expansion*p.s,old=(1-Math.exp(-tail*1.3))*Math.min(w*.22,h*.27)*p.s;
     const x=w*px+Math.cos(p.a)*r,y=h*py+Math.sin(p.a)*r+age*age*13;
     c.strokeStyle=["rgba(119,227,255,","rgba(246,143,232,","rgba(255,211,134,"][p.hue]+fade*.95+")";
     c.lineWidth=i%4===0?1.8:1.1;c.beginPath();c.moveTo(w*px+Math.cos(p.a)*old,h*py+Math.sin(p.a)*old+tail*tail*13);c.lineTo(x,y);c.stroke();
     c.fillStyle=["rgba(185,243,255,","rgba(255,192,242,","rgba(255,231,170,"][p.hue]+fade+")";
     c.beginPath();c.arc(x,y,i%4===0?1.7:1.05,0,Math.PI*2);c.fill();
     if(i%13===0){c.beginPath();c.moveTo(x-4*fade,y);c.lineTo(x+4*fade,y);c.moveTo(x,y-4*fade);c.lineTo(x,y+4*fade);c.stroke()}
    }
   });
   // A gentle light ring runs outward at the climax, with no strobe.
   if(finale<2){c.beginPath();c.ellipse(cx,h*.46,(40+finale*260)*unit,(12+finale*65)*unit,0,0,Math.PI*2);c.strokeStyle="rgba(153,211,255,"+((1-finale/2)*.4)+")";c.lineWidth=1.5;c.stroke()}
  }
  // Touch a gift to release its own small constellation of stars.
  this.bursts=this.bursts.filter(b=>time>=b.time&&time-b.time<2.8);
  for(const b of this.bursts){
   const age=time-b.time,fade=1-age/2.8;
   for(let i=0;i<70;i++){
    const a=i*2.39996,r=(1-Math.exp(-age*1.8))*(35+i%17*4);
    const x=b.x+Math.cos(a)*r,y=b.y+Math.sin(a)*r-age*28+age*age*11;
    c.strokeStyle=(i%2?"rgba(255,204,138,":"rgba(188,229,255,")+fade+")";c.lineWidth=.85;
    c.beginPath();c.moveTo(x-2,y);c.lineTo(x+2,y);c.moveTo(x,y-2);c.lineTo(x,y+2);c.stroke();
   }
  }
  // The greeting belongs to the scene, with no panel or dedicated toolbar.
  const reveal=Math.max(0,Math.min(1,(introTime-4.7)/1.8));
  if(reveal>0){
   c.save();c.globalAlpha=reveal;c.textAlign="center";c.textBaseline="middle";
   const fontSize=Math.min(w<500?28:37,Math.max(22,h*.041),w*.073);
   c.font="italic 400 "+fontSize+"px Georgia, 'Times New Roman', serif";
   if("letterSpacing" in c)c.letterSpacing=".6px";
   const textY=Math.min(h-30,project(0,-265)[1])+(1-reveal)*10;
   const ink=c.createLinearGradient(cx-170,textY,cx+170,textY);
   ink.addColorStop(0,"#8faec7");ink.addColorStop(.48,"#cddfe9");ink.addColorStop(1,"#a3b3cc");
   c.fillStyle=ink;c.shadowColor="rgba(121,191,255,.45)";c.shadowBlur=7;c.fillText("Merry Christmas",cx,textY);c.shadowBlur=0;
   const half=c.measureText("Merry Christmas").width/2;
   for(const side of [-1,1]){
    const x=cx+side*(half+23),length=Math.min(38,w*.055);
    const line=c.createLinearGradient(x,textY,x+side*length,textY);line.addColorStop(0,"rgba(159,206,234,.40)");line.addColorStop(1,"rgba(159,206,234,0)");
    c.strokeStyle=line;c.lineWidth=.65;c.beginPath();c.moveTo(x,textY);c.lineTo(x+side*length,textY);c.stroke();
    c.fillStyle="rgba(202,226,242,.65)";c.beginPath();c.moveTo(x,textY-2.5);c.lineTo(x+1.5,textY);c.lineTo(x,textY+2.5);c.lineTo(x-1.5,textY);c.closePath();c.fill();
   }
   c.restore();
  }
 }
}
