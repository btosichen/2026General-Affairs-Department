const STORAGE_KEY='ymsh-gsat-exam-v1';
const EDIT_PASSWORD_HASH='5723959ba4cced33029abb64cb213b70404d63b2f9e741be83d0be5385cb1c2c';
const roomSeed=[
 {grade:'國七',name:'701班',building:'立志樓',floor:'4F',students:22,type:'support'},
 {grade:'國七',name:'702班',building:'立志樓',floor:'4F',students:29,type:'main'},
 {grade:'國七',name:'703班',building:'立志樓',floor:'4F',students:30,type:'main'},
 {grade:'國七',name:'704班',building:'立志樓',floor:'4F',students:29,type:'info'},
 {grade:'國七',name:'705班',building:'立志樓',floor:'4F',students:30,type:'info'},
 {grade:'國七',name:'706班',building:'立志樓',floor:'4F',students:31,type:'info'},
 {grade:'國八',name:'801班',building:'立志樓',floor:'3F',students:21,type:'support'},
 {grade:'國八',name:'802班',building:'立志樓',floor:'3F',students:30,type:'main'},
 {grade:'國八',name:'803班',building:'立志樓',floor:'3F',students:30,type:'main'},
 {grade:'國八',name:'804班',building:'立志樓',floor:'3F',students:32,type:'main'},
 {grade:'國八',name:'805班',building:'立志樓',floor:'3F',students:32,type:'info'},
 {grade:'國八',name:'806班',building:'立志樓',floor:'3F',students:33,type:'info'},
 {grade:'國九',name:'901班',building:'立志樓',floor:'2F',students:24,type:'reserve'},
 {grade:'國九',name:'902班',building:'立志樓',floor:'2F',students:32,type:'reserve'},
 {grade:'國九',name:'903班',building:'立志樓',floor:'2F',students:31,type:'reserve'},
 {grade:'國九',name:'904班',building:'立志樓',floor:'2F',students:30,type:'support'},
 {grade:'國九',name:'905班',building:'立志樓',floor:'2F',students:32,type:'info'},
 {grade:'國九',name:'906班',building:'立志樓',floor:'2F',students:31,type:'info'},
 {grade:'高一',name:'101班',building:'立志樓',floor:'2F',students:34,type:'main'},
 {grade:'高一',name:'102班',building:'立志樓',floor:'2F',students:37,type:'main'},
 {grade:'高一',name:'103班',building:'立志樓',floor:'2F',students:36,type:'main'},
 {grade:'高一',name:'104班',building:'立志樓',floor:'2F',students:36,type:'main'},
 {grade:'高一',name:'105班',building:'立志樓',floor:'3F',students:36,type:'main'},
 {grade:'高一',name:'106班',building:'立志樓',floor:'1F',students:37,type:'support'},
 {grade:'高一',name:'107班',building:'立志樓',floor:'3F',students:37,type:'main'},
 {grade:'高一',name:'108班',building:'立志樓',floor:'3F',students:34,type:'main'},
 {grade:'高一',name:'109班',building:'立志樓',floor:'3F',students:37,type:'main'},
 {grade:'高一',name:'110班',building:'立志樓',floor:'4F',students:37,type:'main'},
 {grade:'高一',name:'111班',building:'立志樓',floor:'4F',students:36,type:'main'},
 {grade:'高一',name:'112班',building:'立志樓',floor:'4F',students:34,type:'main'},
 {grade:'高一',name:'113班',building:'立志樓',floor:'4F',students:28,type:'support'},
 {grade:'高二',name:'201班',building:'向陽樓',floor:'4F',students:28,type:'main'},
 {grade:'高二',name:'202班',building:'向陽樓',floor:'4F',students:41,type:'main'},
 {grade:'高二',name:'203班',building:'向陽樓',floor:'4F',students:41,type:'main'},
 {grade:'高二',name:'204班',building:'向陽樓',floor:'4F',students:22,type:'main'},
 {grade:'高二',name:'205班',building:'向陽樓',floor:'2F',students:25,type:'main'},
 {grade:'高二',name:'206班',building:'向陽樓',floor:'4F',students:44,type:'support'},
 {grade:'高二',name:'207班',building:'向陽樓',floor:'3F',students:44,type:'main'},
 {grade:'高二',name:'208班',building:'向陽樓',floor:'3F',students:44,type:'main'},
 {grade:'高二',name:'209班',building:'向陽樓',floor:'3F',students:34,type:'main'},
 {grade:'高二',name:'210班',building:'向陽樓',floor:'3F',students:34,type:'main'},
 {grade:'高二',name:'211班',building:'向陽樓',floor:'3F',students:34,type:'support'},
 {grade:'高二',name:'212班',building:'向陽樓',floor:'2F',students:33,type:'main'},
 {grade:'高三',name:'301班',building:'勤學樓',floor:'3F',students:30,type:'main'},
 {grade:'高三',name:'302班',building:'勤學樓',floor:'3F',students:41,type:'main'},
 {grade:'高三',name:'303班',building:'勤學樓',floor:'2F',students:41,type:'main'},
 {grade:'高三',name:'304班',building:'勤學樓',floor:'3F',students:38,type:'main'},
 {grade:'高三',name:'305班',building:'勤學樓',floor:'2F',students:27,type:'main'},
 {grade:'高三',name:'306班',building:'向陽樓',floor:'1F',students:26,type:'main'},
 {grade:'高三',name:'307班',building:'勤學樓',floor:'3F',students:28,type:'main'},
 {grade:'高三',name:'308班',building:'勤學樓',floor:'4F',students:31,type:'main'},
 {grade:'高三',name:'309班',building:'勤學樓',floor:'4F',students:30,type:'main'},
 {grade:'高三',name:'310班',building:'勤學樓',floor:'4F',students:46,type:'main'},
 {grade:'高三',name:'311班',building:'勤學樓',floor:'4F',students:43,type:'main'},
 {grade:'高三',name:'312班',building:'勤學樓',floor:'4F',students:36,type:'support'},
 {grade:'高三',name:'313班',building:'勤學樓',floor:'3F',students:22,type:'support'}
];
const floorPlan={
 '立志樓':{'4F':['706班','705班','704班','703班','702班','701班','110班','111班','112班','113班'],'3F':['806班','805班','804班','803班','802班','801班','105班','107班','108班','109班'],'2F':['906班','905班','904班','903班','902班','901班','101班','102班','103班','104班'],'1F':['106班']},
 '向陽樓':{'4F':['201班','202班','203班','204班','206班'],'3F':['207班','208班','209班','210班','211班'],'2F':['205班','212班'],'1F':['校安中心','學務處','健康中心','306班']},
 '勤學樓':{'4F':['308班','309班','310班','311班','312班'],'3F':['301班','302班','304班','307班','313班'],'2F':['305班','303班','213班','家政1','社團教室']}
};
const seatSupportPlan={
 '702班':[['701班',7]],'703班':[['701班',6]],'802班':[['801班',6]],'803班':[['801班',6]],'804班':[['801班',4]],
 '901班':[['904班',12]],'902班':[['904班',4]],'903班':[['904班',5]],'101班':[['106班',2]],'108班':[['113班',2]],'112班':[['113班',2]],
 '201班':[['206班',8]],'204班':[['206班',14]],'205班':[['211班',11]],'209班':[['211班',2]],'210班':[['211班',2]],'212班':[['211班',3]],
 '301班':[['313班',6]],'305班':[['312班',1],['313班',8]],'306班':[['211班',10]],'307班':[['313班',8]],'308班':[['312班',5]],'309班':[['312班',6]]
};
const moveSeed=[
 ['701班','702班',7],['701班','703班',6],['801班','802班',6],['801班','803班',6],['801班','804班',4],
 ['904班','901班',12],['904班','902班',4],['904班','903班',5],['106班','101班',2],['113班','108班',2],['113班','112班',2],
 ['206班','201班',8],['206班','204班',14],['211班','205班',11],['211班','209班',2],['211班','210班',2],['211班','212班',3],
 ['313班','301班',6],['312班','305班',1],['313班','305班',8],['211班','306班',10],['313班','307班',8],['312班','308班',5],['312班','309班',6]
].map(([from,to,count])=>({type:'classroom',from,to,count,note:'同樓層或最近班級優先'}));
function defaultSeats(r){
 if(r.type==='support')return Array(36).fill('');
 const need=Math.max(0,36-r.students),sources=[];
 (seatSupportPlan[r.name]||[]).forEach(([name,count])=>{for(let i=0;i<count;i++)sources.push(name)});
 const seats=Array(36).fill(r.name);let sourceIndex=0;
 for(let row=0;row<6;row++)for(let col=0;col<6;col++)if(((5-col)*6+row)<need)seats[row*6+col]=sources[sourceIndex++]||'支援待確認';
 return seats;
}
const seededRoom=r=>({...r,target:r.type==='support'||r.type==='info'?0:36,note:r.type==='support'?'桌椅支援教室，可提供其他學測考場調度。':r.type==='info'?'班級人數資訊，非本次學測考場。':'',seats:defaultSeats(r)});
const initial=()=>({rooms:roomSeed.map(seededRoom),moves:moveSeed.map(m=>({...m})),updated:new Date().toISOString()});
let state=load(),filter='all',activeRoom=null,editing=false,pendingMoveRoom=null;
function normalize(saved){
 if(!saved?.rooms)return initial();
 let structureChanged=false;
 roomSeed.forEach(seed=>{
  const room=saved.rooms.find(r=>r.name===seed.name);
  if(!room){saved.rooms.push(seededRoom(seed));structureChanged=true;return}
  const typeChanged=room.type!==seed.type;
  Object.assign(room,{grade:seed.grade,building:seed.building,floor:seed.floor,students:seed.students,type:seed.type,session:seed.session||''});
  if(typeChanged){const reset=seededRoom(seed);room.target=reset.target;room.note=reset.note;room.seats=reset.seats;structureChanged=true}
  else if(!Array.isArray(room.seats)||room.seats.every(v=>!v))room.seats=defaultSeats(seed)
 });
 const valid=new Set(saved.rooms.filter(r=>r.type!=='info').map(r=>r.name));
 const cleaned=(Array.isArray(saved.moves)?saved.moves:[]).filter(m=>valid.has(m.from)&&(m.type==='outside'||valid.has(m.to)));
 saved.moves=structureChanged||!cleaned.length?moveSeed.map(m=>({...m})):cleaned;
 return saved
}
function load(){try{return normalize(JSON.parse(localStorage.getItem(STORAGE_KEY)))}catch{return initial()}}
function persist(message='已儲存'){state.updated=new Date().toISOString();localStorage.setItem(STORAGE_KEY,JSON.stringify(state));render();toast(message)}
const byName=n=>state.rooms.find(r=>r.name===n);
function incoming(name){return state.moves.filter(m=>m.type==='classroom'&&m.to===name).reduce((s,m)=>s+m.count,0)}
function outgoing(name){return state.moves.filter(m=>m.from===name).reduce((s,m)=>s+m.count,0)}
function finalCount(r){return r.students+incoming(r.name)-outgoing(r.name)}
function originalDelta(r){return r.students-r.target}
function render(){renderSummary();renderMap();renderMoves()}
function renderSummary(){const exam=state.rooms.filter(r=>r.type==='main'||r.type==='reserve'),support=state.rooms.filter(r=>r.type==='support'),main=exam.filter(r=>r.type==='main').length,reserve=exam.filter(r=>r.type==='reserve').length,desks=exam.reduce((s,r)=>s+r.students,0),need=exam.reduce((s,r)=>s+Math.max(0,r.target-r.students),0),extra=exam.reduce((s,r)=>s+Math.max(0,r.students-r.target),0),supply=support.reduce((s,r)=>s+Math.max(0,finalCount(r)-r.target),0);summary.innerHTML=[['正式考場',`${main} 間`,''],['備用考場',`${reserve} 間`,''],['考場合計',`${exam.length} 間`,'sun'],['考場桌椅',`${desks} 套`,''],['原始缺少',`${need} 套`,'pink'],['原始多出',`${extra} 套`,'mint'],['支援教室',`${support.length} 間・${supply} 套`,'support']].map(([a,b,c])=>`<article class="stat ${c}"><i>${a}</i><strong>${b}</strong></article>`).join('')}
function roomHTML(r,slot=''){if(!r)return`<div class="room location-slot"><span>${slot}</span><small>平面位置參考</small></div>`;const isInfo=r.type==='info',show=filter==='all'||filter===r.type;if(isInfo)return`<article class="room info ${show?'':'room-filtered'}"><header><h3>${r.name}</h3><span class="badge">班級資訊</span></header><div class="info-population"><small>${r.grade}班級人數</small><strong>${r.students}<i>人</i></strong></div><div class="room-delta info">非本次學測考場</div></article>`;const current=finalCount(r),original=originalDelta(r),isSupport=r.type==='support',featured=r.name==='109班',sent=outgoing(r.name),available=Math.max(0,current-r.target),visible=show||(!isSupport&&filter==='shortage'&&original<0)||(!isSupport&&filter==='surplus'&&original>0),label=r.type==='reserve'?'備用':isSupport?'支援':'考場',secondLabel=isSupport||featured?'現有桌椅':'目標桌椅',secondValue=isSupport||featured?current:r.target,statusClass=isSupport?'support':original<0?'shortage':original>0?'surplus':'even',status=isSupport?(sent?`已支援 ${sent} 套・可調度 ${available} 套`:`可供調度 ${available} 套`):featured&&sent?`已支援 ${sent} 套・現有 ${current} 套`:original<0?`缺少 ${Math.abs(original)} 套`:original>0?`可支援 ${original} 套`:`剛好 ${r.target} 套`;return`<button class="room ${r.type} ${visible?'':'room-filtered'}" data-room="${r.name}"><header><h3>${r.name}</h3><span class="badge">${label}</span></header><div class="room-data"><span>班級人數<b>${r.students}人</b></span><span>${secondLabel}<b>${secondValue}套</b></span></div><div class="room-delta ${statusClass}">${status}</div></button>`}
function renderMap(){buildingMap.innerHTML=Object.entries(floorPlan).map(([building,floors])=>{const rooms=state.rooms.filter(r=>r.building===building),exam=rooms.filter(r=>r.type==='main'||r.type==='reserve').length,support=rooms.filter(r=>r.type==='support').length,info=rooms.filter(r=>r.type==='info').length,parts=[];if(exam)parts.push(`${exam} 間考場`);if(support)parts.push(`${support} 間支援教室`);if(info)parts.push(`${info} 間班級資訊`);return`<section class="building"><header><h2>🏫 ${building}${building==='立志樓'?'（國中教學大樓）':''}</h2><span>${parts.join('＋')}</span></header>${Object.entries(floors).map(([floor,names])=>`<div class="floor ${names.length>=9?'dense-floor':''}"><div class="floor-label">${floor}</div><div class="rooms">${names.map(n=>roomHTML(byName(n),n)).join('')}</div></div>`).join('')}</section>`}).join('');buildingMap.querySelectorAll('[data-room]').forEach(b=>b.onclick=()=>openRoom(b.dataset.room))}
function renderMoves(){if(!state.moves.length){movementList.innerHTML='<div class="movement-empty">尚未登記桌椅移動</div>';return}movementList.innerHTML=state.moves.map((m,i)=>`<div class="movement-row ${m.type==='outside'?'outside':''}"><strong>${m.from}</strong><i>→</i><strong>${m.type==='outside'?'教室外':m.to}</strong><b>${m.count} 張</b><button class="delete-move" data-delete="${i}" aria-label="刪除此移動">×</button></div>`).join('');movementList.querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(!editing)return requestUnlock();state.moves.splice(+b.dataset.delete,1);persist('移動紀錄已刪除')})}
function openRoom(name){activeRoom=byName(name);const kind=activeRoom.type==='reserve'?'備用考場':activeRoom.type==='support'?'桌椅支援教室':'正式考場',support=activeRoom.type==='support';roomTitle.textContent=`${name}｜${kind}`;roomLocation.textContent=`${activeRoom.building} · ${activeRoom.floor} · ${activeRoom.grade}`;studentCount.value=activeRoom.students;targetDesks.value=activeRoom.target;targetDesks.min=support?0:1;targetDesksLabel.textContent=support?'教室需保留桌椅':'教室目標桌椅';roomNote.value=activeRoom.note||'';setEditable();renderDialogSummary();renderRoomMoves();renderSeats();switchTab('desks');roomDialog.showModal()}
function renderDialogSummary(){const r=activeRoom,delta=originalDelta(r),support=r.type==='support';dialogSummary.innerHTML=(support?[['班級人數',`${r.students}人`],['現有桌椅',`${r.students}套`],['保留桌椅',`${r.target}套`],['可供調度',`${Math.max(0,finalCount(r)-r.target)}套`]]:[['班級人數',`${r.students}人`],['預設桌椅',`${r.target}套`],['原始差額',delta<0?`缺${-delta}套`:delta>0?`多${delta}套`:'剛好'],['調度後',`${finalCount(r)}套`]]).map(x=>`<span>${x[0]}<b>${x[1]}</b></span>`).join('')}
function renderRoomMoves(){const list=state.moves.map((m,i)=>({...m,i})).filter(m=>m.from===activeRoom.name||m.to===activeRoom.name);roomMoves.innerHTML=list.length?list.map(m=>`<div class="mini-move ${m.type==='outside'?'outside':''}"><strong>${m.from}</strong><i>→</i><strong>${m.type==='outside'?'教室外':m.to}</strong><b>${m.count}張</b><button type="button" class="delete-move" data-mini-delete="${m.i}" ${editing?'':'disabled'}>×</button></div>`).join(''):'<div class="movement-empty">這間教室尚無移動紀錄</div>';roomMoves.querySelectorAll('[data-mini-delete]').forEach(b=>b.onclick=()=>{state.moves.splice(+b.dataset.miniDelete,1);renderRoomMoves();renderDialogSummary()})}
function renderSeats(){activeRoom.seats=Array.from({length:36},(_,i)=>activeRoom.seats?.[i]||'');if(activeRoom.type==='support'){seatGrid.innerHTML='<div class="support-seat-message">📦 本教室為桌椅支援教室，不配置學測 6×6 考場座位。</div>';return}seatGrid.innerHTML=activeRoom.seats.map((v,i)=>{const own=v===activeRoom.name,borrowed=v&&!own;return`<label class="seat ${own?'own':borrowed?'borrowed':''}"><b>🪑 ${i+1}</b><input data-seat="${i}" value="${escapeHTML(v)}" placeholder="班級名稱" ${editing?'':'disabled'}></label>`}).join('')}
function setEditable(){[studentCount,targetDesks,roomNote,addMove,resetRoom].forEach(el=>el.disabled=!editing);editText.textContent=editing?'編輯模式已解鎖':'編輯模式已鎖定'}
function switchTab(name){document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===name));desksTab.classList.toggle('active',name==='desks');seatsTab.classList.toggle('active',name==='seats')}
function requestUnlock(){passwordInput.value='';passwordError.textContent='';passwordDialog.showModal();setTimeout(()=>passwordInput.focus(),0)}
async function sha256(v){const d=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(v));return[...new Uint8Array(d)].map(b=>b.toString(16).padStart(2,'0')).join('')}
function escapeHTML(v=''){return String(v).replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function toast(msg){toastEl.textContent=msg;toastEl.classList.add('show');clearTimeout(window._t);window._t=setTimeout(()=>toastEl.classList.remove('show'),1800)}
const toastEl=document.getElementById('toast');
function bindEvents(){
 document.body.dataset.appReady='true';
 document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;document.querySelectorAll('.filters button').forEach(x=>x.classList.toggle('active',x===b));renderMap()}));
 document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.tab)));
 editToggle.addEventListener('change',()=>{if(editToggle.checked&&!editing){editToggle.checked=false;requestUnlock()}else if(!editToggle.checked){editing=false;setEditable();if(roomDialog.open){renderSeats();renderRoomMoves()}}});
 passwordForm.addEventListener('submit',async e=>{e.preventDefault();if(await sha256(passwordInput.value)===EDIT_PASSWORD_HASH){editing=true;editToggle.checked=true;passwordDialog.close();setEditable();if(roomDialog.open){renderSeats();renderRoomMoves()}toast('編輯模式已解鎖')}else{passwordError.textContent='密碼不正確，請重新輸入。'}});
 cancelPassword.addEventListener('click',()=>passwordDialog.close());
 closeRoom.addEventListener('click',()=>roomDialog.close());cancelRoom.addEventListener('click',()=>roomDialog.close());
 roomForm.addEventListener('submit',e=>{e.preventDefault();if(!editing)return requestUnlock();activeRoom.students=Math.max(0,+studentCount.value||0);const target=Number(targetDesks.value);activeRoom.target=activeRoom.type==='support'?Math.max(0,Number.isFinite(target)?target:0):Math.max(1,target||36);activeRoom.note=roomNote.value.trim();document.querySelectorAll('[data-seat]').forEach(i=>activeRoom.seats[+i.dataset.seat]=i.value.trim());roomDialog.close();persist(`${activeRoom.name} 已更新`)});
 resetRoom.addEventListener('click',()=>{if(!editing)return;const seed=roomSeed.find(r=>r.name===activeRoom.name);Object.assign(activeRoom,seededRoom(seed));state.moves=state.moves.filter(m=>m.from!==activeRoom.name&&m.to!==activeRoom.name);openRoom(activeRoom.name);toast('已還原此教室')});
 addMove.addEventListener('click',()=>{if(!editing)return requestUnlock();pendingMoveRoom=activeRoom.name;const movable=state.rooms.filter(r=>r.type!=='info');moveType.value='classroom';moveFrom.innerHTML=movable.map(r=>`<option ${r.name===pendingMoveRoom?'selected':''}>${r.name}</option>`).join('');moveTo.innerHTML=movable.filter(r=>r.name!==pendingMoveRoom).map(r=>`<option>${r.name}</option>`).join('');moveCount.value=1;moveNote.value='';moveToWrap.hidden=false;moveDialog.showModal()});
 moveType.addEventListener('change',()=>moveToWrap.hidden=moveType.value==='outside');
 closeMove.addEventListener('click',()=>moveDialog.close());cancelMove.addEventListener('click',()=>moveDialog.close());
 moveForm.addEventListener('submit',e=>{e.preventDefault();const from=moveFrom.value,to=moveType.value==='outside'?'':moveTo.value,count=Math.max(1,+moveCount.value||1);if(moveType.value==='classroom'&&from===to)return toast('來源與目的教室不可相同');state.moves.push({type:moveType.value,from,to,count,note:moveNote.value.trim()});moveDialog.close();renderRoomMoves();renderDialogSummary();persist('桌椅移動已登記')});
 printBtn.addEventListener('click',()=>window.print());
 exportBtn.addEventListener('click',()=>{const a=document.createElement('a'),blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});a.href=URL.createObjectURL(blob);a.download='116學測考場配置備份.json';a.click();URL.revokeObjectURL(a.href)});
 importInput.addEventListener('change',async e=>{try{const next=JSON.parse(await e.target.files[0].text());if(!next.rooms||!next.moves)throw Error();state=normalize(next);persist('資料已匯入')}catch{toast('備份檔格式不正確')}e.target.value=''});
}
bindEvents();render();setEditable();
