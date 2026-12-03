(function(){
var $=function(s){return document.querySelector(s)};
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}

/* Appearance preference is independent of student progress. */
var THEME_KEY="vb-theme";
var themeToggle=$("#themeToggle"),themeQuery=null,themeDrag=null,themeIgnoreClick=false;
try{themeQuery=window.matchMedia("(prefers-color-scheme: dark)")}catch(e){}
function readTheme(){
  var value=null;
  try{value=localStorage.getItem(THEME_KEY)}catch(e){}
  return value==="light"||value==="dark"?value:null;
}
var themePreference=readTheme();
function isDarkTheme(){return themePreference?themePreference==="dark":!!(themeQuery&&themeQuery.matches)}
function applyTheme(){
  var dark=isDarkTheme();
  document.documentElement.setAttribute("data-theme",dark?"dark":"light");
  themeToggle.setAttribute("aria-checked",String(dark));
  themeToggle.setAttribute("title",dark?"Ativar modo claro":"Ativar modo escuro");
  themeToggle.style.setProperty("--theme-position",dark?"1":"0");
}
function chooseTheme(mode){
  themePreference=mode;
  applyTheme();
  try{localStorage.setItem(THEME_KEY,mode)}catch(e){}
}
function cancelThemeDrag(){
  themeDrag=null;
  themeToggle.classList.remove("is-dragging");
  applyTheme();
}
applyTheme();
themeToggle.addEventListener("click",function(e){
  if(themeIgnoreClick&&e.detail>0){themeIgnoreClick=false;return}
  themeIgnoreClick=false;
  chooseTheme(isDarkTheme()?"light":"dark");
});
themeToggle.addEventListener("keydown",function(e){
  if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
    e.preventDefault();
    chooseTheme(e.key==="ArrowRight"?"dark":"light");
  }
});
themeToggle.addEventListener("pointerdown",function(e){
  if(!e.isPrimary||e.button!==0)return;
  themeIgnoreClick=false;
  themeDrag={id:e.pointerId,x:e.clientX,y:e.clientY,start:isDarkTheme()?1:0,position:isDarkTheme()?1:0,moved:false};
  themeToggle.setPointerCapture(e.pointerId);
  themeToggle.focus({preventScroll:true});
});
themeToggle.addEventListener("pointermove",function(e){
  if(!themeDrag||themeDrag.id!==e.pointerId)return;
  var dx=e.clientX-themeDrag.x,dy=e.clientY-themeDrag.y;
  if(!themeDrag.moved&&Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)){
    themeDrag.moved=true;
    themeToggle.classList.add("is-dragging");
  }
  if(themeDrag.moved){
    themeDrag.position=Math.max(0,Math.min(1,themeDrag.start+dx/(themeToggle.offsetWidth/2)));
    themeToggle.style.setProperty("--theme-position",String(themeDrag.position));
  }
});
themeToggle.addEventListener("pointerup",function(e){
  if(!themeDrag||themeDrag.id!==e.pointerId)return;
  var drag=themeDrag;
  themeDrag=null;
  themeToggle.classList.remove("is-dragging");
  if(drag.moved){
    themeIgnoreClick=true;
    chooseTheme(drag.position>=.5?"dark":"light");
  }else applyTheme();
  if(themeToggle.hasPointerCapture(e.pointerId))themeToggle.releasePointerCapture(e.pointerId);
});
themeToggle.addEventListener("pointercancel",cancelThemeDrag);
themeToggle.addEventListener("lostpointercapture",function(){if(themeDrag)cancelThemeDrag()});
if(themeQuery){
  var followSystemTheme=function(){if(!themePreference)applyTheme()};
  if(themeQuery.addEventListener)themeQuery.addEventListener("change",followSystemTheme);
  else if(themeQuery.addListener)themeQuery.addListener(followSystemTheme);
}
window.addEventListener("storage",function(e){
  if(e.key===THEME_KEY||e.key===null){themePreference=readTheme();cancelThemeDrag()}
});
/* End appearance preference. */

var CAT={songs:"Songs",rel:"Relationships",mind:"Mindfulness",video:"Video",goals:"Goals"};
var ORDER=["songs","rel","mind","video","goals"];
var PATH={
  songs:'<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
  rel:'<circle cx="12" cy="6" r="2.5"/><circle cx="5" cy="9" r="2"/><circle cx="19" cy="9" r="2"/><path d="M7.5 20v-5a4.5 4.5 0 0 1 9 0v5"/><path d="M2.5 18v-3a2.5 2.5 0 0 1 3-2.4"/><path d="M21.5 18v-3a2.5 2.5 0 0 0-3-2.4"/>',
  mind:'<circle cx="12" cy="5" r="2.2"/><path d="M12 8v5"/><path d="M7 14c1.5 1 3 1.5 5 1.5s3.5-.5 5-1.5"/><path d="M3.5 19.5c3 0 5-2 8.5-2s5.500 2 8.500 2"/>',
  video:'<circle cx="12" cy="12" r="9"/><path d="M10 8.500v7l6-3.500z"/>',
  goals:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.500"/>'
};
PATH.mind='<path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"/><path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"/><path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"/><path d="M17.599 6.5a3 3 0 0 0 .399-1.375"/><path d="M6.003 5.125A3 3 0 0 0 6.401 6.5"/><path d="M3.477 10.896a4 4 0 0 1 .585-.396"/><path d="M19.938 10.5a4 4 0 0 1 .585.396"/><path d="M6 18a4 4 0 0 1-1.967-.516"/><path d="M19.967 17.484A4 4 0 0 1 18 18"/>';
function ico(k){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+PATH[k]+'</svg>'}

/* Calendar as printed in the PDFs (same for all three levels). */
var DEC={23:"mind",24:"video",25:"songs",26:"goals",27:"rel",28:"mind",29:"video",30:"songs",31:"goals"};
var JAN=[null,"songs","rel","mind","video","goals","songs","rel","mind","video","goals","songs","rel","mind","video","goals","songs","rel","mind","video","goals","songs","rel","mind","video","songs","goals","rel","mind","video","songs","goals"];
var DAYS=[];
Object.keys(DEC).forEach(function(d){DAYS.push({m:12,d:+d,cat:DEC[d],key:"12-"+d})});
for(var d=1;d<=31;d++)DAYS.push({m:1,d:d,cat:JAN[d],key:"1-"+d});

var RES_LABEL={video:"Vídeo",song:"Música",playlist:"Playlist"};

var LEVELS={
 "wolf-cubs":{name:"Wolf Cubs",age:"0–3",blurb:"Atividades curtas e divertidas para praticar inglês em casa.",
  res:[["Affirmation","song"],["Happy","song"],["Merry Christmas","song"],["Be Kind","video"],["Two Wolves","video"],["Super Minds 2","playlist"],["Perseverance","playlist"],["Power Up 1","playlist"],["I Forgive You","video"]],
  lists:{
   songs:["Listen to a song in English that you like;","Sing the learning formula to a family member;","Listen to the “Affirmation Song”;","Do a Karaoke at home;","Watch a concert of your favorite artist in English;","Listen to a song in English and read its lyrics;","Listen to a song in English and write down 3 new words you learned;","How many times can you hear the word “Happy” in the song “Happy”?;","Practice the song “We wish you a merry christmas” and do a presentation;","Make a list or a playlist of your favorite songs in English."],
   mind:["Smell something you like for 30 seconds;","Observe the clouds for at least 1 minute;","Do the Tree Pose and hold for 3 deep breaths;","Take 2 deep breaths before a meal;","Do the Chair Pose and hold for as long as you can count;","Have a Brain Break with your family using the script;","Share the highlight of your day with someone from your family;",{t:"Write here 2 emotions that you felt today:",emo:true},"Close your eyes and focus on the sounds around you for 30 seconds;","Repeat your favorite activity from this list."],
   video:["Rewatch an episode of a cartoon that you like in English;","Show the video “Be kind to others” to a friend or family member;","Look for a Mojo video you have never seen and watch it;","Watch the “Tale of Two Wolves” and explain it to your parents;","Choose a video from the “Super Minds 2” playlist and watch it;","Watch the 3 Mojo videos about perseverance and make a drawing;","Choose a video from the “Power Up 1” playlist and watch it;","Rewatch the “I Forgive You” video: Think of a time when you forgave someone or someone forgave you. Tell your parents how it made you feel;","Do a Movie Night with subtitles!"],
   goals:["Draw your 5 favorite animals and write their names down;","Play Speed Speaking with the words: Book, Pencil, Eraser, Paper, Notebook, Ruler, Pen, Sharpener, and Glue;","Find at least 5 nature elements in your surroundings and say their names;","Ask 2 questions using “WH” questions;","Write down your daily routine;","Go for a walk, take photos of numbers on signs, clocks, or other places. Then, write the numbers down in full (Example: Five; Sixteen; One hundred);","Record a video introducing yourself and saying 5 foods you like and 5 you don’t like;","Make a drawing using 10 different colors and write the names of the colors;","Write a list of the Christmas gifts you received;","Choose a body part and create an Acronym using other body parts."],
   rel:["Watch a movie in English with your family (you can also rewatch your favorite movie in English!);","Have a dance party with people you like;","Teach someone how to play your favorite game from Village;","Say “Good morning!” to at least 3 people;","Cook something using a recipe in English;","Ask “How can I help you?” to someone in your house;","Play “Name 3” colors with a friend or a family member;","Ask “Can I have a hug, please?” to a person you love;","Teach the Joyful Jiggle to a friend;","With your parent’s permission, write a message to a Village friend asking “How was your day?”, then, send them an audio of your own routine! (You can use the list you wrote down in the Goals sheet!)."]
  }},
 "wolves":{name:"Wolves",age:"2–3",blurb:"Músicas, vídeos e desafios para praticar em família e com os amigos do Village.",
  res:[["Two Wolves","video"],["Happy","song"],["Super Minds 2","playlist"],["Power Up 1","playlist"]],
  lists:{
   songs:["Learn the chorus of a song I like in English;","Learn all the lyrics of a song I like in English;","Sing a song karaoke mode at home;","Listen to a song in English and write down as many new words as you can;","How many times can you hear the word “Happy” in the song “Happy”?","Make a list or a playlist of your favorite songs in English.","Translate the “Village Song” (“Some people like presents…”) to your parents;","Translate your favorite English song to Portuguese;","Watch a video of a concert of your favorite artist in English;","With your family or friends, play songs from movies and see who can guess the correct movie the most times!"],
   mind:["Choose and observe a single cloud for at least 1 minute;","Research and practice a new yoga pose;","Do the Tree Pose and hold for 5 deep breaths;","Do the Chair Pose and hold for as long as you can while counting;","Have a Brain Break with your family using the script;","Share the highlight of your day to someone in your family;","Write 3 emotions you felt today;","Close your eyes and focus on the sounds around you for 1 minute;","Repeat your favorite activity from this list;","During a meal (Breakfast/Lunch/Snack/Dinner), invite your family to do a minute of silence whilst focusing on your breath and a positive emotion, then, share how you feel."],
   video:["Have a Movie Night with subtitles;","Watch the video “A Tale of Two Wolves” again and translate it to your parents;","Choose a video from the “Super Minds 2” playlist and watch it;","Watch an episode of a cartoon that you like in English;","Look for a Mojo video you have never seen and watch it;","Choose a video from the “Power Up 1” playlist and watch it;","Watch a movie or TV show that you’ve watched many times in English without subtitles."],
   goals:["Listen to a song that has adjectives (big, small, fast, slow, etc.) in the lyrics, write it down and show it in class;","Look around and find 3 objects that you don’t know the name in English and research their names;","Record a video about your routine or do a Get Ready With Me;","Look around and name as many objects in English as you can in 1 minute, see if you can name more on the second try;","Go for a walk, take 3 photos of numbers on signs, clocks, or other places, then, write the numbers down in full;","Play mimics with your family using a specific vocabulary you learned at Village. Example: actions, nature elements, etc;","Make a list with the presents that you got for Christmas;","Teach your mom/dad 3 words they don’t know in English;","Write a note with 3 questions for your future self in English; 30 days later… Answer your past self’s questions!"],
   rel:["Watch a movie in English with your family;","Have a dance party with people you like;","Teach someone how to play a game you’ve learned at Village;","Write a message to a Village friend asking “How was your week?”, then, answer with an audio about your own!","Cook something using a recipe in English;","Ask “How can I help you today?” to someone in your house;","Say “Thank you for being here” to someone important to you;","Ask “Good morning, what did you dream about?” to 2 people;","Count how many things written in English you can find during the day and take pictures of them, then write them down and send them to a Village Friend, and see who has more items;","Call a Village friend and invite them to play an online game whilst doing the “Stay in English” Challenge for 15 minutes!"]
  }},
 "advanced":{name:"Wolves 4 & Advanced",age:"Advanced",blurb:"Desafios de tradução, escrita e criação para alunos avançados.",
  res:[["Embrace Your Mistakes","video"],["Think 1","playlist"],["Think 3","playlist"]],
  lists:{
   songs:["Translate a Brazilian song from Portuguese to English and show it in class;","Learn the lyrics of a song in English that you like;","Have a Karaoke session in English;","Listen to a song in English and write down as many new words as you can;","Make a list/playlist of your favorite songs in English;","Translate the Village Song (“Some people like presents…”) to someone in your family and explain it;","Watch a concert of your favorite artist in English;","Pick a song, then, look for the top 3 most repeated words;","With your family or friends, play songs from movies and see who can guess the correct movie the most times;","Use your creativity, let’s see if YOU can create a new village song!"],
   mind:["Write the Highlight of today or yesterday;","Write a TWM based on something that happened this week;","Explain the concept of “The Dip” to your parents giving real life examples;","Guide your family through a brain-heart coherence in a moment of your choice;","Start a journal answering the question “What’s one thing you’re grateful for today?” or “Describe a moment when you felt truly calm.”;","Start a Gratitude Jar: Each day, write something you are thankful for on a small piece of paper and put it in it. By the end of vacation, read them aloud.","Challenge by Choice: Set aside your phone for at least 30 minutes. Use that time to identify any eyesores in your room or house;","Observe the clouds for 2 minutes and describe what shapes you can find!","Search a new Energizer and Breathing Technique to show in class next year;","Repeat your favorite activity from this list!"],
   video:["Watch a TV show in English without captions;","Rewatch the video “Embrace your Mistakes” and translate it to your parents;","Pick a Village Concept, then find a video you like related to it (directly or indirectly). Then, save it to show in class;","Choose a video from the “Think 1” or “Think 3” playlist and watch it;","Rewatch your favorite video from the semester, then write down your Highlight and “Take With Me” from the video;","Choose a funny video in Portuguese and record an English voice-over/dub to send to your teacher;"],
   goals:["Write about a special day you had at Joyful Village and how you felt;","Count how many things written in English you can find during the day and take pictures of them;","Look around and find at least 3 objects that you don’t know the name in English and research their names;","Record a video about your routine or a GRWM;","Look around and name as many objects in English as you can in 1 minute, see if you can name more on the second try.","Play mimics with your family using a specific vocabulary you learned at Village;","Stay in English for 15 minutes during dinner: Encourage your parents to participate! Remember to use “How can I say?” ;)","Write a short review of a movie, book, or show you enjoyed recently;","Find a fun fact about an English-speaking country and make a video presentation about it;","Write a letter with 5 things you want for 2027 and why;","Record a recipe or tutorial in English!"],
   rel:["Watch a movie in English with your family;","Go to someone that does not speak English and just start to speak in English to see their reaction;","Teach someone how to play a game you learned at Village;","Cook something for the first time using a recipe in English;","Ask “How can I help you today?” to someone in your house;","Tell someone why they are important to you;","Call a Village friend and invite them to play a game while doing the “Stay in English” Challenge for 30 minutes!","Count how many things written in English you can find during the day and take pictures of them, then write them down and send it to a Village Friend, and see who has more items!","Write a message to a Village friend asking “How was your week?”, then, send them an audio of your own!","Write a 5-line message in English to five Village members, wishing them a Merry Christmas and a Happy New Year!"]
  }}
};
/* Paste the QR-code links here, keyed by resource title, to turn the cards into links. */
var URLS={
 "Affirmation":"https://youtu.be/1XYoduQMAjU?si=XVmP53PFPaMzmYuT",
 "Happy":"https://youtu.be/ZbZSe6N_BXs?si=fruayGD4eNUDgIe9",
 "Merry Christmas":"https://youtu.be/hNkvV4PR-q0?si=3lJ9pQ8j_OHWCE1R",
 "Be Kind":"https://youtu.be/WXudxua0IKo?si=fUpOhKXcNTwfJfMs",
 "Two Wolves":"https://youtu.be/JPABCn8NMU0?si=NQJ4aFUwsWTWbmrg",
 "Super Minds 2":"https://www.youtube.com/playlist?list=PL2y4YLn5dvpgVJFITzOgS8UhgLe0Ftcss",
 "Perseverance":"https://youtube.com/playlist?list=PLIChyVOpASG0jvCBwS5Rv6IAT6OH5DsJ1&si=91mbhX95-tcHGwJb",
 "Power Up 1":"https://youtube.com/playlist?list=PL2y4YLn5dvphNxN4-SczZVWeD-T2W8etA&si=hbTDeshpP8--0w8A",
 "I Forgive You":"https://youtu.be/2c9dsAu7jVc?si=B3BhiZi23mYJJ0sq",
 "Embrace Your Mistakes":"https://youtu.be/QVZfl5fTfs4?si=lOfdjLMm229fDZzy",
 "Think 1":"https://youtube.com/playlist?list=PL2y4YLn5dvph1tV-yUMf-UPtcCFipjjxf&si=j23YN8-ou6bWAFDQ",
 "Think 3":"https://youtube.com/playlist?list=PL2y4YLn5dvpif1RJEYvFb4srSlrvnKTFi&si=SYtgRSzPYanXSk6T"
};

var level=null,S={days:{},name:"",teacher:""};
function skey(){return "vb2026-"+level}
function load(){
  var raw=null;
  try{raw=localStorage.getItem(skey())}catch(e){}
  var o=null;try{o=raw?JSON.parse(raw):null}catch(e){}
  S=(o&&typeof o==="object")?o:{};
  if(!S.days||typeof S.days!=="object")S.days={};
  S.name=S.name||"";S.teacher=S.teacher||"";
}
function rawSave(){try{localStorage.setItem(skey(),JSON.stringify(S))}catch(e){}}
function save(){rawSave();schedulePush()}
function rec(key){return S.days[key]||(S.days[key]={acts:[],sig:"",note:"",emo:["",""]})}
function doneCount(){var n=0;DAYS.forEach(function(x){var r=S.days[x.key];if(r&&r.acts&&r.acts.length)n++});return n}

/* Online saving: paste the Apps Script web app URL between the quotes to turn it on. */
var API="https://script.google.com/macros/s/AKfycbxhZt1D6aNfpNtDuuokSprSmcAZO2FyfJnRx4l-Tfo0wV3XwjMSNxb6AykEmXGgT6jt/exec";
var pushT=null,busy=false,again=false;
function post(obj){return fetch(API,{method:"POST",body:JSON.stringify(obj)}).then(function(r){return r.json()}).then(function(j){if(!j.ok)throw new Error(j.error||"Erro");return j})}
function setMsg(t,bad){var m=$("#onMsg");if(m){m.textContent=t;m.style.color=bad?"var(--mind)":""}}
function renderPts(){
  var el=$("#pts");if(!el)return;
  var s=S.sum;
  el.textContent=s?s.total:"—";
  $("#ptsNote").textContent=s?("Atividades "+s.activities+" · Assinaturas "+s.signed+" · Sequência "+s.streakBonus+" · Professor "+s.bonus):(API?"Salve online para ver seus pontos.":"");
}
function applySummary(s){S.sum=s;renderPts()}
function schedulePush(){if(!API||!S.online)return;clearTimeout(pushT);pushT=setTimeout(push,1500)}
function push(){
  var o=S.online;
  if(!API||!o)return;
  if(busy){again=true;return}
  busy=true;
  post({action:"save",level:level,name:o.name,pin:o.pin,session:o.session,teacher:o.teacher,state:{days:S.days},answers:answersList()})
   .then(function(j){S.dirty=false;applySummary(j.summary);rawSave();setMsg("Salvo online ✓ ("+o.name+")")})
   .catch(function(e){S.dirty=true;rawSave();setMsg("Não deu para salvar online agora. Seu progresso continua salvo neste aparelho. ("+e.message+")",true)})
   .then(function(){busy=false;if(again){again=false;push()}});
}
function mergeDays(base,top){
  var out={};
  Object.keys(base||{}).forEach(function(k){out[k]=base[k]});
  Object.keys(top||{}).forEach(function(k){out[k]=top[k]});
  return out;
}
function enter(){
  var name=$("#fName").value.trim(),pin=$("#fPin").value.trim(),sess=$("#fSess").value,teacher=$("#fTeacher").value.trim();
  if(!name){setMsg("Digite o primeiro nome e a inicial do sobrenome.",true);return}
  if(!teacher){setMsg("Digite o nome da teacher.",true);return}
  if(!sess){setMsg("Escolha a sessão.",true);return}
  if(!/^\d{4}$/.test(pin)){setMsg("O PIN precisa ter 4 números.",true);return}
  setMsg("Conectando…");
  post({action:"enter",level:level,name:name,pin:pin,session:sess,teacher:teacher}).then(function(j){
    S.name=name;S.teacher=teacher;S.session=sess;S.online={name:name,pin:pin,session:sess,teacher:teacher};
    S.days=mergeDays(S.days,j.state&&j.state.days);
    applySummary(j.summary);rawSave();refresh();
    setMsg((j.created?"Cadastro criado! ":"Bem-vindo de volta! ")+"Salvo online ✓");
    push();
  }).catch(function(e){setMsg(e.message,true)});
}
function resume(){
  var o=S.online,lv=level;
  post({action:"enter",level:lv,name:o.name,pin:o.pin,session:o.session,teacher:o.teacher}).then(function(j){
    if(lv!==level||!S.online)return;
    var sv=j.state&&j.state.days;
    S.days=S.dirty?mergeDays(sv,S.days):mergeDays(S.days,sv);
    applySummary(j.summary);rawSave();refresh();push();
  }).catch(function(){setMsg("Sem conexão com o servidor. Seu progresso está salvo neste aparelho.",true)});
}
function pad(n){return n<10?"0"+n:""+n}
function todayKey(){var t=new Date();var y=t.getFullYear(),m=t.getMonth()+1,d=t.getDate();if((y===2026&&m===12)||(y===2027&&m===1))return m+"-"+d;return ""}

function renderLanding(){
  $("#levels").innerHTML=Object.keys(LEVELS).map(function(id){var L=LEVELS[id];
    return '<a class="level" href="#'+id+'"><span class="age">'+esc(L.age)+'</span><b>'+esc(L.name)+'</b><span>'+esc(L.blurb)+'</span><span class="go">Abrir calendário</span></a>'}).join("");
}
function renderTabs(){
  $("#tabs").innerHTML=Object.keys(LEVELS).map(function(id){var L=LEVELS[id];
    return '<a class="tab" href="#'+id+'"'+(id===level?' aria-current="page"':'')+'>'+esc(L.name)+' · '+esc(L.age)+'</a>'}).join("");
}
function renderLegend(){
  $("#legend").innerHTML=ORDER.map(function(k){return '<span class="chip '+k+'">'+ico(k)+CAT[k]+'</span>'}).join("");
}
function buildMonth(el,m){
  var first=(m===12)?2:5, len=(m===12)?31:31, tk=todayKey();
  var h=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(function(w){return '<div class="wd">'+w+'</div>'}).join("");
  for(var i=0;i<first;i++)h+='<div class="day blank"></div>';
  for(var d=1;d<=len;d++){
    var key=m+"-"+d, day=null;
    for(var j=0;j<DAYS.length;j++)if(DAYS[j].key===key){day=DAYS[j];break}
    var today=(tk===key)?" today":"";
    if(!day){h+='<div class="day off'+today+'"><span class="n">'+d+'</span></div>';continue}
    var r=S.days[key]||{},done=!!(r.acts&&r.acts.length);
    h+='<button type="button" class="day '+day.cat+today+'" data-key="'+key+'" data-done="'+done+'" aria-label="'+(m===12?"December":"January")+' '+d+', '+CAT[day.cat]+(done?', concluído':'')+'">'+
       '<span class="n">'+d+'</span>'+ico(day.cat)+(r.sig?'<span class="sg">&#10003;</span>':'')+'</button>';
  }
  el.innerHTML=h;
}
function renderCal(){
  buildMonth($("#gDec"),12);buildMonth($("#gJan"),1);
  document.querySelectorAll(".day[data-key]").forEach(function(b){
    b.addEventListener("click",function(){openDay(b.getAttribute("data-key"))});
  });
}
function renderStreak(){
  var n=doneCount(),t=DAYS.length;
  $("#sNum").textContent=n;$("#sTot").textContent=t;
  $("#sFill").style.width=(100*n/t)+"%";
  $("#sBar").setAttribute("aria-valuenow",n);$("#sBar").setAttribute("aria-valuemax",t);
}
function renderRes(){
  var L=LEVELS[level];
  $("#res").innerHTML=L.res.map(function(r){
    var u=URLS[r[0]];
    var inner='<small>'+RES_LABEL[r[1]]+'</small><b>'+esc(r[0])+'</b>';
    return u&&/^https:\/\//.test(u)
      ?'<a class="rcard" href="'+esc(u)+'" target="_blank" rel="noopener">'+inner+'<span class="lk">Abrir</span></a>'
      :'<div class="rcard soon">'+inner+'<span>Link em breve</span></div>';
  }).join("");
}
function monthName(m){return m===12?"Dec":"Jan"}
function summary(){
  var L=LEVELS[level],lines=[];
  lines.push("Vacation Bridge · "+L.name+" "+L.age);
  lines.push("Name: "+(S.name||"—")+"   Teacher: "+(S.teacher||"—")+(S.session?"   Session: "+S.session:""));
  lines.push("Dias concluídos: "+doneCount()+" de "+DAYS.length);
  if(S.sum)lines.push("Pontos: "+S.sum.total);
  DAYS.forEach(function(x){
    var r=S.days[x.key];if(!r||!r.acts||!r.acts.length)return;
    var list=L.lists[x.cat];
    lines.push("");
    lines.push(monthName(x.m)+" "+x.d+" · "+CAT[x.cat]+(r.sig?" · Assinado: "+r.sig:" · Sem assinatura"));
    r.acts.slice().sort(function(a,b){return a-b}).forEach(function(i){
      var it=list[i];if(!it)return;
      var t=typeof it==="string"?it:it.t;
      var an=ansOf(r,i,t);
      lines.push("  - "+t);if(an)lines.push("      → "+an);
    });
    if(r.note)lines.push("  Notas: "+r.note);
  });
  return lines.join("\n");
}
function refresh(){renderCal();renderStreak();$("#sumtxt").value=summary()}

var RULES=[[/Affirmation/,"Affirmation"],[/song “Happy”/,"Happy"],[/We wish you a merry christmas/i,"Merry Christmas"],[/Be kind to others/i,"Be Kind"],[/Two Wolves/,"Two Wolves"],[/Super Minds 2/,"Super Minds 2"],[/perseverance/i,"Perseverance"],[/Power Up 1/,"Power Up 1"],[/I Forgive You/,"I Forgive You"],[/Embrace your Mistakes/i,"Embrace Your Mistakes"],[/Think 1/,"Think 1"],[/Think 3/,"Think 3"]];
var ACT={video:"Abrir vídeo",song:"Abrir música",playlist:"Abrir playlist"};
function typeOf(title){var ty="video";Object.keys(LEVELS).forEach(function(id){LEVELS[id].res.forEach(function(r){if(r[0]===title)ty=r[1]})});return ty}
function linkHtml(t){
  var out=[];
  RULES.forEach(function(x){
    if(x[0].test(t)){var u=URLS[x[1]];
      if(u&&/^https:\/\//.test(u))out.push('<a href="'+esc(u)+'" target="_blank" rel="noopener">&#9654; '+ACT[typeOf(x[1])]+': '+esc(x[1])+'</a>');}
  });
  return out.length?'<div class="rl">'+out.join("")+'</div>':"";
}
var IN_RULES=/\bwrite\b|\bjournal\b|(?<!this )\blist\b|\bdescribe\b|\bacronym\b|research their names|\bfun fact\b|\bEnergizer\b|most repeated words|create a new village song|save it to show|Count how many things written/i;
function emoN(t){var m=/(\d)\s+emotions/i.exec(t);return m?Math.min(3,+m[1]):0}
function needsIn(t){return emoN(t)===0&&IN_RULES.test(t)}
function ansOf(r,i,t){
  var n=emoN(t);
  if(n)return (r.emo||[]).slice(0,n).filter(Boolean).join(" / ");
  return (r.ans&&r.ans[i])||"";
}
function inputsHtml(t){
  var n=emoN(t);
  if(n){var h='<div class="emo">';for(var e=0;e<n;e++)h+='<input type="text" class="emoIn" data-e="'+e+'" maxlength="60" aria-label="Emotion '+(e+1)+'" placeholder="emotion '+(e+1)+'">';return h+'</div>'}
  if(needsIn(t))return '<div class="ans"><textarea class="ansIn" maxlength="300" rows="2" aria-label="Sua resposta" placeholder="Digite aqui / Type here"></textarea></div>';
  return "";
}
function answersList(){
  var L=LEVELS[level],out=[];
  DAYS.forEach(function(x){
    var r=S.days[x.key];if(!r)return;
    var list=L.lists[x.cat];
    (r.acts||[]).forEach(function(i){
      var it=list[i];if(!it)return;
      var t=typeof it==="string"?it:it.t;
      var a=ansOf(r,i,t);
      if(a)out.push({date:monthName(x.m)+" "+x.d,theme:CAT[x.cat],q:t,a:a});
    });
  });
  return out;
}
function openDay(key){
  var day=null;for(var j=0;j<DAYS.length;j++)if(DAYS[j].key===key)day=DAYS[j];
  if(!day)return;
  var L=LEVELS[level],list=L.lists[day.cat],r=rec(key);
  var dt=new Date(day.m===12?2026:2027,day.m-1,day.d);
  var label=dt.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
  var dlg=$("#dlg");
  dlg.className=day.cat;
  var items=list.map(function(it,i){
    var t=typeof it==="string"?it:it.t,emo=typeof it!=="string"&&it.emo;
    return '<div class="item" data-i="'+i+'"><label><input type="checkbox" data-i="'+i+'"'+(r.acts.indexOf(i)>-1?' checked':'')+'><span>'+esc(t)+'</span></label>'+linkHtml(t)+
      inputsHtml(t)+'</div>';
  }).join("");
  dlg.innerHTML=
   '<div class="dh"><span class="ic">'+ico(day.cat)+'</span><div><h2 id="dTitle">'+esc(label)+'</h2><p>'+CAT[day.cat]+'</p></div><button type="button" class="x" id="dClose" aria-label="Fechar">&times;</button></div>'+
   '<div class="db"><p class="hint" id="dHint"></p>'+items+
   '<label class="f">Notes (opcional)<textarea id="dNote" placeholder="Write here / Escreva aqui"></textarea></label>'+
   '<label class="f">Assinatura do responsável<input type="text" id="dSig" autocomplete="off" placeholder="Nome do responsável"></label>'+
   '<div class="row" style="margin-top:0"><button type="button" class="btn" id="dDone">Pronto</button></div></div>';
  $("#dNote").value=r.note||"";
  $("#dSig").value=r.sig||"";
  dlg.querySelectorAll(".emoIn").forEach(function(inp){inp.value=(r.emo&&r.emo[+inp.getAttribute("data-e")])||""});
  dlg.querySelectorAll(".ansIn").forEach(function(ta){var i=ta.closest(".item").getAttribute("data-i");ta.value=(r.ans&&r.ans[i])||""});
  function sync(){
    var n=r.acts.length;
    dlg.querySelectorAll(".item").forEach(function(it){
      var cb=it.querySelector("input[type=checkbox]");
      var off=!cb.checked&&n>=2;
      cb.disabled=off;it.classList.toggle("dis",off);
      it.querySelectorAll("textarea,.emoIn").forEach(function(x){x.disabled=off});
    });
    $("#dHint").textContent=n===0?"Escolha até 2 objetivos e marque a caixinha.":(n===1?"1 de 2 escolhido. Você pode marcar mais 1.":"2 de 2 escolhidos. Muito bem!");
  }
  sync();
  dlg.querySelectorAll("input[type=checkbox]").forEach(function(cb){
    cb.addEventListener("change",function(){
      var i=+cb.getAttribute("data-i"),p=r.acts.indexOf(i);
      if(cb.checked&&p<0&&r.acts.length<2)r.acts.push(i);
      else if(!cb.checked&&p>-1)r.acts.splice(p,1);
      else if(cb.checked&&r.acts.length>=2){cb.checked=false}
      save();sync();refresh();
    });
  });
  dlg.querySelectorAll(".emoIn").forEach(function(inp){
    inp.addEventListener("input",function(){r.emo=r.emo||["",""];r.emo[+inp.getAttribute("data-e")]=inp.value;save();$("#sumtxt").value=summary()});
  });
  function autoTick(el){
    var it=el.closest(".item"),cb=it.querySelector("input[type=checkbox]");
    if(el.value.trim()&&!cb.checked&&r.acts.length<2){cb.checked=true;r.acts.push(+it.getAttribute("data-i"));save();sync();refresh()}
  }
  dlg.querySelectorAll(".emoIn").forEach(function(inp){inp.addEventListener("input",function(){autoTick(inp)})});
  dlg.querySelectorAll(".ansIn").forEach(function(ta){ta.addEventListener("input",function(){var i=ta.closest(".item").getAttribute("data-i");r.ans=r.ans||{};r.ans[i]=ta.value;save();autoTick(ta);$("#sumtxt").value=summary()})});
  $("#dNote").addEventListener("input",function(){r.note=this.value;save();$("#sumtxt").value=summary()});
  $("#dSig").addEventListener("input",function(){r.sig=this.value.trim();save();refresh()});
  $("#dClose").addEventListener("click",function(){dlg.close()});
  $("#dDone").addEventListener("click",function(){dlg.close()});
  if(!dlg.open){try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}}
}
$("#dlg").addEventListener("click",function(e){if(e.target===this)this.close()});

function route(){
  var h=location.hash.slice(1);
  level=LEVELS[h]?h:null;
  var app=$("#app"),landing=$("#landing"),tabs=$("#tabs");
  if(!level){
    landing.hidden=false;app.hidden=true;app.style.display="none";tabs.hidden=true;
    $("#sub").textContent="Atividades de férias em inglês, de 23 de dezembro a 31 de janeiro.";
    renderLanding();return;
  }
  load();
  landing.hidden=true;app.hidden=false;app.style.display="flex";tabs.hidden=false;
  $("#sub").textContent=LEVELS[level].name+" · "+LEVELS[level].age+" · December 23 – January 31";
  renderTabs();renderLegend();renderRes();
  $("#fName").value=S.name;$("#fTeacher").value=S.teacher;
  if(S.online&&(!S.online.session||!S.online.teacher))S.online=null;
  $("#online").hidden=!API;$("#fPin").value=S.online?S.online.pin:"";$("#fSess").value=S.online?S.online.session:(S.session||"");
  refresh();renderPts();
  if(API&&S.online){setMsg("Conectado como "+S.online.name+".");resume()}else if(API){setMsg("Use o primeiro nome + inicial do sobrenome (ex.: Ana L). O PIN protege o progresso: anote e use o mesmo sempre.")}
  if($("#dlg").open)$("#dlg").close();
}
$("#fName").addEventListener("input",function(){S.name=this.value;save();$("#sumtxt").value=summary()});
$("#fTeacher").addEventListener("input",function(){S.teacher=this.value;save();$("#sumtxt").value=summary()});

var flashT;
function flash(msg){var f=$("#flash");f.textContent=msg;clearTimeout(flashT);flashT=setTimeout(function(){f.textContent=""},3000)}
$("#copyBtn").addEventListener("click",function(){
  var ta=$("#sumtxt");
  try{
    navigator.clipboard.writeText(ta.value).then(function(){flash("Copiado!")},function(){ta.focus();ta.select();flash("Selecione o texto e copie.")});
  }catch(e){ta.focus();ta.select();flash("Selecione o texto e copie.")}
});
var armT;
$("#resetBtn").addEventListener("click",function(){
  var b=this;
  if(!b.classList.contains("armed")){b.classList.add("armed");b.textContent="Toque de novo para apagar tudo";clearTimeout(armT);armT=setTimeout(function(){b.classList.remove("armed");b.textContent="Apagar progresso"},4000);return}
  clearTimeout(armT);b.classList.remove("armed");b.textContent="Apagar progresso";
  S={days:{},name:"",teacher:""};save();
  $("#fName").value="";$("#fTeacher").value="";refresh();flash("Progresso apagado neste aparelho.");
});
$("#goBtn").addEventListener("click",enter);
$("#fSess").addEventListener("change",function(){S.session=this.value;rawSave()});
$("#fPin").addEventListener("input",function(){this.value=this.value.replace(/\D/g,"").slice(0,4)});
window.addEventListener("hashchange",route);
route();
})();
