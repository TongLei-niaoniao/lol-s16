const $=s=>document.querySelector(s);
const rounds=['八强赛','半决赛','总决赛'];
const matches=[
 ['04','TES',1,3,'IG'],['05','GEN',3,0,'LYON'],['06','DK',0,3,'BLG'],['07','T1',3,1,'KC'],
 ['08','IG',0,3,'GEN'],['09','BLG',3,1,'T1'],['15','BLG',3,1,'GEN']
];
const regions={
 LPL:{AL:'Anyone’s Legend',BLG:'Bilibili Gaming',TES:'Top Esports',IG:'Shanghai Invictus Gaming Meituan'},
 LCK:{GEN:'Gen.G',HLE:'Hanwha Life Esports',T1:'T1',DK:'Dplus Kia'},
 LEC:{G2:'G2 Esports',MKOI:'Movistar KOI',KC:'Karmine Corp'},
 LCS:{TLAW:'Team Liquid Alienware',LYON:'LYON',C9:'Cloud9 Kia'},
 LCP:{TSW:'Team Secret Whales',CFO:'CTBC Flying Oyster',MVK:'MVK Esports'},
 CBLOL:{LOS:'LOS',FUR:'FURIA'}
};
const stage=i=>i<4?0:i<6?1:2;
const result=m=>m[1]+'　'+m[2]+' : '+m[3]+'　'+m[4];
const modal=$('dialog');
function show(html){
 $('#content').innerHTML=html;
 if(!modal.open) modal.showModal();
}
$('#close').onclick=()=>modal.close();
function tabs(id,labels,callback){
 const box=$(id);
 labels.forEach((label,i)=>{
  const btn=document.createElement('button');
  btn.textContent=label;
  btn.onclick=()=>{
   for(const el of box.children){
    el.classList.toggle('on',el===btn);
    el.setAttribute('aria-pressed',el===btn);
   }
   callback(i);
  };
  box.append(btn);
 });
 box.firstChild.click();
}
tabs('#round',['全部',...rounds],r=>{
 $('#scores').innerHTML='';
 matches.forEach((m,i)=>{
  const s=stage(i);
  if(r&&s!==r-1)return;
  const [day,a,x,y,b]=m,win=x>y?a:b,lose=x>y?b:a;
  const btn=document.createElement('button');
  btn.className='match';
  btn.innerHTML='<small>11.'+day+'　'+(s===2?'03':'06')+':00</small><span>'+a+'</span><b>'+x+' : '+y+'</b><span>'+b+'</span><small>'+rounds[s]+'　›</small>';
  btn.onclick=()=>show('<b>'+rounds[s]+' · 11.'+day+' · '+(s===2?'纽约':'艾伦')+'</b><h3>'+result(m)+'</h3><p>'+win+' 获胜，'+(s===2?'夺得世界冠军。GEN 获得亚军。<br><a href="#final" onclick="this.closest(&quot;dialog&quot;).close()">查看四局阵容 ↗</a>':'晋级'+rounds[s+1]+'。'+lose+' 止步'+(s?'四':'八')+'强。下一场对阵为 '+result(matches[4+Math.floor(i/2)])+'。')+'</p>');
  $('#scores').append(btn);
 });
});
// 决赛阵容按上、野、中、下、辅排列
const games=[
 ['GEN 先下一城','GEN 用盲僧搭配辛德拉，BLG 则拿到皇子和卡莉丝塔。首局结束后，这十个英雄都退出了本场系列赛的可选名单。','纳祖芒荣耀 德玛西亚皇子 灰烬驱魔人 复仇之矛 炼金男爵','狂战士 盲僧 暗黑元首 英勇投弹手 唤潮鲛姬'],
 ['BLG 扳平比分','Kiin 在上路选出薇恩，ON 则把通常走上路的青钢影带到了辅助位。配合下路的吉格斯，BLG 拿下第一分。','迷失之牙 百裂冥犬 魔蛇之拥 爆破鬼才 青钢影','暗夜猎手 虚空恐惧 发条魔灵 探险家 天启者'],
 ['BLG 拿到赛点','Viper 连续两局选择法师走下路，这一次使用岩雀。BLG 的蔚和牛头可以先手开团，岩雀的大招则能分割战场。','武器大师 皮城执法官 奥术先驱 岩雀 牛头酋长','铁血狼母 齐天大圣 黑暗之女 戏命师 幻翎'],
 ['BLG 捧起召唤师杯','Knight 的卡牌大师和 Xun 的梦魇都能远距离支援边线。BLG 连赢三局，夺得队史首个全球总决赛冠军，中单 Knight 获评决赛最有价值选手。','灵罗娃娃 永恒梦魇 卡牌大师 不破之誓 万花通灵','双界灵兔 不屈之枪 离群之刺 逆羽 仙灵女巫']
];
tabs('#game',['第一局','第二局','第三局','第四局'],i=>{
 const [title,note,a,b]=games[i];
 $('#story').innerHTML='<b>局后比分　BLG　'+i+' : 1　GEN</b><h3>'+title+'</h3><p>'+note+'</p>';
 $('#picks').innerHTML='<div class="pick"><span>BLG</span><small>位置</small><span>GEN</span></div>'+['上单','打野','中单','下路','辅助'].map((pos,k)=>'<div class="pick"><span>'+a.split(' ')[k]+' <small>'+['Bin','Xun','Knight','Viper','ON'][k]+'</small></span><small>'+pos+'</small><span><small>'+['Kiin','Canyon','Chovy','Ruler','Duro'][k]+'</small> '+b.split(' ')[k]+'</span></div>').join('');
});
let selected=0;
function filterTeams(){
 const box=$('#cards'),q=$('#find').value.toLowerCase().trim();
 box.innerHTML='';
 Object.entries(regions).forEach(([region,teams],i)=>{
  if(selected&&selected!==i+1)return;
  for(const [code,name] of Object.entries(teams)){
   if(!(code+' '+name).toLowerCase().includes(q))continue;
   const path=matches.filter(m=>m[1]===code||m[4]===code);
   const rank=path.length===3?(code==='BLG'?'冠军':'亚军'):['未进八强','八强','四强'][path.length];
   const btn=document.createElement('button');
   btn.innerHTML='<b>'+code+'</b><small>'+region+' · '+rank+'</small><i>'+name+'</i>';
   btn.onclick=()=>show('<b>'+region+'　/　'+rank+'</b><h3>'+code+'</h3>'+name+'<p>所属赛区：'+['中国大陆','韩国','欧洲、中东及非洲','北美','亚太','巴西'][i]+'</p>'+(path.map(m=>'<p>'+rounds[stage(matches.indexOf(m))]+'　'+result(m)+'</p>').join('')||'<p>该队未进入本届单败淘汰赛。</p>'));
   box.append(btn);
  }
 });
 if(!box.children.length)box.innerHTML='<p>没有匹配的队伍，请更换关键词或赛区。</p>';
}
tabs('#region',['全部赛区',...Object.keys(regions)],i=>{selected=i;filterTeams()});
$('#find').oninput=filterTeams;
const quiz=[
 ['哪支队伍夺得 S16 冠军？',['GEN','BLG','T1'],1,'BLG 在决赛中先失一局，随后连赢三局。'],
 ['瑞士轮中，2 胜 2 负的队伍还需要几胜才能晋级？',['1 胜','2 胜','已经晋级'],0,'瑞士轮累计三胜晋级，三负淘汰。'],
 ['决赛最有价值选手是谁？',['Bin','Viper','Knight'],2,'中单 Knight 在第四局使用了卡牌大师。'],
 ['决赛首局 GEN 用过盲僧，次局谁还能选？',['仅 BLG','双方都不能','双方都能'],1,'无畏征召限制双方再次选用之前登场的英雄。'],
 ['本届哪支队从入围赛一路打进八强？',['KC','C9','MVK'],0,'KC 从入围赛突围，最终在八强赛以 1∶3 负于 T1。']
];
function ask(n=0,score=0){
 if(n===quiz.length){
  show('<b>挑战完成</b><h3>答对 '+score+' / '+n+' 题</h3><button id="again">重新挑战</button>');
  $('#again').onclick=()=>ask();return;
 }
 const [q,opts,key,why]=quiz[n];
 show('<b>知识挑战　'+(n+1)+' / '+quiz.length+'</b><h3>'+q+'</h3>'+opts.map(o=>'<button>'+o+'</button>').join(''));
 const choices=document.querySelectorAll('#content button');
 choices.forEach((btn,i)=>btn.onclick=()=>{
  choices.forEach(b=>b.disabled=true);
  choices[key].className='correct';
  $('#content').insertAdjacentHTML('beforeend','<p role="status">'+(i===key?'答对了！':'正确答案是 '+opts[key]+'。')+why+'</p><button id="next">'+(n===4?'查看成绩':'下一题 →')+'</button>');
  $('#next').onclick=()=>ask(n+1,score+Number(i===key));
 });
}
$('#test').onclick=()=>ask();
function highlight(){
 let id='home';
 document.querySelectorAll('section').forEach(el=>{if(el.getBoundingClientRect().top<145)id=el.id});
 if(innerHeight+scrollY>=document.body.scrollHeight-2)id='rules';
 document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',a.hash==='#'+id));
}
addEventListener('scroll',highlight);highlight();
