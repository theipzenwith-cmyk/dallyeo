/* 냥이 미니게임 3종 (12-06) — 피드 카드 안에서 바로 함 (Ray 「굳이 모달 안 해도 될 듯 · 피드 카드 안에서 그냥 하게 · 대단한 거 아니니깐」)
   카드 표지를 누를 때만 받아 옴 · 새 그림·글꼴 없음 · 기록은 폰 안(dd_mini)만 → 내 프로필에 쌓임
   ★애드센스: 카드 안엔 광고 없음 · 한 번에 한 카드만 켜짐(다른 카드 누르면 앞 카드는 표지로) */
(function(){
var CSS='.mgk.on{background:#FFF8EE!important;color:#161616;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}.mgk.on *{-webkit-tap-highlight-color:transparent}'
+'.mgk .mgh{display:flex;align-items:center;gap:8px;padding:12px 14px 0}.mgk .mgh b{flex:1;font:800 15px system-ui,sans-serif}.mgk .mgh button{border:0;background:#0000000d;border-radius:99px;padding:6px 12px;font:700 13px system-ui;color:#555;cursor:pointer}'
+'.mgk .mgw{position:absolute;inset:44px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:6px 14px 14px;gap:8px;text-align:center}'
+'.mgk .mgs{font-size:14px;color:#6b6b6b;margin:0;line-height:1.45;word-break:keep-all}.mgk .mgn{font:900 34px/1.1 system-ui;letter-spacing:-1px;margin:0}'
+'.mgk .mgp{width:100%;flex:1;min-height:0;border-radius:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font:800 21px system-ui;cursor:pointer;touch-action:none;transition:background .12s}'
+'.mgk .mgp img{width:42%;max-width:140px;height:auto;pointer-events:none;animation:mgpop .18s cubic-bezier(.2,1.6,.4,1)}@keyframes mgpop{from{transform:scale(.3)}}'
+'.mgk .mgb{border:0;border-radius:14px;background:#7B4FD6;color:#fff;font:800 16px system-ui;padding:12px 26px;cursor:pointer}'
+'.mgk .mgt{position:relative;width:100%;height:96px;flex:none;border-radius:16px;background:linear-gradient(#cfe9ff 0 74%,#9fd66b 74% 80%,#86c457 80%);overflow:hidden}.mgk .mgt i{position:absolute;right:14px;top:0;bottom:0;border-right:4px dashed #E5484D}.mgk .mgt img{position:absolute;left:8px;top:10px;height:56px;width:auto;transition:transform .08s}'
+'.mgk .mgg{display:grid;grid-template-columns:repeat(4,1fr);gap:7px;width:100%;touch-action:none}.mgk .mgc{aspect-ratio:1/1;border:0;border-radius:12px;background:#7B4FD6;color:#fff;font-size:20px;display:grid;place-items:center;cursor:pointer;padding:4px;transition:transform .15s}.mgk .mgc.o{background:#FFE9D2}.mgk .mgc.ok{background:#DDF3E3}.mgk .mgc img{width:84%;height:auto;pointer-events:none}'
+'.mgk .spr{display:block;overflow:hidden;aspect-ratio:1/1;pointer-events:none}.mgk .spr img{display:block;height:100%;width:auto;max-width:none!important;animation:none!important}.mgk .spr.an img{animation:mgspr var(--d,.6s) steps(var(--n)) infinite!important}@keyframes mgspr{to{transform:translateX(-100%)}}.mgk .mgp .spr{height:58%;max-height:190px;animation:mgpop .18s cubic-bezier(.2,1.6,.4,1)}.mgk .mgt .spr{position:absolute;left:0;bottom:2px;height:92px;transition:transform .08s}.mgk .mgc .spr{width:100%}'
+'.mgk .mgl{display:flex;gap:5px;flex-wrap:wrap;justify-content:center}.mgk .mgl span{background:#f1ece2;border-radius:9px;padding:4px 8px;font:700 13px system-ui}';
var FACES=[0,1,2,3,4,5,6],NM={rt:'⚡ 반응속도',tap:'🏃 탭탭 달리기',pair:'🐾 냥이 짝 맞추기'};
var K=null,T=[],B0='/',G='',RAF=0;
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
function later(f,ms){T.push(setTimeout(f,ms))}
function clr(){T.forEach(clearTimeout);T=[];if(RAF)cancelAnimationFrame(RAF);RAF=0}
function now(){return performance.now()}
function sec(ms,d){return (ms/1000).toFixed(d)+'초'}
function load(){try{var L=JSON.parse(localStorage.getItem('dd_mini')||'[]');return Array.isArray(L)?L:[]}catch(e){return[]}}
function best(g){var b=null;load().forEach(function(r){if(r.g===g&&(!b||r.s<b.s))b=r});return b}
function save(r){var b=best(r.g);r.t=Date.now();try{var L=load();L.unshift(r);localStorage.setItem('dd_mini',JSON.stringify(L.slice(0,60)))}catch(e){}return !b||r.s<b.s}
function spr(k,n,an,d){return '<span class="spr'+(an?' an':'')+'" style="--n:'+n+';--d:'+(d||.6)+'s"><img src="'+B0+'img/mini/'+k+'.webp" alt=""></span>'}
function fc(i){return '<span class="spr"><img src="'+B0+'img/mini/face.webp" alt="" style="transform:translateX(-'+(i*100/7)+'%)"></span>'}
function body(){var w=K.querySelector('.mgw');w.innerHTML='';clr();return w}
function result(big,sub,isBest,again){var w=body();
 w.appendChild(el('p','mgs',isBest?'🎉 내 최고 기록!':'이번 기록'));w.appendChild(el('p','mgn',big));if(sub)w.appendChild(sub);
 var b=best(G);if(b&&!isBest)w.appendChild(el('p','mgs','내 최고 '+fmt(b)));
 w.appendChild(el('p','mgs','기록은 내 프로필에 쌓여요.'));
 var a=el('button','mgb','한 판 더');a.type='button';a.onclick=again;w.appendChild(a)}
function fmt(r){return r.g==='rt'?sec(r.s,3):r.g==='tap'?sec(r.s,2):sec(r.s,1)+' · '+r.f+'번 뒤집기'}

/* 1) 반응속도 — 다섯 번 평균 */
function rt(){var w=body(),R=[],st=0,t0=0;
 var p=el('div','mgp',spr('idle',2,1,1.2)+'여기를 누르면 시작'),n=el('p','mgs','냥이가 튀어나오면 바로 톡! · 5번 평균');p.style.background='#f1ece2';w.appendChild(p);w.appendChild(n);
 function wait(){st=1;p.style.background='#f1ece2';p.innerHTML=spr('idle',2,1,1.2)+'기다려…';n.textContent=(R.length+1)+' / 5';later(show,1200+Math.random()*2200)}
 function show(){st=2;p.style.background='#FFE27A';p.innerHTML=spr('pop',4,1,.45)+'지금!';t0=now()}
 p.addEventListener('pointerdown',function(e){e.preventDefault();
  if(st===0)return wait();
  if(st===1){clr();st=3;p.style.background='#FFD6D6';p.innerHTML=spr('idle',2,0)+'너무 빨라!';later(wait,1000);return}
  if(st===2){var ms=Math.round(now()-t0);R.push(ms);st=3;p.style.background='#E8F7EC';p.innerHTML=spr('pop',4,1,.6)+sec(ms,3);
   if(R.length<5)later(wait,800);else later(function(){var avg=Math.round(R.reduce(function(a,b){return a+b},0)/R.length),l=el('div','mgl',R.map(function(x){return '<span>'+sec(x,3)+'</span>'}).join(''));
    result('평균 '+sec(avg,3),l,save({g:'rt',s:avg}),rt)},700)}})}

/* 2) 탭탭 달리기 — 40번 두드리면 결승 */
function tap(){var w=body(),N=40,k=0,t0=0,done=0;
 var tr=el('div','mgt','<i></i>'+spr('run',8,0)),im=tr.querySelector('.spr'),ri=im.querySelector('img'),n=el('p','mgn','0.00초'),p=el('div','mgp','여기를 톡톡!');
 p.style.background='#FFE27A';w.appendChild(tr);w.appendChild(n);w.appendChild(p);
 function tick(){if(done)return;n.textContent=sec(now()-t0,2);RAF=requestAnimationFrame(tick)}
 p.addEventListener('pointerdown',function(e){e.preventDefault();if(done)return;if(!k){t0=now();tick()}k++;
  var x=(tr.clientWidth-im.clientWidth-26)*k/N;im.style.transform='translateX('+x+'px)';ri.style.transform='translateX(-'+((k%8)*12.5)+'%)';p.textContent=(N-k)+'번 남았어요';
  if(k>=N){done=1;var ms=Math.round(now()-t0);n.textContent=sec(ms,2);p.textContent='도착!';im.outerHTML='<span class="spr an" style="--n:4;--d:.45s;position:absolute;right:0;bottom:2px;height:92px"><img src="'+B0+'img/mini/pop.webp" alt=""></span>';later(function(){result(sec(ms,2),null,save({g:'tap',s:ms}),tap)},600)}})}

/* 3) 짝 맞추기 — 4×3, 6쌍 */
function pair(){var w=body(),F=FACES.slice().sort(function(){return Math.random()-.5}).slice(0,6),D=F.concat(F).sort(function(){return Math.random()-.5}),op=[],got=0,fl=0,t0=0,lock=0;
 var n=el('p','mgs','같은 냥이 두 장을 찾아요 · 0번 뒤집기'),g=el('div','mgg');
 D.forEach(function(f){var c=el('button','mgc','🐾');c.type='button';c.dataset.f=f;g.appendChild(c)});w.appendChild(g);w.appendChild(n);
 g.addEventListener('pointerdown',function(e){var c=e.target.closest('.mgc');if(!c||lock||c.classList.contains('o'))return;e.preventDefault();if(!t0)t0=now();
  c.classList.add('o');c.innerHTML=fc(+c.dataset.f);fl++;n.textContent=fl+'번 뒤집기';op.push(c);
  if(op.length<2)return;var a=op[0],b=op[1];op=[];
  if(a.dataset.f===b.dataset.f){a.classList.add('ok');b.classList.add('ok');if(++got===6){var ms=Math.round(now()-t0);later(function(){result(sec(ms,1),el('p','mgs',fl+'번 뒤집었어요'),save({g:'pair',s:ms,f:fl}),pair)},500)}}
  else{lock=1;later(function(){[a,b].forEach(function(x){x.classList.remove('o');x.innerHTML='🐾'});lock=0},650)}})}

var RUN={rt:rt,tap:tap,pair:pair};
function shut(){if(!K)return;clr();var k=K;K=null;k.classList.remove('on');k.innerHTML=k._cover;k.setAttribute('data-mini',k._g)}
function stop(e){e.stopPropagation()}
window.DDMINI=function(g,base,host){if(!RUN[g]||!host)return;B0=base||'/';G=g;if(K)shut();
 if(!document.getElementById('mgcss')){var s=el('style');s.id='mgcss';s.textContent=CSS;document.head.appendChild(s)}
 K=host;host._cover=host.innerHTML;host._g=host.getAttribute('data-mini')||g;host.removeAttribute('data-mini');host.classList.add('on');
 host.innerHTML='<div class="mgh"><b>'+NM[g]+'</b><button type="button">그만</button></div><div class="mgw"></div>';
 host.querySelector('.mgh button').onclick=function(e){e.stopPropagation();shut()};
 if(!host._bound){host._bound=1;host.addEventListener('click',stop);host.addEventListener('dblclick',function(e){e.preventDefault()});host.addEventListener('contextmenu',function(e){e.preventDefault()})}
 try{RUN[g]()}catch(e){K.querySelector('.mgw').innerHTML='<p class="mgs">잠깐 문제가 생겼어요. 「그만」 누르고 다시 해 주세요.</p>';try{console.warn('part_error','mini',e)}catch(_){}}};
})();
