/* 냥이 미니게임 3종 (12-06) — 톡톡 피드 「한 판 하기」 누를 때만 받아 옴 · 새 그림·글꼴 없음 · 기록은 폰 안(dd_mini)만
   ★애드센스: 이 화면 안엔 광고 없음 · 누르는 자리는 화면 아래 끝(앵커 광고 자리)에서 떨어지게 */
(function(){
var CSS='#mgm{position:fixed;inset:0;z-index:2147483000;background:#fff;color:#161616;display:flex;flex-direction:column;font-family:system-ui,sans-serif;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent}#mgm *{-webkit-tap-highlight-color:transparent}'
+'#mgm .mgx{display:flex;align-items:center;gap:10px;padding:10px 16px 10px 12px;border-bottom:1px solid #eee;padding-top:calc(env(safe-area-inset-top) + 10px)}#mgm .mgx button{display:inline-grid;place-items:center;width:44px;height:44px;margin-left:-6px;border:0;background:none;color:#161616;cursor:pointer;padding:0}#mgm .mgx b{font:700 17px "Noto Sans KR",system-ui,sans-serif}'
+'#mgm .mgw{flex:1;display:flex;flex-direction:column;align-items:center;padding:14px 16px 120px;gap:12px;overflow:auto;text-align:center}'
+'#mgm .mgs{font-size:15px;color:#6b6b6b;margin:0;line-height:1.5;word-break:keep-all}#mgm .mgn{font:900 40px/1.1 system-ui;letter-spacing:-1px;margin:0}'
+'#mgm .mgp{width:100%;max-width:420px;flex:none;height:min(52vh,380px);border-radius:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;font:800 22px system-ui;cursor:pointer;touch-action:manipulation;transition:background .12s}'
+'#mgm .mgp img{width:46%;max-width:170px;height:auto;pointer-events:none;animation:mgpop .18s cubic-bezier(.2,1.6,.4,1)}@keyframes mgpop{from{transform:scale(.3)}}'
+'#mgm .mgb{border:0;border-radius:16px;background:#7B4FD6;color:#fff;font:800 17px system-ui;padding:14px 28px;cursor:pointer}#mgm .mgb.l{background:#f1f0ec;color:#161616}'
+'#mgm .mgt{position:relative;width:100%;max-width:420px;height:96px;border-radius:18px;background:#f1f0ec;overflow:hidden}#mgm .mgt i{position:absolute;right:16px;top:0;bottom:0;border-right:4px dashed #E5484D}#mgm .mgt img{position:absolute;left:8px;top:14px;height:68px;width:auto;transition:transform .08s}'
+'#mgm .mgg{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;max-width:360px}#mgm .mgc{aspect-ratio:1/1.08;border:0;border-radius:16px;background:#7B4FD6;color:#fff;font-size:26px;display:grid;place-items:center;cursor:pointer;padding:6px;transition:transform .15s}#mgm .mgc.o{background:#FFF3E8}#mgm .mgc.ok{background:#E8F7EC}#mgm .mgc img{width:82%;height:auto;pointer-events:none}'
+'#mgm .mgl{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}#mgm .mgl span{background:#f1f0ec;border-radius:10px;padding:5px 9px;font:700 14px system-ui}';
var FACES=['01','03','04','07','08','10','12'],NM={rt:'⚡ 반응속도',tap:'🏃 탭탭 달리기',pair:'🐾 냥이 짝 맞추기'};
var M=null,T=[],B0='/',G='';
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function later(f,ms){T.push(setTimeout(f,ms))}
function clr(){T.forEach(clearTimeout);T=[];if(M&&M._raf)cancelAnimationFrame(M._raf)}
function now(){return performance.now()}
function sec(ms,d){return (ms/1000).toFixed(d)+'초'}
function load(){try{var L=JSON.parse(localStorage.getItem('dd_mini')||'[]');return Array.isArray(L)?L:[]}catch(e){return[]}}
function best(g){var b=null;load().forEach(function(r){if(r.g===g&&(!b||r.s<b.s))b=r});return b}
function save(r){var b=best(r.g);r.t=Date.now();try{var L=load();L.unshift(r);localStorage.setItem('dd_mini',JSON.stringify(L.slice(0,60)))}catch(e){}return !b||r.s<b.s}
function face(){return B0+'img/char/face/f'+FACES[Math.floor(Math.random()*FACES.length)]+'.webp'}
function body(){var w=M.querySelector('.mgw');w.innerHTML='';clr();return w}
function result(big,sub,isBest,again){var w=body();
 w.appendChild(el('p','mgs',isBest?'🎉 내 최고 기록!':'이번 기록'));w.appendChild(el('p','mgn',big));if(sub)w.appendChild(sub);
 var b=best(G);if(b&&!isBest)w.appendChild(el('p','mgs','내 최고 '+fmt(b)));
 w.appendChild(el('p','mgs','기록은 내 프로필에 쌓여요.'));
 var a=el('button','mgb','한 판 더');a.type='button';a.onclick=again;w.appendChild(a)}
function fmt(r){return r.g==='rt'?sec(r.s,3):r.g==='tap'?sec(r.s,2):sec(r.s,1)+' · '+r.f+'번 뒤집기'}

/* 1) 반응속도 — 다섯 번 평균 */
function rt(){var w=body(),R=[],st=0,t0=0;
 w.appendChild(el('p','mgs','회색 칸에 냥이가 튀어나오면 바로 톡!<br>다섯 번 해서 평균을 내요.'));
 var p=el('div','mgp','누르면 시작'),n=el('p','mgs','');p.style.background='#f1f0ec';w.appendChild(p);w.appendChild(n);
 function wait(){st=1;p.style.background='#f1f0ec';p.innerHTML='기다려…';n.textContent=(R.length+1)+' / 5';later(show,1200+Math.random()*2200)}
 function show(){st=2;p.style.background='#FFE27A';p.innerHTML='<img src="'+face()+'" alt="">지금!';t0=now()}
 p.addEventListener('pointerdown',function(e){e.preventDefault();
  if(st===0)return wait();
  if(st===1){clr();st=3;p.style.background='#FFD6D6';p.innerHTML='너무 빨라!';later(wait,1000);return}
  if(st===2){var ms=Math.round(now()-t0);R.push(ms);st=3;p.style.background='#E8F7EC';p.innerHTML=sec(ms,3);
   if(R.length<5)later(wait,800);else later(function(){var avg=Math.round(R.reduce(function(a,b){return a+b},0)/R.length),l=el('div','mgl',R.map(function(x){return '<span>'+sec(x,3)+'</span>'}).join(''));
    result('평균 '+sec(avg,3),l,save({g:'rt',s:avg}),rt)},700)}})}

/* 2) 탭탭 달리기 — 40번 두드리면 결승 */
function tap(){var w=body(),N=40,k=0,t0=0,done=0;
 w.appendChild(el('p','mgs','아래 칸을 마구 두드려서<br>냥이를 결승선까지 보내요.'));
 var tr=el('div','mgt','<i></i><img src="'+B0+'img/char/icon_run.webp" alt="">'),im=tr.querySelector('img'),n=el('p','mgn','0.00초'),p=el('div','mgp','여기를 톡톡!');
 p.style.background='#FFE27A';w.appendChild(tr);w.appendChild(n);w.appendChild(p);
 function tick(){if(done)return;n.textContent=sec(now()-t0,2);M._raf=requestAnimationFrame(tick)}
 p.addEventListener('pointerdown',function(e){e.preventDefault();if(done)return;if(!k){t0=now();tick()}k++;
  var x=(tr.clientWidth-im.clientWidth-28)*k/N;im.style.transform='translateX('+x+'px) translateY('+(k%2?-6:0)+'px)';p.textContent=(N-k)+'번 남았어요';
  if(k>=N){done=1;var ms=Math.round(now()-t0);n.textContent=sec(ms,2);p.textContent='도착!';later(function(){result(sec(ms,2),null,save({g:'tap',s:ms}),tap)},600)}})}

/* 3) 짝 맞추기 — 3×4, 6쌍 */
function pair(){var w=body(),F=FACES.slice().sort(function(){return Math.random()-.5}).slice(0,6),D=F.concat(F).sort(function(){return Math.random()-.5}),op=[],got=0,fl=0,t0=0,lock=0;
 w.appendChild(el('p','mgs','같은 냥이 두 장을 찾아요.'));var n=el('p','mgs','0번 뒤집기'),g=el('div','mgg');
 D.forEach(function(f){var c=el('button','mgc','🐾');c.type='button';c.dataset.f=f;g.appendChild(c)});w.appendChild(g);w.appendChild(n);
 g.addEventListener('pointerdown',function(e){var c=e.target.closest('.mgc');if(!c||lock||c.classList.contains('o'))return;e.preventDefault();if(!t0)t0=now();
  c.classList.add('o');c.innerHTML='<img src="'+B0+'img/char/face/f'+c.dataset.f+'.webp" alt="">';fl++;n.textContent=fl+'번 뒤집기';op.push(c);
  if(op.length<2)return;var a=op[0],b=op[1];op=[];
  if(a.dataset.f===b.dataset.f){a.classList.add('ok');b.classList.add('ok');if(++got===6){var ms=Math.round(now()-t0);later(function(){result(sec(ms,1),el('p','mgs',fl+'번 뒤집었어요'),save({g:'pair',s:ms,f:fl}),pair)},500)}}
  else{lock=1;later(function(){[a,b].forEach(function(x){x.classList.remove('o');x.innerHTML='🐾'});lock=0},650)}})}

var RUN={rt:rt,tap:tap,pair:pair};
function shut(){if(!M)return;clr();M.remove();M=null;document.documentElement.style.overflow='';removeEventListener('popstate',onPop);try{window.ddMiniDone&&window.ddMiniDone()}catch(e){}}
function onPop(){shut()}
function close(){if(history.state&&history.state.mini)history.back();else shut()}
window.DDMINI=function(g,base){if(!RUN[g])return;B0=base||'/';G=g;if(M)shut();
 if(!document.getElementById('mgcss')){var s=el('style');s.id='mgcss';s.textContent=CSS;document.head.appendChild(s)}
 M=el('div','','<div class="mgx"><button type="button" aria-label="닫기"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button><b>'+NM[g]+'</b></div><div class="mgw"></div>');
 M.id='mgm';M.setAttribute('role','dialog');M.setAttribute('aria-modal','true');M.querySelector('.mgx button').onclick=close;
 M.addEventListener('dblclick',function(e){e.preventDefault()});M.addEventListener('contextmenu',function(e){e.preventDefault()});
 document.body.appendChild(M);document.documentElement.style.overflow='hidden';
 try{history.pushState({mini:g},'',location.href)}catch(e){}addEventListener('popstate',onPop);
 try{RUN[g]()}catch(e){var w=M.querySelector('.mgw');w.innerHTML='<p class="mgs">잠깐 문제가 생겼어요. 닫고 다시 해 주세요.</p>';try{console.warn('part_error','mini',e)}catch(_){}}};
})();
