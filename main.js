import * as THREE from 'three';
import { CONFIG } from './config.js';
const $=id=>document.getElementById(id);
$('intro').textContent=CONFIG.introText; $('total').textContent=CONFIG.heartsToCollect;
$('lt').textContent=CONFIG.letterTitle.replace('{her}',CONFIG.herName);
$('lb').innerHTML=CONFIG.letter.map(l=>`<p>${l}</p>`).join('')+`<p>— ${CONFIG.myName}</p>`;

const scene=new THREE.Scene(); scene.background=new THREE.Color(0xffd6e8); scene.fog=new THREE.Fog(0xffd6e8,25,70);
const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,200);
const renderer=new THREE.WebGLRenderer({antialias:true}); renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=true; document.body.prepend(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xffffff,0xffb3d1,1.1));
const sun=new THREE.DirectionalLight(0xffffff,1.2); sun.position.set(10,20,8); sun.castShadow=true;
sun.shadow.camera.left=-30;sun.shadow.camera.right=30;sun.shadow.camera.top=30;sun.shadow.camera.bottom=-30; scene.add(sun);
const M=(c,o={})=>new THREE.MeshToonMaterial({color:c,...o});
const R=26;
const ground=new THREE.Mesh(new THREE.CylinderGeometry(R,R,2,64),M(0xffc2dc)); ground.position.y=-1; ground.receiveShadow=true; scene.add(ground);
const rim=new THREE.Mesh(new THREE.TorusGeometry(R,.6,12,64),M(0xff9ec7)); rim.rotation.x=Math.PI/2; scene.add(rim);

// decorations
const rnd=(a,b)=>a+Math.random()*(b-a);
const spot=()=>{const a=rnd(0,6.28),r=rnd(6,R-2);return[Math.cos(a)*r,Math.sin(a)*r]};
const obstacles=[];
for(let i=0;i<14;i++){const[x,z]=spot();const g=new THREE.Group();
  const t=new THREE.Mesh(new THREE.CylinderGeometry(.3,.4,1.6,10),M(0xffe3ee));t.position.y=.8;
  const l=new THREE.Mesh(new THREE.SphereGeometry(1.4,16,16),M([0xff9ec7,0xc8a2ff,0xa0e7e5][i%3]));l.position.y=2.4;l.castShadow=true;
  g.add(t,l);g.position.set(x,0,z);scene.add(g);obstacles.push({x,z,r:1.1});}
for(let i=0;i<40;i++){const[x,z]=spot();const f=new THREE.Group();
  for(let k=0;k<5;k++){const p=new THREE.Mesh(new THREE.SphereGeometry(.18,8,8),M(0xffffff));const a=k*1.256;p.position.set(Math.cos(a)*.22,.5,Math.sin(a)*.22);f.add(p);}
  const c=new THREE.Mesh(new THREE.SphereGeometry(.14,8,8),M(0xffd43b));c.position.y=.5;f.add(c);
  const s=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.5),M(0x8ce99a));s.position.y=.25;f.add(s);f.position.set(x,0,z);scene.add(f);}
const clouds=[];
for(let i=0;i<10;i++){const c=new THREE.Group();for(let k=0;k<4;k++){const b=new THREE.Mesh(new THREE.SphereGeometry(rnd(1.5,2.4),12,12),M(0xffffff));b.position.set(k*1.8-3,rnd(-.3,.3),0);c.add(b);}
  c.position.set(rnd(-40,40),rnd(10,16),rnd(-40,40));scene.add(c);clouds.push(c);}

// heart shape
const hs=new THREE.Shape();hs.moveTo(0,-.5);hs.bezierCurveTo(-.1,-.35,-.6,-.1,-.6,.25);hs.bezierCurveTo(-.6,.6,-.1,.65,0,.35);
hs.bezierCurveTo(.1,.65,.6,.6,.6,.25);hs.bezierCurveTo(.6,-.1,.1,-.35,0,-.5);
const heartGeo=new THREE.ExtrudeGeometry(hs,{depth:.25,bevelEnabled:true,bevelSize:.06,bevelThickness:.06,bevelSegments:3});heartGeo.center();
const hearts=[];
function spawnHeart(){const[x,z]=spot();const m=new THREE.Mesh(heartGeo,M(0xff3d7f,{emissive:0x661133}));m.position.set(x,1.2,z);m.castShadow=true;scene.add(m);hearts.push(m);}
const bigHeart=new THREE.Mesh(heartGeo,M(0xff1f6d,{emissive:0x99113f}));bigHeart.scale.setScalar(3);bigHeart.position.set(0,3,0);bigHeart.visible=false;scene.add(bigHeart);

// kitty
const cat=new THREE.Group();const body=new THREE.Group();cat.add(body);
const W=M(0xffffff),K=M(0x333333),RD=M(0xff3b3b),Y=M(0xffd43b);
const head=new THREE.Mesh(new THREE.SphereGeometry(1,24,24),W);head.scale.set(1.25,1,1);head.position.y=1.9;head.castShadow=true;body.add(head);
const bd=new THREE.Mesh(new THREE.SphereGeometry(.8,20,20),W);bd.position.y=.7;bd.scale.set(1,.9,.9);bd.castShadow=true;body.add(bd);
const mk=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);body.add(o);return o};
for(const s of[-1,1]){const e=mk(new THREE.ConeGeometry(.35,.6,4),W,s*.8,2.75,0);e.rotation.z=-s*.3;
  mk(new THREE.SphereGeometry(.12,8,8),K,s*.5,1.95,.93);
  for(let k=-1;k<=1;k+=2){const w=mk(new THREE.CylinderGeometry(.015,.015,.7),K,s*1.1,1.7+k*.12,.85);w.rotation.z=Math.PI/2+k*s*.2;}
  mk(new THREE.SphereGeometry(.25,12,12),W,s*.45,.2,.5);
  const b=mk(new THREE.SphereGeometry(.3,12,12),RD,s*.95,2.65,.2);b.scale.set(1.3,.9,.6);b.rotation.z=s*.3;}
mk(new THREE.SphereGeometry(.16,10,10),Y,0,1.78,1.0).scale.set(1.3,.9,.6);
mk(new THREE.SphereGeometry(.2,10,10),RD,.9,2.65,.2);
scene.add(cat);

// input
const keys={};addEventListener('keydown',e=>keys[e.key.toLowerCase()]=true);addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
const joy={x:0,y:0};const jel=$('joy'),kn=$('knob');
function jm(e){const t=e.touches?e.touches[0]:e;const r=jel.getBoundingClientRect();let dx=(t.clientX-r.left-60)/50,dy=(t.clientY-r.top-60)/50;const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
  joy.x=dx;joy.y=dy;kn.style.left=35+dx*40+'px';kn.style.top=35+dy*40+'px';}
const je=()=>{joy.x=joy.y=0;kn.style.left=kn.style.top='35px'};
let jd=false;jel.addEventListener('pointerdown',e=>{jd=true;jm(e)});addEventListener('pointermove',e=>jd&&jm(e));addEventListener('pointerup',()=>{jd=false;je()});

// audio
let yt,muted=false;
const tag=document.createElement('script');tag.src='https://www.youtube.com/iframe_api';document.head.appendChild(tag);
window.onYouTubeIframeAPIReady=()=>{yt=new YT.Player('ytp',{width:200,height:200,videoId:CONFIG.youtubeId,playerVars:{loop:1,playlist:CONFIG.youtubeId,playsinline:1},events:{onReady:()=>{if(started)yt.playVideo()}}})};
$('mute').onclick=()=>{muted=!muted;$('mute').textContent=muted?'🔇 เพลง':'🎵 เพลง';if(yt&&yt.playVideo)muted?yt.pauseVideo():yt.playVideo()};
let ac;const ping=f=>{try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;o.type='sine';g.gain.setValueAtTime(.15,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.3);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.3)}catch{}};

// game state
let started=false,count=0,finished=false,t=0;const vel=new THREE.Vector3();
const parts=[];
function burst(p,col){for(let i=0;i<14;i++){const m=new THREE.Mesh(heartGeo,M(col));m.scale.setScalar(.25);m.position.copy(p);m.userData.v=new THREE.Vector3(rnd(-3,3),rnd(2,6),rnd(-3,3));m.userData.life=1;scene.add(m);parts.push(m);}}
function reset(){hearts.forEach(h=>scene.remove(h));hearts.length=0;count=0;finished=false;bigHeart.visible=false;cat.position.set(0,0,8);$('count').textContent=0;$('msg').textContent='เก็บหัวใจสีชมพูให้ครบ!';
  for(let i=0;i<CONFIG.heartsToCollect;i++)spawnHeart();}
reset();
$('go').onclick=()=>{$('start').classList.add('hidden');started=true;try{ac=ac||new AudioContext()}catch{}if(yt&&yt.playVideo)yt.playVideo()};
$('again').onclick=()=>{$('end').classList.add('hidden');reset()};
function win(){$('end').classList.remove('hidden');for(let i=0;i<5;i++)burst(bigHeart.position,0xff5c9a)}

const clock=new THREE.Clock();let camYaw=0;
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.05);t+=dt;
  let ix=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x,iz=(keys.s||keys.arrowdown?1:0)-(keys.w||keys.arrowup?1:0)+joy.y;
  const l=Math.hypot(ix,iz);if(l>1){ix/=l;iz/=l}
  if(started&&!$('end').classList.contains('hidden')===false){
    const sp=9;vel.set(ix*sp,0,iz*sp);const np=cat.position.clone().addScaledVector(vel,dt);
    for(const o of obstacles){const d=Math.hypot(np.x-o.x,np.z-o.z);if(d<o.r+.8){const a=Math.atan2(np.z-o.z,np.x-o.x);np.x=o.x+Math.cos(a)*(o.r+.8);np.z=o.z+Math.sin(a)*(o.r+.8)}}
    const rr=Math.hypot(np.x,np.z);if(rr>R-1){np.x*=(R-1)/rr;np.z*=(R-1)/rr}
    cat.position.copy(np);
    if(l>.1){const target=Math.atan2(ix,iz);let d=target-cat.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));cat.rotation.y+=d*Math.min(1,dt*12);
      body.position.y=Math.abs(Math.sin(t*14))*.25;body.rotation.z=Math.sin(t*14)*.08}else{body.position.y=0;body.rotation.z=0}
  }
  hearts.forEach((h,i)=>{h.rotation.y=t*2+i;h.position.y=1.2+Math.sin(t*3+i)*.25;
    if(started&&h.position.distanceTo(new THREE.Vector3(cat.position.x,1.5,cat.position.z))<1.5){scene.remove(h);hearts.splice(i,1);count++;$('count').textContent=count;ping(660+count*60);burst(h.position,0xff5c9a);
      if(count>=CONFIG.heartsToCollect){bigHeart.visible=true;$('msg').textContent='หัวใจดวงใหญ่ปรากฏแล้ว! ไปแตะที่กลางเกาะ 💖'}}});
  if(bigHeart.visible&&!finished){bigHeart.rotation.y=t*1.5;bigHeart.scale.setScalar(3+Math.sin(t*4)*.2);
    if(Math.hypot(cat.position.x,cat.position.z)<3){finished=true;$('msg').textContent='';win()}}
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.userData.v.y-=9*dt;p.position.addScaledVector(p.userData.v,dt);p.userData.life-=dt;p.rotation.y+=dt*5;if(p.userData.life<=0){scene.remove(p);parts.splice(i,1)}}
  if(finished&&Math.random()<.3)burst(new THREE.Vector3(rnd(-8,8),9,rnd(-8,8)),[0xff5c9a,0xffd43b,0xc8a2ff][Math.floor(Math.random()*3)]);
  clouds.forEach((c,i)=>{c.position.x+=dt*(.5+i*.05);if(c.position.x>45)c.position.x=-45});
  const dist=started?13:22;const ang=started?.0:t*.2;
  const tp=new THREE.Vector3(cat.position.x+Math.sin(ang)*0,cat.position.y+dist*.7+ (started?0:4),cat.position.z+dist*(started?.75:.9));
  camera.position.lerp(tp,.06);camera.lookAt(cat.position.x,1.5,cat.position.z);
  renderer.render(scene,camera);}
loop();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
