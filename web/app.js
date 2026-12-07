'use strict';

const sports = [
 {id:'basketball',fa:'بسکتبال',en:'Basketball',icon:'🏀',kind:'team',catFa:'تیمی · مهارتی',catEn:'TEAM · SKILL',descFa:'شوت دقیق و رقابت سریع',descEn:'Precision shots & quick match',glow:'#f58c32',primary:['شوت','Shoot'],secondary:['دریبل','Dribble'],tertiary:['دفاع','Defend'],goal:12,scene:'court'},
 {id:'tennis',fa:'تنیس',en:'Tennis',icon:'🎾',kind:'racket',catFa:'راکتی · انفرادی',catEn:'RACKET · SOLO',descFa:'رالی و ضربه زمان‌بندی‌شده',descEn:'Rallies & timed returns',glow:'#7dbb50',primary:['ضربه','Hit'],secondary:['اسلایس','Slice'],tertiary:['لوب','Lob'],goal:12,scene:'tennis'},
 {id:'boxing',fa:'بوکس',en:'Boxing',icon:'🥊',kind:'individual',catFa:'مبارزه · انفرادی',catEn:'COMBAT · SOLO',descFa:'حمله، دفاع و جاخالی',descEn:'Attack, guard & dodge',glow:'#d94c57',primary:['مشت','Punch'],secondary:['دفاع','Guard'],tertiary:['جاخالی','Dodge'],goal:15,scene:'boxing'},
 {id:'golf',fa:'گلف',en:'Golf',icon:'⛳',kind:'individual',catFa:'دقت · انفرادی',catEn:'PRECISION · SOLO',descFa:'قدرت و زمان‌بندی ضربه',descEn:'Power & swing timing',glow:'#50b57b',primary:['ضربه','Swing'],secondary:['تنظیم','Adjust'],tertiary:['ضربه آرام','Chip'],goal:10,scene:'golf'},
 {id:'badminton',fa:'بدمینتون',en:'Badminton',icon:'🏸',kind:'racket',catFa:'راکتی · انفرادی',catEn:'RACKET · SOLO',descFa:'بازگرداندن سریع شاتل',descEn:'Fast shuttle returns',glow:'#57c9b0',primary:['ضربه','Hit'],secondary:['دفاع','Defend'],tertiary:['اسمش','Smash'],goal:12,scene:'badminton'},
 {id:'tabletennis',fa:'تنیس روی میز',en:'Table Tennis',icon:'🏓',kind:'racket',catFa:'راکتی · سرعتی',catEn:'RACKET · SPEED',descFa:'رالی سریع و چرخش توپ',descEn:'Fast rallies & spin',glow:'#e65c61',primary:['فورهند','Forehand'],secondary:['بک‌هند','Backhand'],tertiary:['اسمش','Smash'],goal:12,scene:'table'},
 {id:'athletics',fa:'دوومیدانی',en:'Athletics',icon:'🏃',kind:'individual',catFa:'استقامتی · سرعتی',catEn:'TRACK · SPEED',descFa:'ریتم گام‌ها را حفظ کن',descEn:'Keep your running rhythm',glow:'#d66e4b',primary:['گام چپ','Left step'],secondary:['گام راست','Right step'],tertiary:['شتاب','Boost'],goal:18,scene:'track'},
 {id:'swimming',fa:'شنا',en:'Swimming',icon:'🏊',kind:'individual',catFa:'آبی · استقامتی',catEn:'AQUATIC · ENDURANCE',descFa:'حرکت هماهنگ دست و پا',descEn:'Coordinate your strokes',glow:'#35a9d8',primary:['دست چپ','Left stroke'],secondary:['دست راست','Right stroke'],tertiary:['تنفس','Breathe'],goal:18,scene:'pool'},
 {id:'gymnastics',fa:'ژیمناستیک',en:'Gymnastics',icon:'🤸',kind:'individual',catFa:'نمایشی · مهارتی',catEn:'ARTISTIC · SKILL',descFa:'تعادل و فرود دقیق',descEn:'Balance & precise landing',glow:'#a77de0',primary:['حرکت','Move'],secondary:['تعادل','Balance'],tertiary:['فرود','Land'],goal:12,scene:'gym'},
 {id:'archery',fa:'تیراندازی با کمان',en:'Archery',icon:'🏹',kind:'individual',catFa:'دقت · انفرادی',catEn:'PRECISION · SOLO',descFa:'هدف‌گیری در محدوده طلایی',descEn:'Aim for the golden zone',glow:'#c69b58',primary:['رها کن','Release'],secondary:['نشانه‌گیری','Aim'],tertiary:['تمرکز','Focus'],goal:10,scene:'archery'},
 {id:'shooting',fa:'تیراندازی ورزشی',en:'Sport Shooting',icon:'🎯',kind:'individual',catFa:'دقت · مسابقه‌ای',catEn:'PRECISION · SPORT',descFa:'واکنش و دقت در هدف',descEn:'Reaction & target accuracy',glow:'#d3aa50',primary:['شلیک ورزشی','Shoot'],secondary:['تنفس','Breathe'],tertiary:['تمرکز','Focus'],goal:10,scene:'archery'},
 {id:'fencing',fa:'شمشیربازی',en:'Fencing',icon:'🤺',kind:'individual',catFa:'مبارزه · سرعتی',catEn:'COMBAT · SPEED',descFa:'حمله و دفاع در لحظه مناسب',descEn:'Attack and defend on cue',glow:'#a1b5c8',primary:['حمله','Attack'],secondary:['دفاع','Parry'],tertiary:['عقب‌نشینی','Retreat'],goal:12,scene:'fencing'},
 {id:'cycling',fa:'دوچرخه‌سواری',en:'Cycling',icon:'🚴',kind:'individual',catFa:'استقامتی · سرعتی',catEn:'ENDURANCE · SPEED',descFa:'ریتم پدال و حفظ سرعت',descEn:'Pedal rhythm & speed',glow:'#4aa8d8',primary:['پدال چپ','Left pedal'],secondary:['پدال راست','Right pedal'],tertiary:['شتاب','Sprint'],goal:20,scene:'cycling'},
 {id:'weightlifting',fa:'وزنه‌برداری',en:'Weightlifting',icon:'🏋️',kind:'individual',catFa:'قدرت · مهارتی',catEn:'STRENGTH · SKILL',descFa:'بلندکردن با زمان‌بندی درست',descEn:'Lift with precise timing',glow:'#d98d51',primary:['لیفت','Lift'],secondary:['آماده‌سازی','Set'],tertiary:['تثبیت','Hold'],goal:10,scene:'lifting'},
 {id:'rowing',fa:'قایقرانی',en:'Rowing',icon:'🚣',kind:'individual',catFa:'آبی · استقامتی',catEn:'AQUATIC · ENDURANCE',descFa:'هماهنگی پاروها و سرعت',descEn:'Sync strokes & speed',glow:'#3c9fc1',primary:['پارو چپ','Left row'],secondary:['پارو راست','Right row'],tertiary:['شتاب','Boost'],goal:18,scene:'rowing'},
 {id:'diving',fa:'شیرجه',en:'Diving',icon:'🤿',kind:'individual',catFa:'نمایشی · دقت',catEn:'AQUATIC · PRECISION',descFa:'چرخش و ورود دقیق به آب',descEn:'Rotation & clean entry',glow:'#49a7d6',primary:['چرخش','Rotate'],secondary:['جمع‌کردن','Tuck'],tertiary:['ورود به آب','Enter'],goal:10,scene:'diving'},
 {id:'skateboarding',fa:'اسکیت‌بورد',en:'Skateboarding',icon:'🛹',kind:'individual',catFa:'مهارتی · نمایشی',catEn:'FREESTYLE · SKILL',descFa:'ترکیب حرکت و فرود',descEn:'Link tricks & landings',glow:'#c878d6',primary:['پرش','Ollie'],secondary:['ترفند','Trick'],tertiary:['فرود','Land'],goal:12,scene:'skate'}
];

const i18n = {
 fa:{heroEyebrow:'فصل اول · رقابت را شروع کن',heroDesc:'یک قهرمانی، رشته‌های ورزشی بی‌شمار. مهارتت را ثابت کن و به اسطوره مسابقات تبدیل شو.',playNow:'شروع مسابقه',howToPlay:'راهنمای بازی',offlineReady:'قابل بازی آفلاین',sportsCount:'رشته ورزشی',chooseSport:'رشته مورد علاقه‌ات را انتخاب کن',sportsTitle:'ورزش‌ها',all:'همه',racket:'راکتی',team:'تیمی',individual:'انفرادی',careerLabel:'مسیر قهرمانی',careerTitle:'حالت حرفه‌ای',careerDesc:'رکورد بزن، امتیاز بگیر و پیشرفت کن.',tournamentLabel:'رقابت بزرگ',tournamentTitle:'مسابقات قهرمانی',tournamentDesc:'در جدول رقابت‌ها بالا برو.',back:'بازگشت',offlineMatch:'مسابقه آفلاین',yourScore:'امتیاز شما',opponent:'حریف',timeLeft:'زمان باقی‌مانده',matchGoal:'هدف مسابقه',matchStats:'آمار مسابقه',attempts:'تلاش‌ها',successes:'حرکت موفق',bestStreak:'بهترین زنجیره',restart:'شروع دوباره',exitMatch:'خروج از مسابقه',yourJourney:'مسیر تو تا قهرمانی',careerDescLong:'پیشرفتت را در رشته‌های مختلف ثبت کن و رکوردهای جدید بساز.',experience:'امتیاز تجربه',wins:'قهرمانی',personalRecords:'رکوردهای شخصی',tournamentDescLong:'در رویدادهای کوتاه شرکت کن، امتیاز بگیر و به فینال برس.',seasonTitle:'جام قهرمانان چندرشته‌ای',seasonDesc:'سه مرحله رقابت برای رسیدن به عنوان قهرمانی.',athlete:'ورزشکار',profileDescription:'پروفایل محلی مسابقات · ذخیره روی دستگاه',displayName:'نام نمایشی',favoriteSport:'ورزش مورد علاقه',saveProfile:'ذخیره پروفایل',aboutGame:'درباره بازی',guide:'راهنمای سریع',guideOneTitle:'یک رشته انتخاب کن',guideOne:'از صفحه اصلی یکی از ورزش‌ها را انتخاب کن و وارد مسابقه شو.',guideTwoTitle:'زمان‌بندی را یاد بگیر',guideTwo:'در بیشتر چالش‌ها باید هنگام نزدیک‌شدن نشانگر به محدوده طلایی، دکمه اصلی را لمس کنی.',guideThreeTitle:'رکوردت را ثبت کن',guideThree:'با موفقیت در مسابقه امتیاز و تجربه می‌گیری؛ پیشرفت روی همین دستگاه ذخیره می‌شود.',prototypeNoticeTitle:'نسخه اولیه',prototypeNotice:'این نسخه یک نمونه اولیه آفلاین و قابل توسعه است. مسابقه‌ها به شکل چالش‌های مهارتی اجرا می‌شوند و هنوز شبیه‌ساز کامل سه‌بعدی هر رشته نیستند.',home:'خانه',career:'حرفه‌ای',play:'بازی',events:'رویدادها',profile:'پروفایل',matchComplete:'پایان مسابقه',playAgain:'مسابقه دوباره',returnHome:'بازگشت به خانه',ready:'آماده‌ای؟ مسابقه را شروع کن.',timingHint:'وقتی نشانگر وارد محدوده طلایی شد، حرکت را اجرا کن.',alternateHint:'برای حفظ ریتم، دکمه چپ و راست را یکی‌درمیان لمس کن.',attackHint:'در لحظه بازشدن گارد حریف حمله کن؛ برای کاهش خطر دفاع کن.',good:'عالی! حرکت دقیق بود.',okay:'خوب بود؛ زمان‌بندی را بهتر کن.',miss:'از محدوده خارج شدی؛ دوباره تلاش کن.',guard:'دفاع انجام شد.',wrongRhythm:'ریتم را حفظ کن؛ چپ و راست را جابه‌جا بزن.',goalReached:'هدف مسابقه را کامل کردی!',timeOver:'زمان مسابقه تمام شد.',won:'پیروزی!',keepTraining:'تمرین را ادامه بده!',scoreSaved:'نتیجه روی دستگاه ذخیره شد.',profileSaved:'پروفایل ذخیره شد.',startEvent:'شروع رویداد',round:'مرحله',eventComplete:'رویداد تکمیل شد',shootForHoop:'برای شوت، نشانگر را در محدوده طلایی متوقف کن.',},
 en:{heroEyebrow:'SEASON ONE · THE GAME IS ON',heroDesc:'One championship, many sports. Prove your skill and become a legend.',playNow:'Play a match',howToPlay:'How to play',offlineReady:'Offline playable',sportsCount:'sports',chooseSport:'CHOOSE YOUR NEXT CHALLENGE',sportsTitle:'Sports',all:'All',racket:'Racket',team:'Team',individual:'Individual',careerLabel:'YOUR ROAD TO GLORY',careerTitle:'Career mode',careerDesc:'Set records, earn XP and level up.',tournamentLabel:'THE BIG EVENT',tournamentTitle:'Championships',tournamentDesc:'Climb the competition ladder.',back:'Back',offlineMatch:'OFFLINE MATCH',yourScore:'Your score',opponent:'Opponent',timeLeft:'Time left',matchGoal:'MATCH OBJECTIVE',matchStats:'MATCH STATS',attempts:'Attempts',successes:'Successful moves',bestStreak:'Best streak',restart:'Restart',exitMatch:'Exit match',yourJourney:'YOUR JOURNEY TO THE TOP',careerDescLong:'Track your progress across sports and set new personal records.',experience:'Experience points',wins:'Wins',personalRecords:'Personal records',tournamentDescLong:'Enter short events, earn points and advance to the final.',seasonTitle:'Multi-Sport Champions Cup',seasonDesc:'Three rounds stand between you and the title.',athlete:'ATHLETE',profileDescription:'Local player profile · saved on this device',displayName:'Display name',favoriteSport:'Favorite sport',saveProfile:'Save profile',aboutGame:'About the game',guide:'QUICK GUIDE',guideOneTitle:'Choose a sport',guideOne:'Pick a sport from the home screen and enter a challenge.',guideTwoTitle:'Master the timing',guideTwo:'In most challenges, tap the main button when the marker reaches the gold zone.',guideThreeTitle:'Build your record',guideThree:'Earn points and experience; progress is saved locally on this device.',prototypeNoticeTitle:'Prototype build',prototypeNotice:'This is an offline, expandable prototype. Events run as skill challenges; it is not yet a full 3D simulation of every sport.',home:'Home',career:'Career',play:'Play',events:'Events',profile:'Profile',matchComplete:'MATCH COMPLETE',playAgain:'Play again',returnHome:'Return home',ready:'Ready? Start the match.',timingHint:'Make your move when the marker enters the gold zone.',alternateHint:'Keep your rhythm by alternating left and right.',attackHint:'Attack when the opponent opens their guard; defend to reduce risk.',good:'Great timing! Perfect move.',okay:'Good effort. Refine your timing.',miss:'Outside the target zone. Try again.',guard:'Defence executed.',wrongRhythm:'Keep the rhythm: alternate left and right.',goalReached:'You completed the match objective!',timeOver:'Match time is up.',won:'Victory!',keepTraining:'Keep training!',scoreSaved:'Result saved on this device.',profileSaved:'Profile saved.',startEvent:'Start event',round:'Round',eventComplete:'Event complete',shootForHoop:'Stop the marker in the gold zone to shoot.',}
};

const defaultState={coins:120,xp:0,wins:0,records:{},played:{},name:'Hamid Yarali',favorite:'basketball',lang:'fa',bestScore:0};
let profile=loadProfile();
function loadProfile(){try{return {...defaultState,...JSON.parse(localStorage.getItem('msc3d_profile')||'{}')}}catch(e){return {...defaultState}}}
function saveProfile(){localStorage.setItem('msc3d_profile',JSON.stringify(profile));renderProfileStats()}
let lang=profile.lang||'fa';
let currentScreen='home';
let currentSport=null;
let activeGame=null;
let ticker=null;
let rafId=0;
let currentFilter='all';
let eventRound=0;
let toastTimer=null;
const $=id=>document.getElementById(id);
const t=key=>(i18n[lang]&&i18n[lang][key])||i18n.fa[key]||key;
const isEnglish=()=>lang==='en';
function sportName(s){return isEnglish()?s.en:s.fa}
function showToast(message){const el=$('toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2100)}
function applyLanguage(){
 document.documentElement.lang=lang;document.documentElement.dir=isEnglish()?'ltr':'rtl';
 document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(i18n[lang][key])el.textContent=i18n[lang][key]});
 $('langBtn').textContent=isEnglish()?'FA':'EN';
 renderSports();renderEvents();if(currentSport)updateGameLabels();renderProfileStats();
}
function switchLang(){lang=lang==='fa'?'en':'fa';profile.lang=lang;saveProfile();applyLanguage()}
function renderSports(){
 const grid=$('sportsGrid');if(!grid)return;
 const list=sports.filter(s=>currentFilter==='all'||s.kind===currentFilter);
 grid.innerHTML=list.map(s=>`<button class="sport-card" data-sport="${s.id}" style="--sportGlow:${s.glow}"><span class="sport-icon">${s.icon}</span><h3>${sportName(s)}</h3><p>${isEnglish()?s.descEn:s.descFa}</p><span class="card-arrow">↗</span></button>`).join('');
 grid.querySelectorAll('[data-sport]').forEach(btn=>btn.addEventListener('click',()=>startGame(btn.dataset.sport,'quick')));
}
function setFilter(filter){currentFilter=filter;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter===filter));renderSports()}
function setScreen(screen){
 if(screen==='sports'){screen='home';setTimeout(()=>$('sportsGrid').scrollIntoView({behavior:'smooth',block:'start'}),50)}
 currentScreen=screen;
 document.querySelectorAll('.screen').forEach(el=>el.classList.toggle('active',el.id===screen+'Screen'));
 document.querySelectorAll('.nav-item').forEach(el=>el.classList.toggle('active',el.dataset.screen===screen||(screen==='game'&&el.dataset.screen==='sports')));
 if(screen==='career')renderProfileStats();if(screen==='tournament')renderEvents();if(screen==='profile')populateProfile();
}
function startGame(sportId,mode='quick'){
 const s=sports.find(x=>x.id===sportId);if(!s)return;
 currentSport=s;
 activeGame={score:0,opponent:0,remaining:45,attempts:0,success:0,streak:0,bestStreak:0,goal:s.goal,mode,phase:0,lastSide:'right',lastOpponentTick:0,ended:false,quality:0,feedback:t('ready'),boost:0};
 setScreen('game');updateGameLabels();updateGameUI();$('gameFeedback').textContent=t('ready');
 clearInterval(ticker);ticker=setInterval(gameTick,1000);
 drawLoop();
}
function updateGameLabels(){
 if(!currentSport)return;const s=currentSport;
 $('gameSportName').textContent=sportName(s);$('gameSportCategory').textContent=isEnglish()?s.catEn:s.catFa;
 $('gameModeLabel').textContent=activeGame?.mode==='tournament'?(isEnglish()?'CHAMPIONSHIP ROUND':'مرحله قهرمانی'):(isEnglish()?'QUICK MATCH':'مسابقه سریع');
 $('primaryAction').innerHTML=`${isEnglish()?s.primary[1]:s.primary[0]} <span>⟶</span>`;
 $('secondaryAction').textContent=isEnglish()?s.secondary[1]:s.secondary[0];
 $('tertiaryAction').textContent=isEnglish()?s.tertiary[1]:s.tertiary[0];
 let inst=s.id==='basketball'?t('shootForHoop'):['athletics','swimming','cycling','rowing'].includes(s.id)?t('alternateHint'):s.id==='boxing'||s.id==='fencing'?t('attackHint'):t('timingHint');
 $('gameInstruction').textContent=inst;
 $('goalTitle').textContent=isEnglish()?`Reach ${s.goal} points`:`به ${s.goal} امتیاز برس`;
 $('goalDesc').textContent=isEnglish()?s.descEn:s.descFa;
 $('arenaRound').textContent=activeGame?.mode==='tournament'?'CHAMPIONSHIP ROUND':'ROUND 01';
}
function updateGameUI(){
 if(!activeGame)return;const g=activeGame;
 $('playerScore').textContent=g.score;$('opponentScore').textContent=g.opponent;$('timeLeft').textContent=g.remaining;
 $('attemptsStat').textContent=g.attempts;$('successStat').textContent=g.success;$('streakStat').textContent=g.bestStreak;
 $('goalProgress').style.width=Math.min(100,g.score/g.goal*100)+'%';$('goalProgressText').textContent=`${g.score} / ${g.goal}`;
}
function gameTick(){
 if(!activeGame||activeGame.ended)return;
 activeGame.remaining--;
 if(activeGame.remaining%7===0&&activeGame.opponent<activeGame.goal-1)activeGame.opponent+=Math.random()<.78?1:0;
 updateGameUI();
 if(activeGame.score>=activeGame.goal||activeGame.remaining<=0)finishGame();
}
function currentQuality(){
 const markerPhase=(Date.now()/1000*.8+.15)%1;const raw=Math.abs(markerPhase-.625);const dist=Math.min(raw,1-raw);return Math.max(0,1-dist/.28);
}
function doPrimary(){
 if(!activeGame||activeGame.ended)return;const g=activeGame,s=currentSport;g.attempts++;
 const quality=currentQuality();g.quality=quality;
 const rhythm=['athletics','swimming','cycling','rowing'].includes(s.id);
 const timingSports=['basketball','tennis','badminton','tabletennis','golf','archery','shooting','weightlifting','gymnastics','diving','skateboarding','fencing'];
 if(rhythm){
  if(g.lastSide==='right'){g.score++;g.success++;g.streak++;g.lastSide='left';g.feedback=t('good')}else{g.opponent++;g.streak=0;g.lastSide='right';g.feedback=t('wrongRhythm')}
 }else if(s.id==='boxing'){
  const open=(Math.floor(Date.now()/1450)%3)!==0;
  if(open&&quality>.36){g.score+=quality>.88?2:1;g.success++;g.streak++;g.feedback=t('good')}else{g.opponent++;g.streak=0;g.feedback=t('miss')}
 }else if(timingSports.includes(s.id)){
  if(quality>.82){g.score+=(s.id==='basketball'&&quality>.94)?3:2;g.success++;g.streak++;g.feedback=t('good')}
  else if(quality>.56){g.score++;g.success++;g.streak++;g.feedback=t('okay')}
  else{g.opponent+=s.id==='fencing'?1:0;g.streak=0;g.feedback=t('miss')}
 }else{g.score++;g.success++;g.streak++;g.feedback=t('good')}
 g.bestStreak=Math.max(g.bestStreak,g.streak);$('gameFeedback').textContent=g.feedback;updateGameUI();
 if(g.score>=g.goal)finishGame();
}
function doSecondary(){
 if(!activeGame||activeGame.ended)return;const s=currentSport,g=activeGame;
 if(['athletics','swimming','cycling','rowing'].includes(s.id)){
  if(g.lastSide==='left'){g.score++;g.success++;g.streak++;g.lastSide='right';g.feedback=t('good')}
  else{g.opponent++;g.streak=0;g.lastSide='left';g.feedback=t('wrongRhythm')}
 }else if(['boxing','fencing'].includes(s.id)){g.opponent=Math.max(0,g.opponent-1);g.streak++;g.feedback=t('guard')}
 else {g.boost++;g.feedback=t('okay')}
 g.bestStreak=Math.max(g.bestStreak,g.streak);$('gameFeedback').textContent=g.feedback;updateGameUI();
}
function doTertiary(){if(!activeGame||activeGame.ended)return;activeGame.boost++;activeGame.feedback=t('okay');$('gameFeedback').textContent=activeGame.feedback;}
function finishGame(){
 if(!activeGame||activeGame.ended)return;activeGame.ended=true;clearInterval(ticker);const g=activeGame,s=currentSport;
 const won=g.score>=g.goal||g.score>g.opponent;const xp=Math.max(8,g.score*3+g.success*2);
 profile.xp+=xp;profile.coins+=won?25:Math.max(5,Math.round(g.score/2));if(won)profile.wins++;
 profile.played[s.id]=(profile.played[s.id]||0)+1;profile.records[s.id]=Math.max(profile.records[s.id]||0,g.score);profile.bestScore=Math.max(profile.bestScore,g.score);saveProfile();updateGameUI();
 $('resultTitle').textContent=won?t('won'):t('keepTraining');$('resultDescription').textContent=`${t('scoreSaved')} ${isEnglish()?sportName(s):sportName(s)+' · '+t('yourScore')}: ${g.score}`;
 $('resultScore').textContent=g.score;$('resultXP').textContent=xp;$('resultModal').classList.add('open');$('resultModal').setAttribute('aria-hidden','false');
}
function closeModal(){ $('resultModal').classList.remove('open');$('resultModal').setAttribute('aria-hidden','true') }
function drawLoop(){cancelAnimationFrame(rafId);const loop=()=>{if(currentScreen!=='game'||!currentSport||activeGame?.ended){rafId=0;return;}drawArena();rafId=requestAnimationFrame(loop)};rafId=requestAnimationFrame(loop)}
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.roundRect(x,y,w,h,r)}
function drawAthlete(ctx,x,y,scale,color,pose=0){
 ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
 ctx.fillStyle='#0007';ctx.beginPath();ctx.ellipse(0,0,39,9,0,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#e7edf4';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-7,-64);ctx.lineTo(-22,-29);ctx.lineTo(-30+pose*8,-7);ctx.moveTo(7,-64);ctx.lineTo(22,-33);ctx.lineTo(29-pose*6,-8);ctx.stroke();
 ctx.strokeStyle=color;ctx.lineWidth=23;ctx.beginPath();ctx.moveTo(0,-95);ctx.lineTo(0,-61);ctx.stroke();
 ctx.strokeStyle='#d8a47f';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-10,-88);ctx.lineTo(-24-pose*4,-68);ctx.moveTo(10,-88);ctx.lineTo(25+pose*5,-71);ctx.stroke();
 ctx.fillStyle=color;roundRect(ctx,-16,-69,32,32,7);ctx.fill();
 ctx.fillStyle='#b98160';ctx.beginPath();ctx.arc(0,-109,15,0,Math.PI*2);ctx.fill();ctx.fillStyle='#172334';ctx.beginPath();ctx.arc(0,-116,15,Math.PI,Math.PI*2);ctx.fill();
 ctx.restore();
}
function drawArena(){
 const c=$('arenaCanvas'),ctx=c.getContext('2d'),w=c.width,h=c.height,s=currentSport,g=activeGame;if(!s)return;
 const time=Date.now()/1000,phase=(time*.8)%1;
 let bg=ctx.createLinearGradient(0,0,0,h);bg.addColorStop(0,'#09162a');bg.addColorStop(.57,'#17324b');bg.addColorStop(1,'#081326');ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
 // arena lights and audience tiers
 for(let i=0;i<18;i++){const x=26+i*62;ctx.fillStyle=i%2?'#8ed8eb':'#ffce77';ctx.globalAlpha=.35+Math.sin(time*2+i)*.1;ctx.beginPath();ctx.arc(x,64+(i%3)*7,3+(i%2),0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
 ctx.fillStyle='#102239';ctx.fillRect(0,105,w,110);
 for(let row=0;row<3;row++)for(let i=0;i<54;i++){const x=i*21+(row%2)*7,y=130+row*24;ctx.fillStyle=['#48647f','#bd8054','#7195a8','#d3ba83'][i%4];ctx.globalAlpha=.45;ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill()}ctx.globalAlpha=1;
 ctx.fillStyle='#07111f';ctx.fillRect(0,218,w,11);
 const floorTop=270;
 if(s.scene==='court'){
  ctx.fillStyle='#b66b38';ctx.beginPath();ctx.moveTo(120,floorTop);ctx.lineTo(970,floorTop);ctx.lineTo(1100,570);ctx.lineTo(0,570);ctx.closePath();ctx.fill();
  ctx.strokeStyle='#f8d7a3';ctx.lineWidth=4;ctx.strokeRect(90,300,920,255);ctx.beginPath();ctx.ellipse(550,426,132,90,0,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(180,420,150,-1.2,1.2);ctx.stroke();ctx.beginPath();ctx.arc(920,420,150,Math.PI-1.2,Math.PI+1.2);ctx.stroke();
  ctx.fillStyle='#d5e4ef';ctx.fillRect(920,234,11,120);ctx.strokeStyle='#e8f5ff';ctx.lineWidth=8;ctx.strokeRect(852,305,120,7);ctx.strokeStyle='#f3b84e';ctx.lineWidth=3;ctx.strokeRect(860,310,105,4);
  drawAthlete(ctx,440,528,1.35,'#e84e4e',Math.sin(time*4));drawAthlete(ctx,680,528,1.35,'#367fd0',Math.cos(time*4));
  ctx.fillStyle='#e98b32';ctx.beginPath();ctx.arc(545+Math.sin(time*2)*80,445-Math.abs(Math.sin(time*3))*60,17,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#713b1c';ctx.lineWidth=2;ctx.stroke();
 }else if(s.scene==='tennis'||s.scene==='badminton'){
  ctx.fillStyle=s.scene==='tennis'?'#32794f':'#257c8a';ctx.beginPath();ctx.moveTo(95,270);ctx.lineTo(1000,270);ctx.lineTo(1100,570);ctx.lineTo(0,570);ctx.closePath();ctx.fill();ctx.strokeStyle='#e6f4f2';ctx.lineWidth=5;ctx.strokeRect(130,300,840,250);ctx.beginPath();ctx.moveTo(550,300);ctx.lineTo(550,550);ctx.stroke();ctx.beginPath();ctx.moveTo(130,390);ctx.lineTo(970,390);ctx.stroke();ctx.strokeStyle='#ecf4f4';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(100,420);ctx.lineTo(1000,420);ctx.stroke();ctx.strokeStyle='#d7e9ef';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(550,414);ctx.lineTo(550,430);ctx.stroke();
  for(let i=0;i<16;i++){ctx.strokeStyle='#ffffff25';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(550,420);ctx.lineTo(550+(i-8)*18,414);ctx.stroke()}
  drawAthlete(ctx,280,528,1.25,'#e64f55',Math.sin(time*4));drawAthlete(ctx,815,528,1.25,'#f1f3f6',Math.cos(time*4));
  ctx.fillStyle=s.scene==='tennis'?'#c9e64c':'#f4f2df';ctx.beginPath();ctx.arc(570+Math.sin(time*4)*145,345+Math.cos(time*3)*38,11,0,Math.PI*2);ctx.fill();
 }else if(s.scene==='boxing'){
  ctx.fillStyle='#182a40';ctx.fillRect(145,285,810,270);ctx.fillStyle='#ab4a4b';ctx.fillRect(130,300,840,250);ctx.fillStyle='#d8cbb5';ctx.fillRect(160,318,780,216);ctx.strokeStyle='#f2f4f5';ctx.lineWidth=8;[295,342,488,535].forEach(y=>{ctx.beginPath();ctx.moveTo(85,y);ctx.lineTo(1015,y);ctx.stroke()});
  drawAthlete(ctx,435,526,1.5,'#c94148',Math.sin(time*5));drawAthlete(ctx,675,526,1.5,'#315d9d',Math.cos(time*5));
  ctx.fillStyle='#e04d3f';ctx.beginPath();ctx.arc(546,395,19+Math.sin(time*5)*3,0,Math.PI*2);ctx.fill();
 }else if(s.scene==='golf'){
  ctx.fillStyle='#285b43';ctx.beginPath();ctx.moveTo(0,300);ctx.quadraticCurveTo(500,180,1100,295);ctx.lineTo(1100,590);ctx.lineTo(0,590);ctx.fill();
  ctx.fillStyle='#80a45b';ctx.beginPath();ctx.ellipse(760,390,300,125,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#a1bc70';ctx.beginPath();ctx.ellipse(770,415,130,48,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#e6e5d4';ctx.beginPath();ctx.arc(775,420,6,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#e4e5e9';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(770,416);ctx.lineTo(770,220);ctx.stroke();ctx.fillStyle='#f3c14f';ctx.beginPath();ctx.moveTo(772,225);ctx.lineTo(850,246);ctx.lineTo(772,268);ctx.fill();drawAthlete(ctx,360,535,1.4,'#e6eaf0',Math.sin(time*3));ctx.strokeStyle='#d4c4a0';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(372,460);ctx.lineTo(435,350);ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(440,346,8,0,Math.PI*2);ctx.fill();
 }else if(s.scene==='table'){
  ctx.fillStyle='#216d7c';ctx.beginPath();ctx.moveTo(180,350);ctx.lineTo(930,350);ctx.lineTo(1070,545);ctx.lineTo(25,545);ctx.closePath();ctx.fill();ctx.strokeStyle='#e2f1f2';ctx.lineWidth=5;ctx.stroke();ctx.beginPath();ctx.moveTo(550,350);ctx.lineTo(550,545);ctx.stroke();ctx.fillStyle='#cdd9de';ctx.fillRect(540,335,20,210);ctx.fillStyle='#172c42';ctx.fillRect(0,535,1100,55);drawAthlete(ctx,300,535,1.15,'#ed4c55',Math.sin(time*6));drawAthlete(ctx,820,535,1.15,'#4e81d5',Math.cos(time*6));ctx.fillStyle='#f9a2a3';ctx.beginPath();ctx.arc(555+Math.sin(time*7)*160,390+Math.cos(time*4)*25,10,0,Math.PI*2);ctx.fill();
 }else if(s.scene==='track'||s.scene==='cycling'){
  ctx.fillStyle='#963d43';ctx.beginPath();ctx.moveTo(0,288);ctx.lineTo(1100,288);ctx.lineTo(1100,590);ctx.lineTo(0,590);ctx.closePath();ctx.fill();for(let i=0;i<7;i++){ctx.strokeStyle='#f5dad1';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,310+i*38);ctx.lineTo(1100,310+i*38);ctx.stroke()}ctx.strokeStyle='#f4ddcb';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,288);ctx.lineTo(0,590);ctx.moveTo(1100,288);ctx.lineTo(1100,590);ctx.stroke();
  drawAthlete(ctx,410+Math.sin(time*4)*30,540,1.55,'#31a0d4',Math.sin(time*8));
  if(s.scene==='cycling'){ctx.strokeStyle='#d8e2eb';ctx.lineWidth=7;ctx.beginPath();ctx.arc(365,536,32,0,Math.PI*2);ctx.arc(460,536,32,0,Math.PI*2);ctx.stroke();}
 }else if(s.scene==='pool'||s.scene==='rowing'||s.scene==='diving'){
  ctx.fillStyle='#136b96';ctx.fillRect(0,280,1100,310);for(let i=0;i<6;i++){let y=310+i*45;ctx.strokeStyle='#8fe2ed';ctx.lineWidth=3;ctx.setLineDash([18,12]);ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(1100,y+Math.sin(time*2+i)*5);ctx.stroke();ctx.setLineDash([])}
  for(let i=0;i<90;i++){ctx.fillStyle='#ffffff25';ctx.fillRect((i*73+time*55)%1100,290+(i*29)%280,18,2)}
  if(s.scene==='diving'){ctx.fillStyle='#c5d5e0';ctx.fillRect(780,220,220,15);ctx.fillRect(950,230,18,50);drawAthlete(ctx,760+Math.sin(time*2)*70,330+Math.cos(time*2)*24,1.2,'#e5e9ef',Math.sin(time*2))}else{drawAthlete(ctx,340+Math.sin(time*2)*60,430,1.3,'#f0f3f6',Math.sin(time*5))}
 }else if(s.scene==='gym'||s.scene==='lifting'||s.scene==='skate'){
  ctx.fillStyle=s.scene==='skate'?'#5c5264':'#254a62';ctx.fillRect(0,275,1100,315);ctx.fillStyle='#c2b9a2';ctx.fillRect(180,440,740,18);ctx.fillStyle='#24384b';ctx.fillRect(180,458,740,100);
  if(s.scene==='gym'){ctx.strokeStyle='#d5b87a';ctx.lineWidth=10;ctx.beginPath();ctx.moveTo(370,320);ctx.lineTo(730,320);ctx.moveTo(420,320);ctx.lineTo(420,400);ctx.moveTo(680,320);ctx.lineTo(680,400);ctx.stroke()}
  if(s.scene==='lifting'){ctx.strokeStyle='#cbd6e2';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(275,418);ctx.lineTo(825,418);ctx.stroke();ctx.fillStyle='#f2b94d';[-1,1].forEach(k=>{ctx.fillRect(290+(k<0?-30:0),380,25,76);ctx.fillRect(790+(k<0?0:30),380,25,76)})}
  drawAthlete(ctx,550,535,1.6,'#d64c51',Math.sin(time*3));
 }else if(s.scene==='archery'||s.scene==='fencing'){
  ctx.fillStyle='#193149';ctx.fillRect(0,270,1100,320);
  if(s.scene==='archery'){ctx.fillStyle='#dfd8c5';ctx.beginPath();ctx.arc(820,405,105,0,Math.PI*2);ctx.fill();['#d34e4c','#e3b94c','#5688c5','#f5eee0'].forEach((col,i)=>{ctx.fillStyle=col;ctx.beginPath();ctx.arc(820,405,86-i*20,0,Math.PI*2);ctx.fill()});ctx.fillStyle='#212a39';ctx.beginPath();ctx.arc(820,405,9,0,Math.PI*2);ctx.fill();drawAthlete(ctx,340,540,1.45,'#4f9a87',Math.sin(time*2));ctx.strokeStyle='#d4c9a7';ctx.lineWidth=5;ctx.beginPath();ctx.arc(405,400,55,-1.2,1.2);ctx.stroke()}
  else{ctx.strokeStyle='#d8e4ed';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(300,470);ctx.lineTo(810,470);ctx.stroke();drawAthlete(ctx,410,535,1.4,'#f2f4f7',Math.sin(time*5));drawAthlete(ctx,695,535,1.4,'#3f78b9',Math.cos(time*5));ctx.strokeStyle='#c8d6e5';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(460,420);ctx.lineTo(600,365);ctx.stroke()}
 }
 // HUD target meter
 ctx.fillStyle='#07111f';roundRect(ctx,300,558,500,18,9);ctx.fill();ctx.fillStyle='#d39a3c';roundRect(ctx,570,558,85,18,8);ctx.fill();const mx=300+((phase+.15)%1)*500;ctx.fillStyle='#f7f8fb';ctx.fillRect(mx-3,550,6,34);
 ctx.fillStyle='#e9f1fb';ctx.font='bold 14px Arial';ctx.textAlign='center';ctx.fillText('SKILL TIMING',550,548);
}
function renderProfileStats(){
 $('coinCount').textContent=profile.coins;$('careerLevel').textContent=String(Math.floor(profile.xp/500)+1).padStart(2,'0');$('careerXP').textContent=profile.xp+' XP';$('careerWins').textContent=profile.wins;
 const levelXP=profile.xp%500;$('xpProgress').style.width=(levelXP/5)+'%';$('xpText').textContent=`${levelXP} / 500 XP`;
 const items=Object.entries(profile.records||{}).sort((a,b)=>b[1]-a[1]).slice(0,9);
 $('recordsList').innerHTML=items.length?items.map(([id,val])=>{const s=sports.find(x=>x.id===id);return `<div class="record-card"><span>${s?sportName(s):id}</span><b>${val}</b><small>${profile.played[id]||0} ${isEnglish()?'matches':'مسابقه'}</small></div>`}).join(''):`<div class="record-card"><span>${isEnglish()?'Your first record is waiting':'اولین رکوردت در انتظار ثبت است'}</span><b>—</b><small>${isEnglish()?'Play a sport':'یک مسابقه انجام بده'}</small></div>`;
}
function renderEvents(){
 const el=$('eventList');if(!el)return;
 const featured=['basketball','tennis','boxing','badminton'];
 el.innerHTML=featured.map((id,i)=>{const s=sports.find(x=>x.id===id);return `<article class="event-item"><div class="event-ico">${s.icon}</div><div><h4>${sportName(s)} · ${isEnglish()?'Open challenge':'چالش آزاد'}</h4><p>${isEnglish()?'Three short rounds · Offline':'سه مرحله کوتاه · آفلاین'}</p></div><button data-event="${id}">${t('startEvent')}</button></article>`}).join('');
 el.querySelectorAll('[data-event]').forEach(btn=>btn.addEventListener('click',()=>{eventRound=1;startGame(btn.dataset.event,'tournament')}));
}
function populateProfile(){
 $('displayName').value=profile.name||'Hamid Yarali';
 $('favoriteSport').innerHTML=sports.map(s=>`<option value="${s.id}">${sportName(s)}</option>`).join('');$('favoriteSport').value=profile.favorite||'basketball';
}
function doSaveProfile(){profile.name=$('displayName').value.trim()||'Hamid Yarali';profile.favorite=$('favoriteSport').value;saveProfile();showToast(t('profileSaved'))}
function restart(){if(!currentSport)return;startGame(currentSport.id,activeGame?.mode||'quick')}
function bind(){
 $('brandHome').onclick=()=>setScreen('home');$('langBtn').onclick=switchLang;$('profileBtn').onclick=()=>setScreen('profile');$('playNow').onclick=()=>{$('sportsGrid').scrollIntoView({behavior:'smooth',block:'start'})};$('howToPlay').onclick=()=>setScreen('help');
 $('sportFilters').querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));
 document.querySelectorAll('[data-screen]').forEach(b=>b.addEventListener('click',()=>setScreen(b.dataset.screen)));
 document.querySelectorAll('[data-go-home]').forEach(b=>b.addEventListener('click',()=>setScreen('home')));
 $('backHome').onclick=()=>{clearInterval(ticker);setScreen('home')};$('exitGame').onclick=()=>{clearInterval(ticker);setScreen('home')};$('restartGame').onclick=restart;
 $('primaryAction').onclick=doPrimary;$('secondaryAction').onclick=doSecondary;$('tertiaryAction').onclick=doTertiary;
 $('closeResult').onclick=closeModal;$('resultAgain').onclick=()=>{closeModal();restart()};$('resultHome').onclick=()=>{closeModal();setScreen('home')};$('saveProfile').onclick=doSaveProfile;
 window.addEventListener('keydown',e=>{if(currentScreen!=='game')return;if(e.code==='Space'||e.code==='Enter'){e.preventDefault();doPrimary()}else if(e.code==='ArrowLeft'||e.code==='ArrowRight')doSecondary()});
 if('serviceWorker'in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
}
function init(){bind();applyLanguage();renderProfileStats();populateProfile();renderEvents();}
init();
