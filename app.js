const IMG=["celine-01.webp", "celine-02.webp", "celine-03.webp", "celine-04.webp", "celine-05.webp", "celine-06.webp", "celine-07.webp", "celine-08.webp", "celine-09.webp", "celine-10.webp", "celine-11.webp", "celine-12.webp", "celine-13.webp", "celine-14.webp", "celine-15.webp", "celine-16.webp"];
const OAK="oakley.webp";
const LET=["scene-letters-celine.webp", "scene-letters-isaac.webp", "scene-letters-both.webp"];
const TOG=["scene-together-bridge.webp", "scene-together-fire.webp", "scene-together-hug.webp"];
const ISA_AV="isaac.webp";
const ST=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,16,18];
const stage=l=>{let c=0;ST.forEach((x,i)=>{if(l>=x)c=i});return c};
const TH=[{n:'Celine',tag:'From peasant to woman of valor',c:'#e0a55c',rk:['Peasant','Servant','Shieldmaiden','Warrior','Woman of Valor']}];
const TL=[1,6,8,11,14];
const HAB=[
{id:'pray',n:'Pray',s:'Faith',a:'prayer',c:'#9b6bff',xp:15},
{id:'bible',n:'Read the Bible',s:'Faith',a:'word',c:'#b58cff',xp:15},
{id:'water',n:'Drink 8 cups of water',s:'Body',a:'water',c:'#37c3e6',xp:8},
{id:'read',n:'Read for 20 minutes',s:'Mind',a:'mind',c:'#4b8bff',xp:12},
{id:'stretch',n:'Stretch',s:'Body',a:'temple',c:'#3ecf8e',xp:8},
{id:'work',n:'Workout',s:'Body',a:'strength',c:'#ff6b4a',xp:15,x:1},
{id:'eat',n:'Eat healthy',s:'Body',a:'nourish',c:'#f2c94c',xp:10},
{id:'oak',n:'Train Oakley',s:'Heart',a:'heart',c:'#ff9a3d',xp:15,x:1},
{id:'isaac',n:'Talk with Isaac',s:'Heart',a:'love',c:'#e86a8a',xp:10},
{id:'rest',n:'Rest',s:'Body',a:'rest',c:'#8aa4ff',xp:10,x:1}];
const V={
prayer:[['Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.','Philippians 4:6'],['Pray without ceasing.','1 Thessalonians 5:17'],['The effectual fervent prayer of a righteous man availeth much.','James 5:16']],
word:[['Thy word is a lamp unto my feet, and a light unto my path.','Psalm 119:105'],['Man shall not live by bread alone, but by every word that proceedeth out of the mouth of God.','Matthew 4:4'],['Thy word have I hid in mine heart, that I might not sin against thee.','Psalm 119:11']],
water:[['As the hart panteth after the water brooks, so panteth my soul after thee, O God.','Psalm 42:1'],['Whosoever drinketh of the water that I shall give him shall never thirst.','John 4:14']],
mind:[['Wisdom is the principal thing; therefore get wisdom: and with all thy getting get understanding.','Proverbs 4:7'],['Be ye transformed by the renewing of your mind.','Romans 12:2']],
temple:[['I will praise thee; for I am fearfully and wonderfully made.','Psalm 139:14'],['Know ye not that your body is the temple of the Holy Ghost?','1 Corinthians 6:19']],
strength:[['They that wait upon the Lord shall renew their strength; they shall mount up with wings as eagles; they shall run, and not be weary.','Isaiah 40:31'],['I can do all things through Christ which strengtheneth me.','Philippians 4:13'],['Strength and honour are her clothing.','Proverbs 31:25']],
nourish:[['Whether therefore ye eat, or drink, or whatsoever ye do, do all to the glory of God.','1 Corinthians 10:31']],
heart:[['A righteous man regardeth the life of his beast.','Proverbs 12:10'],['Whatsoever ye do, do it heartily, as to the Lord, and not unto men.','Colossians 3:23']]};
const HAIR=['#3b2417','#d1a24c','#15121a','#a8442a','#e6e1d6','#6b3fa0'];
const SKIN=['#fbe0cc','#f1c7a3','#d9a273','#a8734a','#6e4630'];
const EYE=['#4aa3ff','#4fbf7f','#a0713c','#8a6cff','#7b8494'];
const OUT=['#2b2838','#26332d','#3a2626','#222c3f','#3a3223'];
const STY=['Long','Braid','Ponytail'];
V.rest=[['Come unto me, all ye that labour and are heavy laden, and I will give you rest.','Matthew 11:28'],['It is vain for you to rise up early, to sit up late; for so he giveth his beloved sleep.','Psalm 127:2'],['He maketh me to lie down in green pastures: he leadeth me beside the still waters.','Psalm 23:2'],['Come ye yourselves apart into a desert place, and rest a while.','Mark 6:31']];
const key=d=>d.toLocaleDateString('en-CA');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fresh=()=>({v:3,letters:[],draft:'',lastBackup:'',isa:{seen:'',since:''},calls:[],oakN:0,oakLog:[],care:{},cyc:null,chosen:false,theme:0,name:'Celine',hair:0,style:0,skin:1,eye:0,out:0,xp:0,log:{},custom:[],stats:{Faith:0,Body:0,Mind:0,Heart:0}});
let S=fresh();
try{const r=localStorage.getItem('valorquest2');if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}
S.v=3;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
S.theme=0;if(S.oakN==null)S.oakN=Object.values(S.log).filter(a=>a.includes('oak')).length;if(S.name==='Maiden')S.name='Celine';let tab='home',modal=null,picking=!S.chosen,pi=0,cr=false,last=null;
const save=()=>{try{localStorage.setItem('valorquest2',JSON.stringify(S))}catch(e){}};
const lvl=x=>Math.floor(Math.sqrt(x/100))+1;
const need=l=>100*l*l;
const tier=l=>{let t=0;TL.forEach((x,i)=>{if(l>=x)t=i});return t};
const all=()=>HAB.concat(S.custom);
const todayL=()=>S.log[key(new Date())]||[];
function streak(){let d=new Date(),c=0;for(let i=0;i<400;i++){if((S.log[key(d)]||[]).length>=3)c++;else if(i>0)break;d.setDate(d.getDate()-1)}return c}
function verse(h){const l=V[h.a]||V.heart;return l[(Math.floor(Date.now()/864e5)+h.id.length)%l.length]}
function cup(dn){const k=key(new Date());S.water=S.water||{};const n=S.water[k]||0,nn=Math.max(0,Math.min(12,n+dn)),done=todayL().includes('water');S.water[k]=nn;save();if(nn>=8&&!done)toggle('water');else if(nn<8&&done)toggle('water');else render()}
function toggle(id){
 const k=key(new Date()),h=all().find(x=>x.id===id);let L=S.log[k]||[];const b=lvl(S.xp);
 if(L.includes(id)){L=L.filter(x=>x!==id);S.xp=Math.max(0,S.xp-h.xp);S.stats[h.s]=Math.max(0,(S.stats[h.s]||0)-1);if(id==='oak')S.oakN=Math.max(0,(S.oakN||0)-1)}
 else{L=L.concat(id);S.xp+=h.xp;S.stats[h.s]=(S.stats[h.s]||0)+1;last=id;if(id==='oak')S.oakN=(S.oakN||0)+1;if(all().filter(x=>!x.x).every(x=>L.includes(x.id)))S.xp+=25}
 S.log[k]=L;const a=lvl(S.xp);
 if(a>b)modal={l:a,r:TH[S.theme].rk[tier(a)],up:tier(a)>tier(b),ns:stage(a)>stage(b)?stage(a):-1};
 save();render();
}
function av(l){return '<img src="'+IMG[stage(l)]+'" alt="Celine, stage '+(stage(l)+1)+' of 16">'}
const hex=(c,d)=>'<svg width="32" height="36" viewBox="0 0 30 34" aria-hidden="true"><polygon points="15,1 28,8.5 28,25.5 15,33 2,25.5 2,8.5" fill="'+(d?c:c+'30')+'" stroke="'+c+'" stroke-width="2"/>'+(d?'<path d="M9 17 l4 4 8-9" stroke="#050507" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>';
function home(){
 const l=lvl(S.xp),T=TH[S.theme],lo=l>1?need(l-1):0,hi=need(l),p=Math.round((S.xp-lo)/(hi-lo)*100),L=todayL();
 let o='<div class="top"><h1>Home.</h1><span class="chip">🔥 '+streak()+' day streak</span></div>';
 o+='<div class="hero"><div class="port">'+av(l,S.theme)+'</div><div class="in"><div class="rk">'+T.rk[tier(l)]+'</div><div class="lv">Level '+l+'</div><div class="mono">'+esc(S.name).toUpperCase()+' · RANK '+(tier(l)+1)+'/5</div></div></div>';
 o+='<div class="bar"><i style="width:'+p+'%"></i></div><div class="row mono"><span>LVL '+l+'</span><span>'+(hi-S.xp)+' XP TO NEXT LEVEL</span></div>';
 const now=new Date(),dow=(now.getDay()+6)%7;o+='<div class="wk">';
 'MTWTFSS'.split('').forEach((d,i)=>{const x=new Date(now);x.setDate(now.getDate()-dow+i);const ok=(S.log[key(x)]||[]).length>=3;o+='<div class="'+(ok?'ok ':'')+(i===dow?'td':'')+'"><b>✓</b><span class="mono">'+d+'</span></div>'});
 o+='</div>';
 const h=all().find(x=>x.id===last)||all().find(x=>!L.includes(x.id))||all()[0],v=verse(h);
 o+='<div class="word" style="--c:'+h.c+'"><span class="mono">WORD FOR '+h.n.toUpperCase()+'</span><p>“'+esc(v[0])+'”</p><span class="mono">'+v[1]+'</span></div>';
 const I0=S.isa||{};if(I0.seen&&dd(I0.seen)>0)o+='<div class="word" style="--c:#e86a8a;cursor:pointer" onclick="tab=\'isaac\';render()"><span class="mono">ISAAC</span><p style="font-size:17px">'+dd(I0.seen)+' days until you see him ♥</p></div>';
 const cp=cycPhase();if(cp)o+='<div class="word" style="--c:'+cp.c+';cursor:pointer" onclick="tab=\'cycle\';render()"><span class="mono">CYCLE DAY '+cp.day+' · '+cp.n.toUpperCase()+'</span><p style="font-size:17px">'+cp.mv+'</p></div>';
 o+='<div class="date serif" style="font-size:24px">'+now.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})+' · Daily</div>';
 const card=h=>{const d=L.includes(h.id),v=verse(h),vv=d?'<div class="v">“'+esc(v[0])+'”<span>'+v[1]+'</span></div>':'';
  if(h.id==='water'){const n=(S.water||{})[key(new Date())]||0,pc=Math.min(100,Math.round(n/8*100));
   return '<div style="display:flex;gap:8px;margin-bottom:10px"><button class="hb wt'+(d?' d':'')+'" style="--c:'+h.c+';--p:'+pc+'%;margin:0;flex:1" onclick="cup(1)"><div class="r">'+hex(h.c,d)+'<b>Drink water<span class="mono" style="display:block;font-weight:400">'+n+' of 8 cups · tap for each cup</span></b><span class="mono">+'+h.xp+' XP</span></div>'+vv+'</button><button class="btn" aria-label="Remove a cup" onclick="cup(-1)">−</button></div>'}
  const sub=h.id==='work'&&cp?cp.wk:h.id==='rest'?(cp&&cp.i===0?'Your rest phase: take extra today':'Sleep, a slow evening, no guilt'):'';
  return '<button class="hb'+(d?' d':'')+'" style="--c:'+h.c+'" onclick="toggle(\''+h.id+'\')" aria-pressed="'+d+'"><div class="r">'+hex(h.c,d)+'<b>'+esc(h.n)+(sub?'<span class="mono" style="display:block;font-weight:400">'+sub+'</span>':'')+'</b><span class="mono">+'+h.xp+' XP</span></div>'+vv+'</button>'};
 all().filter(h=>!h.x).forEach(h=>{o+=card(h)});
 o+='<div class="date serif" style="font-size:24px">Additional</div><div class="mono" style="margin:-4px 2px 10px">NOT EVERY DAY. DO THESE WHEN THEY FIT</div>';
 all().filter(h=>h.x).forEach(h=>{o+=card(h)});
 o+='<div class="mono" style="text-align:center">'+all().filter(h=>!h.x&&L.includes(h.id)).length+'/'+all().filter(h=>!h.x).length+' DAILY DONE · LOG 3 ANYTHING TO KEEP YOUR STREAK · ALL DAILIES = +25 XP</div>';
 o+='<div class="add"><input type="text" id="nh" placeholder="Add your own quest" maxlength="30" aria-label="New quest name"><button class="btn" onclick="addH()">Add</button></div>';
 return o;
}
function addH(){const v=document.getElementById('nh').value.trim();if(!v)return;S.custom.push({id:'c'+Date.now(),n:v,s:'Heart',a:'heart',c:'#ff9a3d',xp:10});save();render()}
function evolve(){
 const l=lvl(S.xp),cs=stage(l);
 let o='<h1>Evolve.</h1><div class="card"><h3>Her name</h3><input type="text" value="'+esc(S.name)+'" maxlength="16" aria-label="Character name" onchange="S.name=this.value.trim()||\'Celine\';save();render()"></div>';
 o+='<div class="card"><h3>Her evolution</h3><div class="mono" style="margin-bottom:12px">STAGE '+(cs+1)+' OF 16 · KEEP LOGGING TO UNLOCK THE NEXT</div><div class="gal">'+IMG.map((x,i)=>'<div class="'+(i<=cs?'':'lk')+'"><div class="port"><img src="'+x+'" alt="Stage '+(i+1)+(i<=cs?'':' locked')+'"></div><span class="mono">'+(i<=cs?'STAGE '+(i+1):'LVL '+ST[i])+'</span></div>').join('')+'</div></div>';
 const m=Math.max(10,...Object.values(S.stats));
 const ago=S.lastBackup?-dd(S.lastBackup):null;
 if(ago===null||ago>14)o+='<div class="word" style="--c:#8aa4ff"><span class="mono">BACK UP YOUR PROGRESS</span><p style="font-size:17px">'+(ago===null?'You have not saved a backup yet.':'Your last backup was '+ago+' days ago.')+' It only takes a moment, and it protects your levels, quests and letters.</p></div>';
 o+='<div class="card"><h3>Backup and restore</h3><div class="fine" style="margin-top:0">Your progress, quests and letters are saved only on this phone, inside this app. Nothing is sent anywhere. A backup is a file you keep yourself, so it is private too.</div><div class="mono" style="margin-bottom:10px">LAST BACKUP: '+(S.lastBackup||'NEVER')+' · VERSION '+APP_V+'</div><div class="row" style="gap:8px"><button class="btn w" onclick="shareBackup()">Save backup file</button><button class="btn" onclick="copyBackup()">Copy text</button></div>'+(bmsg?'<div class="fine">'+bmsg+'</div>':'')+(bshow?'<textarea rows="4" readonly aria-label="Backup text" onfocus="this.select()">'+esc(bk())+'</textarea>':'')+'<div class="mono" style="margin:16px 0 6px">RESTORE FROM A BACKUP</div><input type="file" accept=".json,application/json" onchange="readBk(this)" aria-label="Choose a backup file" style="width:100%;margin-bottom:8px"><textarea id="rt" rows="3" placeholder="…or paste backup text here" aria-label="Paste backup text">'+esc(ro||'')+'</textarea><div style="margin-top:10px"><button class="btn w" onclick="restoreBk()">'+(ro?'Tap again to restore':'Restore')+'</button></div></div>';
 o+='<div class="card"><h3>Her strengths</h3>'+Object.keys(S.stats).map(k=>'<div class="st"><span class="mono">'+k+'</span><div class="bar"><i style="width:'+Math.round(S.stats[k]/m*100)+'%"></i></div><b>'+S.stats[k]+'</b></div>').join('')+'</div>';
 return o;
}
function journey(){
 const l=lvl(S.xp),T=TH[S.theme],c=tier(l);
 let o='<h1>Journey.</h1><div class="card"><h3>'+T.tag+'</h3>';
 T.rk.forEach((r,i)=>{o+='<div class="rk2'+(l>=TL[i]?' got':'')+'"><span class="mono">LVL '+TL[i]+'</span><span class="serif" style="font-size:24px">'+r+(i===c?' · you are here':'')+'</span></div>'});
 o+='</div><div class="card"><h3>Start over</h3>';
 o+=cr?'<div class="mono" style="margin-bottom:10px">THIS ERASES ALL XP, STREAKS AND CUSTOM QUESTS.</div><button class="btn" onclick="S=fresh();picking=true;cr=false;save();render()">Yes, erase</button> <button class="btn" onclick="cr=false;render()">Cancel</button>':'<button class="btn" onclick="cr=true;render()">Reset progress</button>';
 return o+'</div>';
}
function picker(){
 return '<div class="pick"><h2>Meet Celine</h2><div class="mono">THE GIRL YOU ARE BECOMING</div><div style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:10px 30px"><div class="port" style="max-width:330px"><img src="'+IMG[15]+'" alt="Celine as a woman of valor"></div></div><div class="serif" style="font-size:34px;line-height:1.05;padding:0 20px 14px;text-shadow:0 0 18px var(--ac)">From peasant to woman of valor</div><div style="padding:0 18px"><button class="btn w" onclick="S.chosen=true;picking=false;save();render()">Begin her story</button></div></div>';
}
let sub='tips',eatc=0,ec=false;
const PH=[
{n:'Rest',lab:'Period days',c:'#e0607e',en:'Energy is lowest. Honor it.',mv:'Gentle walks, stretching, easy yoga.',ea:'Warm, iron-rich meals: lentils, beans, spinach, eggs, beef. Drink extra water.',so:'Say no to extra. Sleep, journal and rest without guilt.',ho:'Quiet time with Oakley: grooming and a slow walk, no pressure.',v:['Come unto me, all ye that labour and are heavy laden, and I will give you rest.','Matthew 11:28']},
{n:'Rise',lab:'After your period',c:'#3ecf8e',en:'Energy is climbing. Great time to start things.',mv:'Strength work, new skills, longer workouts.',ea:'Fresh, light meals: eggs, berries, yogurt, salads, whole grains.',so:'Plan, learn, and begin that new habit or project.',ho:'Teach Oakley something new.',v:['Behold, I will do a new thing; now it shall spring forth.','Isaiah 43:19']},
{n:'Shine',lab:'Around ovulation',c:'#f2c94c',en:'Peak energy and confidence.',mv:'Your hardest workouts: intervals, dance, big rides.',ea:'Veggies, fruit, fiber, protein and lots of water.',so:'Connect, speak up, spend time with people you love.',ho:'Challenge day: a longer ride or a harder training session.',v:['Who knoweth whether thou art come to the kingdom for such a time as this?','Esther 4:14']},
{n:'Slow',lab:'Before your period',c:'#9b6bff',en:'Energy dips and feelings run bigger. That is normal.',mv:'Walks, pilates, moderate strength, gentle flows.',ea:'Steady meals: oats, nuts, bananas, sweet potato, a little dark chocolate.',so:'Set boundaries, rest more and be kind to yourself.',ho:'Calm groundwork and bonding time with Oakley.',v:['Be still, and know that I am God.','Psalm 46:10']}];
const PHX=[
{what:'Your uterine lining sheds, and estrogen and progesterone are at their lowest. You may feel tired, crampy or tender. This is the start of a new cycle, not a setback.',why:'One way to see it: God built your body in seasons, and this is the season of renewal. It is a built-in reminder to rest, which He both modeled and commanded. Your body clears out the old and prepares to begin again, a picture of how He makes things new.',focus:['Sleep more and rest without guilt','Keep your plans light','Warmth: a heating pad, tea, a cozy evening','Journal and pray slowly','Drink plenty of water'],eat:['Iron-rich foods: lentils, beans, spinach, beef, eggs','Vitamin C with iron: oranges, strawberries, peppers','Warm meals: soups, oatmeal, stews','Magnesium: nuts, seeds, dark chocolate, bananas','Ginger or chamomile tea'],easy:['Lots of salty processed snacks (can add bloating)','Too much caffeine (can worsen cramps)','Big sugar hits (energy crashes)','Skipping meals'],ex:['Walking','Gentle yoga or stretching','Light mobility work','Easy pilates','A calm walk with Oakley'],gym:'Skip the heavy gym days if you feel drained. Swap them for a walk, stretching or gentle yoga. Lifting is fine if you feel good, but you do not have to push.',wk:'Gentle: walk or stretch'},
{what:'Estrogen climbs, energy and mood lift, and your body prepares a new egg. Many girls feel clearer, more creative and stronger.',why:'One way to see it: this is the season of new growth, like spring. God put a rhythm of renewal in you, and this is the time to plant seeds: start things, learn things and build habits.',focus:['Start new projects and habits','Learn something new','Plan your month','Say yes to fun and friends','Set a harder goal for Oakley'],eat:['Fresh, light foods: eggs, berries, yogurt, salads','Protein at each meal: chicken, fish, beans, Greek yogurt','Whole grains: oats, brown rice, quinoa','Fermented foods: yogurt, kefir','Leafy greens and colorful veggies'],easy:['Skipping breakfast (your energy is rising, so fuel it)','Too many sugary drinks','Fast food most days'],ex:['Strength training at the gym','Learning new moves','Longer cardio','Running or biking','Riding and training Oakley'],gym:'Great time for the gym. Your body recovers well, so build strength and try new lifts.',wk:'Gym: build strength'},
{what:'Estrogen peaks and an egg is released. Energy, confidence and social energy are often at their highest. Some girls feel a twinge on one side or feel warmer.',why:'One way to see it: this is the fruitful season, when your body shows its design for life. It is also a picture of how God gives strength for the work in front of you, for such a time as this.',focus:['Have the important conversations','Spend time with Isaac and friends','Take on a big challenge','Speak up and lead','Celebrate wins and give thanks'],eat:['Fiber: veggies, fruit, whole grains','Protein and healthy fats: salmon, eggs, avocado, nuts','Lots of water and hydrating foods: cucumber, watermelon, oranges','Zinc: pumpkin seeds, beef, chickpeas','Colorful salads and berries'],easy:['Heavy fried food right before a big workout','Too much sugar or energy drinks','Skipping meals when you are busy'],ex:['Your hardest gym sessions','Intervals and sprints','Dance or group classes','Long rides and jumping with Oakley','Heavy lifts, with a good warm-up'],gym:'Best time to go hard. Warm up well, since some girls feel looser joints around now, so take extra care with jumps and heavy lifts.',wk:'Gym: go hard'},
{what:'Progesterone rises, then both hormones drop before your period. Energy and mood can dip, and you may notice cravings, bloating, tender breasts or feeling more sensitive.',why:'One way to see it: this is the season of slowing down and looking inward, like autumn before winter. It invites you to pray, sort through your feelings and trust God with what you cannot control. Be still, and know.',focus:['Be gentle with yourself and others','Set boundaries and say no sooner','Finish tasks and tidy up (nesting energy is real)','Keep a steady sleep routine','Pray through the big feelings'],eat:['Complex carbs: oats, sweet potato, brown rice','Magnesium: dark chocolate, nuts, bananas, leafy greens','Calcium: yogurt, milk, cheese','B6: chickpeas, salmon, potatoes, bananas','Regular meals and snacks to keep blood sugar steady'],easy:['Lots of salty snacks (bloating)','Too much caffeine (anxiety and poor sleep)','Big sugar hits (mood crashes)','Skipping meals'],ex:['Pilates','Moderate strength with lighter weights','Walking and hiking','Swimming','Calm groundwork with Oakley'],gym:'The gym is fine at a steadier pace. Lower the intensity, lift lighter, or swap in pilates or a long walk. If you feel flat, listen to your body.',wk:'Steady: pilates or light weights'}];
PH.forEach((x,i)=>Object.assign(x,PHX[i]));
const phOf=(d,len)=>{const ov=len-14;return d<=5?0:d<ov-1?1:d<=ov+1?2:3};
function cycPhase(){if(!S.cyc||!S.cyc.start)return null;const len=S.cyc.len||28,d0=new Date(S.cyc.start+'T00:00:00'),t=new Date();t.setHours(0,0,0,0);const diff=Math.round((t-d0)/864e5),day=((diff%len)+len)%len+1,i=phOf(day,len);return Object.assign({day,len,i},PH[i])}
function saveCyc(){const s=document.getElementById('cs').value,l=Math.min(40,Math.max(21,+document.getElementById('cl').value||28));if(!s)return;S.cyc={start:s,len:l};ec=false;save();render()}
function newPeriod(){const t=key(new Date());if(S.cyc){const d=Math.round((new Date(t+'T00:00:00')-new Date(S.cyc.start+'T00:00:00'))/864e5);if(d>=21&&d<=40)S.cyc.len=d}S.cyc=Object.assign(S.cyc||{len:28},{start:t});save();render()}
let cv=null;
function cycle(){
 const p=cycPhase();let o='<h1>Cycle.</h1>';
 const setup='<div class="card"><h3>Set up your cycle</h3><div class="mono" style="margin-bottom:6px">FIRST DAY OF YOUR LAST PERIOD</div><input type="date" id="cs" value="'+(S.cyc?S.cyc.start:'')+'" max="'+key(new Date())+'" style="width:100%"><div class="mono" style="margin:12px 0 6px">CYCLE LENGTH IN DAYS (21 TO 40)</div><input type="number" id="cl" min="21" max="40" value="'+(S.cyc?S.cyc.len:28)+'" style="width:100%"><div style="margin-top:14px"><button class="btn w" onclick="saveCyc()">Save</button></div><div class="fine">Not sure? Use 28. It updates itself each time you log a new period.</div></div>';
 if(ec)return o+setup;
 if(p){let bar='';for(let d=1;d<=p.len;d++)bar+='<i class="'+(d===p.day?'n':'')+'" style="background:'+PH[phOf(d,p.len)].c+'"></i>';
  o+='<div class="card" style="border-color:'+p.c+';box-shadow:0 0 24px -10px '+p.c+'"><div class="mono">DAY '+p.day+' OF '+p.len+' · YOU ARE HERE</div><div class="serif" style="font-size:48px;line-height:1.1;color:'+p.c+'">'+p.n+'</div><div class="cb">'+bar+'</div><div class="mono">'+p.en.toUpperCase()+'</div></div>'}else o+=setup;
 const i=cv!=null?cv:(p?p.i:0),q=PH[i];
 const ls=(t,a)=>'<div class="card"><h3>'+t+'</h3><ul class="bl">'+a.map(x=>'<li>'+x+'</li>').join('')+'</ul></div>';
 o+='<div class="seg">'+PH.map((x,j)=>'<button class="'+(i===j?'on':'')+'" onclick="cv='+j+';render()">'+x.n+(p&&p.i===j?' •':'')+'</button>').join('')+'</div>';
 o+='<div class="card" style="border-color:'+q.c+'"><div class="serif" style="font-size:32px;color:'+q.c+'">'+q.n+'</div><div class="mono">'+q.lab.toUpperCase()+'</div><p>'+q.what+'</p></div>';
 o+='<div class="card"><h3>Why God made it this way</h3><p>'+q.why+'</p></div><div class="card"><h3>Gym or swap?</h3><p>'+q.gym+'</p></div>';
 o+=ls('Focus on',q.focus)+ls('Eat well',q.eat)+ls('Go easy on',q.easy)+ls('Good exercises',q.ex);
 o+='<div class="card"><h3>With Oakley</h3><p>'+q.ho+'</p></div><div class="word" style="--c:'+q.c+'"><span class="mono">WORD FOR THIS SEASON</span><p>“'+q.v[0]+'”</p><span class="mono">'+q.v[1]+'</span></div>';
 if(p)o+='<div class="row" style="gap:8px"><button class="btn w" onclick="newPeriod()">My period started today</button><button class="btn" onclick="ec=true;render()">Edit</button></div>';
 o+='<div class="fine">Phases are estimates and every body is different. No food is bad or off limits. The “go easy on” lists are just things that can make symptoms feel worse. If periods are very painful, very irregular or missing, talk with a doctor or a trusted adult.</div>';
 return o;
}
const TIPS=['Use the 2-minute rule: if it takes under two minutes, do it now.','Prep tomorrow tonight. Morning you will say thank you.','Romanticize the small things: good music, a nice mug, five minutes of sun.','Keep your phone out of reach for the first 30 minutes of the day.','Consistency beats intensity. A soft day still counts.','Keep your water bottle where you can see it.'];
const RIT=[['Make your bed',0],['Water and sunlight first thing',0],['Quiet time before your phone',0],['Pick 3 priorities for today',0],['Get dressed in something you love',0],['Tidy your space for 10 minutes',1],['Lay out tomorrow’s outfit',1],['Skincare and brush teeth',1],['Phone away 30 minutes before bed',1],['Write 3 good things from today',1],['Reset your room and change sheets',2],['Plan your week',2],['Plan or prep meals',2],['Clean and organize tack',2],['Text a friend or family member',2]].map(x=>({n:x[0],g:x[1]}));
const WO=[
{n:'10-minute wake-up',t:'10 min',l:'Soft',m:'Jumping jacks 30s · Squats ×12 · Wall push-ups ×10 · Glute bridges ×12 · Plank 20s. Do it twice.',ph:[1,2,3]},
{n:'Lower body, no equipment',t:'15 min',l:'Medium',m:'Squats ×15 · Reverse lunges ×10 each · Glute bridges ×15 · Calf raises ×20 · Wall sit 30s. 3 rounds.',ph:[1,2]},
{n:'Core and posture',t:'12 min',l:'Medium',m:'Dead bug ×10 · Bird dog ×8 each · Plank 30s · Bicycle crunches ×20 · Superman holds ×10. 2 rounds.',ph:[1,3]},
{n:'Full-body burn',t:'20 min',l:'Hard',m:'Squat jumps ×12 · Push-ups ×8 · Mountain climbers 30s · Lunges ×12 each · Plank 40s. 4 rounds, rest 45s.',ph:[2]},
{n:'Gentle flow',t:'10 min',l:'Soft',m:'Cat-cow ×10 · Child’s pose 45s · Low lunge 30s each side · Seated forward fold 45s · Neck rolls.',ph:[0,3]},
{n:'Rider strength',t:'15 min',l:'Medium',m:'Two-point squat hold 30s · Calf raises ×20 · Single-leg balance 30s each · Plank 30s · Hip openers. 3 rounds.',ph:[1,2,3]}];
const EAT=[['Breakfast',[['Yogurt bowl','Greek yogurt, berries, granola and a drizzle of honey.'],['Veggie egg scramble','Eggs with spinach and peppers on toast.'],['Overnight oats','Oats, milk, banana and peanut butter, made the night before.'],['Green smoothie','Spinach, banana, protein, milk and ice.']]],
['Lunch',[['Chicken avocado wrap','Chicken, avocado, lettuce and a little ranch or hummus.'],['Chickpea salad','Greens, chickpeas, cucumber, feta and olive oil.'],['Rice bowl','Rice, roasted veggies, egg and your favorite sauce.'],['Turkey hummus sandwich','Add an apple or carrots on the side.']]],
['Dinner',[['Sheet-pan chicken','Chicken, potatoes and broccoli roasted on one pan.'],['Taco bowl','Beef or lentils, rice, beans, salsa, avocado.'],['Veggie pasta','Pasta with sauce, veggies and chicken or beans.'],['Salmon plate','Salmon, rice and green veggies.']]],
['Snacks',[['Apple and peanut butter','Crunchy, sweet and filling.'],['Cottage cheese and fruit','Protein plus something sweet.'],['Trail mix','Nuts, dried fruit and a few chocolate chips.'],['Hummus and veggies','Carrots, cucumber and pita.']]]];
const has=n=>S.custom.some(c=>c.n===n);
function addQ(k,i){const x=k==='r'?RIT[i]:WO[i];if(!has(x.n)){S.custom.push(k==='r'?{id:'c'+Date.now(),n:x.n,s:'Heart',a:'heart',c:'#e0a3c8',xp:8}:{id:'c'+Date.now(),n:x.n,s:'Body',a:'strength',c:'#ff6b4a',xp:15});save()}render()}
function chk(k){S.chk=S.chk||{};const d=key(new Date());let a=S.chk[d]||[];a=a.includes(k)?a.filter(x=>x!==k):a.concat(k);S.chk[d]=a;save();render()}
const ck=k=>((S.chk||{})[key(new Date())]||[]).includes(k);
function glow(){
 const p=cycPhase();
 let o='<h1>Glow.</h1><div class="seg">'+[['tips','Rituals'],['move','Move'],['eat','Eat']].map(s=>'<button class="'+(sub===s[0]?'on':'')+'" onclick="sub=\''+s[0]+'\';render()">'+s[1]+'</button>').join('')+'</div>';
 if(p)o+='<div class="word" style="--c:'+p.c+';margin-top:0"><span class="mono">YOUR PHASE · '+p.n.toUpperCase()+'</span><p style="font-size:17px">'+(sub==='move'?p.gym:sub==='eat'?p.ea:p.so)+'</p></div>';
 o+='<div class="fine" style="margin-top:0">Little wins. Check things off as you go. These do not add XP.</div>';
 if(sub==='tips'){
  o+='<div class="card"><span class="mono">DAILY TIP</span><p class="serif" style="font-size:22px;margin:6px 0 0">'+TIPS[Math.floor(Date.now()/864e5)%TIPS.length]+'</p></div>';
  ['Morning ritual','Evening wind-down','Weekly reset'].forEach((g,gi)=>{o+='<div class="card"><h3>'+g+'</h3>'+RIT.map((x,i)=>x.g===gi?'<button class="it" onclick="chk(\'r'+i+'\')"><span>'+x.n+'</span><i>'+(ck('r'+i)?'DONE ✓':'')+'</i></button>':'').join('')+'</div>'});
 }else if(sub==='move'){
  o+='<div class="fine" style="margin-top:0">No equipment, just your room. Warm up, listen to your body and stop if something hurts.</div>';
  WO.forEach((w,i)=>{const fit=p&&w.ph.includes(p.i);o+='<div class="card wo"><h3>'+w.n+(fit?'<span class="bd">FITS YOUR PHASE</span>':'')+'</h3><span class="mono">'+w.t+' · '+w.l.toUpperCase()+'</span><p>'+w.m+'</p><button class="btn" onclick="chk(\'w'+i+'\')">'+(ck('w'+i)?'Done ✓':'Mark done')+'</button></div>'});
 }else{
  o+='<div class="seg">'+EAT.map((e,i)=>'<button class="'+(eatc===i?'on':'')+'" onclick="eatc='+i+';render()">'+e[0]+'</button>').join('')+'</div><div class="fine" style="margin-top:0">No counting needed. Eat enough, enjoy it, and aim for protein, color and something fresh.</div><div class="card">'+EAT[eatc][1].map((m,i)=>'<button class="it" onclick="chk(\'e'+eatc+'-'+i+'\')"><span><b>'+m[0]+'</b><br><span style="color:#aaa;font-size:14px">'+m[1]+'</span></span><i>'+(ck('e'+eatc+'-'+i)?'ATE IT ✓':'')+'</i></button>').join('')+'</div>';
 }
 return o;
}
const BOND=[[0,'Getting to know you'],[5,'Trusting'],[12,'Partners'],[25,'Heart horse'],[50,'Legendary bond']];
const CARE=['Fresh water and feed','Check hooves','Groom and brush','Clean tack','Turnout or movement'];
const OV=[['Hast thou given the horse strength? hast thou clothed his neck with thunder?','Job 39:19'],['A righteous man regardeth the life of his beast.','Proverbs 12:10'],['The horse is prepared against the day of battle: but safety is of the Lord.','Proverbs 21:31'],['Whatsoever ye do, do it heartily, as to the Lord, and not unto men.','Colossians 3:23']];
function careT(i){S.care=S.care||{};const k=key(new Date());let a=S.care[k]||[];a=a.includes(i)?a.filter(x=>x!==i):a.concat(i);S.care[k]=a;save();render()}
function logSession(){const t=document.getElementById('on').value.trim()||'Training session';S.oakLog=[{d:key(new Date()),t}].concat(S.oakLog||[]).slice(0,30);save();if(!todayL().includes('oak'))toggle('oak');else render()}
function oak(){
 const n=S.oakN||0;let b=0;BOND.forEach((x,i)=>{if(n>=x[0])b=i});
 const lo=BOND[b][0],hi=BOND[b+1]?BOND[b+1][0]:null,p=hi?Math.round((n-lo)/(hi-lo)*100):100;
 const v=OV[Math.floor(Date.now()/864e5)%OV.length],cd=(S.care||{})[key(new Date())]||[];
 let o='<h1>Oakley.</h1><div class="oakc"><img src="'+OAK+'" alt="Oakley, a blue roan mare wearing a saddle with an olive leaf pad"></div>';
 o+='<div class="top" style="margin-top:16px"><div><div class="serif" style="font-size:42px;line-height:1">Oakley</div><div class="mono">BLUE ROAN MARE · '+n+' SESSIONS</div></div><span class="chip">Bond '+(b+1)+'</span></div>';
 o+='<div class="serif" style="font-size:24px;margin-top:12px;color:var(--ac)">'+BOND[b][1]+'</div><div class="bar"><i style="width:'+p+'%"></i></div><div class="mono">'+(hi?(hi-n)+' SESSIONS TO NEXT BOND LEVEL':'MAX BOND REACHED')+'</div>';
 o+='<div class="word" style="--c:#ff9a3d"><span class="mono">WORD FOR THE BARN</span><p>“'+v[0]+'”</p><span class="mono">'+v[1]+'</span></div>';
 o+='<div class="card"><h3>Log a training session</h3><div class="row" style="gap:8px"><input type="text" id="on" placeholder="Groundwork, trot poles, trail ride…" maxlength="60" aria-label="What you worked on"><button class="btn" onclick="logSession()">Log</button></div><div class="fine">Logging also checks off Train Oakley and grows your bond.</div>';
 o+=(S.oakLog||[]).slice(0,6).map(e=>'<div class="cr"><span class="mono">'+new Date(e.d+'T00:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'}).toUpperCase()+'</span><p>'+esc(e.t)+'</p></div>').join('')+'</div>';
 o+='<div class="card"><h3>Barn checklist</h3>'+CARE.map((c,i)=>'<button class="it" onclick="careT('+i+')" aria-pressed="'+cd.includes(i)+'"><span>'+c+'</span><i>'+(cd.includes(i)?'DONE ✓':'')+'</i></button>').join('')+'</div>';
 o+='<div class="card"><h3>Care reminders</h3><div class="cr"><span class="mono">FARRIER</span><p>Usually every 6 to 8 weeks. Ask your farrier what Oakley needs.</p></div><div class="cr"><span class="mono">VET AND DENTAL</span><p>Yearly checkups, vaccines and teeth, on the schedule your vet recommends.</p></div></div>';
 return o;
}
V.love=[['I thank my God upon every remembrance of you.','Philippians 1:3'],['Two are better than one; because they have a good reward for their labour.','Ecclesiastes 4:9'],['The Lord shall preserve thy going out and thy coming in from this time forth, and even for evermore.','Psalm 121:8'],['Be strong and of a good courage; be not afraid: for the Lord thy God is with thee whithersoever thou goest.','Joshua 1:9'],['For he shall give his angels charge over thee, to keep thee in all thy ways.','Psalm 91:11'],['The heart of her husband doth safely trust in her, so that he shall have no need of spoil.','Proverbs 31:11']];
const QS=['What is something that made you smile today?','What is one thing you are looking forward to this month?','What is the best meal you have had lately?','What is a memory of us that you replay?','What are you proud of this week?','What is something you want us to do together someday?','What is a verse that has been helping you lately?','What does a perfect day off look like for you?','What is something small that I do that you love?','What is a goal you want to reach this year?','If we could travel anywhere together, where would we go?','How can I pray for you this week?','What is the funniest thing that happened to you lately?','What do you want our home to feel like someday?'];
const IDEAS=['Watch the same movie together on a call','Send Isaac a handwritten letter','Pack a care package with snacks, photos and a letter','Read the same Bible verse and talk about it','Cook the same recipe on a video call','Plan a weekly call night','Send a voice memo to start his day','Make a countdown chain until you see him'];
const GR=[['Heart and faith',['Pray for Isaac and your future marriage','Read the Proverbs chapter for today','Write Isaac an encouraging note']],['Home',['Learn to cook 3 go-to meals','Keep your space tidy each day']],['Money',['Save a little every week','Track what you spend for a month']],['Communication',['Listen without interrupting','Say sorry quickly and mean it']]];
const LOVE=IDEAS.concat(GR.flatMap(g=>g[1]));
let qi=-1;
const dd=x=>Math.round((new Date(x+'T00:00:00')-new Date(key(new Date())+'T00:00:00'))/864e5);
function addI(i){const x=LOVE[i];if(!has(x)){S.custom.push({id:'c'+Date.now(),n:x,s:'Heart',a:'love',c:'#e86a8a',xp:8});save()}render()}
function setIsa(){S.isa={seen:document.getElementById('isn').value,since:document.getElementById('iss').value};save();render()}
function logCall(){const t=document.getElementById('cn').value.trim();S.calls=[{d:key(new Date()),t}].concat(S.calls||[]).slice(0,60);save();if(!todayL().includes('isaac'))toggle('isaac');else render()}
function isaac(){
 const I=S.isa||{},C=S.calls||[],days=new Set(C.map(c=>c.d));
 let wk=0,st=0;const d=new Date();for(let i=0;i<7;i++){if(days.has(key(d)))wk++;d.setDate(d.getDate()-1)}
 const e=new Date();for(let i=0;i<400;i++){if(days.has(key(e)))st++;else if(i>0)break;e.setDate(e.getDate()-1)}
 let o='<div class="top"><h1>Isaac.</h1><img class="av" src="'+ISA_AV+'" alt="Isaac"></div>';
 const n=I.seen?dd(I.seen):null,t=I.since?Math.max(0,-dd(I.since)):null;
 const ph=(n!==null&&n>=0)?(n===0?TOG[2]:n<=14?TOG[1]:TOG[0]):LET[Math.floor(Date.now()/864e5)%3];
 o+='<div class="card" style="padding:0;overflow:hidden;border-color:#e86a8a;box-shadow:0 0 24px -10px #e86a8a"><div style="position:relative"><img src="'+ph+'" alt="Celine and Isaac" style="display:block;width:100%;height:auto"><div style="position:absolute;left:0;right:0;bottom:0;padding:46px 16px 14px;text-align:center;background:linear-gradient(transparent,rgba(0,0,0,.88))"><span class="mono" style="color:#e8e4ee">'+(n===null?'NEXT TIME YOU SEE HIM':n>0?'UNTIL YOU SEE ISAAC':n===0?'TODAY':'LAST TIME TOGETHER')+'</span><div class="serif" style="font-size:'+(n===null?24:56)+'px;line-height:1.1;color:#ff9db5">'+(n===null?'Add the date below':n===0?'He is here ♥':Math.abs(n)+(Math.abs(n)===1?' day':' days'))+'</div>'+(t!==null?'<div class="mono" style="margin-top:4px;color:#e8e4ee">'+t+' DAYS TOGETHER · ABOUT '+Math.floor(t/30.4)+' MONTHS</div>':'')+'</div></div></div>';
 const v=V.love[Math.floor(Date.now()/864e5)%V.love.length];
 o+='<div class="word" style="--c:#e86a8a"><span class="mono">PRAY FOR ISAAC TODAY</span><p>“'+v[0]+'”</p><span class="mono">'+v[1]+'</span></div>';
 o+='<div class="card"><h3>We talked today</h3><div class="row" style="gap:8px"><input type="text" id="cn" placeholder="What did you talk about?" maxlength="80" aria-label="Call note"><button class="btn" onclick="logCall()">Log</button></div><div class="fine">Logging checks off Talk with Isaac for XP.</div><div class="mono">'+wk+' OF THE LAST 7 DAYS · '+st+'-DAY STREAK</div>'+C.slice(0,5).map(c=>'<div class="cr"><span class="mono">'+new Date(c.d+'T00:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'}).toUpperCase()+'</span>'+(c.t?'<p>'+esc(c.t)+'</p>':'')+'</div>').join('')+'</div>';
 const q=qi<0?Math.floor(Date.now()/864e5)%QS.length:qi;
 o+='<div class="card"><span class="mono">ASK ISAAC</span><p class="serif" style="font-size:26px;line-height:1.15;margin:8px 0 14px">'+QS[q]+'</p><button class="btn" onclick="qi=(qi<0?'+q+':qi)+1+Math.floor(Math.random()*5);qi%=QS.length;render()">Another question</button></div>';
 o+='<div class="card"><h3>Closing the distance</h3>'+IDEAS.map((x,i)=>'<button class="it" onclick="addI('+i+')"><span>'+x+'</span><i>'+(has(x)?'IN QUESTS ✓':'+ ADD')+'</i></button>').join('')+'</div>';
 let k=IDEAS.length;
 o+='<div class="card"><h3>Growing into a wife of noble character</h3><div class="mono" style="margin-bottom:6px">TODAY’S READING · PROVERBS '+new Date().getDate()+'</div>'+GR.map(g=>'<div class="mono" style="margin:14px 0 2px;color:var(--ac)">'+g[0].toUpperCase()+'</div>'+g[1].map(x=>{const i=k++;return '<button class="it" onclick="addI('+i+')"><span>'+x+'</span><i>'+(has(x)?'IN QUESTS ✓':'+ ADD')+'</i></button>'}).join('')).join('')+'<div class="fine">A strong marriage is two people growing together, so keep growing your own faith, dreams and friendships too.</div></div>';
 o+='<div class="card"><h3>Letters to Isaac</h3><div class="mono" style="margin-bottom:8px">PRIVATE · SAVED ONLY ON THIS PHONE</div><textarea id="lt" rows="6" placeholder="Dear Isaac," aria-label="Write a letter" oninput="S.draft=this.value;save()">'+esc(S.draft||'')+'</textarea><div style="margin-top:10px"><button class="btn w" onclick="saveLetter()">Save letter</button></div>'+(S.letters||[]).map(x=>'<div class="cr"><button class="it" style="border:0;padding:4px 0" onclick="openL('+x.id+')"><span><span class="mono">'+new Date(x.d+'T00:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}).toUpperCase()+'</span><br>'+esc(x.t.slice(0,56))+(x.t.length>56?'…':'')+'</span><i>'+(lo===x.id?'CLOSE':'OPEN')+'</i></button>'+(lo===x.id?'<p style="white-space:pre-wrap">'+esc(x.t)+'</p><button class="btn" onclick="delL('+x.id+')">'+(dl===x.id?'Tap again to delete':'Delete')+'</button>':'')+'</div>').join('')+'</div>';
 o+='<div class="card"><h3>Our dates</h3><div class="mono" style="margin-bottom:6px">NEXT TIME WE SEE EACH OTHER</div><input type="date" id="isn" value="'+(I.seen||'')+'" style="width:100%"><div class="mono" style="margin:12px 0 6px">TOGETHER SINCE</div><input type="date" id="iss" value="'+(I.since||'')+'" style="width:100%"><div style="margin-top:14px"><button class="btn w" onclick="setIsa()">Save</button></div></div>';
 return o;
}
const APP_V='1.0.0';
let lo=null,dl=null,ro=null,bmsg='',bshow=false;
const bk=()=>JSON.stringify({app:'valor-quest',v:3,saved:new Date().toISOString(),data:S});
async function shareBackup(){try{const f=new File([bk()],'valor-quest-backup-'+key(new Date())+'.json',{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'Valor Quest backup'});S.lastBackup=key(new Date());save();bmsg='Backup shared. If you chose Save to Files, you are all set.';render();return}}catch(e){if(e&&e.name==='AbortError')return}bshow=true;bmsg='Could not open the share sheet here. Copy the backup text below instead.';render()}
async function copyBackup(){bshow=true;try{await navigator.clipboard.writeText(bk());S.lastBackup=key(new Date());save();bmsg='Backup text copied. Paste it into Notes or a message to yourself.'}catch(e){bmsg='Copy was blocked. Press and hold the box below, select all, and copy.'}render()}
function readBk(inp){const f=inp.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{document.getElementById('rt').value=r.result};r.readAsText(f)}
function restoreBk(){const v=ro||document.getElementById('rt').value.trim();let d=null;try{d=JSON.parse(v)}catch(e){}
 if(!d||d.app!=='valor-quest'||!d.data){bmsg='That does not look like a Valor Quest backup.';ro=null;return render()}
 if(!ro){ro=v;bmsg='Tap Restore again to replace everything on this device with this backup.';return render()}
 S=Object.assign(fresh(),d.data);S.theme=0;S.v=3;ro=null;save();bmsg='Restored. Welcome back.';render()}
function saveLetter(){const t=document.getElementById('lt').value.trim();if(!t)return;S.letters=[{id:Date.now(),d:key(new Date()),t}].concat(S.letters||[]);S.draft='';save();render()}
function openL(id){lo=lo===id?null:id;dl=null;render()}
function delL(id){if(dl!==id){dl=id;render();return}S.letters=(S.letters||[]).filter(x=>x.id!==id);dl=null;lo=null;save();render()}
function render(){
 let o='';
 if(tab==='home')o=home();else if(tab==='glow')o=glow();else if(tab==='oak')o=oak();else if(tab==='isaac')o=isaac();else if(tab==='cycle')o=cycle();else o=evolve()+journey();
 o+='<div class="nav"><div>'+[['home','Home'],['glow','Glow'],['isaac','Isaac'],['oak','Oakley'],['cycle','Cycle'],['evolve','Evolve']].map(t=>'<button class="'+(tab===t[0]?'on':'')+'" onclick="tab=\''+t[0]+'\';render();scrollTo(0,0)">'+t[1]+'</button>').join('')+'</div></div>';
 if(modal)o+='<div class="modal" onclick="modal=null;render()"><div>'+(modal.ns>=0?'<div class="port" style="width:230px;margin:0 auto 6px"><img src="'+IMG[modal.ns]+'" alt=""></div>':'')+'<h2>Level '+modal.l+'</h2><p>'+(modal.up?'You are now a <b>'+modal.r+'</b>. New gear unlocked.':'Stronger every day.')+'</p><button class="btn">Keep going</button></div></div>';
 if(picking)o+=picker();
 const app=document.getElementById('app');app.innerHTML=o;
 document.documentElement.style.setProperty('--ac',TH[picking?pi:S.theme].c);
 const car=document.getElementById('car');
 if(car){const w=car.querySelector('.sl').offsetWidth;car.scrollLeft=pi*w;
  car.addEventListener('scroll',()=>{const n=Math.max(0,Math.min(TH.length-1,Math.round(car.scrollLeft/w)));if(n!==pi){pi=n;document.documentElement.style.setProperty('--ac',TH[pi].c);document.querySelectorAll('#dots i').forEach((d,i)=>d.className=i===pi?'on':'')}})}
}
render();

// Offline support and updates (only runs on the hosted https address)
if('serviceWorker' in navigator&&location.protocol==='https:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
