import * as THREE from 'three';
import './style.css';

const app = document.querySelector('#app');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x91c9e5);
scene.fog = new THREE.Fog(0x91c9e5, 90, 390);
const camera = new THREE.PerspectiveCamera(68, innerWidth/innerHeight, .1, 700);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
app.prepend(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xd9efff,0x66734b,2.0));
const sun = new THREE.DirectionalLight(0xffedcf,3.1); sun.position.set(-60,100,35); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); scene.add(sun);

const mat=(color,roughness=.85)=>new THREE.MeshStandardMaterial({color,roughness});
const sand=mat(0xd7c69a), grass=mat(0x718d4d), road=mat(0x30383d), line=mat(0xf4eee0), rock=mat(0x77796f), white=mat(0xf2f0e9), red=mat(0xc83e2f);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(800,800),grass); ground.rotation.x=-Math.PI/2; ground.position.y=-.16; ground.receiveShadow=true; scene.add(ground);
const sea=new THREE.Mesh(new THREE.PlaneGeometry(800,800),new THREE.MeshStandardMaterial({color:0x248eae,roughness:.28,metalness:.1})); sea.rotation.x=-Math.PI/2; sea.position.set(0,-.1,-85); scene.add(sea);
const roadMesh=new THREE.Mesh(new THREE.PlaneGeometry(15,650),road); roadMesh.rotation.x=-Math.PI/2; roadMesh.position.set(0,0,0); roadMesh.receiveShadow=true; scene.add(roadMesh);
for(let z=-320;z<330;z+=12){const dash=new THREE.Mesh(new THREE.PlaneGeometry(.22,5),line);dash.rotation.x=-Math.PI/2;dash.position.set(0,.015,z);scene.add(dash)}
for(const x of [-7.15,7.15]){const edge=new THREE.Mesh(new THREE.PlaneGeometry(.18,650),white);edge.rotation.x=-Math.PI/2;edge.position.set(x,.02,0);scene.add(edge)}
// distant coastal mountains
for(let i=0;i<22;i++){const h=18+Math.random()*42,w=25+Math.random()*42;const m=new THREE.Mesh(new THREE.ConeGeometry(w,h,5),rock);m.position.set((i%2?1:-1)*(35+Math.random()*85),h/2-2,-250+Math.random()*500);m.rotation.y=Math.random()*3;m.castShadow=true;scene.add(m)}
// roadside trees and rocks
for(let i=0;i<110;i++){const side=i%2?1:-1,z=-310+i*5.7+Math.random()*4,x=side*(13+Math.random()*32);const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.35,2.5,6),mat(0x70513b));trunk.position.set(x,1.1,z);trunk.castShadow=true;scene.add(trunk);const crown=new THREE.Mesh(new THREE.ConeGeometry(1.8+Math.random()*1.5,5+Math.random()*3,7),mat(i%3?0x47734b:0x66834c));crown.position.set(x,4.1,z);crown.castShadow=true;scene.add(crown)}
// small roadside buildings
for(let i=0;i<18;i++){const side=i%2?1:-1,z=-270+i*31,x=side*(22+Math.random()*17);const b=new THREE.Mesh(new THREE.BoxGeometry(7,4+Math.random()*3,8),mat(i%2?0xe4d7bd:0xc7c1b0));b.position.set(x,2,z);b.castShadow=true;scene.add(b);const roof=new THREE.Mesh(new THREE.ConeGeometry(6,2,4),red);roof.position.set(x,5.5,z);roof.rotation.y=Math.PI/4;scene.add(roof)}
// car model
const car=new THREE.Group();scene.add(car);
const body=new THREE.Mesh(new THREE.BoxGeometry(2.05,.62,4.25),mat(0xd9412e,.35));body.position.y=.85;body.castShadow=true;car.add(body);
const hood=new THREE.Mesh(new THREE.BoxGeometry(1.92,.22,1.15),mat(0xf05a3f,.35));hood.position.set(0,1.17,-1.35);car.add(hood);
const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.58,.72,1.9),new THREE.MeshStandardMaterial({color:0x182b38,roughness:.25,metalness:.25}));cabin.position.set(0,1.48,.05);car.add(cabin);
const roof=new THREE.Mesh(new THREE.BoxGeometry(1.55,.12,1.75),mat(0xc9382c,.35));roof.position.set(0,1.88,.05);car.add(roof);
const wheelGeo=new THREE.CylinderGeometry(.43,.43,.28,16);const wheels=[];
for(const x of [-1.04,1.04])for(const z of [-1.35,1.35]){const w=new THREE.Mesh(wheelGeo,mat(0x17191b,.7));w.rotation.z=Math.PI/2;w.position.set(x,.48,z);w.castShadow=true;car.add(w);wheels.push(w)}
const headMat=new THREE.MeshStandardMaterial({color:0xfff0c9,emissive:0xffc56a,emissiveIntensity:.6});
for(const x of [-.68,.68]){const lamp=new THREE.Mesh(new THREE.BoxGeometry(.42,.16,.06),headMat);lamp.position.set(x,.95,-2.14);car.add(lamp)}
car.position.set(0,0,20);
const keys={left:false,right:false,gas:false,brake:false};let speed=0,steer=0,started=false;
const speedEl=document.querySelector('#speed');
function setKey(k,v){keys[k]=v}
addEventListener('keydown',e=>{const map={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake'};if(map[e.key]){setKey(map[e.key],true);e.preventDefault()}});
addEventListener('keyup',e=>{const map={ArrowLeft:'left',a:'left',ArrowRight:'right',d:'right',ArrowUp:'gas',w:'gas',ArrowDown:'brake',s:'brake'};if(map[e.key])setKey(map[e.key],false)});
document.querySelectorAll('[data-key]').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();setKey(k,true)});['pointerup','pointercancel','pointerleave'].forEach(ev=>b.addEventListener(ev,()=>setKey(k,false)))});
document.querySelector('#start').addEventListener('click',()=>{started=true;document.querySelector('#start-screen').classList.add('hide')});
camera.position.set(0,5.5,29);camera.lookAt(0,1,18);
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);
 if(started){if(keys.gas)speed=Math.min(68,speed+27*dt);else speed=Math.max(0,speed-7*dt);if(keys.brake)speed=Math.max(-8,speed-38*dt);const turn=(keys.left?1:0)-(keys.right?1:0);steer=THREE.MathUtils.lerp(steer,turn,.09);car.rotation.y=THREE.MathUtils.lerp(car.rotation.y,steer*Math.min(speed/35,1)*.42,.06);car.position.x-=steer*(.025+Math.max(speed,0)*.0016);car.position.x=THREE.MathUtils.clamp(car.position.x,-5.4,5.4);car.position.z-=speed*dt*.55;wheels.forEach(w=>w.rotation.x-=speed*dt*.16);speedEl.textContent=String(Math.round(Math.abs(speed)*3.1)).padStart(3,'0');}
 const desired=new THREE.Vector3(car.position.x*.72,5.2,car.position.z+10.5);camera.position.lerp(desired,.075);camera.lookAt(car.position.x,1.1,car.position.z-5);
 // keep the road and scenery around the player for a continuous-feeling route
 if(car.position.z < -240){car.position.z=30;camera.position.z=40}
 renderer.render(scene,camera)}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
document.querySelector('#loading').style.display='none';