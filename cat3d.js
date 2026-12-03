/* 3D 냥이 미리보기 (2026-12-03 iframe X → 시트 안 캔버스에 바로) · 게임 makeCat 그대로 · window.ddCat3D(canvas) */
(function(){if(!window.THREE)return;
const FUR={w:"#ffffff",y:"#ffd84d",g:"#cfcfcf",o:"#ffad6e",b:"#a77d60"},MYSH=[0xe2492f,0x4a90d9,0x3fae6a,0xf08a3c,0x9b6bd6,0x2bb3a6,0xe6b422,0xd65f8f,0x2a2522,0xffffff];
const MAT={};const mat=c=>MAT[c]||(MAT[c]=new THREE.MeshLambertMaterial({color:c}));const WG=new THREE.Group();
const FACE={};function faceTex(c){if(FACE[c])return FACE[c];const cv=document.createElement("canvas");cv.width=cv.height=64;const x=cv.getContext("2d");x.fillStyle=c;x.fillRect(0,0,64,64);
 x.fillStyle="#2a2522";x.fillRect(16,26,7,9);x.fillRect(41,26,7,9);x.strokeStyle="#2a2522";x.lineWidth=3;x.beginPath();x.arc(28,40,4,0,Math.PI);x.arc(36,40,4,0,Math.PI);x.stroke();
 x.fillStyle="rgba(255,120,140,.55)";x.fillRect(8,38,8,5);x.fillRect(48,38,8,5);x.fillStyle="#2a2522";x.fillRect(2,34,8,2);x.fillRect(54,34,8,2);
 const t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;return FACE[c]=t}
function makeCat(fur,shirt,me,kind){if(kind==='tiger')fur='#f2993a';if(kind==='lion')fur='#e8b45c';const g=new THREE.Group();const F=mat(fur),Sh=mat(shirt),P=mat(0x3b3f58),W=mat(0xffffff),K=mat(0x2a2522),PK=mat(0xff9fb0);
 const ball=(r,m,x,y,z,sx,sy,sz,par)=>{const k=new THREE.Mesh(new THREE.SphereGeometry(r,20,16),m);k.position.set(x,y,z);k.scale.set(sx||1,sy||1,sz||1);k.castShadow=true;(par||g).add(k);return k};
 const limb=(r,len,m,x,y)=>{const p=new THREE.Group();p.position.set(x,y,0);ball(r,m,0,-len/2,0,1,len/(2*r),1,p);g.add(p);return p};
 // 짧고 통통한 다리 · 동그란 발
 const legL=limb(.13,.3,F,-.16,.3),legR=limb(.13,.3,F,.16,.3);
 // 빵빵한 몸(옷) + 배
 const body=ball(.42,Sh,0,.58,0,1.12,.95,1);
 if(me){const s=new THREE.Mesh(new THREE.TorusGeometry(.33,.055,10,24),W);s.rotation.x=Math.PI/2;s.position.y=.88;g.add(s)}
 // 동글 팔
 const armL=limb(.1,.3,F,-.44,.74),armR=limb(.1,.3,F,.44,.74);armL.rotation.z=.25;armR.rotation.z=-.25;
 // 큰 동그라미 머리
 const head=new THREE.Group();head.position.y=1.16;g.add(head);
 ball(.46,F,0,0,0,1.18,.98,1,head);
 [-1,1].forEach(d=>{
  if(kind){ball(.13,F,d*.32,.36,-.02,1,1,.6,head);ball(.07,K,d*.32,.36,.04,1,1,.4,head)}   // 호랑이·사자 = 둥근 귀
  else{const e=new THREE.Mesh(new THREE.ConeGeometry(.18,.2,16),F);e.position.set(d*.3,.38,-.02);e.rotation.z=-d*.35;e.castShadow=true;head.add(e);
  const ei=new THREE.Mesh(new THREE.ConeGeometry(.1,.12,12),PK);ei.position.set(d*.3,.37,.07);ei.rotation.z=-d*.35;head.add(ei);}
  ball(.065,K,d*.19,.04,.42,1,1.15,.6,head);ball(.022,W,d*.19+.02,.07,.46,1,1,1,head);   // 눈 + 반짝
  ball(.07,PK,d*.33,-.1,.36,1,.6,.35,head);                                             // 볼터치
  [-.03,.03].forEach(o=>{const w=new THREE.Mesh(new THREE.BoxGeometry(.14,.012,.012),K);w.position.set(d*.4,-.08+o*1.5,.36);w.rotation.z=d*o*4;head.add(w)}); // 수염
 });
 ball(.15,W,0,-.12,.38,1.35,.8,.6,head);   // 하얀 주둥이
 if(kind==='tiger'){[[-.12,.3,.35],[0,.36,.33],[.12,.3,.35]].forEach(([x,y,z])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.05,.16,.03),K);b.position.set(x,y,z);b.rotation.x=-.5;head.add(b)});
  [-1,1].forEach(d=>[0,.09].forEach(o=>{const b=new THREE.Mesh(new THREE.BoxGeometry(.16,.035,.03),K);b.position.set(d*.47,.02+o,.12);b.rotation.y=d*.9;head.add(b)}))}   // 호랑이 줄무늬
 if(kind==='lion'){const mn=new THREE.Mesh(new THREE.TorusGeometry(.5,.17,10,22),mat(0x9a5a28));mn.position.set(0,-.02,-.06);mn.castShadow=true;head.add(mn)}   // 사자 갈기
 ball(.04,PK,0,-.06,.47,1.3,.9,1,head);    // 코
 // 말린 꼬리
 const tail=new THREE.Group();tail.position.set(0,.45,-.38);g.add(tail);
 const tm=new THREE.Mesh(new THREE.TorusGeometry(.2,.075,10,18,Math.PI*1.3),F);tm.rotation.y=Math.PI/2;tm.position.set(0,.15,-.12);tm.castShadow=true;tail.add(tm);
 g.userData={legL,legR,armL,armR,head,tail,body};WG.add(g);return g}

window.ddCat3D=function(cv){const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));
const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x8a7a5a,.85));const dl=new THREE.DirectionalLight(0xffffff,.75);dl.position.set(2,4,5);sc.add(dl);const cam=new THREE.PerspectiveCamera(30,1,.01,100);
let piv=null,pop=0,t=0,drag=0,lx=0,rot=0,raf=0;const FR=-.45;
const draw=(c,sh)=>{if(piv)sc.remove(piv);const col=MYSH[sh|0]!=null?MYSH[sh|0]:MYSH[0];const g=makeCat(FUR[c]||FUR.o,col,false);WG.remove(g);g.updateMatrixWorld(true);const box=new THREE.Box3();g.traverse(o=>{if(o.isMesh&&o.geometry){o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);if(o.material&&o.material.color&&o.material.color.getHex()===new THREE.Color(col).getHex())box.union(bb)}});
 const ce=box.getCenter(new THREE.Vector3()),sz=box.getSize(new THREE.Vector3());g.position.sub(ce);piv=new THREE.Group();piv.add(g);sc.add(piv);const d=sz.y*3.1;cam.position.set(0,sz.y*.45,d);piv.position.y=-sz.y*.05;cam.lookAt(0,0,0);piv.scale.setScalar(.6);pop=1};
cv.addEventListener("pointerdown",e=>{drag=1;lx=e.clientX});addEventListener("pointermove",e=>{if(drag){rot+=(e.clientX-lx)*.012;lx=e.clientX}});addEventListener("pointerup",()=>{drag=0});
const fit=()=>{const w=cv.clientWidth||200,h=cv.clientHeight||200;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
const loop=()=>{if(!cv.isConnected||cv.offsetParent===null){raf=0;return}t+=.016;if(piv){if(pop>0){pop=Math.max(0,pop-.06);piv.scale.setScalar(.6*(1+Math.sin((1-pop)*Math.PI)*.15))}piv.rotation.y=FR+(drag?0:Math.sin(t*1.1)*.55)+rot}r.render(sc,cam);raf=requestAnimationFrame(loop)};
return{draw:(c,sh)=>{draw(c,sh);fit();if(!raf)raf=requestAnimationFrame(loop)},wake:()=>{fit();if(!raf)raf=requestAnimationFrame(loop)}}}})();