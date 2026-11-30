// Points traced in each supplied board photograph's local image coordinates.
const plans={
 W7:{
  title:'우송관 · 1층',
  // Door symbols visibly marked on the board; positions use its photograph coordinates.
  doors:[
   ['학생종합서비스센터 위쪽 양개문',431,586,'학생종합서비스센터'],
   ['중앙 복도 왼쪽 양개문',249,503],
   ['중앙 복도 오른쪽 양개문',592,526],
   ['하단 복도 왼쪽 양개문',322,894],
   ['하단 복도 오른쪽 양개문',497,904]
  ],
  base:[[171,391],[675,419],[650,935],[566,940],[556,967],[419,945],[209,931],[210,911],[166,905]],
  walls:[
   [[172,390],[220,392],[220,438],[173,438],[173,485],[219,487],[219,396],[307,401],[308,478],[225,474]],
   [[310,400],[356,403],[355,483],[311,479]],[[490,410],[536,415],[535,493],[490,490],[490,410]],[[493,469],[536,471]],
   [[538,416],[629,420],[626,499],[542,494]],[[630,420],[674,421],[670,519],[629,516],[630,420]],[[629,472],[670,473]],
   [[172,505],[235,505],[234,642],[167,642],[172,505]],[[171,548],[234,550]],[[170,594],[234,597]],
   [[262,505],[351,510],[351,582],[261,578],[262,505]],[[353,511],[400,514],[399,582],[354,583]],
   [[488,519],[581,525],[578,597],[489,592],[488,519]],[[463,529],[486,530],[486,591],[463,590],[463,529]],
   [[254,646],[259,697],[274,716],[278,738],[552,754],[554,736],[568,736],[572,704],[596,706],[596,713],[657,715],[667,534],[610,529],[606,591]],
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
  doors:[['안내판 앞 2층 출입구',425,897]],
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
const el=id=>document.getElementById(id),svg=el('scene'),angle=el('angle'),place=el('place');
el('title').textContent=document.title=plan.title+' 실내 약도';
svg.setAttribute('aria-label',document.title);
const doorStart=plan.places.length;
const locations=[...plan.places,...plan.doors];
place.add(new Option('전체 보기',''));
locations.forEach(([name],i)=>place.add(new Option(name,i)));
const boardIndex=plan.places.findIndex(([name])=>name.includes('안내판'));
let topView=false;
const ext=axis=>plan.base.map(p=>p[axis]);
const center=[0,1].map(i=>(Math.min(...ext(i))+Math.max(...ext(i)))/2);
function draw(){
 const a=Number(angle.value)*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
 function ground([x,y]){x-=center[0];y-=center[1];return [x*c-y*s,x*s+y*c]}
 const tilt=topView?1:.64, height=topView?0:17;
 const bounds=plan.base.map(ground);
 const scale=Math.min(610/(Math.max(...bounds.map(p=>p[0]))-Math.min(...bounds.map(p=>p[0]))),365/(tilt*(Math.max(...bounds.map(p=>p[1]))-Math.min(...bounds.map(p=>p[1])))));
 function point(p,h=0){const [x,y]=ground(p);return [350+x*scale,236+y*scale*tilt-h]}
 function face(pts,fill,stroke){return '<polygon points="'+pts.map(p=>p.join(',')).join(' ')+'" fill="'+fill+'" stroke="'+stroke+'" stroke-linejoin="round"/>'}
 let out=face(plan.base.map(p=>point(p)),'#faf6e9','#b4baa9');
 const edges=plan.walls.flatMap(line=>line.slice(1).map((q,i)=>[line[i],q])).sort(([p,q],[r,t])=>ground(p)[1]+ground(q)[1]-ground(r)[1]-ground(t)[1]);
 for(const [p,q] of edges){
  out+=face([point(p),point(q),point(q,height),point(p,height)],'#a8c0b0','#668978');
  const [x,y]=point(p,height),[u,v]=point(q,height);
  out+='<path d="M'+x+' '+y+'L'+u+' '+v+'" stroke="#436a56" stroke-width="2.4"/>';
 }
 const active=place.value;
 locations.forEach(([name,x,y],i)=>{
  const [u,v]=point([x,y]), on=active===String(i);
  if(i>=doorStart){
   const associated=plan.doors[i-doorStart][3];
   const highlight=on || (associated && plan.places[Number(active)]?.[0]===associated && active!=='');
   out+='<g data-place="'+i+'" transform="translate('+u+' '+v+')" style="cursor:pointer"><title>'+name+'</title><rect x="-10" y="-12" width="20" height="24" rx="4" fill="'+(highlight?'#f9d397':'#fff')+'" stroke="#664389"/><path d="M-5 7V-7H5V7 M-5 -7L1 -4V8L-5 6" fill="none" stroke="#664389" stroke-width="1.7"/></g>';
   return;
  }
  if(i===boardIndex)out+='<circle cx="'+u+'" cy="'+v+'" r="10" fill="white" stroke="#1763a6" stroke-width="3"/>';
  out+='<g data-place="'+i+'" style="cursor:pointer"><title>'+name+'</title><circle cx="'+u+'" cy="'+v+'" r="13" fill="transparent"/><circle cx="'+u+'" cy="'+v+'" r="'+(on?7:4)+'" stroke="white" stroke-width="2" fill="'+(on?'#d26922':'#08734e')+'"/></g>';
 });
 locations.forEach(([name,x,y],i)=>{
  if(active!==String(i)&&i!==boardIndex&&!(active===''&&i<2))return;
  const [u,v]=point([x,y]);out+='<text class="label" x="'+Math.min(580,Math.max(120,u))+'" y="'+(v-12)+'" pointer-events="none">'+name+'</text>';
 });
 svg.innerHTML=out;
 const board=plan.places[boardIndex];
 let guide='파란 고리는 현장 안내판 위치입니다. 찾으려는 시설을 선택하세요.';
 if(active===String(boardIndex))guide='파란 고리가 현장 안내판 위치입니다.';
 else if(active!==''){
   const [name,x,y]=locations[Number(active)];
   const [bx,by]=point(board.slice(1)),[px,py]=point([x,y]);
   const directions=['오른쪽','오른쪽 아래','아래','왼쪽 아래','왼쪽','왼쪽 위','위','오른쪽 위'];
   const direction=directions[(Math.round(Math.atan2(py-by,px-bx)/(Math.PI/4))+8)%8];
   guide='현재 화면 기준, 안내판에서 '+direction+'에 '+name+' 위치가 표시됩니다.';
   if(plan.doors.some(door=>door[3]===name))guide+=' 연결된 출입문 기호도 강조했습니다.';
 }
 if(el('picked').textContent!==guide)el('picked').textContent=guide;
 el('view').textContent=topView?'입체로 보기':'위에서 보기';
}
angle.oninput=place.onchange=draw;
el('view').onclick=()=>{topView=!topView;draw()};
el('reset').onclick=()=>{angle.value=-15;place.value='';topView=false;draw()};
let drag=null;
svg.onpointerdown=e=>{drag={x:e.clientX,a:Number(angle.value),index:e.target.closest('[data-place]')?.dataset.place};svg.setPointerCapture(e.pointerId)};
svg.onpointermove=e=>{if(drag&&Math.abs(e.clientX-drag.x)>3){angle.value=((drag.a+(e.clientX-drag.x)*.5+540)%360)-180;draw()}};
svg.onpointerup=e=>{if(drag&&Math.abs(e.clientX-drag.x)<4&&drag.index!=null){place.value=drag.index;draw()}drag=null};
svg.onpointercancel=()=>{drag=null};
draw();
