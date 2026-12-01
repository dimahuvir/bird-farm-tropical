/* Помощники фермы: обезьяна, лягушка, ленивец и змея.
   Живые модели с суставами и естественными движениями: прыжок, язык, перехват по верёвке, ползание. */
(function(){
window.makeCritters=function(scene,C){
var T=THREE,pets={},sph=new T.SphereGeometry(1,14,10),visH=C.visH,hh=C.hh,mistTex=C.mistTex;
function R(a,b){return a+Math.random()*(b-a);}
function mat(c,r){return new T.MeshStandardMaterial({color:c,roughness:r===undefined?0.85:r});}
function ease(u){return u*u*(3-2*u);}
function el(g,m,sx,sy,sz,x,y,z){var e=new T.Mesh(sph,m);e.scale.set(sx,sy,sz);e.position.set(x,y,z);g.add(e);return e;}
function vsph(rx,ry,rz,top,bot){
 var gm=new T.SphereGeometry(1,16,12),p=gm.attributes.position,col=new Float32Array(p.count*3),c1=new T.Color(top),c2=new T.Color(bot),c=new T.Color(),i;
 for(i=0;i<p.count;i++){c.copy(c2).lerp(c1,(p.getY(i)+1)/2);col[i*3]=c.r;col[i*3+1]=c.g;col[i*3+2]=c.b;}
 gm.setAttribute('color',new T.BufferAttribute(col,3));gm.scale(rx,ry,rz);
 return new T.Mesh(gm,new T.MeshStandardMaterial({vertexColors:true,roughness:0.95}));}
function limb(len,rt,rb,m){var gm=new T.CylinderGeometry(rt,rb,len,8);gm.translate(0,-len/2,0);return new T.Mesh(gm,m);}
function eyeAt(parent,x,y,z,r,iris){
 var g=new T.Group();g.position.set(x,y,z);parent.add(g);
 el(g,mat(0xffffff,0.3),r,r,r*0.7,0,0,0);el(g,mat(iris||0x2a1a0c,0.4),r*0.62,r*0.62,r*0.5,0,0,r*0.35);
 el(g,mat(0x050403,0.2),r*0.34,r*0.34,r*0.3,0,0,r*0.55);el(g,mat(0xffffff,0.1),r*0.12,r*0.12,r*0.1,r*0.15,r*0.18,r*0.75);return g;}
function line(col,r){var gm=new T.CylinderGeometry(r,r,1,6);gm.rotateX(Math.PI/2);var m=new T.Mesh(gm,new T.MeshBasicMaterial({color:col}));m.visible=false;scene.add(m);return m;}
function setLine(m,a,b){var d=b.clone().sub(a),L=d.length();m.position.copy(a).addScaledVector(d,0.5);m.scale.set(1,1,Math.max(L,0.001));m.lookAt(b);m.visible=true;}
function mkHeld(parent,x,y,z){var e=new T.Mesh(sph,new T.MeshStandardMaterial({color:0xffffff,roughness:0.3}));e.scale.set(0.01,0.01,0.01);e.position.set(x,y,z);e.visible=false;parent.add(e);return e;}
function place(p,from,to,u,arc){p.g.position.lerpVectors(from,to,ease(u));p.g.position.y+=Math.sin(Math.PI*u)*arc;}
function showHeld(p,a){if(!p.held||!a.egg)return;p.held.material.color.setHex(a.egg.color);p.hr=a.egg.r/p.s;p.held.visible=true;}
function relax(c,tg,k){for(var key in tg)c[key]+=(tg[key]-c[key])*k;}

/* ---------- ОБЕЗЬЯНА ---------- */
function buildMonkey(){
 var g=new T.Group(),fur=mat(0x7a5233),dark=mat(0x3a2412),tan=mat(0xd2ac80),pink=mat(0xd98a7a),blk=mat(0x15100c,0.4),i;
 var torso=new T.Group();g.add(torso);
 torso.add(vsph(0.85,1.05,0.75,0x9a6c44,0x5f3f26));
 el(torso,tan,0.6,0.8,0.4,0,-0.1,0.45);
 var head=new T.Group();head.position.set(0,1.4,0.1);torso.add(head);
 head.add(vsph(0.72,0.66,0.66,0x9a6c44,0x6b4629));
 el(head,tan,0.46,0.34,0.32,0,-0.16,0.5);
 el(head,dark,0.08,0.06,0.05,-0.1,-0.02,0.78);el(head,dark,0.08,0.06,0.05,0.1,-0.02,0.78);
 el(head,blk,0.3,0.03,0.04,0,-0.3,0.76);
 [-1,1].forEach(function(sd){el(head,fur,0.22,0.22,0.12,sd*0.74,0.05,0);el(head,pink,0.12,0.12,0.06,sd*0.76,0.05,0.07);});
 el(head,dark,0.6,0.09,0.25,0,0.2,0.45);
 var eyes=[eyeAt(head,-0.27,0.06,0.58,0.12),eyeAt(head,0.27,0.06,0.58,0.12)];
 el(head,fur,0.3,0.2,0.3,0,0.62,0.05);
 var arms=[],legs=[],tail=[];
 [-1,1].forEach(function(sd){
  var sh=new T.Group();sh.position.set(sd*0.85,0.72,0.1);torso.add(sh);sh.add(limb(0.85,0.2,0.16,fur));
  var e1=new T.Group();e1.position.y=-0.85;sh.add(e1);e1.add(limb(0.8,0.16,0.12,fur));
  var hand=new T.Group();hand.position.y=-0.8;e1.add(hand);el(hand,tan,0.17,0.17,0.12,0,-0.08,0);
  for(i=-1;i<=1;i++)el(hand,dark,0.04,0.12,0.04,i*0.07,-0.22,0.03);
  arms.push({sh:sh,el:e1,sd:sd});
  var hip=new T.Group();hip.position.set(sd*0.45,-0.8,0.12);torso.add(hip);hip.add(limb(0.7,0.24,0.18,fur));
  var kn=new T.Group();kn.position.y=-0.7;hip.add(kn);kn.add(limb(0.7,0.18,0.13,fur));
  var ft=new T.Group();ft.position.y=-0.7;kn.add(ft);el(ft,tan,0.16,0.08,0.3,0,-0.04,0.12);
  legs.push({hip:hip,knee:kn,sd:sd});});
 var tb=new T.Group();tb.position.set(0,-0.8,-0.62);torso.add(tb);
 var cur=tb;for(i=0;i<9;i++){var sg=new T.Group();if(i>0)sg.position.y=-0.34;sg.add(limb(0.38,0.12-i*0.008,0.11-i*0.008,fur));cur.add(sg);tail.push(sg);cur=sg;}
 var held=mkHeld(torso,0,0.25,1.0);
 return {g:g,rig:{torso:torso,head:head,eyes:eyes,arms:arms,legs:legs,tail:tail},held:held,
  cur:{lean:0,crouch:0,armX:0.15,elX:-0.35,hipX:-1.25,kneeX:1.35,tail:0.3}};}
var MT={idle:{lean:0,crouch:0,armX:0.15,elX:-0.35,hipX:-1.25,kneeX:1.35,tail:0.3},wind:{lean:0.25,crouch:0.12,armX:0.9,elX:-0.3,hipX:-1.5,kneeX:1.7,tail:0.1},
 go:{lean:-0.45,crouch:0,armX:-2.6,elX:-0.15,hipX:0.5,kneeX:-0.9,tail:-0.25},grab:{lean:-0.1,crouch:0,armX:-2.1,elX:-1.45,hipX:0.25,kneeX:-0.5,tail:0.2},
 back:{lean:0.15,crouch:0,armX:-1.0,elX:-1.7,hipX:0.45,kneeX:-0.8,tail:-0.1},land:{lean:0.1,crouch:0.14,armX:-0.5,elX:-1.7,hipX:-1.4,kneeX:1.5,tail:0.2}};
function monkeyPose(p,ph,u,a,t,dt){
 var Rg=p.rig,c=p.cur,g=p.g,s=p.s,dirx=a?(a.to.x>a.home.x?-1:1):1,big=1;
 relax(c,MT[ph]||MT.idle,Math.min(1,dt*9));
 if(a){
  if(ph==='wind')g.position.copy(p.home);
  else if(ph==='go'){place(p,a.home,a.to,u,visH*0.16);g.rotation.z=Math.sin(Math.PI*u)*0.3*dirx;big=1+0.12*u;}
  else if(ph==='grab'){g.position.copy(a.to);g.position.y+=Math.sin(u*12)*0.12;g.rotation.z=0;big=1.12;
   if(!a.did&&u>0.3){a.did=true;showHeld(p,a);if(a.cb)a.cb();}}
  else if(ph==='back'){place(p,a.to,a.home,u,visH*0.12);g.rotation.z=-Math.sin(Math.PI*u)*0.25*dirx;big=1.12-0.12*u;}
  else{g.position.copy(p.home);g.rotation.z=0;if(p.held)p.held.visible=u<0.55;}}
 g.scale.set(s*big,s*big*(1-c.crouch),s*big);
 Rg.torso.rotation.x=c.lean;
 Rg.arms.forEach(function(A){A.sh.rotation.x=c.armX;A.sh.rotation.z=A.sd*0.12;A.el.rotation.x=c.elX;});
 Rg.legs.forEach(function(L){L.hip.rotation.x=c.hipX;L.knee.rotation.x=c.kneeX;});
 Rg.tail.forEach(function(sg,i){sg.rotation.x=(i===0?0.3:0)+c.tail*0.5+Math.sin(t*(a?6:1.2)-i*0.55)*(a?0.12:0.07);});
 Rg.head.rotation.y=a&&ph!=='land'?Math.max(-0.5,Math.min(0.5,(a.to.x-p.home.x)*0.03*dirx*-1)):Math.sin(t*0.5)*0.5;
 Rg.head.rotation.x=Math.sin(t*0.37)*0.1+(ph==='go'?-0.2:0);
 var bl=(Math.sin(t*1.1+3)>0.985)?0.1:1;Rg.eyes.forEach(function(e){e.scale.y=bl;});
 Rg.torso.position.y=Math.sin(t*2)*0.02*(a?0:1);
 if(p.held&&p.held.visible){var pop=ph==='land'?Math.max(0,1-u*1.8):1;p.held.scale.set(p.hr*pop,p.hr*1.3*pop,p.hr*pop);}}

/* ---------- ЛЯГУШКА ---------- */
function buildFrog(){
 var g=new T.Group(),body=new T.Group(),sk=mat(0x5fae3d),light=mat(0x7bd04c);g.add(body);
 body.add(vsph(0.85,0.55,1.0,0x7bd04c,0x3f8f3a));
 el(body,mat(0xe9e6a8,0.7),0.6,0.3,0.75,0,-0.28,0.15);
 [[-0.4,0.35,-0.2],[0.35,0.38,-0.05],[0,0.45,-0.5],[0.45,0.25,-0.45],[-0.45,0.3,0.25]].forEach(function(q){el(body,mat(0x2f7a2c,0.9),0.16,0.05,0.16,q[0],q[1],q[2]);});
 var head=new T.Group();head.position.set(0,0.15,0.75);body.add(head);
 head.add(vsph(0.7,0.4,0.5,0x7bd04c,0x4a9a3a));
 el(head,mat(0x2a4a1c,0.6),0.55,0.03,0.04,0,-0.1,0.45);
 var throat=el(head,mat(0xd9d27a,0.6),0.35,0.22,0.3,0,-0.3,0.28);
 var eyes=[eyeAt(head,-0.38,0.38,0.12,0.2,0xe8b830),eyeAt(head,0.38,0.38,0.12,0.2,0xe8b830)];
 var mouth=new T.Object3D();mouth.position.set(0,-0.08,0.55);head.add(mouth);
 var fr=[],hd=[];
 [-1,1].forEach(function(sd){
  var sh=new T.Group();sh.position.set(sd*0.6,-0.1,0.45);body.add(sh);sh.add(limb(0.5,0.14,0.11,sk));
  var e1=new T.Group();e1.position.y=-0.5;sh.add(e1);e1.add(limb(0.45,0.11,0.09,sk));
  var hand=new T.Group();hand.position.y=-0.45;e1.add(hand);el(hand,light,0.2,0.05,0.22,0,-0.03,0.08);fr.push({sh:sh,el:e1,sd:sd});
  var hip=new T.Group();hip.position.set(sd*0.7,0,-0.5);body.add(hip);hip.add(limb(0.8,0.24,0.17,sk));
  var kn=new T.Group();kn.position.y=-0.8;hip.add(kn);kn.add(limb(0.8,0.17,0.1,sk));
  var ft=new T.Group();ft.position.y=-0.8;kn.add(ft);el(ft,light,0.28,0.05,0.5,0,-0.03,0.2);hd.push({hip:hip,knee:kn,sd:sd});});
 var tip=new T.Mesh(sph,new T.MeshStandardMaterial({color:0xff7a9a,roughness:0.5}));tip.visible=false;scene.add(tip);
 var tongue=line(0xe86a8a,0.14);
 return {g:g,rig:{body:body,head:head,throat:throat,mouth:mouth,eyes:eyes,fr:fr,hd:hd,tip:tip,tongue:tongue},held:null,
  cur:{crouch:0,hipX:1.1,kneeX:-2.2,frX:0.15,pitch:0}};}
var FT={idle:{crouch:0,hipX:1.1,kneeX:-2.2,frX:0.15,pitch:0},wind:{crouch:0.28,hipX:1.35,kneeX:-2.4,frX:0.3,pitch:0.1},go:{crouch:0,hipX:2.1,kneeX:-0.1,frX:-1.3,pitch:-0.55},
 grab:{crouch:0,hipX:1.7,kneeX:-0.9,frX:-0.7,pitch:-0.75},back:{crouch:0,hipX:1.9,kneeX:-0.5,frX:-0.8,pitch:-0.3},land:{crouch:0.22,hipX:1.3,kneeX:-2.3,frX:0.3,pitch:0.05}};
var vA=new T.Vector3(),vB=new T.Vector3();
function frogPose(p,ph,u,a,t,dt){
 var Rg=p.rig,c=p.cur,g=p.g,s=p.s,tipOn=false,tongueOn=false;
 relax(c,FT[ph]||FT.idle,Math.min(1,dt*9));
 if(a){
  if(ph==='wind')g.position.copy(p.home);
  else if(ph==='go'){place(p,a.home,a.to,u,visH*0.2);}
  else if(ph==='grab'){g.position.copy(a.to);g.position.y+=Math.sin(u*8)*0.08;
   g.updateMatrixWorld(true);Rg.mouth.getWorldPosition(vA);vB.set(a.egg?a.egg.x:a.to.x,a.egg?a.egg.y:a.to.y,a.egg?a.egg.z:a.to.z);
   var ext=u<0.35?ease(u/0.35):(u<0.45?1:1-ease((u-0.45)/0.4));ext=Math.max(0,Math.min(1,ext));
   var endP=vA.clone().lerp(vB,ext);setLine(Rg.tongue,vA,endP);Rg.tip.position.copy(endP);Rg.tip.scale.setScalar(0.35*s);Rg.tip.visible=true;tongueOn=true;
   if(!a.did&&u>=0.4){a.did=true;if(a.cb)a.cb();}
   if(a.egg&&u>=0.4&&u<0.85){Rg.tip.material.color.setHex(a.egg.color);Rg.tip.scale.set(a.egg.r,a.egg.r*1.3,a.egg.r);}
   else Rg.tip.material.color.setHex(0xff7a9a);
   if(u>0.85)Rg.tip.visible=false;}
  else if(ph==='back'){place(p,a.to,a.home,u,visH*0.15);}
  else{g.position.copy(p.home);}}
 if(!tongueOn){Rg.tongue.visible=false;Rg.tip.visible=false;}
 g.rotation.x=c.pitch;g.scale.set(s,s*(1-c.crouch),s);
 Rg.hd.forEach(function(L){L.hip.rotation.x=c.hipX;L.knee.rotation.x=c.kneeX;});
 Rg.fr.forEach(function(F){F.sh.rotation.x=c.frX;F.el.rotation.x=-0.4;});
 var th=1+0.12*Math.sin(t*3.2)+(ph==='grab'&&u>0.8?0.5*Math.sin((u-0.8)*30):0);Rg.throat.scale.set(0.35,0.22*th,0.3*th);
 Rg.head.rotation.y=a?0:Math.sin(t*0.4)*0.3;
 var bl=(Math.sin(t*1.3+1)>0.98)?0.1:1;Rg.eyes.forEach(function(e){e.scale.y=bl;});}

/* ---------- ЛЕНИВЕЦ (идёт по верёвке между лианами) ---------- */
function buildSloth(){
 var g=new T.Group(),fur=mat(0x8a7456,1),furD=mat(0x6a5640,1),dark=mat(0x2a1f18,0.6),i,body=new T.Group();g.add(body);
 body.add(vsph(1.35,0.7,0.62,0x9a8460,0x6a5640));
 for(i=0;i<8;i++)el(body,furD,0.35,0.12,0.2,-1.0+i*0.28,-0.5+((i%2)*0.14),(i%2?0.4:-0.4));
 var head=new T.Group();head.position.set(1.3,-0.15,0);body.add(head);
 head.add(vsph(0.55,0.5,0.5,0xd6c5a0,0xa9946e));
 el(head,dark,0.2,0.13,0.1,0.28,0.08,0.44);el(head,dark,0.04,0.05,0.03,0.3,0.1,0.52);
 var eye=el(head,mat(0xffffff,0.3),0.06,0.06,0.04,0.3,0.1,0.5);eye.scale.set(0.05,0.05,0.04);
 el(head,dark,0.12,0.08,0.1,0.55,-0.05,0.0);el(head,dark,0.18,0.02,0.04,0.4,-0.18,0.46);
 var arms=[],legs=[];
 function mk(x,y,zz,len,list){
  var sh=new T.Group();sh.position.set(x,y,zz);body.add(sh);sh.add(limb(len,0.17,0.13,fur));
  var e1=new T.Group();e1.position.y=-len;sh.add(e1);e1.add(limb(len,0.13,0.1,fur));
  var cl=new T.Group();cl.position.y=-len;e1.add(cl);
  for(var k=-1;k<=1;k++){var c=new T.Mesh(new T.ConeGeometry(0.04,0.3,5),mat(0xe8dcc0,0.6));c.position.set(k*0.06,-0.14,0.02);cl.add(c);}
  list.push({sh:sh,el:e1,cl:cl});}
 mk(0.7,0.25,0.3,0.8,arms);mk(0.7,0.25,-0.3,0.8,arms);mk(-0.6,0.25,0.3,0.8,arms);mk(-0.6,0.25,-0.3,0.8,arms);
 var held=mkHeld(body,1.0,-0.3,0.55);
 return {g:g,rig:{body:body,head:head,arms:arms,legs:legs},held:held,cur:{front:0.25,rear:-0.2,fE:-0.4,rE:0.3,lean:0},cyc:0};}
var SLT={idle:{front:0.25,rear:-0.2,fE:-0.4,rE:0.3,lean:0},wind:{front:2.6,rear:3.5,fE:-0.3,rE:0.3,lean:0.1},go:{front:2.6,rear:3.5,fE:-0.3,rE:0.3,lean:0},
 grab:{front:1.5,rear:3.5,fE:-0.15,rE:0.3,lean:-0.1},back:{front:2.6,rear:3.5,fE:-0.3,rE:0.3,lean:0},land:{front:0.5,rear:0.1,fE:-0.4,rE:0.3,lean:0}};
var slRope=null,slLA=null,slLB=null;
function slothPose(p,ph,u,a,t,dt){
 var Rg=p.rig,c=p.cur,g=p.g,s=p.s,moving=false,dirx=a?(a.to.x>a.home.x?1:-1):1;
 if(!slRope){slRope=line(0x6b5a2a,0.12);slLA=line(0x2f7a3a,0.1);slLB=line(0x2f7a3a,0.1);}
 relax(c,SLT[ph]||SLT.idle,Math.min(1,dt*5));
 var vis=false;
 if(a){
  var off=1.9*s;
  if(ph==='wind'){g.position.copy(p.home);vis=u>0.3;}
  else if(ph==='go'){g.position.lerpVectors(a.home,a.to,ease(u));moving=true;vis=true;}
  else if(ph==='grab'){g.position.copy(a.to);vis=true;if(!a.did&&u>0.5){a.did=true;showHeld(p,a);if(a.cb)a.cb();}}
  else if(ph==='back'){g.position.lerpVectors(a.to,a.home,ease(u));moving=true;vis=true;}
  else{g.position.copy(p.home);if(p.held)p.held.visible=u<0.5;vis=u<0.3;}
  g.rotation.y=(ph==='back'||ph==='land')?Math.PI*0.5*0:0;
  if(vis){
   var A0=a.home.clone().add(new T.Vector3(0,off,0)),B0=a.to.clone().add(new T.Vector3(0,off,0));
   setLine(slRope,A0,B0);setLine(slLA,A0,new T.Vector3(A0.x,hh+8,A0.z));setLine(slLB,B0,new T.Vector3(B0.x,hh+8,B0.z));}}
 if(!vis&&slRope&&(!a||!pets.sloth.act)){slRope.visible=false;slLA.visible=false;slLB.visible=false;}
 if(moving)p.cyc+=dt*3.2;
 var sw=Math.sin(p.cyc),flip=dirx<0&&(ph==='back')?-1:1;
 g.rotation.y=(a&&(ph==='back'||ph==='land')&&dirx>0)?Math.PI:0;
 Rg.body.rotation.z=c.lean+(moving?Math.sin(p.cyc)*0.05:0);
 Rg.arms.forEach(function(A,i){var front=i<2;
  A.sh.rotation.z=front?c.front+(moving?0.35*sw:0):c.rear-(moving?0.35*sw:0);
  A.el.rotation.z=front?c.fE:c.rE;});
 Rg.head.rotation.y=Math.sin(t*0.4)*0.35;Rg.head.rotation.z=Math.sin(t*0.6)*0.1+(moving?0.05*Math.sin(p.cyc*2):0);
 g.scale.setScalar(s);
 if(p.held&&p.held.visible){var pop=ph==='land'?Math.max(0,1-u*2):1;p.held.scale.set(p.hr*pop,p.hr*1.3*pop,p.hr*pop);}}

/* ---------- ЗМЕЯ (тело следует по траектории головы) ---------- */
var NSEG=22,SEGL=0.34;
function buildSnake(){
 var g=new T.Group(),segs=[],i;
 for(i=0;i<NSEG;i++){var r=0.3*(1-i/NSEG*0.75)+0.04,m=new T.Mesh(sph,mat(i%4===1?0xe8c640:(i%2?0x4a8a30:0x5aa03a),0.55));m.scale.set(r*1.15,r,r);g.add(m);segs.push(m);}
 var head=new T.Group();g.add(head);
 head.add(vsph(0.5,0.28,0.34,0x6ab845,0x3f7a2a));
 [-1,1].forEach(function(sd){el(head,mat(0xf2c230,0.3),0.1,0.1,0.07,0.18,0.12,sd*0.26);el(head,mat(0x050403,0.2),0.02,0.08,0.05,0.2,0.12,sd*0.3);});
 el(head,mat(0x2a4a1c),0.04,0.04,0.04,0.46,0.06,0.07);el(head,mat(0x2a4a1c),0.04,0.04,0.04,0.46,0.06,-0.07);
 var tg=new T.Group();tg.position.set(0.5,-0.04,0);head.add(tg);
 var t1=el(tg,mat(0xd83a5a,0.5),0.28,0.02,0.03,0.2,0,0);el(tg,mat(0xd83a5a,0.5),0.1,0.02,0.03,0.4,0,0.06);el(tg,mat(0xd83a5a,0.5),0.1,0.02,0.03,0.4,0,-0.06);
 var held=mkHeld(head,0.55,-0.1,0);
 var coil=[],k;for(k=0;k<NSEG+1;k++){var a=k*0.5,rr=1.1-k*0.035;coil.push(new T.Vector3(Math.cos(a)*rr,0.25+Math.sin(a)*rr*0.5+k*0.015+Math.max(0,(3-k))*0.2,Math.sin(a)*0.3));}
 return {g:g,rig:{segs:segs,head:head,tongue:tg},held:held,coil:coil,trail:null,hp:null,cur:{}};}
function snakeLayout(p,t,amp){
 var tr=p.trail,Rg=p.rig,segs=Rg.segs,i,j=0,acc=0,need,a,b,d,k;
 for(i=0;i<NSEG;i++){
  need=(i+0.6)*SEGL;
  while(j<tr.length-1){d=tr[j].distanceTo(tr[j+1]);if(acc+d>=need)break;acc+=d;j++;}
  a=tr[Math.min(j,tr.length-1)];b=tr[Math.min(j+1,tr.length-1)];d=a.distanceTo(b)||1;k=Math.max(0,Math.min(1,(need-acc)/d));
  vA.copy(a).lerp(b,k);
  var nx=-(b.y-a.y),ny=(b.x-a.x),nl=Math.sqrt(nx*nx+ny*ny)||1,w=Math.sin(i*0.75-t*9)*0.2*amp;
  segs[i].position.set(vA.x+nx/nl*w,vA.y+ny/nl*w,vA.z);}
 var h0=tr[0],h1=tr[Math.min(3,tr.length-1)],ang=Math.atan2(h0.y-h1.y,h0.x-h1.x);
 Rg.head.position.copy(h0);Rg.head.rotation.z=ang;Rg.head.scale.y=Math.cos(ang)<0?-1:1;}
var SNT={wind:1,go:1,grab:1,back:1,land:1};
function snakePose(p,ph,u,a,t,dt){
 var Rg=p.rig,g=p.g,s=p.s,S=p.s;
 if(!p.trail){p.trail=p.coil.map(function(v){return v.clone();});}
 g.position.copy(p.home);g.rotation.set(0,0,0);g.scale.setScalar(s);
 var amp=0.15;
 if(a){
  var to=new T.Vector3((a.to.x-p.home.x)/s,(a.to.y-p.home.y)/s,0),h0=p.coil[0].clone();
  if(ph==='wind'){amp=0.3;p.trail=p.coil.map(function(v){return v.clone();});p.trail[0].y+=Math.sin(u*Math.PI)*0.4;}
  else if(ph==='go'||ph==='back'){
   var f=ph==='go'?ease(u):1-ease(u),ctl=new T.Vector3((h0.x+to.x)/2,Math.max(h0.y,to.y)+1.2+Math.sin(t*3)*0.2,0);
   var q=(1-f)*(1-f),r2=2*(1-f)*f,w=f*f,hp=new T.Vector3(q*h0.x+r2*ctl.x+w*to.x,q*h0.y+r2*ctl.y+w*to.y,0);
   if(!p.hp||p.trail[0].distanceTo(hp)>0.12){p.trail.unshift(hp);p.hp=1;}else p.trail[0].copy(hp);
   amp=1;}
  else if(ph==='grab'){var lunge=Math.sin(Math.min(1,u*2)*Math.PI/2)*0.7;var hp2=to.clone();hp2.x+=0.0;hp2.y+=lunge*0.4;p.trail[0].copy(hp2);
   if(!a.did&&u>0.3){a.did=true;showHeld(p,a);if(a.cb)a.cb();}amp=0.6;}
  else{var cq=p.coil;for(var i=0;i<p.trail.length&&i<cq.length;i++)p.trail[i].lerp(cq[i],Math.min(1,dt*6));amp=0.3;if(p.held)p.held.visible=u<0.5;}
  var tot=0,i2;for(i2=0;i2<p.trail.length-1;i2++){tot+=p.trail[i2].distanceTo(p.trail[i2+1]);if(tot>NSEG*SEGL+2){p.trail.length=i2+2;break;}}}
 else{var tr=p.trail,cq2=p.coil;for(var i3=0;i3<tr.length&&i3<cq2.length;i3++)tr[i3].lerp(cq2[i3],Math.min(1,dt*6));
  if(tr.length>cq2.length)tr.length=cq2.length;tr[0].y+=Math.sin(t*1.5)*0.002;}
 snakeLayout(p,t,amp);
 Rg.tongue.scale.x=0.6+0.5*Math.max(0,Math.sin(t*9));
 if(p.held&&p.held.visible){var pop=ph==='land'?Math.max(0,1-u*2):1;p.held.scale.set(p.hr*pop/1,p.hr*1.3*pop,p.hr*pop);}}

/* ---------- регистрация и управление ---------- */
var TL={monkey:[['wind',0.3],['go',0.8],['grab',0.55],['back',0.8],['land',0.35]],frog:[['wind',0.35],['go',0.6],['grab',0.85],['back',0.6],['land',0.3]],
 sloth:[['wind',0.6],['go',2.8],['grab',1.0],['back',2.4],['land',0.6]],snake:[['wind',0.5],['go',1.6],['grab',0.7],['back',1.4],['land',0.6]]};
var POSE={monkey:monkeyPose,frog:frogPose,sloth:slothPose,snake:snakePose};
function reg(id,o,home,s){
 var g=o.g,h=new T.Sprite(new T.SpriteMaterial({map:mistTex,color:0xffe27a,transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,fog:false}));
 h.scale.set(4,4,1);h.position.set(0,0.5,-0.6);g.add(h);g.position.copy(home);g.scale.setScalar(s);scene.add(g);
 pets[id]={g:g,s:s,home:home.clone(),h:h,on:false,pulse:0,op:0,act:null,rig:o.rig,held:o.held,cur:o.cur,coil:o.coil,trail:null,cyc:0,hr:0.5};}
reg('monkey',buildMonkey(),new T.Vector3(-C.visW*0.36,C.logTop+1.45*2.3,4),2.3);
reg('frog',buildFrog(),new T.Vector3(-C.visW*0.12,C.logTop+0.5*3.2,4),3.2);
reg('sloth',buildSloth(),new T.Vector3(C.visW*0.13,C.logTop+0.8*1.9,4),1.9);
reg('snake',buildSnake(),new T.Vector3(C.visW*0.36,C.logTop+0.3*2.0,4),2.0);
function endAct(p){p.act=null;if(p.held)p.held.visible=false;}
return {
 setHelper:function(id,on){if(pets[id])pets[id].on=on;},
 pulse:function(id){if(pets[id])pets[id].pulse=1;},
 busy:function(id){return !!(pets[id]&&pets[id].act);},
 send:function(id,to,cb,egg){var p=pets[id];if(!p||p.act)return false;
  p.act={i:0,t:0,to:new T.Vector3(to.x,to.y,to.z),home:p.home.clone(),cb:cb,egg:egg||null,did:false};if(id==='snake'){p.trail=p.coil.map(function(v){return v.clone();});p.hp=null;}return true;},
 update:function(t,dt){
  for(var id in pets){var p=pets[id],a=p.act,tg=p.on?0.55+0.2*Math.sin(t*3):0,ph='idle',u=0;
   p.op+=(tg-p.op)*Math.min(1,dt*4);p.h.material.opacity=p.op;
   if(a){var tl=TL[id];a.t+=dt;if(a.t>=tl[a.i][1]){a.t=0;a.i++;}
    if(a.i>=tl.length){endAct(p);a=null;}else{ph=tl[a.i][0];u=Math.min(1,a.t/tl[a.i][1]);}}
   POSE[id](p,ph,u,a,t,dt);
   if(!a&&p.pulse>0){p.pulse=Math.max(0,p.pulse-dt*1.1);p.g.position.y=p.home.y+Math.abs(Math.sin((1-p.pulse)*Math.PI*3))*1.1*p.pulse;p.h.material.opacity=Math.min(1,p.op+p.pulse);}
  }}};
};
})();
