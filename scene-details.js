"use strict";
class ChristmasDecor {
 constructor(){this.hits=[]}
 draw(c,time,view,lights,glow,pulse){
  const w=view.w,h=view.h,scale=Math.min(1.12,Math.max(.65,h/900)),mobile=w<600;
  this.hits=[];
  // Swaying filaments and tiny lights frame the upper corners, leaving the star clear.
  for(const side of [-1,1]){
   const start=side<0?0:w,end=side<0?w*.29:w*.71;
   c.beginPath();
   for(let j=0;j<=50;j++){
    const u=j/50,x=start+(end-start)*u,y=h*.025+Math.sin(u*Math.PI)*h*.034+Math.sin(time*.7+u*4)*2;
    j?c.lineTo(x,y):c.moveTo(x,y);
   }
   c.lineWidth=.6;c.strokeStyle="rgba(160,196,222,.12)";c.stroke();
   for(let j=1;j<23;j++){
    const u=j/23,x=start+(end-start)*u,y=h*.025+Math.sin(u*Math.PI)*h*.034+Math.sin(time*.7+u*4)*2;
    const a=(.3+.3*Math.sin(j*.8-time*1.6)**2)*(lights?1:.15);
    c.fillStyle=(j%3?"rgba(242,205,146,":"rgba(161,225,251,")+a+")";
    c.beginPath();c.arc(x,y,.9*scale,0,Math.PI*2);c.fill();
    if(j%4===0)glow(x,y,6*scale,"rgba(255,205,138,",a*.15);
   }
  }
  const ornaments=[{u:.125,v:.38,kind:0,r:34},{u:.86,v:.17,kind:1,r:31}];
  if(!mobile)ornaments.push({u:.205,v:.15,kind:2,r:12},{u:.925,v:.46,kind:0,r:16});
  for(let i=0;i<ornaments.length;i++){
   const o=ornaments[i],s=scale*(mobile?.84:1),x=w*o.u+Math.sin(time*.73+i*1.6)*6*s,y=h*o.v+Math.sin(time*.52+i)*4*s,r=o.r*s;
   this.hits.push({x,y,r:r*1.55});
   c.save();
   c.beginPath();c.moveTo(w*o.u,h*.035);c.quadraticCurveTo(x+Math.sin(time*.5+i)*7,y*.5,x,y-r-5*s);
   c.strokeStyle="rgba(171,212,240,.2)";c.lineWidth=.6;c.setLineDash([1,3]);c.stroke();c.setLineDash([]);
   c.translate(x,y);c.rotate(Math.sin(time*.73+i*1.6)*.055);
   const shimmer=.92+.08*Math.sin(time*1.3+i),energy=1+Math.max(0,1-(time-pulse)/1.4)*.35;
   c.globalAlpha=shimmer*energy;
   if(o.kind===0){
    // Icy glass globe with etched snow, a little fir and a champagne cap.
    glow(0,0,r*1.25,"rgba(93,175,229,",.16);
    const glass=c.createRadialGradient(-r*.3,-r*.4,0,0,0,r);
    glass.addColorStop(0,"rgba(182,226,255,.14)");glass.addColorStop(1,"rgba(104,172,225,.035)");
    c.fillStyle=glass;c.beginPath();c.arc(0,0,r,0,Math.PI*2);c.fill();
    c.strokeStyle="rgba(184,231,255,.88)";c.lineWidth=.95;c.setLineDash([.9,1.5]);c.stroke();c.setLineDash([]);
    c.beginPath();c.arc(0,0,r*.91,3.6,4.7);c.strokeStyle="rgba(222,244,255,.6)";c.stroke();
    c.strokeStyle="rgba(226,194,141,.65)";c.strokeRect(-r*.13,-r-4*s,r*.26,4*s);
    c.beginPath();c.arc(0,-r-6*s,2*s,Math.PI,Math.PI*2);c.stroke();
    c.setLineDash([.6,1.6]);c.strokeStyle="rgba(170,235,250,.9)";
    for(let k=0;k<4;k++){
     const yy=-r*.46+k*r*.24,rr=r*(.14+k*.10);
     c.beginPath();c.moveTo(-rr,yy+r*.27);c.lineTo(0,yy);c.lineTo(rr,yy+r*.27);c.stroke();
    }
    c.setLineDash([]);
    for(let j=0;j<27;j++){
     const a=j*2.39996,rr=Math.sqrt((j+1)/28)*r*.8;
     const xx=Math.cos(a)*rr,yy=((Math.sin(a)*rr+time*(3+j%4)+r*3)%(r*1.6))-r*.8;
     if(xx*xx+yy*yy<r*r*.7){c.fillStyle="rgba(214,238,255,.6)";c.fillRect(xx,yy,.7,.7)}
    }
    c.beginPath();c.ellipse(0,r*.63,r*.67,r*.10,0,0,Math.PI*2);c.strokeStyle="rgba(210,237,254,.45)";c.stroke();
   }else if(o.kind===1){
    // A pair of gently ringing bells, tied with a ruby ribbon and holly leaves.
    for(const side of [-1,1]){
     c.save();c.translate(side*r*.42,0);c.rotate(side*.25+Math.sin(time*1.7+i)*.075);
     c.beginPath();c.moveTo(-r*.34,r*.26);c.bezierCurveTo(-r*.18,-r*.1,-r*.28,-r*.53,0,-r*.55);c.bezierCurveTo(r*.28,-r*.53,r*.18,-r*.1,r*.34,r*.26);
     c.strokeStyle="rgba(255,217,150,.95)";c.lineWidth=1.1;c.setLineDash([1,1.3]);c.stroke();c.setLineDash([]);
     c.beginPath();c.ellipse(0,r*.27,r*.36,r*.10,0,0,Math.PI*2);c.stroke();
     c.beginPath();c.arc(Math.sin(time*1.7+i)*r*.05,r*.36,r*.055,0,Math.PI*2);c.fillStyle="#f4d99f";c.fill();
     glow(0,0,r*.7,"rgba(237,181,83,",lights?.18:.04);c.restore();
    }
    c.strokeStyle="rgba(246,126,167,.95)";c.lineWidth=1.35;
    for(const side of [-1,1]){c.beginPath();c.moveTo(0,-r*.55);c.bezierCurveTo(side*r*.7,-r*1.1,side*r*.85,-r*.28,0,-r*.55);c.lineTo(side*r*.28,-r*.14);c.stroke()}
    c.strokeStyle="rgba(117,203,177,.55)";c.lineWidth=.8;
    for(const side of [-1,1]){c.beginPath();c.moveTo(0,-r*.65);c.quadraticCurveTo(side*r*.35,-r*1.2,side*r*.62,-r*.92);c.quadraticCurveTo(side*r*.34,-r*.61,0,-r*.65);c.stroke()}
    for(let j=0;j<3;j++){c.beginPath();c.arc((j-1)*2*s,-r*.65+(j%2)*2*s,1.5*s,0,Math.PI*2);c.fillStyle="#d7779b";c.fill()}
   }else{
    c.beginPath();for(let j=0;j<10;j++){const a=-Math.PI/2+j*Math.PI/5,rr=j%2?r*.43:r;j?c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();
    c.strokeStyle="rgba(211,223,247,.72)";c.lineWidth=.7;c.setLineDash([.6,1.4]);c.stroke();
    glow(0,0,r*1.7,"rgba(154,207,255,",.08);
   }
   c.restore();
  }
  // Occasional small comets keep the settled scene alive after the finale.
  for(let j=0;j<2;j++){
   const age=(time+j*3.7)%8.5;if(age>1.15||time<2)continue;
   const side=j?1:-1,fade=Math.sin(age/1.15*Math.PI),head=w*(j?.88:.04)-side*age*w*.31;
   const yy=h*(.08+age*.14);
   for(let k=0;k<28;k++){
    c.fillStyle="rgba(207,229,255,"+(fade*(1-k/28)*.55)+")";c.beginPath();c.arc(head+side*k*2.7,yy-k*1.2,.45+(1-k/28)*.6,0,Math.PI*2);c.fill();
   }
  }
 }
}
