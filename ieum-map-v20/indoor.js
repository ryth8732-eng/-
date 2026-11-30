// Points traced in each supplied board photograph's local image coordinates.
const plans={
 W7:{
  title:'우송관 · 1층',
  stairs:[
   ['중앙 복도 계단',387,548,22,34],
   ['안내도 왼쪽 아래 계단',197,891,23,31],
   ['안내도 오른쪽 아래 계단',635,907,24,33]
  ],
  base:[[171,391],[675,419],[650,935],[566,940],[556,967],[419,945],[209,931],[210,911],[166,905]],
  // Floor areas follow the inside faces of the partitions on the W7 board.
  areas:[
   {name:'학생종합서비스센터',fill:'#d8ede3',points:[[235,507],[261,507],[261,578],[400,585],[463,590],[578,598],[581,526],[602,527],[600,624],[604,624],[607,530],[667,534],[657,715],[597,713],[596,706],[573,704],[569,736],[554,736],[552,754],[278,738],[274,716],[259,710],[258,646],[235,642]]},
   {name:'안내실',fill:'#d5e6f1',points:[[491,410],[536,415],[535,471],[491,468]]},
   {fill:'#f8eddd',points:[[354,404],[490,410],[490,492],[630,500],[627,522],[488,518],[486,530],[463,529],[463,587],[400,583],[400,514],[171,502],[173,487],[354,483]]},
   {fill:'#efdfc3',points:[[352,511],[400,514],[399,582],[352,582]]},
   {fill:'#efdfc3',points:[[169,842],[213,844],[213,909],[168,907]]},
   {fill:'#efdfc3',points:[[587,866],[650,870],[648,936],[587,931]]},
   {name:'중앙 승강기',fill:'#e7e2f2',points:[[463,529],[486,530],[486,591],[463,590]]},
   {name:'서측 승강기',fill:'#e7e2f2',points:[[198,778],[232,779],[231,812],[198,811]]},
   {name:'화장실 (안내도 왼쪽 위)',fill:'#dcebf1',points:[[173,391],[219,392],[219,487],[173,485]]},
   {name:'화장실 (안내도 오른쪽 위)',fill:'#dcebf1',points:[[630,420],[674,421],[670,519],[629,516]]}
  ],
  walls:[
   [[356,404],[489,410]],[[400,584],[463,590]],[[234,642],[258,644]],[[462,519],[463,529]],
   [[198,392],[198,416],[214,417],[214,429],[221,430]],
   [[639,438],[657,439],[657,456],[669,457]],
   [[463,557],[486,558]],[[198,778],[198,811]],
   [[300,919],[300,947]],[[324,921],[324,948]],[[412,926],[411,951]],
   [[490,930],[521,933],[521,960]],[[524,933],[559,936],[558,960],[522,959]],
   [[587,866],[607,867],[606,889],[587,888]],
   [[172,390],[220,392],[220,438],[173,438],[173,485],[219,487],[219,396],[307,401],[308,478],[225,474]],
   [[310,400],[356,403],[355,483],[311,479]],[[490,410],[536,415],[535,493],[490,490],[490,410]],[[493,469],[536,471]],
   [[538,416],[629,420],[626,499],[542,494]],[[630,420],[674,421],[670,519],[629,516],[630,420]],[[629,472],[670,473]],
   [[172,505],[235,505],[234,642],[167,642],[172,505]],[[171,548],[234,550]],[[170,594],[234,597]],
   [[262,505],[351,510],[351,582],[261,578],[262,505]],[[353,511],[400,514],[399,582],[354,583]],
   [[488,519],[581,525],[578,597],[489,592],[488,519]],[[463,529],[486,530],[486,591],[463,590],[463,529]],
   [[258,646],[259,710],[274,716],[278,738],[552,754],[554,736],[568,736],[572,704],[596,706],[596,713],[657,715],[667,534],[607,530],[604,624]],
   [[166,700],[232,704],[232,774],[166,772],[166,700]],[[168,776],[233,779],[231,812],[169,811]],[[258,738],[258,822],[564,840],[566,748]],
   [[591,719],[657,720],[655,846],[590,844],[591,719]],[[591,758],[654,760]],[[590,800],[654,803]],
   [[255,827],[390,832],[388,899],[255,891]],[[393,833],[434,835],[432,901],[390,899]],[[436,835],[563,842],[561,909],[438,902]],
   [[215,916],[338,921],[338,946]],[[345,920],[411,923],[410,950]],[[415,926],[489,930],[487,954]],
   [[169,842],[213,844],[213,909],[168,907]],[[587,866],[650,870],[648,936],[587,931]]
  ],
  places:[['학생종합서비스센터',411,655],['안내실',514,439],['중앙 승강기',475,559],['서측 승강기',214,796],['장애인 화장실 (안내도 하단)',343,930],['반대편 장애인 화장실',475,938],['화장실 (안내도 왼쪽 위)',193,447],['화장실 (안내도 오른쪽 위)',651,478],['안내판 위치',187,648]]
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
 const dx=x-center[0],dy=y-center[1];
 // The photographed W7 drawing slopes downward to the right and narrows on the right edge.
 const correctedX=plan===plans.W7?dx+dy*.029:dx;
 const correctedY=plan===plans.W7?dy-dx*.056:dy;
 return [mapWidth/2+correctedX*scale,mapHeight/2+correctedY*scale];
}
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
 const active=place.value;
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
 svg.innerHTML=out;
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
 if(el('picked').textContent!==guide)el('picked').textContent=guide;
}
place.onchange=draw;
svg.onclick=e=>{
 const marker=e.target.closest('[data-place],[data-area]');
 if(marker){place.value=marker.dataset.place??marker.dataset.area;draw();}
};
draw();
