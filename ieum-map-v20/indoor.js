// Points traced in each supplied board photograph's local image coordinates.
const plans={
 W7:{
  title:'우송관 · 1층',
  stairs:[
   ['중앙 복도 계단',387,548,22,34],
   ['안내도 왼쪽 아래 계단',197,891,23,31],
   ['안내도 오른쪽 아래 계단',635,907,24,33]
  ],
  // Redrawn as an orthogonal schematic using the directory's room layout.
  base:[[170,400],[665,400],[665,940],[560,940],[560,960],[210,960],[210,910],[170,910]],
  areas:[
   {name:'학생종합서비스센터',fill:'#d8ede3',points:[[255,585],[605,585],[605,530],[665,530],[665,710],[575,710],[575,745],[255,745]]},
   {name:'안내실',fill:'#d5e6f1',points:[[490,400],[538,400],[538,475],[490,475]]},
   {fill:'#f8eddd',points:[[355,400],[490,400],[490,490],[665,490],[665,515],[400,515],[400,505],[170,505],[170,480],[355,480]]},
   {fill:'#efdfc3',points:[[350,515],[400,515],[400,585],[350,585]]},
   {fill:'#efdfc3',points:[[170,845],[215,845],[215,910],[170,910]]},
   {fill:'#efdfc3',points:[[585,865],[650,865],[650,940],[585,940]]},
   {name:'중앙 승강기',fill:'#e7e2f2',points:[[460,530],[486,530],[486,585],[460,585]]},
   {name:'서측 승강기',fill:'#e7e2f2',points:[[198,775],[232,775],[232,815],[198,815]]},
   {name:'화장실 (안내도 왼쪽 위)',fill:'#dcebf1',points:[[170,400],[220,400],[220,480],[170,480]]},
   {name:'화장실 (안내도 오른쪽 위)',fill:'#dcebf1',points:[[630,400],[665,400],[665,490],[630,490]]}
  ],
  walls:[
   [[170,445],[220,445]],[[170,480],[355,480],[355,400]],
   [[220,400],[220,480]],[[308,400],[308,480]],
   [[490,400],[490,490],[665,490]],[[490,475],[538,475]],[[538,400],[538,490]],
   [[630,400],[630,490]],[[630,455],[665,455]],
   [[170,505],[235,505],[235,645],[170,645]],[[170,550],[235,550]],[[170,595],[235,595]],
   [[260,515],[400,515],[400,585],[260,585],[260,515]],[[350,515],[350,585]],
   [[400,585],[580,585],[580,520],[486,520],[486,585]],[[460,530],[486,530]],[[460,530],[460,585]],[[460,557],[486,557]],
   [[235,645],[255,645],[255,585]],[[605,620],[605,530],[665,530]],
   [[255,645],[255,745],[575,745],[575,710],[665,710]],
   [[170,700],[232,700],[232,815],[170,815]],[[170,775],[232,775]],[[198,775],[198,815]],
   [[255,745],[255,895],[560,895],[560,745]],[[255,830],[560,830]],[[390,830],[390,895]],[[434,830],[434,895]],
   [[665,720],[590,720],[590,845],[665,845]],[[590,760],[665,760]],[[590,800],[665,800]],
   [[170,845],[215,845],[215,910]],[[585,940],[585,865],[650,865],[650,940]],[[585,890],[606,890],[606,865]],
   [[210,915],[560,915]],[[300,915],[300,960]],[[325,915],[325,960]],[[355,915],[355,960]],
   [[412,915],[412,960]],[[460,915],[460,960]],[[490,915],[490,960]],[[522,915],[522,960]]
  ],
  places:[['학생종합서비스센터',411,655],['안내실',514,439],['중앙 승강기',475,559],['서측 승강기',214,796],['장애인 화장실 (안내도 하단)',343,930],['반대편 장애인 화장실',475,938],['화장실 (안내도 왼쪽 위)',193,447],['화장실 (안내도 오른쪽 위)',648,470],['안내판 위치',187,648]]
 },
 W13:{
  title:'우송타워 · 2층',
  stairs:[
   ['베이커리 실습실 옆 계단',237,645,18,22],
   ['주차장 쪽 계단',573,661,19,23],
   ['안내판 오른쪽 계단',476,878,20,24],
   ['주차장 아래쪽 계단',596,876,20,24]
  ],
  base:[[104,750],[127,572],[360,585],[391,567],[463,570],[462,594],[485,594],[494,550],[511,536],[786,415],[916,772],[744,837],[693,854],[530,884],[467,907],[424,901],[397,882],[373,891],[312,859]],
  walls:[
   [[127,572],[363,585]],[[128,574],[146,640],[129,680],[174,704]],[[195,576],[199,607],[270,618],[273,697],[322,704],[315,583]],
   [[228,621],[196,714],[238,733]],[[240,670],[264,680]],[[274,703],[267,728],[306,751]],[[294,707],[289,738]],[[324,705],[328,754]],
   [[104,750],[129,685]],[[105,752],[312,859],[338,798],[318,787]],[[198,715],[245,743]],[[259,752],[315,783]],
   [[391,566],[463,570],[463,594],[558,599],[578,591],[742,515]],[[323,655],[485,667],[485,593]],[[350,658],[354,771],[419,806],[490,780],[485,668]],[[414,662],[420,806]],
   [[488,594],[493,560],[510,538],[786,415],[916,772],[744,837]],[[558,601],[560,759],[588,748]],[[578,592],[637,730],[623,736]],[[561,641],[598,646]],[[581,710],[624,695]],[[592,709],[608,745]],
   [[320,835],[399,867],[386,897]],[[451,871],[466,906],[518,886]],[[452,868],[505,845]],[[530,874],[535,883],[680,830],[691,854],[574,901]]
  ],
  places:[['주차장',737,651],['조리실습실 (중앙)',400,625],['조리실습실 (왼쪽)',297,650],['조리실습실 (아래 왼쪽)',377,717],['조리실습실 (아래 오른쪽)',449,725],['K-베이커리 실습실',173,642],['제빵실습실',219,765],['화장실',306,722],['승강기 (출입구 옆)',355,870],['승강기 (주차장 옆)',612,719],['2층 출입구 앞 안내판',424,905]]
 }
};
if(window.frameElement)document.querySelector('header a').hidden=true;
const plan=plans[new URLSearchParams(location.search).get('b')]||plans.W7;
const el=id=>document.getElementById(id),svg=el('scene'),place=el('place');
el('title').textContent=document.title=plan.title+' 실내 약도';
svg.setAttribute('aria-label',document.title);

if(plan.areas){
 const key=document.createElement('div');
 key.className='legend area-key';
 for(const [label,fill] of [['학생종합서비스센터',plan.areas[0].fill],['안내실',plan.areas[1].fill],['중앙 복도',plan.areas[2].fill],['계단실',plan.areas[3].fill],['승강기','#e7e2f2'],['화장실','#dcebf1']]){
  const item=document.createElement('span');
  item.innerHTML='<i style="background:'+fill+'"></i>'+label;
  key.append(item);
 }
 svg.after(key);
}
const locations=[...plan.places,...plan.stairs];
place.add(new Option('전체 보기',''));
locations.forEach(([name],i)=>place.add(new Option(name,i)));
const academicOffice=plan===plans.W7;
if(academicOffice){
 place.add(new Option('교무처 (1층)', 'academic-office'));
 if(new URLSearchParams(location.search).get('facility')==='academic-office')place.value='academic-office';
}
const boardIndex=plan.places.findIndex(([name])=>name.includes('안내판'));
const ext=axis=>plan.base.map(p=>p[axis]);
const center=[0,1].map(i=>(Math.min(...ext(i))+Math.max(...ext(i)))/2);
const glyphs={
 stairs:'M2 19h6v-5h5V9h5V4h4',
 service:'M2 15h20 M5 15v5m14-5v5 M8 12q4-6 8 0 M14 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 info:'M12 10v8m-3 0h6 M12 6v1',
 lift:'M3 4h18v16H3z M8 16V8m-3 3 3-3 3 3 M16 8v8m-3-3 3 3 3-3',
 wc:'M8 4v1m8-1v1 M5 12V8h6v4m-4-2v10m2-10v10 M16 8l-3 7h6z M15 15v5m2-5v5',
 accessible:'M11 3v1m-1 3 1 6h5l3 5 2-1 M8 10a6 6 0 1 0 7 8 M10 9h6',
 board:'M3 4h18v13H3z M8 17v4m8-4v4 M7 8h10m-10 4h6',
 parking:'M8 20V4h5a5 5 0 0 1 0 10H8',
 cook:'M5 3v6q2 4 5 0V3 M7.5 3v17 M18 20V3q-5 3-4 11h4',
 bread:'M5 12c-5-2-3-8 2-8h10c5 0 7 6 2 8v7H5z M9 8l1 3m4-3 1 3'
};
function facilityType(name){
 if(name.includes('계단'))return 'stairs';
 if(name.includes('안내판'))return 'board';
 if(name.includes('승강기'))return 'lift';
 if(name.includes('장애인'))return 'accessible';
 if(name.includes('화장실'))return 'wc';
 if(name.includes('주차장'))return 'parking';
 if(name.includes('조리'))return 'cook';
 if(/베이커리|제빵/.test(name))return 'bread';
 return name==='안내실'?'info':'service';
}
const categories={
 stairs:['계단','#9b4b12'],lift:['승강기','#574293'],accessible:['장애인 화장실','#1c6181'],
 wc:['화장실','#1c6181'],board:['안내판','#1759a0'],parking:['주차장','#1759a0'],
 info:['안내실','#136247'],service:['학생 서비스','#136247'],cook:['조리실습실','#884527'],bread:['제빵실습실','#884527']
};
function icon(type){
 return '<path d="'+glyphs[type]+'" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
}
el('legend').innerHTML=[...new Set(locations.map(([name])=>facilityType(name)))].map(type=>{
 const [label,color]=categories[type];
 return '<span style="color:'+color+'"><svg viewBox="0 0 24 24" aria-hidden="true">'+icon(type)+'</svg>'+label+'</span>';
}).join('');
// Keep the orientation of the photographed floor directory.
const [mapWidth,mapHeight]=plan===plans.W7?[490,560]:[700,460];
svg.setAttribute('viewBox',[0,0,mapWidth,mapHeight].join(' '));
const scale=Math.min(...[mapWidth-80,mapHeight-80].map((span,i)=>span/(Math.max(...ext(i))-Math.min(...ext(i)))));
function point([x,y]){
 return [mapWidth/2+(x-center[0])*scale,mapHeight/2+(y-center[1])*scale];
}
let indoorPosition=null;
let settingPosition=false;
const setPosition=el('setPosition'),clearPosition=el('clearPosition');
setPosition.hidden=!academicOffice;
setPosition.onclick=()=>{
 settingPosition=!settingPosition;
 draw();
};
clearPosition.onclick=()=>{
 indoorPosition=null;
 settingPosition=false;
 draw();
};
function draw(){
 const outline=plan.base.map(p=>point(p).join(',')).join(' ');
 let out='<polygon points="'+outline+'" fill="#faf7ef" stroke="#81968c" stroke-width="2"/>';
 for(const area of plan.areas||[]){
  const points=area.points.map(p=>point(p).join(',')).join(' ');
  const index=area.name?locations.findIndex(([name])=>name===area.name):-1;
  const target=index>=0?' data-area="'+index+'" style="cursor:pointer"':'';
  out+='<polygon points="'+points+'" fill="'+(index>=0 && place.value===String(index)?'#ffdfa4':area.fill)+'"'+target+'/>';
 }
 for(const wall of plan.walls){
  const line=wall.map(p=>point(p).join(',')).join(' ');
  out+='<polyline points="'+line+'" fill="none" stroke="#496657" stroke-width="2.4" stroke-linejoin="round"/>';
 }
 for(const [,x,y,w,h] of plan.stairs){
  const [left,top]=point([x-w/2,y-h/2]);
  const width=w*scale,height=h*scale;
  out+='<rect x="'+left+'" y="'+top+'" width="'+width+'" height="'+height+'" fill="#ffdfa8" stroke="#955524"/>';
  for(let n=1;n<5;n++){
   out+='<path d="M'+left+' '+(top+n*height/5)+'h'+width+'" stroke="#955524"/>';
  }
 }
 const officeSelected=academicOffice&&place.value==='academic-office';
 const active=officeSelected?'':place.value;
 const markers=[];
 const radius=svg.clientWidth<500?18:14;
 locations.forEach(([name,x,y],i)=>{
  const type=facilityType(name),color=categories[type][1];
  const [anchorX,anchorY]=point([x,y]);
  let u=anchorX,v=anchorY;
  // Keep badges clear of each other and leave the stair treads visible.
  let found=false;
  for(let ring=type==='stairs'?1:0;!found;ring++){
   for(let k=0;k<12;k++){
    const theta=(k/6-.5)*Math.PI;
    u=anchorX+ring*(radius+9)*Math.cos(theta);
    v=anchorY+ring*(radius+9)*Math.sin(theta);
    if(u<radius||u>mapWidth-radius||v<radius||v>mapHeight-radius)continue;
    if(markers.every(([mx,my])=>Math.hypot(mx-u,my-v)>=2*radius+2)){found=true;break;}
   }
  }
  markers.push([u,v]);
  if(Math.hypot(u-anchorX,v-anchorY)>1){
   out+='<path d="M'+anchorX+' '+anchorY+'L'+u+' '+v+'" stroke="'+color+'" stroke-width="1.5" pointer-events="none"/>';
  }
  out+='<g data-place="'+i+'" transform="translate('+u+' '+v+')" style="cursor:pointer;color:'+color+'"><title>'+name+'</title><circle r="'+radius+'" fill="'+(active===String(i)?'#ffe1a2':'white')+'" stroke="currentColor" stroke-width="2"/><g transform="scale('+radius/15+') translate(-12,-12)">'+icon(type)+'</g></g>';
 });
 if(active==='' && plan===plans.W7){
  for(const [i,[name]] of locations.entries()){
   if(!['service','info'].includes(facilityType(name)))continue;
   const [x,y]=markers[i];
   out+='<text class="label" x="'+x+'" y="'+(y+radius+16)+'" pointer-events="none">'+name+'</text>';
  }
 }
 if(active!==''){
  const [u,v]=markers[Number(active)];
  out+='<text class="label" x="'+Math.min(mapWidth-120,Math.max(120,u))+'" y="'+(v-22)+'" pointer-events="none">'+locations[Number(active)][0]+'</text>';
 }
 if(indoorPosition){
  const [x,y]=indoorPosition;
  out+='<g pointer-events="none"><circle cx="'+x+'" cy="'+y+'" r="15" fill="#2178e4" opacity=".25"/><circle cx="'+x+'" cy="'+y+'" r="8" fill="#176cdd" stroke="white" stroke-width="3"/><text class="label" x="'+x+'" y="'+(y-20)+'">내 위치</text></g>';
 }
 svg.innerHTML=out;
 setPosition.setAttribute('aria-pressed',String(settingPosition));
 clearPosition.hidden=!indoorPosition;
 const board=plan.places[boardIndex];
 let guide='파란 안내판 아이콘은 현장 안내판 위치입니다. 찾으려는 시설을 선택하세요.';
 if(active===String(boardIndex))guide='파란 안내판 아이콘이 현장 안내판 위치입니다.';
 else if(active!==''){
   const [name,x,y]=locations[Number(active)];
   const [bx,by]=point(board.slice(1)),[px,py]=point([x,y]);
   const directions=['오른쪽','오른쪽 아래','아래','왼쪽 아래','왼쪽','왼쪽 위','위','오른쪽 위'];
   const direction=directions[(Math.round(Math.atan2(py-by,px-bx)/(Math.PI/4))+8)%8];
   guide=name+' · 약도에서 안내판 기준 '+direction+'에 있습니다.';
 }
 if(officeSelected)guide='교무처 · 서캠퍼스 우송관(W7) 1층. 호실은 1층 안내실에서 확인해 주세요.';
 if(settingPosition)guide='약도에서 지금 서 있는 곳을 눌러 주세요.';
 if(el('picked').textContent!==guide)el('picked').textContent=guide;
}
place.onchange=draw;
svg.onclick=e=>{
 if(settingPosition){
  const screen=svg.getScreenCTM();
  if(!screen)return;
  const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(screen.inverse());
  const floor=svg.querySelector('polygon');
  if(!floor?.isPointInFill(new DOMPoint(x,y)))return;
  indoorPosition=[x,y];
  settingPosition=false;
  draw();
  return;
 }

 const marker=e.target.closest('[data-place],[data-area]');
 if(marker){place.value=marker.dataset.place??marker.dataset.area;draw();}
};
draw();
