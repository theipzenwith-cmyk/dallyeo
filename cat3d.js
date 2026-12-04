/* 3D 냥이 미리보기 (2026-12-03 iframe X → 시트 안 캔버스에 바로) · 게임 makeCat 그대로 · window.ddCat3D(canvas) */
(function(){if(!window.THREE)return;
const FUR={w:"#ffffff",y:"#ffd84d",g:"#cfcfcf",o:"#ffad6e",b:"#a77d60"},MYSH=[0xe2492f,0x4a90d9,0x3fae6a,0xf08a3c,0x9b6bd6,0x2bb3a6,0xe6b422,0xd65f8f,0x2a2522,0xffffff];
const MAT={};const mat=c=>MAT[c]||(MAT[c]=new THREE.MeshLambertMaterial({color:c}));const WG=new THREE.Group();
const FACE={};function faceTex(c){if(FACE[c])return FACE[c];const cv=document.createElement("canvas");cv.width=cv.height=64;const x=cv.getContext("2d");x.fillStyle=c;x.fillRect(0,0,64,64);
 x.fillStyle="#2a2522";x.fillRect(16,26,7,9);x.fillRect(41,26,7,9);x.strokeStyle="#2a2522";x.lineWidth=3;x.beginPath();x.arc(28,40,4,0,Math.PI);x.arc(36,40,4,0,Math.PI);x.stroke();
 x.fillStyle="rgba(255,120,140,.55)";x.fillRect(8,38,8,5);x.fillRect(48,38,8,5);x.fillStyle="#2a2522";x.fillRect(2,34,8,2);x.fillRect(54,34,8,2);
 const t=new THREE.CanvasTexture(cv);t.magFilter=THREE.NearestFilter;return FACE[c]=t}
/* 🎁 액세서리 (2026-12-05 Ray 「보물 상자 → 액세서리 줍기 → 착용」) — 원시 도형으로 머리(head)·목에 붙임 · 한 번에 하나 */
const TRA=[["glasses","안경","👓"],["sun","선글라스","🕶️"],["straw","밀짚모자","👒"],["beanie","털모자","🧶"],["crown","왕관","👑"],["ribbon","리본","🎀"],["band","헤드밴드","🏃"],["scarf","목도리","🧣"],["medal","달려 메달","🏅"]]; /* medal = 주간 미션 상(묶음2) · 상자에선 안 나옴 */
function trWear(g,head,id){const M=(geo,c,x,y,z,par,r,sc)=>{const k=new THREE.Mesh(geo,mat(c));k.position.set(x,y,z);if(r)k.rotation.set(r[0],r[1],r[2]);if(sc)k.scale.set(sc[0],sc[1],sc[2]);k.castShadow=true;(par||head).add(k);return k},G=(x,y,z,r,par)=>{const q=new THREE.Group();q.position.set(x,y,z);if(r)q.rotation.set(r[0],r[1],r[2]);(par||head).add(q);return q};
 if(id==="glasses"||id==="sun"){const sn=id==="sun",c=sn?0x1d1d24:0x3b3f58;[-1,1].forEach(d=>{M(new THREE.TorusGeometry(.105,sn?.028:.022,8,20),c,d*.19,.05,.475);if(sn)M(new THREE.SphereGeometry(.1,16,12),0x2b3550,d*.19,.05,.47,null,null,[1,.86,.3]);M(new THREE.BoxGeometry(.022,.022,.2),c,d*.3,.07,.38,null,[0,d*.5,0])});M(new THREE.BoxGeometry(.13,.024,.024),c,0,.08,.49)}
 else if(id==="straw"){const h=G(0,.34,-.02,[-.1,0,.12]);M(new THREE.CylinderGeometry(.64,.64,.035,28),0xf3d27a,0,0,0,h);M(new THREE.CylinderGeometry(.3,.35,.24,24),0xf3d27a,0,.13,0,h);M(new THREE.CylinderGeometry(.355,.355,.07,24),0xff6b81,0,.05,0,h)}
 else if(id==="beanie"){M(new THREE.SphereGeometry(.5,24,12,0,Math.PI*2,0,Math.PI/2),0xff8fab,0,.1,0,null,null,[1.12,.85,.98]);M(new THREE.TorusGeometry(.48,.075,8,28),0xffc8d6,0,.12,0,null,[Math.PI/2,0,0],[1.14,1,1]);M(new THREE.SphereGeometry(.12,14,10),0xffffff,0,.56,0)}
 else if(id==="crown"){const h=G(.06,.47,-.02,[0,0,-.18]);M(new THREE.CylinderGeometry(.22,.2,.13,20),0xffcc33,0,0,0,h);for(let i=0;i<5;i++){const a=i/5*Math.PI*2;M(new THREE.ConeGeometry(.055,.13,8),0xffcc33,Math.sin(a)*.2,.12,Math.cos(a)*.2,h);M(new THREE.SphereGeometry(.03,8,6),0xfff3a0,Math.sin(a)*.2,.19,Math.cos(a)*.2,h)}M(new THREE.SphereGeometry(.05,10,8),0xff4d6d,0,0,.215,h,null,[1,1,.5])}
 else if(id==="ribbon"){const h=G(.27,.37,.12,[0,0,-.45]);M(new THREE.ConeGeometry(.11,.2,14),0xff6fa5,-.1,0,0,h,[0,0,-Math.PI/2]);M(new THREE.ConeGeometry(.11,.2,14),0xff6fa5,.1,0,0,h,[0,0,Math.PI/2]);M(new THREE.SphereGeometry(.055,10,8),0xff4f8b,0,0,0,h)}
 else if(id==="band"){M(new THREE.TorusGeometry(.46,.05,8,32),0xff5a5f,0,.2,0,null,[Math.PI/2,0,0],[1.08,.94,1]);M(new THREE.BoxGeometry(.12,.05,.02),0xffffff,0,.2,.445)}
 else if(id==="medal"){M(new THREE.TorusGeometry(.32,.03,6,26),0x4a7bd9,0,.9,0,g,[Math.PI/2+.25,0,0]);M(new THREE.CylinderGeometry(.12,.12,.035,22),0xffc933,0,.66,.42,g,[Math.PI/2-.2,0,0]);M(new THREE.CylinderGeometry(.07,.07,.04,16),0xfff0a0,0,.66,.43,g,[Math.PI/2-.2,0,0])}
 else if(id==="scarf"){M(new THREE.TorusGeometry(.36,.095,10,28),0x5bc0eb,0,.85,0,g,[Math.PI/2,0,0]);M(new THREE.BoxGeometry(.15,.32,.07),0x5bc0eb,.16,.68,.36,g,[.15,0,.18]);M(new THREE.BoxGeometry(.15,.04,.072),0xffffff,.165,.58,.375,g,[.15,0,.18])}}
function makeCat(fur,shirt,me,kind,acc){if(kind==='tiger')fur='#f2993a';if(kind==='lion')fur='#e8b45c';const g=new THREE.Group();const F=mat(fur),Sh=mat(shirt),P=mat(0x3b3f58),W=mat(0xffffff),K=mat(0x2a2522),PK=mat(0xff9fb0);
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
 g.userData={legL,legR,armL,armR,head,tail,body};if(acc){try{trWear(g,head,acc)}catch(_){}}WG.add(g);return g}

window.ddCat3D=function(cv){const r=new THREE.WebGLRenderer({canvas:cv,antialias:true,alpha:true});r.setPixelRatio(Math.min(2,devicePixelRatio||1));
const sc=new THREE.Scene();sc.add(new THREE.HemisphereLight(0xffffff,0x8a7a5a,.85));const dl=new THREE.DirectionalLight(0xffffff,.75);dl.position.set(2,4,5);sc.add(dl);const cam=new THREE.PerspectiveCamera(30,1,.01,100);
/* 12-05 Ray 「정면만 · 가만히 · 1.3배 · 발 밑 여백」 — 돌기·끌어 돌리기 X · 바뀔 때만 한 번 그림 · 착용 액세서리(trWear) 같이 */
let piv=null;
const draw=(c,sh,acc)=>{if(piv)sc.remove(piv);const col=MYSH[sh|0]!=null?MYSH[sh|0]:MYSH[0];const g=makeCat(FUR[c]||FUR.o,col,false,undefined,acc||"");WG.remove(g);g.updateMatrixWorld(true);const box=new THREE.Box3();g.traverse(o=>{if(o.isMesh&&o.geometry){o.geometry.computeBoundingBox();const bb=o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld);if(o.material&&o.material.color&&o.material.color.getHex()===new THREE.Color(col).getHex())box.union(bb)}});
 const ce=box.getCenter(new THREE.Vector3()),sz=box.getSize(new THREE.Vector3());g.position.sub(ce);piv=new THREE.Group();piv.add(g);sc.add(piv);const d=sz.y*5.4;cam.position.set(0,0,d);piv.position.y=-sz.y*.29;cam.lookAt(0,0,0)};
const fit=()=>{const w=cv.clientWidth||260,h=cv.clientHeight||260;r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix()};
const paint=()=>{try{r.render(sc,cam)}catch(e){}};
return{draw:(c,sh,acc)=>{draw(c,sh,acc);fit();paint();requestAnimationFrame(()=>{fit();paint()})},wake:()=>{fit();paint()},snap:()=>{fit();if(!piv)return "";paint();const W=cv.width,H=cv.height,s=Math.round(H*.74),x=Math.round(W/2-s/2),y=Math.max(0,Math.round(H*.35-s/2)),o=document.createElement("canvas");o.width=o.height=192;const q=o.getContext("2d");q.fillStyle="#FFD83A";q.fillRect(0,0,192,192);q.drawImage(cv,x,y,s,s,0,0,192,192);let u=o.toDataURL("image/webp",.85);if(!/^data:image\/webp/.test(u))u=o.toDataURL("image/jpeg",.85);return u}}}})();