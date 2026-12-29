'use strict';
const $=s=>document.querySelector(s), {mobs:M,items:I,recipes:R}=DB;
const icons={
 book:'M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2v15',
 box:'M3 7l9-5 9 5v10l-9 5-9-5z M3 7l9 5 9-5 M12 12v10 M7.5 4.5l9 5',
 craft:'M4 20a2 2 0 0 1 0-3l9-9 3 3-9 9a2 2 0 0 1-3 0z M8 4q5-4 10 1l4 4-4 4-4-4q0-3-6-5z',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 list:'M3 5h2M9 5h12M3 12h2M9 12h12M3 19h2M9 19h12',
 mark:'M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1z',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0 M16 16l5 5',
 close:'M5 5l14 14M19 5 5 19',up:'M5 15l7-7 7 7',down:'M6 9l6 6 6-6',
 pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0 M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 copy:'M9 8h10a2 2 0 0 1 2 2v10a1 1 0 0 1-1 1H10a2 2 0 0 1-2-2V9z M4 16H3V4a1 1 0 0 1 1-1h12v1',
 link:'M10 13a5 5 0 0 0 7 0l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-4 4a5 5 0 0 0 7 7l2-2',
 check:'M4 12l5 5L20 6'
};
const icon=n=>`<svg class="svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${icons[n]}"/></svg>`;
document.querySelectorAll('i[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
const types=['수동적','중립적','적대적','보스'],base=Object.keys(M),ids=Object.keys(I),q=$('#q'),dlg=$('#detail');
const featured='creeper zombie skeleton enderman pig cow sheep chicken wolf bee slime axolotl warden blaze breeze frostbite wither ender_dragon'.split(' ');
const keys=[...new Set([...featured,...base.sort((a,b)=>M[a].name.localeCompare(M[b].name,'ko'))])];
const sources={},uses={},made={},tags=['전체','제작대','제련·요리','양조기'];
for(const x of keys)for(const [d] of M[x].drops)(sources[d]??=new Set()).add(x);
R.forEach(([x,method,g,n,info,extra],k)=>{
  (made[x]??=[]).push(k);
  for(const y of new Set([...g,...extra].filter(Boolean)))(uses[y]??=[]).push(k);
});
const cats=r=>['제작대','순서 무관'].includes(r[1])?1:r[1]==='양조기'?3:r[1]==='석재 절단기'?4:2;
const norm=s=>s.toLowerCase().replace(/minecraft:|[\s_·-]/g,'');
const names=x=>[I[x],x].join(' ');
const what=k=>R[k][0]==='firework_rocket'?(R[k][2].includes('firework_star')?'폭죽 로켓 · 폭발형':'폭죽 로켓 · 기본형'):R[k][1]==='양조기'&&R[k][0]==='potion'?R[k][4].split(' · ').at(-1):I[R[k][0]];
const rk=R.map(([x,method,g,n,note,e],k)=>norm([what(k),names(x),method,...g.concat(e).filter(Boolean).map(names)].join(' ')));
const mk=Object.fromEntries(keys.map(x=>{const m=M[x];return [x,norm([m.name,m.en,x,m.place,m.dim,...m.bio,...m.drops.flatMap(([i,n])=>[names(i),n])].join(' '))]}));
let tab=0,filter=0,dim='전체 차원',order='기본순',list=false,level=0,stack=[],saved=new Set();
try{saved=new Set(JSON.parse(localStorage.mobNotesV1||'[]').filter(i=>M[i]))}catch{}
const mob=(x,size='')=>`<span role="img" aria-label="${M[x].name}" class="mob ${size}" style="background-position:${M[x].k%10*100/9}% ${Math.floor(M[x].k/10)*100/9}%"></span>`;
const item=x=>{const k=ids.indexOf(x);return !x||k<0?'':`<span class="item" role="img" aria-label="${I[x]}" title="${I[x]}" style="background-position:${(k%24)*100/23}% ${Math.floor(k/24)*100/18}%"></span>`};
const badge=t=>`<span class="badge t${t}">${types[t]}</span>`;
const mark=x=>`<button class="mark ${saved.has(x)?'on':''}" data-save="${x}" aria-pressed="${saved.has(x)}" aria-label="${M[x].name} 저장" title="저장함">${icon('mark')}</button>`;
const copy=s=>`<button data-copy="${s}" class="copy" title="복사" aria-label="${s} 복사">${icon('copy')}</button>`;
const titleId=x=>`<div class="id"><code>minecraft:${x}</code>${copy('minecraft:'+x)}</div>`;
const paint=x=>({creeper:0,zombie:1,skeleton:2,enderman:3,pig:4,cow:5,sheep:0,chicken:6,blaze:5,ghast:4,ender_dragon:3,wither:2,axolotl:4,bee:5,slime:0}[x]??M[x].k%7);
const stage=x=>`<div class="stage c${paint(x)}">${badge(M[x].t)}<span class="shadow"></span>${mob(x)}</div>`;
const compact=(x)=>[...new Set(M[x].drops.map(d=>d[0]))].filter(y=>!y.startsWith('music_disc_')||y===M[x].drops.find(d=>d[0].startsWith('music_disc_'))?.[0]);
function card(x){
 const m=M[x],ds=compact(x),num=new Set(m.drops.map(d=>d[0])).size;
 return `<article class="card">${stage(x)}${mark(x)}<div class="info"><h2><button class="cover" data-go="mob/${x}">${m.name}</button></h2>${titleId(x)}
 <div class="where">${icon('pin')}${m.place}</div></div>
 <div class="loot"><span>드랍</span>${ds.slice(0,3).map(y=>`<button data-go="item/${y}" title="${I[y]}">${item(y)}</button>`).join('')||'<small>없음</small>'}${num>3?`<small>+${num-3}</small>`:''}</div></article>`
}
function itemCard(x){
 const s=[...sources[x]];
 return `<article class="card tile"><div class="square">${item(x)}</div><div><h2><button class="cover" data-go="item/${x}">${I[x]}</button></h2><small>드랍 몹 ${s.length}종 · 조합법 ${uses[x]?.length||0}개</small></div></article>`
}
function recipeCard(k){
 const [x,method,g,n]=R[k];
 return `<article class="card tile"><div class="square">${item(x)}</div><div><h2><button class="cover" data-go="recipe/${k}">${what(k)}${n>1?' ×'+n:''}</button></h2><small>${method==='순서 무관'?'제작대 · 순서 무관':method}</small></div></article>`
}
const select=(id,label,values,v)=>`<label class="select"><select id="${id}" aria-label="${label}">${values.map(a=>`<option ${a===v?'selected':''}>${a}</option>`).join('')}</select>${icon('down')}</label>`;
function filterIcon(i){
 if(tab===0||tab===3){
  if(i)return `<i class="dot t${i-1}"></i>`;
  return `<span aria-hidden="true">${item('compass')}</span>`;
 }
 const images=tab===1?['chest','crafting_table','crafting_table']:['book','crafting_table','furnace','brewing_stand'];
 return `<span aria-hidden="true" class="filter-art${tab===1&&i===2?' unavailable':''}">${item(images[i])}</span>`;
}
function controls(){
 const mobs=tab===0||tab===3;
 const arr=mobs?['전체',...types]:tab===1?['전체','조합법 있음','조합법 없음']:tags;
 $('#controls').innerHTML=`<div class="filters">${arr.map((a,i)=>`<button aria-pressed="${filter===i}" data-filter="${i}">${filterIcon(i)}${a}${filter===i?' <b id="count"></b>':''}</button>`).join('')}</div>
 <div class="tools">${mobs?select('dim','차원',['전체 차원','오버월드','네더','엔드','미사용 몹'],dim):''}
 ${select('order','정렬',['기본순','가나다순','영문순'],order)}
 ${mobs?`<div class="switch"><button data-list="0" aria-label="카드 보기" aria-pressed="${!list}">${icon('grid')}</button><button data-list="1" aria-label="목록 보기" aria-pressed="${list}">${icon('list')}</button></div>`:''}</div>`;
 document.querySelectorAll('[data-tab]').forEach(el=>el.setAttribute('aria-pressed',+el.dataset.tab===tab));
 q.placeholder=['몹 이름, 영문 ID, 드랍 아이템, 출현 장소 검색','아이템 이름, 영문 ID, 드랍 몹 검색','결과물, 재료, 제작 방식 검색','저장한 몹 검색'][tab];
 draw()
 const active=$('.filters [aria-pressed=true]'),bar=$('.filters');
 bar.scrollLeft=active.offsetLeft-(bar.clientWidth-active.offsetWidth)/2;
}
function draw(){
 const query=norm(q.value),match=s=>s.includes(query);
 $('#total').textContent=saved.size; $('#clear').hidden=!q.value; $('kbd').hidden=!!q.value;
 let a,f,ko,en;
 if(tab===0||tab===3){
  a=keys.filter(x=>(tab!==3||saved.has(x))&&(!filter||M[x].t===filter-1)&&(dim==='전체 차원'||M[x].dim.includes(dim))&&match(mk[x]));
  f=card;ko=x=>M[x].name;en=x=>M[x].en
 }else if(tab===1){
  a=Object.keys(sources).filter(x=>(!filter||(filter===1)===!!uses[x])&&match(norm(names(x)+' '+[...sources[x]].map(m=>M[m].name+m).join(' '))));
  f=itemCard;ko=x=>I[x];en=x=>x
 }else{
  a=R.map((_,i)=>i).filter(k=>(!filter||cats(R[k])===filter)&&match(rk[k]));
  f=recipeCard;ko=what;en=k=>R[k][0]
 }
 if(order!=='기본순'||query){
  const score=x=>!query?0:[ko(x),en(x)].some(s=>norm(s)===query)?0:[ko(x),en(x)].some(s=>norm(s).startsWith(query))?1:2;
  const label=order==='영문순'?en:ko;
  a.sort((x,y)=>score(x)-score(y)||(order==='기본순'?0:label(x).localeCompare(label(y),'ko')))
 }
 $('#count').textContent=a.length;$('#results').textContent='결과 '+a.length+'개';
 $('#cards').className=(tab===1||tab===2)?'tiles':list?'list':'';
 $('#cards').innerHTML=a.map(f).join('')||`<div class="empty">${icon(tab===3?'mark':'search')}<h2>${tab===3&&!saved.size?'아직 저장한 몹이 없어요':'검색 결과가 없어요'}</h2><button data-tab="${tab===3?0:tab}">${tab===3?'몹 도감 열기':'검색 및 필터 초기화'}</button></div>`;
}
const note={
 rotten_flesh:'성직자 주민에게 팔아 에메랄드를 얻거나 늑대에게 먹일 수 있어요.',
 trident:'근접 공격과 투척에 사용해요. 수선이나 충절 같은 마법을 부여할 수 있어요.',
 totem_of_undying:'주 손이나 보조 손에 들고 있으면 치명적인 피해를 한 번 막아 줘요.',
 ender_pearl:'던지면 착지 지점으로 순간이동해요.',phantom_membrane:'모루에서 겉날개를 수리할 때도 써요.',
 saddle:'길들인 말이나 돼지, 스트라이더 등에 장착해 올라탈 수 있어요.',seagrass:'거북을 유인하거나 교배할 때 써요.',
 sculk_catalyst:'주변에서 경험치를 주는 몹이 죽으면 스컬크가 퍼져요.',ominous_bottle:'마시면 흉조 효과를 얻어요. 마을이나 시련 생성기 근처에서 다른 징조로 바뀌어요.',
 tropical_fish:'식량으로 사용할 수 있어요. 아홀로틀 교배에는 살아 있는 열대어가 담긴 양동이가 필요해요.',
 ice_ball:'던져서 대상을 얼리는 데 써요.',tipped_arrow:'활이나 쇠뇌로 발사하면 맞은 대상에게 물약 효과를 줘요.',
 crossbow:'화살이나 폭죽 로켓을 장전해 발사해요.',stone_sword:'근접 전투에 사용하는 무기예요.',
 blaze_rod:'블레이즈 가루를 만들어 양조기 연료나 엔더의 눈 재료로 써요.',ender_eye:'던져서 근거지 방향을 찾거나 엔드 차원문 틀을 채울 때 써요.',
 leather:'책, 꾸러미, 가죽 갑옷 등을 만들 수 있어요.',bone:'늑대에게 주면 길들일 수 있어요.',glow_ink_sac:'표지판에 사용하면 글씨가 어둠 속에서도 밝게 보여요.',
 string:'바닥에 설치하면 철사 덫 갈고리와 연결할 수 있어요.',gunpowder:'폭죽 로켓을 만들거나 물약을 투척용으로 바꿀 수 있어요.',
 redstone:'바닥에 깔아 회로를 연결하거나 양조에서 일부 물약의 지속 시간을 늘려요.',glowstone_dust:'양조에서 일부 물약의 효과를 강화할 수 있어요.',
 emerald:'주민이나 떠돌이 상인과 거래할 때 써요.',wither_skeleton_skull:'영혼 모래나 영혼 흙 4개와 해골 3개로 위더를 소환할 수 있어요.',
 iron_ingot:'도구, 갑옷, 양동이, 방패 등을 만들 수 있어요.',bamboo:'판다에게 먹이거나 화로의 연료로 써요.',breeze_rod:'철퇴의 손잡이나 돌풍구의 재료로 사용해요.'
};
const useText=x=>note[x]||(x.startsWith('music_disc_')?'주크박스에 넣어 재생할 수 있어요.':x.endsWith('_froglight')?'밝기 15의 조명 블록으로 설치해요.':'');
const levels=()=>`<div class="levels"><strong>약탈</strong>${['없음','Ⅰ','Ⅱ','Ⅲ'].map((a,i)=>`<button data-level="${i}" aria-pressed="${level===i}">${a}</button>`).join('')}</div>`;
const percent=v=>Math.round((v+Number.EPSILON)*100)/100+'%';
const row=(x,d,from=false)=>{
 const [y,cond,stats]=d,[p,n]=stats[level];
 return `<button class="row" data-go="${from?'mob/'+x:'item/'+y}">${from?mob(x):item(y)}<span>${from?M[x].name:I[y]}${cond?`<small>${cond}</small>`:''}</span><em>${n}개</em><b>${percent(p)}</b></button>`
};
const oddsHelp='<p class="muted">조건을 만족한 한 마리에서 전리품을 얻을 확률과 획득 시 수량이에요. 플레이어 처치에는 길들인 늑대의 처치도 포함돼요.</p>';
function mobPage(x){
 const m=M[x],ds=m.drops, rewards=new Set(ds.flatMap(d=>uses[d[0]]||[]));
 const lead=`<div class="lead">${stage(x)}<div><h2 id="heading">${m.name}</h2><p>${m.en}</p>${titleId(x)}</div>${mark(x)}</div>`;
 return lead+`
 <h3>${icon('pin')} ${m.place}</h3><p>${m.desc}</p>
 ${m.bio.length?`<details><summary>자연 생성 바이옴 ${m.bio.length}곳</summary><p>${m.bio.join(' · ')}</p></details>`:''}
 <div class="line"><h3>드랍 아이템</h3>${ds.length?levels():''}</div>
 ${ds.length?oddsHelp+ds.map(d=>row(x,d)).join(''):'<p>기본 사망 드랍 아이템이 없어요.</p>'}
 ${rewards.size?`<h3>드랍 재료 조합법 · ${rewards.size}</h3><div class="minis">${[...rewards].map(recipeCard).join('')}</div>`:''}
 <a class="wiki" href="https://minecraft.wiki/w/${m.en.replaceAll(' ','_')}" target="_blank" rel="noopener">Minecraft Wiki에서 ${m.name} 보기</a>`
}
function itemPage(x){
 const s=[...(sources[x]||[])],r=uses[x]||[],o=made[x]||[];
 return `<div class="lead"><div class="square">${item(x)}</div><div><h2 id="heading">${I[x]}</h2>${titleId(x)}</div></div>
 ${useText(x)?`<p>${useText(x)}</p>`:''}
 ${s.length?`<div class="line"><h3>드랍 몹 · ${s.length}종</h3>${levels()}</div>${oddsHelp}${s.flatMap(m=>M[m].drops.filter(d=>d[0]===x).map(d=>row(m,d,true))).join('')}`:''}
 <h3>재료로 쓰는 조합법 · ${r.length}</h3>${r.length?`<div class="minis">${r.map(recipeCard).join('')}</div>`:'<p>수첩에 등록된 제작 조합이 없어요.</p>'}
 ${o.length?`<h3>이 아이템을 만드는 법</h3><div class="minis">${o.map(recipeCard).join('')}</div>`:''}`
}
function recipePage(k){
 const [x,method,g,n,info,extra]=R[k],grid=cats(R[k])===1,t=grid?9:g.length;
 const counts={};g.filter(Boolean).forEach(y=>counts[y]=(counts[y]||0)+1);
 const parts=y=>sources[y]||made[y]||uses[y]?`<button data-go="item/${y}">${item(y)}${I[y]} × ${counts[y]}</button>`:`<span>${item(y)}${I[y]} × ${counts[y]}</span>`;
 return `<div class="lead"><div class="square">${item(x)}</div><div><h2 id="heading">${what(k)} × ${n}</h2>${titleId(x)}</div></div>
 <h3>${method==='순서 무관'?'제작대 · 순서 무관':method}</h3>
 <div class="bench"><div class="pattern ${grid?'':'single'}">${Array.from({length:t},(_,j)=>`<span>${item(g[j])}</span>`).join('')}</div><span class="output">=</span><div class="product">${item(x)}<b>${n}</b></div></div>
 <h3>필요한 재료</h3><div class="parts">${Object.keys(counts).map(parts).join('')}</div>
 ${info?`<p>${info}</p>`:''}${cats(R[k])===2?'<p>화로나 훈연기, 용광로는 연료가 필요해요. 모닥불에서는 불 위에 재료를 올려놓으세요.</p>':''}
 ${uses[x]?.length?`<h3>이어서 만들기</h3><div class="minis">${uses[x].map(recipeCard).join('')}</div>`:''}`
}
function about(){
 return `<h2 id="heading">자료 출처와 이용 안내</h2><h3>자바 에디션 26.4.1</h3><p>기본 게임의 몹 91종을 다룹니다. 모드와 서버 설정에 따라 내용이 달라질 수 있어요. 저장함은 이 브라우저에만 남아요.</p>
 <p>이름과 ID, 전리품 표, 자연 생성 바이옴, 제작법은 <a href="https://github.com/misode/mcmeta/tree/26.4.1-data-json/data/minecraft" target="_blank" rel="noopener">mcmeta의 26.4.1 데이터</a>와 게임 언어 파일을 사용했어요. 몹 ID는 게임에 등록된 몹의 고유 식별자예요.</p>
 <h3>드랍과 조합법</h3><p>성체 기준으로 기본 전리품과 주요 조건부 보상을 정리했어요. 확률은 소수점 둘째 자리까지 반올림해요. 약탈은 수량 증가와 확률 보정을 따로 계산해요. 서로 다른 조건의 확률은 더하지 마세요.</p>
 <p>모든 장비, 주워 든 아이템, 거래와 채집은 집계하지 않아요. 양털은 흰색을 예시로 들고, 익힌 음식은 생재료의 드랍 조건에 적었어요. 조합법은 드랍 재료가 들어가는 조합과 일부 양조법을 다뤄요. 대체 가능한 재료는 한 예시로 표시해요.</p>
 <h3>이미지와 참고 자료</h3><p>몹 렌더와 일부 아이템 그림, 등장 조건은 <a href="https://minecraft.wiki/w/Mob" target="_blank" rel="noopener">Minecraft Wiki</a>의 각 몹 문서를 참고했어요. 그림은 정지 이미지로 크기를 조정해 모았어요. <a href="https://creativecommons.org/licenses/by-nc-sa/3.0/" target="_blank" rel="noopener">CC BY-NC-SA 3.0</a> 및 개별 파일의 권리 표시를 따릅니다. 게임 그래픽의 권리는 Mojang 및 Microsoft에 있어요.</p>
 <p>글꼴은 <a href="OFL.txt" target="_blank">갈무리11 Bold · Lee Minseo</a>를 사용했어요. 표지 풍경은 AI로 제작했어요.</p>`
}
function view(id,pos=0){
 const [kind,x]=id.split('/');
 if(!(id==='about'||kind==='mob'&&Object.hasOwn(M,x)||kind==='item'&&Object.hasOwn(I,x)||kind==='recipe'&&/^\d+$/.test(x)&&R[x]))return;
 $('#inner').innerHTML=`<div class="bar">${stack.length?'<button data-back>이전 화면</button>':'<strong>'+({mob:'몹 도감',item:'아이템 정보',recipe:'조합법',about:'Mob Notes'})[kind]+'</strong>'}<button data-share aria-label="링크 복사" title="링크 복사">${icon('link')}</button><button data-close aria-label="닫기">${icon('close')}</button></div><div class="content">${kind==='mob'?mobPage(x):kind==='item'?itemPage(x):kind==='recipe'?recipePage(+x):about()}</div>`;
 if(!dlg.open){dlg.showModal();document.body.classList.add('open')}
 dlg.dataset.key=id;dlg.scrollTop=pos;
 history.replaceState(null,'','#'+id)
}
function show(id){
 if(dlg.open)stack.push([dlg.dataset.key,dlg.scrollTop]);
 view(id)
}
function close(){
 dlg.close();document.body.classList.remove('open');stack=[];
 history.replaceState(null,'',location.pathname+location.search)
}
let tid;
function toast(s){
 const el=dlg.open?$('#notice'):$('#message');el.textContent=s;clearTimeout(tid);tid=setTimeout(()=>{$('#message').textContent=$('#notice').textContent=''},1900)
}
async function clipboard(s){
 try{await navigator.clipboard.writeText(s);toast('복사했어요')}catch{prompt('아래 내용을 복사하세요',s)}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if('tab'in d){tab=+d.tab;filter=0;dim='전체 차원';q.value='';controls();window.scrollTo(0,0)}
 else if('filter'in d){filter=+d.filter;controls()}
 else if('list'in d){list=d.list==='1';controls()}
 else if('go'in d)show(d.go);
 else if('save'in d){
  const x=d.save;if(saved.has(x))saved.delete(x);else saved.add(x);
  try{localStorage.mobNotesV1=JSON.stringify([...saved])}catch{toast('이번 탭에서만 저장돼요')}
  $('#total').textContent=saved.size;
  if(tab===3)draw();
  document.querySelectorAll(`[data-save="${x}"]`).forEach(el=>{el.classList.toggle('on',saved.has(x));el.setAttribute('aria-pressed',saved.has(x))})
 }
 else if('copy'in d)clipboard(d.copy);
 else if('share'in d)clipboard(location.href);
 else if('level'in d){level=+d.level;view(dlg.dataset.key,dlg.scrollTop);dlg.querySelector('[aria-pressed=true][data-level]')?.focus({preventScroll:true})}
 else if('close'in d)close();
 else if('back'in d)view(...stack.pop());
 else if(b.id==='clear'){q.value='';draw();q.focus()}
 else if(b.id==='top')window.scrollTo({top:0,behavior:'smooth'})
});
document.addEventListener('change',e=>{if(e.target.id==='order')order=e.target.value;if(e.target.id==='dim')dim=e.target.value;draw()});
dlg.addEventListener('cancel',e=>{e.preventDefault();close()});
dlg.addEventListener('click',e=>{if(e.target===dlg)close()});
q.addEventListener('input',draw);
document.addEventListener('keydown',e=>{
 if(dlg.open||e.ctrlKey||e.metaKey||e.isComposing)return;
 if(e.key==='/'&&document.activeElement!==q){e.preventDefault();q.focus()}
 else if(e.key==='Escape'&&document.activeElement===q){q.value='';draw();q.blur()}
 else if(e.key==='Enter'&&document.activeElement===q)$('#cards .cover')?.click()
});
window.addEventListener('scroll',()=>{$('#top').hidden=scrollY<620},{passive:true});
controls();if(location.hash)view(location.hash.slice(1));
window.addEventListener('hashchange',()=>{stack=[];if(location.hash)view(location.hash.slice(1));else close()});
