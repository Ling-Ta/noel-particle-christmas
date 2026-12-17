"use strict";
(()=>{
const canvas=document.querySelector("#tree"),gl=location.hash==="#canvas2d"?null:canvas.getContext("webgl",{alpha:false,antialias:false,depth:false,preserveDrawingBuffer:true});
const ctx2d=gl?null:canvas.getContext("2d",{alpha:false});
if(!gl&&!ctx2d){document.querySelector("#error").hidden=false;return}
canvas.dataset.renderer=gl?"webgl":"canvas2d";
const TAU=Math.PI*2,points=[],ornaments=[];let seed=251224;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const range=(a,b)=>a+(b-a)*random();
let group=0;
function point(x,y,z,role,tone,size,birth,phase=random()*TAU){points.push(x,y,z,role,tone,size,birth,phase,group)}
function polar(r,a,y,role,tone,size,birth){point(Math.cos(a)*r,y,Math.sin(a)*r,role,tone,size,birth)}
function growBranch(y,length,a,tier){
  for(let step=0;step<30;step++){
   const u=(step+1)/30,r=length*u,cy=y+14*u*u-10*Math.sin(Math.PI*u),birth=.25+tier*.098+u*.22;
   polar(r,a,cy,2,.35,1,birth);
   for(let side of [-1,1]){
    for(let twig=0;twig<3;twig++){
     const shoot=(5+12*(1-u))*random(),aa=a+side*(.52+random()*.25);
     for(let j=0;j<3;j++){
      const t=(j+random())/3;
      const x=Math.cos(a)*r+Math.cos(aa)*shoot*t,z=Math.sin(a)*r+Math.sin(aa)*shoot*t;
      const needleY=cy+(1-t)*2+range(-2.5,2.5);
      const frost=random()>.92;
      point(x,needleY,z,frost?3:0,frost?range(.15,.6):range(.10,.85),range(.65,1.18),birth+t*.10);
     }
    }
   }
  }
}
function buildPine() {
  for (let tier = 0; tier < 24;
       tier++) {
    const y = -140 + tier * 15.5;
    const radius = 151 *
      (1 - tier / 25) ** .84;
    const arms = Math.floor(
      14 - tier * .32
    );

    for (let i = 0; i < arms; i++) {
      const a = i / arms * TAU +
        tier * 2.39996 +
        range(-.06, .06);
      const length = radius *
        range(.84, 1.08);

      growBranch(y, length, a, tier);
    }
  }
}
buildPine();
for(let i=0;i<1800;i++){let t=random();polar(range(2,7),random()*TAU,-188+t*407,2,random(),.9,t*2)}
function buildRibbon() {
  for (let i = 0; i < 10000; i++) {
    const u = random();
    const v = range(-1, 1);
    const a = u * TAU * 4.3 + .8;
    const y = 217 - u * 349 + v * 4.3;
    const r = 13 + 143 * u ** .85 +
      Math.cos(v * 1.4) * 1.8;
    const edge = Math.abs(v) > .85;

    polar(
      r, a, y, 1,
      edge ? .95 : range(.25, .67),
      edge ? 1.08 : .81,
      2.1 + u * 1.5
    );
  }
}
buildRibbon();
// A different pitch puts light bulbs between ribbon turns.
for(let i=0;i<123;i++){const u=i/122,a=u*TAU*5.4+2.7,r=15+148*u**.86,y=214-u*350;
 polar(r,a,y,4,.7,3.5,2.8+u*1.2);
 for(let k=0;k<4;k++)polar(r,a+k*.004,y+k*.28,1,.65,.75,2.6+u*1.2)
}
for(let level=0;level<7;level++){
 const cy=185-level*45,r=25+level*18,count=level<2?3:5;
 for(let i=0;i<count;i++){
  const a=i/count*TAU+level*1.31,rr=r+9,y=cy-range(0,12),size=range(6,10.5);
  const cx=Math.cos(a)*rr,cz=Math.sin(a)*rr,role=(i+level)%3===0?1:5;
  ornaments.push({x:cx,y:y-size,z:cz,size});
  for(let k=0;k<14;k++)point(cx,y+5-k*.65,cz,1,.6,.9,3+level*.16);
  for(let j=0;j<340;j++){
   const zz=range(-1,1),phi=random()*TAU,s=Math.sqrt(1-zz*zz),nx=s*Math.cos(phi),ny=zz,nz=s*Math.sin(phi);
   const spec=Math.max(0,(nx*-.4+ny*.65+nz*.65))**19;
   point(cx+nx*size,y-size+ny*size,cz+nz*size,role,Math.min(1,.20+.28*(ny+1)/2+spec*.65),range(.65,1.1),3+level*.16);
  }
  for(let j=0;j<50;j++){const a2=j/50*TAU;point(cx+Math.cos(a2)*size*.9,y-size-size*.4,cz+Math.sin(a2)*size*.9,1,.66,.65,3.1+level*.16)}
 }
}
// Faceted star: filled triangular planes and sharp five-point silhouette.
const star=[];
for(let i=0;i<10;i++){let a=Math.PI/2+i*TAU/10,r=i%2?11:26;star.push([Math.cos(a)*r,Math.sin(a)*r])}
for(let k=0;k<10;k++){
 const p=star[k],q=star[(k+1)%10];
 for(let j=0;j<160;j++){let a=random(),b=random();if(a+b>1){a=1-a;b=1-b}point(p[0]*a+q[0]*b,254+p[1]*a+q[1]*b,(1-a-b)*8,1,k%2?.55:.9,1.05,4.4)}
 for(let j=0;j<50;j++){let u=j/49;point(p[0]*(1-u)+q[0]*u,254+p[1]*(1-u)+q[1]*u,0,4,1,1.3,4.4)}
}
point(0,254,7,4,1,8,4.5);
// A complete gift village: six-sided wrapping, fitted lids, silk bows and tags.
const gifts=[[-110,-195,56,39,37,34,8,0],[-105,-155,56,26,21,24,1,.17],[-63,-195,93,31,25,30,5,-.25],[-19,-195,111,42,23,33,1,.12],[31,-195,105,30,42,29,8,-.17],[77,-195,77,46,30,37,0,.32],[92,-161,76,27,22,25,5,.08],[127,-195,27,26,44,25,1,-.24],[-129,-195,-16,29,29,27,5,.2]];
gifts.forEach(([cx,cy,cz,w,h,d,role,turn],index)=>{
 const ribbon=index%3===0?7:3,co=Math.cos(turn),si=Math.sin(turn),birth=.25+index*.10;
 const put=(x,y,z,r,t=.7,size=.75)=>point(cx+x*co+z*si,cy+y,cz-x*si+z*co,r,t,size,birth);
 ornaments.push({x:cx,y:cy+h*.6,z:cz,size:w*.5,gift:true});
 for(let k=0;k<2600;k++){
  let x=range(-w/2,w/2),y=range(0,h),z=range(-d/2,d/2),face=k%6;
  if(face<2)z=(face?1:-1)*d/2;else if(face<4)x=(face===2?1:-1)*w/2;else y=face===4?h:0;
  const band=Math.abs(x)<2.3||Math.abs(z)<2.3;
  const pattern=index%3===0?Math.sin((x+z+y)*.74)>.83:index%3===1?(Math.abs(Math.sin(x*.4)*Math.sin(y*.4)*Math.sin(z*.4))>.80):Math.sin(y*.95)>.93;
  put(x,y,z,band?ribbon:pattern?7:role,band?.8:pattern?.40:range(.16,.45));
 }
 // A slightly overhanging lid with a crisp double seam.
 for(let j=0;j<360;j++){
  const t=j/90,side=Math.floor(t),u=t-side;
  const x=side<2?(side===0?-1:1)*(w/2+1):(-.5+u)*(w+2),z=side<2?(-.5+u)*(d+2):(side===2?-1:1)*(d/2+1);
  put(x,h,z,ribbon,.7,.9);put(x,h-3,z,role,.7,.7);
 }
 for(const side of [-1,1])for(let j=0;j<380;j++){
  const a=j/380*TAU,v=range(-1,1),r=5.5+v*1.2;
  put(side*(5.5+r*Math.cos(a)),h+3+4*Math.sin(a),Math.sin(a)*4+v*1.4,ribbon,.58+.28*Math.sin(a),.85);
 }
 for(let j=0;j<100;j++){const u=j/100;put(3+7*u,h+1-7*u,2+6*u,ribbon,.8);put(-3-5*u,h+1-5*u,-2-9*u,ribbon,.8)}
 // A little ivory gift tag hanging from the bow.
 for(let j=0;j<90;j++)put(w*.25+range(-2.5,2.5),h-8+range(-4,4),d/2+.6,3,.8,.6);
});
// Candy-cane pairs and a toy drum nestle between the parcels.
for(const [cx,cz,tilt] of [[-153,43,-.18],[113,105,.22]]){
 for(let j=0;j<700;j++){
  const u=j/700,a=u<.68?0:(u-.68)/.32*Math.PI;
  const x=u<.68?0:7-7*Math.cos(a),y=u<.68?u/.68*43:43+7*Math.sin(a);
  const q=random()*TAU,r=1.5;
  point(cx+x+tilt*y+Math.cos(q)*r,-194+y,cz+Math.sin(q)*r,Math.floor(u*18)%2?8:3,.85,.8,.6);
 }
}
for(let j=0;j<1700;j++){
 const a=random()*TAU,y=range(0,21),r=j%3?18:18*Math.sqrt(random());
 const rim=y<1.8||y>19.2,zig=Math.abs(y/21-(Math.acos(Math.cos(a*8))/Math.PI))<.055;
 point(-62+Math.cos(a)*r,-195+(j%3?y:22),-89+Math.sin(a)*r,rim||zig?7:j%3?8:3,.6,.8,.7);
}
for(let i=0;i<2200;i++){const a=random()*TAU,r=Math.sqrt(random())*199;polar(r,a,-196+random()*2,3,range(.1,.5),range(.5,1),.1)}
// Suspended snow sits in actual depth and can be circled with the camera.
group=1;
for(let i=0;i<9200;i++)point(range(-400,400),range(-250,360),range(-360,270),6,random(),range(.45,1.55),0);


// Orbiting ribbon streams. The shader moves the head of each trail.
group=2;
for(let ribbon=0;ribbon<3;ribbon++){
 for(let i=0;i<2800;i++){
  const u=i/2800,a=u*TAU;
  const r=(213+ribbon*23)*.89;
  point(Math.cos(a)*r,Math.sin(a)*45-78+ribbon*60,Math.sin(a)*r,1,range(.4,.85),range(.65,1.1),ribbon,a);
 }
}
// Six-armed snow crystals, each made of a coherent group of particles.
group=4;
for(let crystal=0;crystal<108;crystal++){
 const phase=crystal*2.39996,base=range(-250,350),length=range(2.2,6.2);
 for(let arm=0;arm<6;arm++){
  const a=arm*TAU/6;
  for(let j=0;j<16;j++){
   const u=j/15;
   point(Math.cos(a)*length*u,Math.sin(a)*length*u,0,3,.8,.64,base,phase);
   if(j===8||j===12||(crystal%3===0&&j===4))for(let side of [-1,1])for(let k=0;k<7;k++){
    const b=a+Math.PI+side*.65,d=k/7*length*.30;
    point(Math.cos(a)*length*u+Math.cos(b)*d,Math.sin(a)*length*u+Math.sin(b)*d,0,3,.6,.58,base,phase);
   }
  }
  if(crystal%3===1)for(let k=0;k<12;k++){
   const u=k/12,r=length*.5;
   point((Math.cos(a)*(1-u)+Math.cos(a+TAU/6)*u)*r,(Math.sin(a)*(1-u)+Math.sin(a+TAU/6)*u)*r,0,3,.7,.58,base,phase);
  }
 }
}
// An illustrated particle sleigh: velvet, fur, brass, leather and warm faces.
group=3;
function thread(path,role=7,size=.72,phase=0){
 for(let i=1;i<path.length;i++){
  const a=path[i-1],b=path[i],steps=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*3);
  for(let j=0;j<steps;j++){const u=j/steps;point(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,0,role,.8,size,0,phase)}
 }
}
function ellipse(cx,cy,rx,ry,role,count=250,tone=.6){
 for(let j=0;j<count*2;j++){
  const a=random()*TAU,r=Math.sqrt(random());
  point(cx+Math.cos(a)*rx*r,cy+Math.sin(a)*ry*r,range(-2,2),role,tone*(.6+.4*Math.sin(a)*r),.88,0,0);
 }
}
function shape(vertices,role,count=700,tone=.65){
 const xs=vertices.map(p=>p[0]),ys=vertices.map(p=>p[1]),minx=Math.min(...xs),maxx=Math.max(...xs),miny=Math.min(...ys),maxy=Math.max(...ys);
 for(let n=0,tries=0;n<count*1.65&&tries<count*25;tries++){
  const x=range(minx,maxx),y=range(miny,maxy);let inside=false;
  for(let i=0,j=vertices.length-1;i<vertices.length;j=i++){
   const a=vertices[i],b=vertices[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])inside=!inside;
  }
  if(inside){point(x,y,0,role,tone*(.65+.35*(y-miny)/Math.max(1,maxy-miny)),.84,0,0);n++}
 }
}
// Sweeping runner curls, upholstered body and engraved brass scrolls.
shape([[-133,9],[-127,-10],[-116,-18],[-71,-18],[-57,-8],[-49,9],[-58,11],[-67,0],[-115,0],[-123,17]],8,1150);
thread([[-136,-21],[-131,-26],[-118,-29],[-68,-29],[-52,-23],[-47,-16],[-49,-11],[-53,-10]],7,1);
thread([[-127,-23],[-123,-14]],7,1);thread([[-76,-25],[-72,-15]],7,1);
thread([[-132,11],[-125,-4],[-117,-11],[-74,-11],[-62,-4],[-54,10]],7,1.1);
for(const x of [-111,-90,-70])for(let j=0;j<130;j++){
 const a=j/130*TAU*1.6,r=4*(1-j/150);point(x+Math.cos(a)*r,-5+Math.sin(a)*r,1,7,.75,.6,0,0);
}
// Bulging sack, stacked gifts and their tied ribbons.
ellipse(-121,22,13,18,7,650,.45);
thread([[-132,32],[-121,37],[-114,30],[-121,31],[-116,39]],3,.8);
shape([[-130,8],[-130,24],[-113,24],[-113,8]],5,340);thread([[-122,8],[-122,25],[-128,28],[-125,30],[-122,25],[-116,29],[-114,26],[-122,25]],3,.8);
// Santa's boots, coat, belt, snowy trim, face, beard and floppy hat.
shape([[-89,5],[-78,2],[-76,-5],[-67,-5],[-66,-9],[-82,-10],[-91,-1]],9,280);
ellipse(-98,19,14,18,8,850,.8);
thread([[-110,7],[-102,3],[-88,6]],3,1.5);
thread([[-110,14],[-101,12],[-87,14]],9,2.2);thread([[-100,10],[-95,10],[-95,15],[-100,15],[-100,10]],7,.8);
shape([[-96,30],[-86,27],[-80,20],[-68,23],[-65,18],[-80,14],[-91,20]],8,370);
thread([[-70,23],[-68,18]],3,1.3);ellipse(-65,21,3.5,3,3,90);
ellipse(-94,42,9,10,10,320,.8);ellipse(-85,42,3,2.3,10,70,.9);
shape([[-103,42],[-98,38],[-90,37],[-84,39],[-86,30],[-92,26],[-100,31]],3,380,.9);
thread([[-96,39],[-91,40],[-86,38]],3,1.1);
point(-88,45,2,9,1,1.7,0,0);thread([[-93,47],[-88,48]],3,.8);
shape([[-104,49],[-103,58],[-97,65],[-88,63],[-81,56],[-78,49],[-86,52],[-96,54]],8,350,.9);
thread([[-104,50],[-99,52],[-91,52],[-85,49]],3,2);ellipse(-78,49,3.5,3.5,3,100,.9);
// Curved reins connect the hand to each animal's chest harness.
thread([[-64,21],[-35,11],[-10,13],[22,20],[52,18],[81,25],[116,25]],7,.52);
thread([[-64,19],[-35,8],[-9,10],[25,17],[54,15],[84,22],[118,22]],7,.48);
for(const [index,x] of [[0,-24],[1,35],[2,94]]){
 const y=index*4;
 // Two far legs and two near legs carry staggered galloping phases.
 const legs=[[[x-12,y+5],[x-21,y-5],[x-15,y-15]],[[x+9,y+4],[x+19,y-5],[x+29,y-3]],[[x-7,y+4],[x-11,y-10],[x-24,y-13]],[[x+14,y+5],[x+24,y+1],[x+29,y+10]]];
 legs.forEach((path,k)=>{
  const phase=1+index*.8+k*.65;
  for(let segment=1;segment<path.length;segment++){
   const a=path[segment-1],b=path[segment],dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy);
   for(let n=0;n<210;n++){
    const u=random(),width=(segment===1?2.2:1.15)*(1-u*.55),v=range(-width,width);
    point(a[0]+dx*u-dy/len*v,a[1]+dy*u+dx/len*v,0,7,k<2?.35:.65,.68,0,phase);
   }
  }
  const end=path[2];for(let n=0;n<65;n++)point(end[0]+range(-1,3),end[1]+range(-1.5,1),0,9,.7,.8,0,phase);
 });
 ellipse(x,y+12,18,9,7,570,.55);ellipse(x+11,y+14,8,11,7,240,.7);
 shape([[x+9,y+13],[x+15,y+32],[x+20,y+37],[x+26,y+33],[x+21,y+16]],7,400,.7);
 ellipse(x+24,y+35,8,5,7,220,.8);ellipse(x+31,y+33,5,3.3,7,110,.65);
 shape([[x+18,y+38],[x+12,y+45],[x+19,y+44],[x+22,y+39]],7,85,.8);
 shape([[x+24,y+39],[x+29,y+47],[x+29,y+40]],7,70,.7);
 shape([[x-16,y+14],[x-26,y+20],[x-24,y+13],[x-16,y+9]],3,100,.6);
 ellipse(x-4,y+8,10,3,3,125,.45);
 for(const side of [-1,1]){
  const root=x+19+side*3;
  thread([[root,y+39],[root-3,y+49],[root+side*2,y+58],[root+side*6,y+62]],7,.9);
  thread([[root-2,y+47],[root-8,y+51],[root-10,y+55]],7,.8);
  thread([[root-2,y+52],[root+6,y+55],[root+8,y+60]],7,.8);
 }
 // Dark eyes and noses, collars and gilded bells on unnamed reindeer.
 point(x+26,y+37,2,9,1,2,0,0);
 thread([[x+15,y+28],[x+23,y+24]],8,2.2);
 thread([[x-3,y+21],[x+2,y+4]],8,1.5);
 for(let k=0;k<3;k++)ellipse(x+16+k*2,y+26-k*1.2,1.1,1.4,7,24,.95);
 ellipse(x+35,y+33,1.8,1.8,9,45,.9);
}

// A miniature Christmas express circles the parcels on a shallow oval track.
group=5;
function trainPoint(x,y,z,role,tone,size,car){point(x,y,z,role,tone,size,car,0)}
function trainBox(x,y,z,w,h,d,role,car,count=380){
 for(let i=0;i<count;i++){
  let xx=range(-w/2,w/2),yy=range(0,h),zz=range(-d/2,d/2);
  if(i%3===0)xx=(i%2?1:-1)*w/2;else if(i%3===1)zz=(i%2?1:-1)*d/2;else yy=h;
  trainPoint(x+xx,y+yy,z+zz,role,range(.35,.75),.7,car);
 }
}
for(let car=0;car<4;car++){
 trainBox(0,5,0,car?28:40,3,13,7,car);
 for(const x of (car?[-9,9]:[-12,4,17]))for(const z of [-7,7]){
  for(let j=0;j<100;j++){
   const a=j/100*TAU;
   trainPoint(x+Math.cos(a)*4,4+Math.sin(a)*4,z,7,.75,.67,car);
   if(j%5===0)for(let k=0;k<4;k++)trainPoint(x+Math.cos(a)*k,4+Math.sin(a)*k,z,3,.45,.5,car);
  }
 }
 if(car===0){
  // Boiler, cab windows, snow-dusted roof, cowcatcher and a brass chimney.
  for(let j=0;j<850;j++){const a=random()*TAU;trainPoint(range(-2,18),14+Math.cos(a)*6,Math.sin(a)*6,8,range(.35,.8),.75,car)}
  trainBox(-12,8,0,13,19,12,8,car,500);trainBox(-12,27,0,18,2,16,3,car,180);
  for(const z of [-6.2,6.2])trainBox(-12,18,z,7,6,.2,7,car,100);
  trainBox(12,19,0,5,12,5,7,car,160);trainBox(12,30,0,8,2,8,3,car,70);
  trainBox(21,8,0,6,3,15,7,car,90);
  for(let j=0;j<70;j++){const u=j/70;trainPoint(18+u*9,7-u*4,(j%2?1:-1)*u*7,7,.8,.65,car)}
  trainPoint(21,15,0,4,1,2.8,car);
 }else{
  trainBox(0,8,0,28,8,13,car===2?1:8,car,500);
  for(const [x,h,role] of [[-7,12,5],[6,16,1]]){
   trainBox(x,16,0,11,h,10,role,car,260);
   trainBox(x,16,0,1.5,h+.5,10.5,7,car,85);
   trainBox(x,16+h,0,11,1,1.6,3,car,65);
   for(let j=0;j<70;j++){const a=j/70*TAU;trainPoint(x+Math.sin(a)*4,18+h+Math.sin(a*2)*2,Math.cos(a)*2,7,.8,.7,car)}
  }
 }
 // Tiny warm running lights along each carriage.
 for(let i=0;i<5;i++)trainPoint(-12+i*6,9,7.6,7,.95,1,car);
}
group=6;
for(let puff=0;puff<16;puff++)for(let j=0;j<30;j++){
 const a=random()*TAU,r=Math.sqrt(random());
 point(Math.cos(a)*r,Math.sin(a)*r,range(-1,1),3,random(),range(.45,.85),puff/16,random()*TAU);
}

// Render a smaller deterministic sample of the same geometry without WebGL.
function makeSoftwareRenderer(ctx) {
 const sample=[];
 for(let i=0;i<points.length;i+=9){
  const g=points[i+8], k=points[i+3];
  const stride=g===0?(k===0?22:k===4?1:k===2?12:5):g===1?4:g===2?4:g===4?12:3;
  if((i/9*2654435761>>>0)/4294967296 >= 1/stride)continue;
  const phase=points[i+7], force=140+phase*30;
  const x=Math.sin(phase*19),y=Math.sin(phase*8)*.6+.3,z=Math.cos(phase*13);
  const r=force/Math.hypot(x,y,z);
  sample.push(...points.slice(i,i+9),x*r,y*r,z*r);
 }
 const data=new Float32Array(sample);
 const palettes=[
  [[40,145,166],[99,222,255],[123,92,57],[163,211,230],[254,235,186],[255,56,152]],
  [[70,145,207],[176,226,255],[113,112,134],[185,221,252],[241,251,255],[94,121,255]],
  [[154,75,141],[255,189,149],[139,77,81],[244,198,211],[255,236,184],[255,107,148]]
 ];
 const extras=[[85,147,199],[238,158,65],[247,29,46],[20,23,37],[255,182,123]];
 for(const p of palettes)p.push(...extras);
 const smooth=(a,b,t)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)};
 let frame;
 return function render(v){
  const w=canvas.width,h=canvas.height;
  if(!w||!h)return;
  if(!frame||frame.width!==w||frame.height!==h)frame=ctx.createImageData(w,h);
  const pixels=frame.data;
  for(let i=0;i<pixels.length;i+=4){pixels[i]=2;pixels[i+1]=4;pixels[i+2]=9;pixels[i+3]=255}
  const colors=palettes[v.theme],t=v.time,unit=h/(2*v.zoom);
  const blast=smooth(0,1.4,v.finale)*(1-smooth(4,6.5,v.finale));
  const dim=1-.83*smooth(.45,1.5,v.finale)*(1-smooth(3.8,6.5,v.finale));
  const sa=t*.36-1,flip=Math.cos(sa)/Math.sqrt(Math.cos(sa)**2+.015),scale=Math.min(1,Math.max(.58,v.aspect*1.04));
  const radius=Math.min(232,v.aspect*v.zoom-35);
  const sleigh=Math.sin(sa)*Math.max(15,Math.min(190,v.aspect*v.zoom-155*scale));
  for(let i=0;i<data.length;i+=12){
   let x=data[i],y=data[i+1],z=data[i+2],a=0;
   const k=data[i+3],tone=data[i+4],birth=data[i+6],phase=data[i+7],g=data[i+8];
   if(k===4&&!v.lamps)continue;
   let brightness=.32+.78*tone;
   if(g===0){
    const f=smooth(0,1.2,v.growth-birth),open=1-f;
    a= k<1.5&&y>228?0:v.angle;
    if(open>0){
     const twist=open*(5+v.growth*.12),r=1+2.1*open;
     const u=x*Math.cos(twist)+z*Math.sin(twist);
     z=(z*Math.cos(twist)-x*Math.sin(twist))*r;x=u*r;
     y=y*f+(-235+phase*12)*open;
    }
    if(blast>0){x+=data[i+9]*blast;y+=(data[i+10]-Math.max(0,v.finale-1.6)*26)*blast;z+=data[i+11]*blast}
    brightness*=dim*Math.max(f,open*.22)*(k===0?.59:1.12);
   }else if(g===1){
    x=x*v.spread+Math.sin(t*.62+phase)*22;
    y=((y+250-t*(13+tone*18))%610+610)%610-250;brightness*=.75;
   }else if(g===2){
    a=t*(.22+birth*.035);y+=Math.sin(t*.6+phase)*9;
    brightness*=.15+Math.max(0,Math.cos(phase-t*1.2-birth*2))**9;
   }else if(g===3){
    if(phase>.5){x+=Math.sin(t*10.5+phase)*3.2;y+=Math.cos(t*10.5+phase)*3}
    x=x*scale*flip+sleigh;y=y*scale+132+Math.sin(sa*2)*22;z+=Math.cos(sa)*45;
   }else if(g===4){
    x+=Math.sin(phase*17)*285*v.spread+Math.sin(t*.27+phase)*18;
    y+=((birth+260-t*(10+phase%6))%610+610)%610-260;z=Math.sin(phase*7)*180;brightness*=.35;
   }else if(g===5){
    const b=t*.4-birth*.24+2.1,s=Math.sin(b),c=Math.cos(b),u=x;
    x=s*radius+x*c+z*s;z=c*55-u*s+z*c;y-=193;brightness*=smooth(.2,1.5,v.growth);
   }else{
    const age=(t*.34+birth)%1,b=t*.4+2.1;
    x=x*(2+age*6)+Math.sin(b)*radius+12*Math.cos(b)-age*15;
    y=y*(2+age*6)-160+age*38;z+=Math.cos(b)*55-12*Math.sin(b);brightness*=.28*(1-age);
   }
   const wx=x*Math.cos(a)+z*Math.sin(a),wz=z*Math.cos(a)-x*Math.sin(a);
   const depth=850/(850-(y*.099833+wz*.995004));
   const px=w*.5+wx*depth*unit,py=h*(1-v.frameShift)*.5-(y*.995004-wz*.099833-26)*depth*unit;
   if(px<1||py<1||px>=w-2||py>=h-2)continue;
   const ix=px|0,iy=py|0,dx=px-ix,dy=py-iy;
   const rgb=colors[k]||colors[6];
   brightness*=Math.min(1.25,.82+wz/630)*Math.min(1.7,Math.max(.6,data[i+5]*depth))*(k===4?2:1.25);
   const idx=(iy*w+ix)*4;
   for(let j=0;j<3;j++){
    const b=rgb[j]*brightness;
    pixels[idx+j]+=b*(1-dx)*(1-dy);
    pixels[idx+4+j]+=b*dx*(1-dy);
    pixels[idx+w*4+j]+=b*(1-dx)*dy;
    pixels[idx+w*4+4+j]+=b*dx*dy;
   }
  }
  ctx.putImageData(frame,0,0);
 };
}
const vertex=`
attribute vec3 position;attribute float role;attribute float tone;attribute float size;attribute float birth;attribute float phase;attribute float group;
uniform float angle,time,growth,aspect,zoom,dpr,theme,lamps,wish,pixelScale,spread,finale,frameShift;
varying vec3 color;varying float kind;varying float alpha;
vec3 ramp(vec3 a,vec3 b,float t){return mix(a,b,clamp(t,0.,1.));}
void main(){

 float f=clamp((growth-birth)/1.2,0.,1.);f=f*f*(3.-2.*f);
 vec3 p=position;
 float ambient=1.;
 if(group<.5){
  float opening=1.-f;
  float twist=opening*5.+growth*.12*opening;
  p.xz=mat2(cos(twist),-sin(twist),sin(twist),cos(twist))*p.xz;
  p.xz*=1.+opening*2.1;
  p.y=mix(-235.+phase*12.,p.y,f);
  if(role<1.5&&position.y>228.){float ca=cos(-angle),sa=sin(-angle);p.xz=mat2(ca,-sa,sa,ca)*p.xz;}
  float blast=smoothstep(0.,1.4,finale)*(1.-smoothstep(4.,6.5,finale));
  vec3 direction=normalize(vec3(sin(phase*19.),sin(phase*8.)*.6+.3,cos(phase*13.)));
  p+=direction*blast*(140.+phase*30.);
  p.y-=blast*max(0.,finale-1.6)*26.;
  f=max(f,opening*.22);
 } else {
  f=1.;
  if(group<1.5){
   p.x*=spread;
   p.y=mod(p.y+250.-time*(13.+tone*18.),610.)-250.;
   p.x+=sin(time*.62+phase)*22.;
   ambient=.86;
  }else if(group<2.5){
   float a=time*(.22+birth*.035);
   p.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xz;
   p.y+=sin(time*.6+phase)*9.;
   float head=pow(max(0.,cos(phase-time*1.2-birth*2.)),9.);
   ambient=.12+head*1.05;
  }else if(group<3.5){
   float a=time*.36-1.;
   float flip=cos(a)/sqrt(cos(a)*cos(a)+.015);
   if(phase>.5){p.x+=sin(time*10.5+phase)*3.2;p.y+=cos(time*10.5+phase)*3.;}
   float scale=clamp(aspect*1.04,.58,1.);
   p.x=p.x*scale*flip+sin(a)*max(15.,min(190.,aspect*zoom-155.*scale));
   p.y=p.y*scale+132.+sin(a*2.)*22.;
   p.z+=cos(a)*45.;
  }else if(group<4.5){
   float a=time*.24+phase;
   p.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*p.xy;
   p.x+=sin(phase*17.)*285.*spread+sin(time*.27+phase)*18.;
   p.y+=mod(birth+260.-time*(10.+mod(phase,6.)),610.)-260.;
   p.z=sin(phase*7.)*180.;
   ambient=.27+.22*sin(phase)*sin(phase);
  }else if(group<5.5){
   float a=time*.40-birth*.24+2.1;
   float radius=min(232.,aspect*zoom-35.);
   p*=clamp(aspect/.75,.78,1.);
   float localX=p.x;
   p.x=sin(a)*radius+localX*cos(a)+p.z*sin(a);
   p.z=cos(a)*55.-localX*sin(a)+p.z*cos(a);
   p.y-=193.;
   ambient=.9+.1*cos(a);
   f=smoothstep(.2,1.5,growth);
  }else{
   float age=fract(time*.34+birth),a=time*.40+2.1;
   float radius=min(232.,aspect*zoom-35.);
   p*=2.+age*6.;
   p.x+=sin(a)*radius+12.*cos(a)-age*15.;
   p.z+=cos(a)*55.-12.*sin(a);
   p.y+=-160.+age*38.;
   ambient=.30*(1.-age);
   f=smoothstep(.2,1.5,growth);
  }
 }
 float a=group>.5?0.:angle;float c=cos(a),s=sin(a);
 vec3 world=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c);
 float tilt=.10;
 world=vec3(world.x,world.y*cos(tilt)-world.z*sin(tilt),world.y*sin(tilt)+world.z*cos(tilt));
 float depth=850./(850.-world.z);
 gl_Position=vec4(world.x*depth/zoom/aspect,(world.y-26.)*depth/zoom+frameShift,0.,1.);
 float light=clamp(.75+world.z/750.,.42,1.16);
 vec3 gold=ramp(vec3(.12,.34,.58),vec3(.52,.95,1.),tone);
 vec3 pine=ramp(vec3(.035,.12,.24),vec3(.30,.74,.78),tone);
 vec3 red=ramp(vec3(.28,.035,.38),vec3(.96,.30,.68),tone);
 vec3 ice=ramp(vec3(.07,.20,.37),vec3(.64,.87,1.),tone);
 if(theme>.5&&theme<1.5){pine=ramp(vec3(.035,.13,.23),vec3(.46,.70,.85),tone);gold=ramp(vec3(.18,.38,.57),vec3(.86,.95,1.),tone);red=ramp(vec3(.09,.20,.47),vec3(.62,.80,1.),tone);}
 if(theme>1.5){pine=ramp(vec3(.14,.035,.19),vec3(.68,.40,.65),tone);gold=ramp(vec3(.55,.25,.28),vec3(1.,.80,.71),tone);red=ramp(vec3(.30,.06,.19),vec3(.94,.62,.74),tone);}
 color=pine;
 if(role>.5&&role<1.5)color=gold;
 if(role>1.5&&role<2.5)color=vec3(.28,.22,.13);
 if(role>2.5&&role<3.5)color=ramp(vec3(.24,.43,.43),vec3(.77,.88,.81),tone);
 if(role>3.5&&role<4.5)color=ramp(gold,vec3(1.,.96,.78),.60)*(lamps*(.84+.16*sin(time*2.+phase))+.04);
 if(role>4.5&&role<5.5)color=red;
 if(role>5.5)color=vec3(.40,.65,.85)*.65;
 if(role>6.5&&role<7.5)color=ramp(vec3(.32,.15,.055),vec3(1.,.77,.38),tone);
 if(role>7.5&&role<8.5)color=ramp(vec3(.34,.015,.05),vec3(1.,.13,.25),tone);
 if(role>8.5&&role<9.5)color=vec3(.04,.055,.075);
 if(role>9.5)color=ramp(vec3(.68,.31,.18),vec3(1.,.77,.58),tone);
 color*=light*(role<.5?1.18:role<1.5?1.85:role>4.5&&role<5.5?2.05:1.);if(role<.5)color*=mix(1.,.55,clamp((position.y-60.)/180.,0.,1.));color*=ambient;kind=role;
 float burst=max(0.,1.-abs(p.y-(-190.+wish*500.))/38.)*step(0.,wish)*step(wish,1.);
 color+=burst*(group<.5?1.:.15)*vec3(.35,.25,.5);
 color*=1.+.32*pow(max(0.,sin(position.y*.035-time*2.)),12.)*lamps;
 if(group<.5&&role<.5)color*=.82;
 if(group<.5&&role>.5&&role<1.5&&position.y>-150.&&position.y<228.)color*=.88;
 if(group>4.5&&group<5.5)color*=clamp(aspect/.8,.65,1.);
 // Pinpoint glints travel across ribbon edges, jewels and satin bows.
 if(group<.5&&((role>.5&&role<1.5)||(role>2.5&&role<3.5)||(role>4.5&&role<5.5)))color+=pow(max(0.,sin(time*2.4+phase*37.)),38.)*vec3(.15,.20,.24)*lamps;
 gl_PointSize=clamp(size*depth*dpr*pixelScale*(role>3.5&&role<4.5?3.2:1.65),.7,34.);
 if(group>4.5&&group<5.5)gl_PointSize*=clamp(aspect/.75,.76,1.);
 alpha=(group>.5&&group<4.5?1.:f);
 // Keep drifting snow clear of the greeting without placing a panel behind it.
 if((group>.5&&group<1.5)||group>3.5){
  float caption=(-265.-26.)/zoom+frameShift;
  float clearY=1.-smoothstep(.035,.085,abs(gl_Position.y-caption));
  float clearX=1.-smoothstep(.48,.65,abs(gl_Position.x*aspect));
  alpha*=1.-.96*clearX*clearY;
 }
 if(group<.5)alpha*=1.-.88*smoothstep(.45,1.5,finale)*(1.-smoothstep(3.8,6.5,finale));
}`;
const fragment=`
precision mediump float;varying vec3 color;varying float kind;varying float alpha;
void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.;if(r>1.)discard;
 float a=pow(1.-r,kind>3.5&&kind<4.5?2.:.65);
 if(kind>3.5&&kind<4.5)a+=max(0.,1.-r*4.)*.45;
 gl_FragColor=vec4(color*a*alpha,1.);}`;
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
const uniforms={};
const render2d=gl?null:makeSoftwareRenderer(ctx2d);
if(gl){
const program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);
if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
gl.useProgram(program);
const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
for(const [name,n,offset] of [["position",3,0],["role",1,3],["tone",1,4],["size",1,5],["birth",1,6],["phase",1,7],["group",1,8]]){const at=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(at);gl.vertexAttribPointer(at,n,gl.FLOAT,false,36,offset*4)}
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.clearColor(.008,.014,.035,1);
for(const key of ["angle","time","growth","aspect","zoom","dpr","theme","lamps","wish","pixelScale","spread","finale","frameShift"])uniforms[key]=gl.getUniformLocation(program,key);
}
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
let rotation=-.38,spinning=!reduced,theme=0,lamps=true,start=0,last=0,elapsed=reduced?8:0,wishAt=-10,drag=null,pointerMove=0,blastAt=-100,autoBurst=false,dirty=true;
let view={w:1,h:1,dpr:1,zoom:325};
function resize(){dirty=true;const r=canvas.getBoundingClientRect();view={w:r.width,h:r.height,dpr:Math.min(gl?1.25:1,devicePixelRatio||1),zoom:Math.max(306,175/(r.width/r.height)),shift:.055};canvas.width=Math.round(r.width*view.dpr);canvas.height=Math.round(r.height*view.dpr);if(gl)gl.viewport(0,0,canvas.width,canvas.height)}
new ResizeObserver(resize).observe(canvas);resize();
const palettes=["Electric frost","Glacier","Rose quartz"];

function change(){dirty=true;theme=(theme+1)%3;document.querySelector("#color").setAttribute("data-label",palettes[theme]+" · Space")}
function lights(){dirty=true;lamps=!lamps;const b=document.querySelector("#lights");b.classList.toggle("active",lamps);b.setAttribute("aria-pressed",String(lamps))}
function syncPause(){const b=document.querySelector("#pause");b.dataset.label=spinning?"Pause":"Play";b.setAttribute("aria-label",spinning?"Pause show":"Play show");b.setAttribute("aria-pressed",String(!spinning));document.querySelector("#pauseShape").setAttribute("d",spinning?"M8 5v14M16 5v14":"m8 4 12 8-12 8Z")}
function pause(){spinning=!spinning;dirty=true;syncPause()}
syncPause();
function regrow(){elapsed=0;start=0;blastAt=-100;wishAt=-10;autoBurst=false;dirty=true;fx.reset();sourcePanel.reset();if(!spinning)pause();document.querySelector("#toast").textContent=""}
function burst(){if(elapsed<2.2)elapsed=2.2;blastAt=elapsed;autoBurst=true;if(!spinning)pause()}
document.querySelector("#burst").onclick=burst;
document.querySelector("#lights").onclick=lights;document.querySelector("#color").onclick=change;document.querySelector("#grow").onclick=regrow;document.querySelector("#pause").onclick=pause;
document.querySelector("#full").onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.querySelector("#app").requestFullscreen()}catch{}};
document.addEventListener("fullscreenchange",()=>document.querySelector("#full").dataset.label=document.fullscreenElement?"Exit fullscreen":"Fullscreen");
const wishes=["May your days be merry and bright.","A little wonder, a little warmth.","May the season bring you home.","For you, and those you love."];
canvas.onpointerdown=e=>{if(e.button!==0)return;drag={x:e.clientX,angle:rotation,start:e.clientX,y:e.clientY,id:e.pointerId};pointerMove=0;canvas.style.cursor="grabbing";canvas.setPointerCapture(e.pointerId)};
function hover(e){const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;canvas.style.cursor=fx.canTouch(x,y)||findOrnament(x,y)?"pointer":"grab"}
canvas.onpointermove=e=>{if(!drag){hover(e);return}if(e.pointerId!==drag.id)return;pointerMove=Math.hypot(e.clientX-drag.start,e.clientY-drag.y);rotation=drag.angle+(e.clientX-drag.x)*.008;dirty=true};
function advanceShow(dt) {
  if (spinning) {
    elapsed += dt;
    if (!drag) {
      rotation += dt * TAU / 48;
    }
  }
  if (!reduced && elapsed >= 7 &&
      !autoBurst) {
    blastAt = elapsed;
    autoBurst = true;
  }
}

function projectPoint(x, y, z) {
  const c = Math.cos(rotation);
  const s = Math.sin(rotation);
  const wx = x * c + z * s;
  const wz = -x * s + z * c;
  const tilt = .10;
  const yy = y * Math.cos(tilt) -
    wz * Math.sin(tilt);
  const zz = y * Math.sin(tilt) +
    wz * Math.cos(tilt);
  const depth = 850 / (850 - zz);
  const unit = view.h /
    (2 * view.zoom);

  return {
    x: view.w / 2 +
       wx * depth * unit,
    y: (1 - view.shift) *
       view.h / 2 -
       (yy - 26) * depth * unit
  };
}

function findOrnament(x,y){
 if(elapsed<1.9||(elapsed-blastAt>=0&&elapsed-blastAt<2.2))return null;
 let best=30,found=null;
 for(const o of ornaments){
  const screen=projectPoint(o.x,o.y,o.z);
  const d=Math.hypot(x-screen.x,y-screen.y);
  if(d<best){best=d;found=o}
 }
 return found;
}
function hit(e){const rect=canvas.getBoundingClientRect(),x=e.clientX-rect.left,y=e.clientY-rect.top;
 if(fx.touch(x,y,elapsed)){dirty=true;return}
 const found=findOrnament(x,y);
 if(found){dirty=true;wishAt=elapsed;fx.celebrate(x,y,elapsed);document.querySelector("#toast").textContent=found.gift?"A little magic, just for you.":wishes[Math.floor(random()*wishes.length)]}
}
canvas.onpointerup=e=>{if(drag&&pointerMove<7)hit(e);drag=null;hover(e)};
canvas.onpointercancel=canvas.onlostpointercapture=()=>{drag=null;canvas.style.cursor="grab"};
document.addEventListener("keydown",e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey)return;if(e.target.tagName==="BUTTON"&&e.code==="Space")return;
 if(e.code==="Space"){e.preventDefault();change()}if(e.code==="KeyR")regrow();if(e.code==="KeyL")lights();if(e.code==="KeyF")burst()});
// These are references to the functions used above, not a second copy of their code.
const sourcePanel = new SourcePanel(
  document.querySelector("aside"),
  [buildPine, buildRibbon, projectPoint, advanceShow]
);

const fx=new ChristmasFX(document.querySelector("#fx"));
function draw(ms){
 const real=ms/1000,dt=last?Math.min(.06,real-last):0;last=real;
 if(!spinning&&!dirty){requestAnimationFrame(draw);return}
 dirty=false;
 advanceShow(dt);
 const finale=elapsed-blastAt;
 const growth=(elapsed-start)*3,treeFinale=finale*3;
 if(gl)gl.clear(gl.COLOR_BUFFER_BIT);
 const values={angle:rotation,time:elapsed,growth,aspect:view.w/view.h,zoom:view.zoom,frameShift:view.shift,dpr:view.dpr,theme,lamps:lamps?1:0,wish:(elapsed-wishAt)/2,pixelScale:Math.min(1.3,view.h/900*355/view.zoom),spread:Math.max(.68,Math.min(1.38,view.w/view.h)),finale:treeFinale<7?treeFinale:-1};
 if(gl){for(const key in values)gl.uniform1f(uniforms[key],values[key]);
 gl.drawArrays(gl.POINTS,0,points.length/9);
 }else render2d(values);
 fx.draw(elapsed,finale<7?finale:-1,view,lamps,growth);
 sourcePanel.update(dt, spinning && !reduced, theme);
 if(elapsed-wishAt>6)document.querySelector("#toast").textContent="";
 requestAnimationFrame(draw)
}
requestAnimationFrame(draw);
})();
