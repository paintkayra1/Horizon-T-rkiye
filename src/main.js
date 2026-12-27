import * as THREE from 'three';
import './style.css';

const $ = (s) => document.querySelector(s);
const app = $('#app');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x8fc6db);
scene.fog = new THREE.FogExp2(0x9fc9d5, 0.00165);
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 1200);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
app.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xdaf1ff, 0x59634a, 2.15));
const sun = new THREE.DirectionalLight(0xffe2b5, 3.4);
sun.position.set(-80, 110, 40);
sun.castShadow = true;
sun.shadow.mapSize.set(1536, 1536);
sun.shadow.camera.left = -70; sun.shadow.camera.right = 70;
sun.shadow.camera.top = 90; sun.shadow.camera.bottom = -90;
scene.add(sun);
const mat = (color, roughness=.8, metalness=0) => new THREE.MeshStandardMaterial({color, roughness, metalness});
const asphalt = mat(0x252d32, .94), white = mat(0xf2eee1), grass = mat(0x66804b), sand = mat(0xc9b78f), rock = mat(0x777d78), trunkMat = mat(0x65442f);
const ground = new THREE.Mesh(new THREE.PlaneGeometry(1800,100000), grass); ground.rotation.x=-Math.PI/2; ground.position.set(0,-.18,0); ground.receiveShadow=true; scene.add(ground);
const ocean = new THREE.Mesh(new THREE.PlaneGeometry(1000,100000), new THREE.MeshStandardMaterial({color:0x187d9d, roughness:.24, metalness:.12})); ocean.rotation.x=-Math.PI/2; ocean.position.set(620,-.12,0); scene.add(ocean);

// Broad highway with shoulders, lane markings and guard rails.
const road = new THREE.Mesh(new THREE.PlaneGeometry(18,100000), asphalt); road.rotation.x=-Math.PI/2; road.receiveShadow=true; scene.add(road);
for (const x of [-8.75,8.75]) { const shoulder=new THREE.Mesh(new THREE.PlaneGeometry(.42,100000),sand); shoulder.rotation.x=-Math.PI/2; shoulder.position.set(x,.008,0); scene.add(shoulder); }
for (const x of [-8.1,8.1]) { const edge=new THREE.Mesh(new THREE.PlaneGeometry(.16,100000),white); edge.rotation.x=-Math.PI/2; edge.position.set(x,.025,0); scene.add(edge); }
const laneMarks=[];
for(let i=0;i<42;i++){const d=new THREE.Mesh(new THREE.PlaneGeometry(.2,6.5),white);d.rotation.x=-Math.PI/2;d.position.set(0,.03,-i*15);scene.add(d);}
for(const x of [-10,10]) { const rail=new THREE.Mesh(new THREE.BoxGeometry(.16,.34,100000),mat(0x9ba6a8,.55,.65)); rail.position.set(x,.85,0); rail.castShadow=true; scene.add(rail); for(let z=-6000;z<6000;z+=80){const p=new THREE.Mesh(new THREE.BoxGeometry(.13,.85,.13),mat(0x777e80));p.position.set(x,.4,z);scene.add(p);} }

// Mountain ridges, coastal cliffs, pine groves, palms and small Mediterranean houses.
for(let i=0;i<44;i++){const side=i%2?1:-1, h=22+Math.random()*60, w=25+Math.random()*55;const m=new THREE.Mesh(new THREE.ConeGeometry(w,h,6),mat(i%3?0x737f78:0x9b9a87));m.position.set(side*(42+Math.random()*120),h/2-2,-610+Math.random()*1220);m.rotation.y=Math.random()*3;m.castShadow=true;scene.add(m);}
for(let i=0;i<190;i++){const side=i%2?1:-1,z=-660+i*7+Math.random()*4,x=side*(15+Math.random()*65);const palm=i%5===0;const t=new THREE.Mesh(new THREE.CylinderGeometry(.16,.27,palm?4.4:2.8,7),trunkMat);t.position.set(x,palm?2.1:1.2,z);t.castShadow=true;scene.add(t);if(palm){for(let j=0;j<6;j++){const leaf=new THREE.Mesh(new THREE.ConeGeometry(.32,3.8,5),mat(0x39704c));leaf.position.set(x+Math.cos(j*Math.PI/3)*1.25,4.2,z+Math.sin(j*Math.PI/3)*1.25);leaf.rotation.z=Math.PI/2;leaf.rotation.y=j*Math.PI/3;scene.add(leaf);}}else{const c=new THREE.Mesh(new THREE.ConeGeometry(1.8+Math.random()*1.4,5+Math.random()*3,7),mat(i%3?0x315f40:0x4f794b));c.position.set(x,4,z);c.castShadow=true;scene.add(c);}}
for(let i=0;i<28;i++){const side=i%2?1:-1,z=-580+i*43,x=side*(25+Math.random()*20);const b=new THREE.Mesh(new THREE.BoxGeometry(8,4+Math.random()*4,9),mat(i%2?0xe5d8bd:0xc4bca8));b.position.set(x,2.2,z);b.castShadow=true;scene.add(b);const roof=new THREE.Mesh(new THREE.ConeGeometry(7,2.4,4),mat(0x994d39));roof.position.set(x,5.5,z);roof.rotation.y=Math.PI/4;scene.add(roof);}

// Recycled Mediterranean roadside scenery for a long continuous drive.
const sceneryChunks=[];
for(let i=0;i<12;i++){
 const group=new THREE.Group();
 for(let j=0;j<8;j++){
  const side=j%2?1:-1,x=side*(15+Math.random()*34),z=-Math.random()*205;
  if(j%3===0){
   const house=new THREE.Group();
   const base=new THREE.Mesh(new THREE.BoxGeometry(6,3.3,6),mat(j%2?0xe8d7b8:0xd1c3a8));base.position.y=1.7;house.add(base);
   const roof=new THREE.Mesh(new THREE.ConeGeometry(5,2.1,4),mat(0x984c3c));roof.position.y=4.3;roof.rotation.y=Math.PI/4;house.add(roof);
   house.position.set(x,0,z);group.add(house);
  }else{
   const tall=j%3===1,stem=new THREE.Mesh(new THREE.CylinderGeometry(.16,.25,tall?4.2:2.8,7),trunkMat);stem.position.set(x,tall?2:1.3,z);group.add(stem);
   if(tall){for(let k=0;k<5;k++){const leaf=new THREE.Mesh(new THREE.ConeGeometry(.28,3.2,5),mat(0x39734c));leaf.position.set(x+Math.cos(k*1.256)*1.05,4.1,z+Math.sin(k*1.256)*1.05);leaf.rotation.z=Math.PI/2;leaf.rotation.y=k*1.256;group.add(leaf);}}
   else{const crown=new THREE.Mesh(new THREE.ConeGeometry(2.1,5.2,7),mat(0x386b45));crown.position.set(x,4,z);group.add(crown);}
  }
 }
 for(const side of [-1,1]){const hill=new THREE.Mesh(new THREE.ConeGeometry(27+Math.random()*12,34+Math.random()*20,6),mat(0x69776c));hill.position.set(side*(66+Math.random()*12),16,-105);hill.rotation.y=Math.random()*2;group.add(hill);}
 group.position.z=-i*220;scene.add(group);sceneryChunks.push(group);
}
// Detailed low-poly sports coupe: sculpted body, glass, spoiler, grille, lights, mirrors and four wheels.
const car = new THREE.Group(); scene.add(car);
const paint = new THREE.MeshPhysicalMaterial({color:0xe43c2e, roughness:.28, metalness:.62, clearcoat:1, clearcoatRoughness:.16});
const glass = new THREE.MeshPhysicalMaterial({color:0x142b39, roughness:.12, metalness:.35, transmission:.08});
const dark = mat(0x111519,.45,.3), chrome=mat(0xb7c4c7,.22,.85), rubber=mat(0x101214,.78), lampMat=new THREE.MeshStandardMaterial({color:0xfff2d4,emissive:0xffd18a,emissiveIntensity:1.1});
function part(parent, geo, material, pos, rot){const m=new THREE.Mesh(geo,material);m.position.set(...pos);if(rot)m.rotation.set(...rot);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
part(car,new THREE.BoxGeometry(2.12,.52,4.35),paint,[0,.88,0]);
part(car,new THREE.BoxGeometry(2.02,.2,1.18),paint,[0,1.18,-1.48]);
part(car,new THREE.BoxGeometry(1.92,.18,1.0),paint,[0,1.14,1.55]);
part(car,new THREE.BoxGeometry(1.62,.72,1.9),glass,[0,1.43,.05]);
part(car,new THREE.BoxGeometry(1.58,.1,1.82),paint,[0,1.82,.05]);
part(car,new THREE.BoxGeometry(1.9,.12,.12),dark,[0,1.02,-2.17]);
part(car,new THREE.BoxGeometry(1.78,.12,.1),dark,[0,.68,2.18]);
part(car,new THREE.BoxGeometry(1.8,.08,.48),paint,[0,1.45,2.05],[-.12,0,0]);
part(car,new THREE.BoxGeometry(.12,.5,.12),paint,[-.72,1.18,1.94]);
part(car,new THREE.BoxGeometry(.12,.5,.12),paint,[.72,1.18,1.94]);
part(car,new THREE.BoxGeometry(.5,.2,.05),dark,[0,.72,-2.2]);
for(const x of [-.73,.73]){part(car,new THREE.BoxGeometry(.46,.17,.08),lampMat,[x,.98,-2.2]);part(car,new THREE.BoxGeometry(.38,.13,.07),new THREE.MeshStandardMaterial({color:0xe43b30,emissive:0x5c0804}),[x,.93,2.2]);part(car,new THREE.BoxGeometry(.16,.13,.28),paint,[x*1.25,1.22,-.65]);}
const wheelGeo=new THREE.CylinderGeometry(.43,.43,.3,24), wheels=[];
for(const x of [-1.08,1.08])for(const z of [-1.42,1.42]){const pivot=new THREE.Group();pivot.position.set(x,.48,z);car.add(pivot);const w=part(pivot,wheelGeo,rubber,[0,0,0],[0,0,Math.PI/2]);const rim=part(pivot,new THREE.CylinderGeometry(.25,.25,.315,16),chrome,[0,0,0],[0,0,Math.PI/2]);for(let k=0;k<5;k++){const spoke=part(pivot,new THREE.BoxGeometry(.055,.42,.07),chrome,[0,0,0],[k*Math.PI/5,0,Math.PI/2]);}wheels.push(pivot);}

// Festival traffic: AI cars share the road and can be overtaken or bumped.
const traffic=[];
const trafficPaints=[0x2475b9,0xf0d7a0,0x252a30,0x4f9b72,0x9c4a42];
for(let i=0;i<6;i++){
  const npc=new THREE.Group();
  const body=new THREE.Mesh(new THREE.BoxGeometry(1.85,.58,3.85),new THREE.MeshPhysicalMaterial({color:trafficPaints[i%trafficPaints.length],roughness:.34,metalness:.48,clearcoat:.8}));
  body.position.y=.78; body.castShadow=true; npc.add(body);
  const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.55,.62,1.65),glass);
  cabin.position.set(0,1.27,-.05); cabin.castShadow=true; npc.add(cabin);
  for(const x of [-.97,.97])for(const z of [-1.2,1.2]){
    const tire=new THREE.Mesh(wheelGeo,rubber);tire.rotation.z=Math.PI/2;tire.position.set(x,.45,z);tire.castShadow=true;npc.add(tire);
  }
  npc.position.set([-4.5,-1.5,2.0,4.5,-3,1][i],0,-90-i*115);
  scene.add(npc);traffic.push({mesh:npc,speed:12+Math.random()*13,passed:false});
}
// Coastal road furniture: lamp posts, reflective chevrons and festival checkpoint arches.
for(let z=-6000;z<6000;z+=72){
  for(const side of [-1,1]){
    const x=side*11.8;
    const pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.11,6.2,8),dark);
    pole.position.set(x,3.1,z);pole.castShadow=true;scene.add(pole);
    const arm=new THREE.Mesh(new THREE.BoxGeometry(1.5,.09,.09),dark);
    arm.position.set(x-side*.7,6.05,z);scene.add(arm);
    const lamp=new THREE.Mesh(new THREE.SphereGeometry(.22,10,8),new THREE.MeshStandardMaterial({color:0xffe6b4,emissive:0xffc477,emissiveIntensity:.65}));
    lamp.position.set(x-side*1.25,5.92,z);scene.add(lamp);
  }
}
const festivalGates=[];
for(let i=0;i<24;i++){
  const gate=new THREE.Group();
  const glow=new THREE.MeshStandardMaterial({color:0xff6547,emissive:0xff3e24,emissiveIntensity:.55});
  for(const x of [-7.5,7.5]){const post=new THREE.Mesh(new THREE.BoxGeometry(.24,6,.24),glow);post.position.set(x,3,0);gate.add(post);}
  const beam=new THREE.Mesh(new THREE.BoxGeometry(15.2,.24,.24),glow);beam.position.set(0,5.9,0);gate.add(beam);
  gate.position.z=-i*420;scene.add(gate);festivalGates.push({mesh:gate,passed:false});
}

car.position.set(0,0,22);

const state={started:false,paused:false,keys:{left:false,right:false,gas:false,brake:false,nitro:false},speed:0,steer:0,score:0,boost:100,steering:'buttons',camera:0,quality:'high',sound:true,carIndex:0};
const speedEl=$('#speed'), gearEl=$('#gear'), scoreEl=$('#score'), boostFill=$('#boost-fill'), toast=$('#toast');
const cars=[{name:'AKDENİZ GT',type:'SPORT • A 498',color:0xe43c2e,max:218,price:0,owned:true},{name:'GECE MAVİSİ',type:'SUPERCAR • S1 650',color:0x2472c9,max:235,price:0,owned:true},{name:'GÜN BATIMI',type:'SPORT • A 520',color:0xe6a52e,max:225,price:0,owned:true},{name:'KARANLIK YOLCU',type:'HYPERCAR • S2 890',color:0x191f2a,max:286,price:62000,owned:false},{name:'TURKUAZ FIRTINA',type:'SUPERCAR • S1 780',color:0x18a8a5,max:258,price:85000,owned:false},{name:'GÜMÜŞ ŞİMŞEK',type:'SPORT • S1 710',color:0xb7c2cc,max:245,price:74000,owned:false}];
state.credits=35000;
const carShapes=[[1,1,1],[1.02,.92,1.04],[1.08,.96,1.08],[1.02,.86,1.13],[1.08,1.16,1.18],[1,.95,.98]];
const SAVE_KEY='horizon_turkiye_save_v1';
function saveProgress(){
 try{localStorage.setItem(SAVE_KEY,JSON.stringify({credits:state.credits,owned:cars.map(c=>c.owned),carIndex:state.carIndex,acceleration:state.acceleration,steerSensitivity:state.steerSensitivity,braking:state.braking}));}catch(e){}
}
try{
 const saved=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');
 if(saved){
  if(Number.isFinite(saved.credits))state.credits=Math.max(0,saved.credits);
  if(Array.isArray(saved.owned))saved.owned.forEach((owned,i)=>{if(cars[i])cars[i].owned=!!owned;});
  if(Number.isInteger(saved.carIndex)&&cars[saved.carIndex]?.owned)state.carIndex=saved.carIndex;
  if(Number.isFinite(saved.acceleration))state.acceleration=saved.acceleration;
  if(Number.isFinite(saved.steerSensitivity))state.steerSensitivity=saved.steerSensitivity;
  if(Number.isFinite(saved.braking))state.braking=saved.braking;
  $('#credits').textContent='CR '+state.credits.toLocaleString('tr-TR');
  $('#owned-count').textContent=cars.filter(c=>c.owned).length+' ARACA SAHİPSİN';
 }
}catch(e){}
function applyVehicle(index){
 state.carIndex=index;paint.color.setHex(cars[index].color);
 const shape=carShapes[index]||[1,1,1];car.scale.set(shape[0],shape[1],shape[2]);
 $('#car-name').textContent=cars[index].name;$('#garage-car-name').textContent=cars[index].name;saveProgress();
}
applyVehicle(state.carIndex);
function notify(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(notify.timer);notify.timer=setTimeout(()=>toast.classList.remove('show'),1900);}
let audioCtx=null,engineOsc=null,engineHarmonic=null,engineGain=null;
function startEngineAudio(){
 if(!state.sound||audioCtx)return;
 const AudioEngine=window.AudioContext||window.webkitAudioContext;if(!AudioEngine)return;
 audioCtx=new AudioEngine();
 engineOsc=audioCtx.createOscillator();engineHarmonic=audioCtx.createOscillator();engineGain=audioCtx.createGain();
 const filter=audioCtx.createBiquadFilter();filter.type='lowpass';filter.frequency.value=420;
 engineOsc.type='sawtooth';engineHarmonic.type='triangle';engineOsc.frequency.value=48;engineHarmonic.frequency.value=96;
 engineGain.gain.value=.035;engineOsc.connect(filter);engineHarmonic.connect(filter);filter.connect(engineGain);engineGain.connect(audioCtx.destination);
 engineOsc.start();engineHarmonic.start();
}
function updateEngineAudio(){
 if(!audioCtx||!engineOsc||!engineGain)return;
 const now=audioCtx.currentTime,active=state.started&&!state.paused&&state.sound;
 const rpm=48+Math.abs(state.speed)*2.25+(state.keys.nitro?24:0);
 engineOsc.frequency.setTargetAtTime(rpm,now,.08);engineHarmonic.frequency.setTargetAtTime(rpm*2.01,now,.08);
 engineGain.gain.setTargetAtTime(active ? 0.035 : 0,now,.12);
}
function setKey(k,v){state.keys[k]=v;}
const keyMap={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake', ' ':'brake'};
addEventListener('keydown',e=>{if(keyMap[e.key]){setKey(keyMap[e.key],true);e.preventDefault();}if(e.key.toLowerCase()==='shift')setKey('nitro',true);if(e.key==='Escape')togglePause();});
addEventListener('keyup',e=>{if(keyMap[e.key])setKey(keyMap[e.key],false);if(e.key.toLowerCase()==='shift')setKey('nitro',false);});
document.querySelectorAll('[data-key]').forEach(b=>{const k=b.dataset.key;const down=e=>{e.preventDefault();setKey(k,true);b.classList.add('pressed')};const up=()=>{setKey(k,false);b.classList.remove('pressed')};b.addEventListener('pointerdown',down);['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,up));});

$('#garage-panel-close').addEventListener('click',()=>$('#garage-panel').classList.remove('open'));
document.querySelectorAll('[data-action]').forEach(button=>button.addEventListener('click',()=>{
 const action=button.dataset.action, panel=$('#garage-panel'), title=$('#garage-panel-title'), body=$('#garage-panel-body');
 const show=(t,content)=>{title.textContent=t;body.innerHTML=content;panel.classList.add('open');};
 if(action==='change'||action==='buy'){
  const choices=action==='change'?cars.map((car,i)=>({car,i})).filter(x=>x.car.owned):cars.map((car,i)=>({car,i})).filter(x=>!x.car.owned);
  show(action==='change'?'ARABANI DEĞİŞTİR':'ARAÇ GALERİSİ',choices.map(({car,i})=>'<button class="garage-option" data-car-choice="'+i+'"><span><b>'+car.name+'</b><small>'+car.type+' • AZAMİ '+car.max+' KM/H</small></span><em>'+(action==='buy'?'CR '+car.price.toLocaleString('tr-TR'):'SAHİPSİN')+'</em></button>').join('')||'<p>Bu kategoride araç yok.</p>');
  body.querySelectorAll('[data-car-choice]').forEach(b=>b.addEventListener('click',()=>{const idx=Number(b.dataset.carChoice),carData=cars[idx];if(action==='buy'){if(state.credits<carData.price){notify('YETERSİZ KREDİ • CR '+carData.price.toLocaleString('tr-TR')+' GEREKLİ');return;}state.credits-=carData.price;carData.owned=true;$('#credits').textContent='CR '+state.credits.toLocaleString('tr-TR');$('#owned-count').textContent=cars.filter(x=>x.owned).length+' ARAÇ SAHİPSİN';}applyVehicle(idx);$('#garage-panel').classList.remove('open');notify(carData.name+' SEÇİLDİ');}));
 }else if(action==='tune'){
  show('ARACINI AYARLA','<p>Aracının sürüş karakterini düzenle. Değişiklikler sürüş sırasında uygulanır.</p><label class="tune-row">HIZLANMA <input id="tune-accel" type="range" min="12" max="36" value="23"></label><label class="tune-row">DİREKSİYON HASSASİYETİ <input id="tune-steer" type="range" min="5" max="25" value="12"></label><label class="tune-row">FREN GÜCÜ <input id="tune-brake" type="range" min="18" max="48" value="32"></label><button class="garage-option" id="tune-save"><b>AYARLARI KAYDET</b><em>✓</em></button>');
  $('#tune-save').addEventListener('click',()=>{state.acceleration=Number($('#tune-accel').value);state.steerSensitivity=Number($('#tune-steer').value)/100;state.braking=Number($('#tune-brake').value);saveProgress();panel.classList.remove('open');notify('ARAÇ AYARLARI KAYDEDİLDİ');});
 }else{
  const content={
   mastery:'<p>Araç ustalığı puanları sürüş yaptıkça açılır. Drift, temiz sollama ve uzun sürüşlerle beceri puanı kazan.</p>',
   treasure:'<p>Hazine araçları henüz bu sürüş prototipinde keşfedilebilir görev olarak etkin değil. Harita ve keşif görevleri sonraki içerik aşamasında eklenecek.</p>',
   barn:'<p>Ahır buluntuları koleksiyon sistemi için ayrıldı. Klasik araç keşifleri henüz etkin değil.</p>',
   gift:'<p>Hediye bırakma çevrimiçi oyuncu servisi gerektirir; bu sürüm çevrimdışı sürüş prototipidir.</p>',
   horns:'<p>Korna seçenekleri sonraki ses güncellemesinde eklenecek. Bu sürümde henüz korna sesi bulunmuyor.</p>'
  };
  show(button.querySelector('b').textContent,content[action]||'<p>Bu özellik hazırlanıyor.</p>');
 }
}));
document.querySelectorAll('[data-tab]').forEach(tab=>tab.addEventListener('click',()=>{
 document.querySelectorAll('[data-tab]').forEach(t=>t.classList.remove('active'));tab.classList.add('active');
 if(tab.dataset.tab==='cars')document.querySelector('[data-action="change"]').click();
 else if(tab.dataset.tab==='campaign')notify('KAMPANYA • SERBEST SÜRÜŞ HAZIR');
 else notify(tab.textContent+' • BU SÜRÜMDE ÇEVRİMDIŞI');
}));

$('#start').addEventListener('click',()=>{state.started=true;startEngineAudio();$('#start-screen').classList.add('gone');$('#hud').classList.add('visible');$('#controls').classList.add('visible');notify('YOL SENİN. KEYİFLİ SÜRÜŞLER!');});
function togglePause(){if(!state.started)return;state.paused=!state.paused;$('#pause-screen').classList.toggle('open',state.paused);if(state.paused)Object.keys(state.keys).forEach(k=>state.keys[k]=false);}
$('#pause').addEventListener('click',togglePause);$('#resume').addEventListener('click',togglePause);
$('#restart').addEventListener('click',()=>{car.position.set(0,0,22);car.rotation.set(0,0,0);state.speed=0;state.score=0;scoreEl.textContent='0';togglePause();notify('SÜRÜŞ SIFIRLANDI');});
$('#settings-open').addEventListener('click',()=>$('#settings').classList.add('open'));
$('#settings-close').addEventListener('click',()=>$('#settings').classList.remove('open'));
$('#steering-mode').addEventListener('change',e=>{state.steering=e.target.value;$('#wheel-control').classList.toggle('show',state.steering==='wheel');$('#button-steering').classList.toggle('show',state.steering==='buttons');notify(state.steering==='wheel'?'DİREKSİYON AKTİF':'TUŞ KONTROLÜ AKTİF');});
$('#quality').addEventListener('change',e=>{state.quality=e.target.value;renderer.setPixelRatio(Math.min(devicePixelRatio,state.quality==='ultra'?2:state.quality==='balanced'?1.15:1.6));notify('GÖRÜNTÜ AYARI GÜNCELLENDİ');});
$('#sound').addEventListener('change',e=>{state.sound=e.target.checked;if(state.sound)startEngineAudio();updateEngineAudio();notify(state.sound?'SES AÇIK':'SES KAPALI');});
$('#car-select').addEventListener('change',e=>{applyVehicle(Number(e.target.value));notify(cars[state.carIndex].name+' SEÇİLDİ');});
$('#camera').addEventListener('click',()=>{state.camera=(state.camera+1)%3;notify(['TAKİP KAMERASI','YAKIN KAMERA','GENİŞ KAMERA'][state.camera]);});
$('#map-open').addEventListener('click',()=>$('#map-panel').classList.toggle('open'));
$('#map-close').addEventListener('click',()=>$('#map-panel').classList.remove('open'));
$('#wheel-control').addEventListener('pointerdown',e=>{if(state.steering!=='wheel')return;const rect=e.currentTarget.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width;setKey('left',x<.46);setKey('right',x>.54);});
$('#wheel-control').addEventListener('pointermove',e=>{if(e.buttons===0)return;const rect=e.currentTarget.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width;setKey('left',x<.46);setKey('right',x>.54);});
$('#wheel-control').addEventListener('pointerup',()=>{setKey('left',false);setKey('right',false);});
$('#wheel-control').addEventListener('pointercancel',()=>{setKey('left',false);setKey('right',false);});

camera.position.set(0,6.5,34);camera.lookAt(0,1,22);
const clock=new THREE.Clock();let lastHud=0;
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);updateEngineAudio();
 if(state.started&&!state.paused){
   const k=state.keys, max=cars[state.carIndex].max/3.6;
   if(k.gas)state.speed=Math.min(max,state.speed+(k.nitro&&state.boost>0?39:(state.acceleration||23))*dt);else state.speed=Math.max(0,state.speed-5.5*dt);
   if(k.brake)state.speed=Math.max(-3,state.speed-(state.braking||32)*dt);
   if(k.nitro&&state.boost>0&&k.gas){state.boost=Math.max(0,state.boost-27*dt);state.speed=Math.min(max*1.22,state.speed+12*dt);}else state.boost=Math.min(100,state.boost+5*dt);
   const turn=(k.left?1:0)-(k.right?1:0);state.steer=THREE.MathUtils.lerp(state.steer,turn,state.steerSensitivity||.12);
   const moving=Math.max(.18,Math.abs(state.speed)/max);
   car.rotation.y=THREE.MathUtils.lerp(car.rotation.y,state.steer*moving*.48,.07);
   car.position.x-=state.steer*(.02+Math.abs(state.speed)*.0019);
   car.position.x=THREE.MathUtils.clamp(car.position.x,-6.1,6.1);
   car.position.z-=state.speed*dt*.72;
   for(const mark of laneMarks){mark.position.z-=state.speed*dt*.72;if(mark.position.z>car.position.z+12)mark.position.z-=630;}
   for(const chunk of sceneryChunks){if(chunk.position.z>car.position.z+240)chunk.position.z-=2640;}
   for(const gate of festivalGates){
    const gap=gate.mesh.position.z-car.position.z;
    if(gap>0&&!gate.passed){gate.passed=true;state.score+=500;state.credits+=250;$('#credits').textContent='CR '+state.credits.toLocaleString('tr-TR');saveProgress();notify('FESTİVAL KONTROL NOKTASI  +500  •  CR +250');}
    if(gate.mesh.position.z>car.position.z+120){gate.mesh.position.z-=10080;gate.passed=false;}
   }
   for(const npc of traffic){
     npc.mesh.position.z-=npc.speed*dt*.72;
     const dz=npc.mesh.position.z-car.position.z;
     const dx=Math.abs(npc.mesh.position.x-car.position.x);
     if(Math.abs(dz)<3.2&&dx<2.05){
       state.speed*=.48;
       state.boost=Math.max(0,state.boost-18);
       npc.mesh.position.z=car.position.z-95-Math.random()*75;
       npc.mesh.position.x=[-4.5,-1.5,1.5,4.5][Math.floor(Math.random()*4)];
       notify('DİKKAT! TRAFİĞE ÇARPTIN');
     }else if(dz>7&&!npc.passed){
       npc.passed=true;state.score+=250;state.credits+=100;$('#credits').textContent='CR '+state.credits.toLocaleString('tr-TR');saveProgress();
       notify('TEMİZ GEÇİŞ  +250  •  CR +100');
     }else if(dz< -10){npc.passed=false;}
     if(npc.mesh.position.z>car.position.z+25){
       npc.mesh.position.z=car.position.z-120-Math.random()*130;
       npc.mesh.position.x=[-4.5,-1.5,1.5,4.5][Math.floor(Math.random()*4)];
       npc.speed=12+Math.random()*13;npc.passed=false;
     }
   }
   wheels.forEach(w=>w.rotation.x-=state.speed*dt*.22);
   if(Math.abs(state.steer)>.7&&state.speed>14)state.score+=Math.round(dt*12);
   if(car.position.z < -48000){car.position.z=22;for(let i=0;i<traffic.length;i++)traffic[i].mesh.position.z=-90-i*115;for(let i=0;i<laneMarks.length;i++)laneMarks[i].position.z=-i*15;for(let i=0;i<sceneryChunks.length;i++)sceneryChunks[i].position.z=-i*220;for(let i=0;i<festivalGates.length;i++){festivalGates[i].mesh.position.z=-i*420;festivalGates[i].passed=false;}notify('YENİ KIYI ETABI • ROTAYA DEVAM');}
   const gear=Math.max(1,Math.min(6,Math.floor(state.speed/(max/6))+1));
   if(performance.now()-lastHud>90){speedEl.textContent=String(Math.round(Math.abs(state.speed)*3.6)).padStart(3,'0');gearEl.textContent='D  '+gear;scoreEl.textContent=state.score.toLocaleString('tr-TR');boostFill.style.width=state.boost+'%';lastHud=performance.now();}
 }
 const camDistance=state.camera===1?7:state.camera===2?16:11;
 const desired=new THREE.Vector3(car.position.x*.72, state.camera===1?3.8:6.0, car.position.z+camDistance);
 camera.position.lerp(desired,.075);camera.lookAt(car.position.x,1.1,car.position.z-5);
 renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
$('#loading').classList.add('done');
