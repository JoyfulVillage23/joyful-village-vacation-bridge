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

/* Shared calendar: December 23, 2026 through January 31, 2027. */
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
/* Cubs tracks share the original extra activities and digital resources. */
var cubsExtras=LEVELS["wolf-cubs"];
LEVELS={
 "cubbies":{name:"Cubbies",age:"",blurb:"1 história do Mabi Tales a cada 2 dias (o mesmo vídeo vale por 2 dias seguidos) + brincadeiras lúdicas em família.",res:[["The Alphabet Hip-Hop","song"],["Phonics Song (Gracie's Corner)","song"],["If You're Happy and You Know It","song"],["Apples and Bananas Song","song"],["Affirmation","song"],["Happy","song"],["Merry Christmas","song"]],lists:{"songs": ["Dance and sing along to “The Alphabet Hip-Hop”;", "Watch and move to “Phonics Song (Gracie's Corner)”;", "Play “If You're Happy and You Know It” and act out every movement;", "Sing “Apples and Bananas Song” making funny voices;", "Listen to the “Affirmation Song” and say “I am happy!”;", "Have a 1-song dance party with your family;", "Do a mini Karaoke at home with your favorite English song;", "Clap along to “Happy” every time you hear the word “happy”;", "Practice “We Wish You a Merry Christmas” with gestures;", "Sing the Learning Formula to someone in your family."], "mind": ["Look at the sky and observe the clouds for 1 minute;", "Smell something you like for 30 seconds (flower, fruit, soap);", "Close your eyes and listen carefully to 3 sounds around you;", "Do the 5-Finger Breathing Brain Break with someone at home;", "Mindful touch: close your eyes and guess 3 objects just by touching them;", "Do the Tree Pose and hold for 3 slow breaths;", "Do the Chair Pose and count as high as you can;", "Share 1 happy moment from your day with someone in your family;", "Take 2 slow belly breaths before eating a meal;", "Mindful tasting: eat a piece of fruit slowly and describe if it is sweet or sour."], "video": ["Retell today's Mabi Tale using only gestures and faces (no screen!);", "Point to 5 colors or animals you spotted in the story;", "Act out your favorite scene from the Mabi Tale with someone;", "Draw your favorite character from the story;", "Show a Bonus Song to a family member and sing together;", "Make the sound of 3 animals from the stories you watched;", "Watch a short cartoon episode you already love in English;", "Play “What happened next?” about today's Mabi Tale;", "Pick your favorite Mabi Tale so far and tell your family why you like it."], "goals": ["Jump 5 times while counting 1 to 20 in English;", "Play “I Spy” with 10 colors around the house (What color are your shoes?);", "Touch your nose, head, eyes, ears, mouth, and hair as someone calls them out;", "Draw and name 5 shapes: circle, triangle, square, heart, and star;", "Make the sound and movement of 5 different animals;", "Name 5 foods you like (“I like…”) and 1 food you don't like (“I don't like…”);", "Go outside or look out the window and point to 5 things in nature;", "Play today's Mabi Phonics Game (no screen needed!);", "Say your name and age in English in a funny monster or robot voice;", "Name 4 people in your family in English (mom, dad, grandma, brother/sister)."], "rel": ["Make a happy, sad, angry, sleepy, and surprised face with someone;", "Ask for something at home using “Please” and “Thank you”;", "Ask “Can I have a hug, please?” to someone you love;", "Say “Good morning!” or “Good night!” in English to 3 people;", "Ask “How can I help you?” and help with one tiny task at home;", "Play “Name 3 Colors” together with a friend or family member;", "Teach the Joyful Jiggle to someone in your family;", "Cook or prepare a simple snack together naming the foods in English;", "Give a high-five and say “Good job!” to someone today."]}},
 "wolf-cubs-0":{name:"Wolf Cubs 0",age:"",blurb:"Letras, vocabulário e escuta com atividades curtinhas no Wordwall e Wizer.me.",res:cubsExtras.res,lists:cubsExtras.lists},
 "wolf-cubs-1":{name:"Wolf Cubs 1",age:"",blurb:"Leitura inicial, sons, rimas e frases curtas no Wordwall e Wizer.me.",res:cubsExtras.res,lists:cubsExtras.lists},
 "wolf-cubs-2":{name:"Wolf Cubs 2",age:"",blurb:"Ortografia, prefixos/sufixos e histórias curtas no Wordwall e Wizer.me.",res:cubsExtras.res,lists:cubsExtras.lists},
 wolves:LEVELS.wolves,advanced:LEVELS.advanced
};

/* Daily activities: Wordwall (178 days) + Wizer.me (22 days). */
var WIZER_BY_LEVEL = {
  "cubbies": {
      "12-23": {
          "g": "Mabi Tales",
          "t": "Brown Bear, Brown Bear, What Do You See?",
          "u": "https://youtu.be/cOfzTsIN7xc?si=gRcQf112X72c-Fwv",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /b/ + CVC (bag · big · bug): encontre 3 objetos em casa que começam com /b/ (como Bear e Blue) e bata palmas falando bag, big, bug!"
      },
      "12-24": {
          "g": "Mabi Tales",
          "t": "Brown Bear, Brown Bear, What Do You See?",
          "u": "https://youtu.be/cOfzTsIN7xc?si=gRcQf112X72c-Fwv",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /b/ + CVC (bag · big · bug): encontre 3 objetos em casa que começam com /b/ (como Bear e Blue) e bata palmas falando bag, big, bug!"
      },
      "12-25": {
          "g": "Mabi Tales",
          "t": "Little Red Riding Hood",
          "u": "https://youtu.be/RT-EwqgHqCk?feature=shared",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /r/ + CVC (red · run · rug): aponte para 3 coisas vermelhas (red) e faça a mímica de run e rug puxando o som /r/!"
      },
      "12-26": {
          "g": "Mabi Tales",
          "t": "Little Red Riding Hood",
          "u": "https://youtu.be/RT-EwqgHqCk?feature=shared",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /r/ + CVC (red · run · rug): aponte para 3 coisas vermelhas (red) e faça a mímica de run e rug puxando o som /r/!"
      },
      "12-27": {
          "g": "Mabi Tales",
          "t": "The Night Before Christmas",
          "u": "https://youtu.be/3BNq2EP6U90?si=4F5rfR3yVHVcgf7b",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /n/ + CVC (nap · net · nut): sussurre 3 palavras com /n/ (night, nose, nap) e finja tirar uma soneca (nap)!"
      },
      "12-28": {
          "g": "Mabi Tales",
          "t": "The Night Before Christmas",
          "u": "https://youtu.be/3BNq2EP6U90?si=4F5rfR3yVHVcgf7b",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /n/ + CVC (nap · net · nut): sussurre 3 palavras com /n/ (night, nose, nap) e finja tirar uma soneca (nap)!"
      },
      "12-29": {
          "g": "Mabi Tales",
          "t": "The Three Little Pigs",
          "u": "https://youtu.be/NnQzOZRkhx4?si=Seh4IxO93-tmnD1n",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /p/ + CVC (pig · pot · pan): assopre como o lobo fazendo /p/ forte (pig, pot, pan) — sinta o ar na palma da mão!"
      },
      "12-30": {
          "g": "Mabi Tales",
          "t": "The Three Little Pigs",
          "u": "https://youtu.be/NnQzOZRkhx4?si=Seh4IxO93-tmnD1n",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /p/ + CVC (pig · pot · pan): assopre como o lobo fazendo /p/ forte (pig, pot, pan) — sinta o ar na palma da mão!"
      },
      "12-31": {
          "g": "Mabi Tales",
          "t": "The Very Hungry Caterpillar",
          "u": "https://youtu.be/75NQK-Sm1YY?feature=shared",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /k/ + CVC (cat · cap · cup): faça de conta que está comendo folhinhas como a lagarta toda vez que ouvir cat, cap, cup!"
      },
      "1-1": {
          "g": "Mabi Tales",
          "t": "The Very Hungry Caterpillar",
          "u": "https://youtu.be/75NQK-Sm1YY?feature=shared",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /k/ + CVC (cat · cap · cup): faça de conta que está comendo folhinhas como a lagarta toda vez que ouvir cat, cap, cup!"
      },
      "1-2": {
          "g": "Mabi Tales",
          "t": "Goldilocks And The Three Bears",
          "u": "https://youtu.be/qOJ_A5tgBKM?feature=shared",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Sons /b/ e /g/ (bed · big · gum): pule na cama (bed) ou no sofá falando big, bed, bear com voz de Papai, Mamãe e Bebê Urso!"
      },
      "1-3": {
          "g": "Mabi Tales",
          "t": "Goldilocks And The Three Bears",
          "u": "https://youtu.be/qOJ_A5tgBKM?feature=shared",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Sons /b/ e /g/ (bed · big · gum): pule na cama (bed) ou no sofá falando big, bed, bear com voz de Papai, Mamãe e Bebê Urso!"
      },
      "1-4": {
          "g": "Mabi Tales",
          "t": "Jack and the Beanstalk",
          "u": "https://youtu.be/Sg0Bf2VAvlk?feature=shared",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Sons /dʒ/ e /t/ (jam · jet · top): finja escalar o pé de feijão até o topo (top) repetindo Jack, jam, jet!"
      },
      "1-5": {
          "g": "Mabi Tales",
          "t": "Jack and the Beanstalk",
          "u": "https://youtu.be/Sg0Bf2VAvlk?feature=shared",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Sons /dʒ/ e /t/ (jam · jet · top): finja escalar o pé de feijão até o topo (top) repetindo Jack, jam, jet!"
      },
      "1-6": {
          "g": "Mabi Tales",
          "t": "Cinderella",
          "u": "https://youtu.be/BXDsucz23OA?feature=shared",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /s/ + CVC (sit · sun · six): gire como no baile e faça estátua quando ouvir sit, sun, six!"
      },
      "1-7": {
          "g": "Mabi Tales",
          "t": "Cinderella",
          "u": "https://youtu.be/BXDsucz23OA?feature=shared",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /s/ + CVC (sit · sun · six): gire como no baile e faça estátua quando ouvir sit, sun, six!"
      },
      "1-8": {
          "g": "Mabi Tales",
          "t": "Going on a Bear Hunt",
          "u": "https://youtu.be/5_ShP3fiEhU?si=AMT_ay2xptmPIWh7",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /h/ + CVC (hat · hop · hot): coloque um chapéu imaginário (hat) e dê 5 pulinhos (hop) falando hunt, hat, hop, hot!"
      },
      "1-9": {
          "g": "Mabi Tales",
          "t": "Going on a Bear Hunt",
          "u": "https://youtu.be/5_ShP3fiEhU?si=AMT_ay2xptmPIWh7",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /h/ + CVC (hat · hop · hot): coloque um chapéu imaginário (hat) e dê 5 pulinhos (hop) falando hunt, hat, hop, hot!"
      },
      "1-10": {
          "g": "Mabi Tales",
          "t": "The Gingerbread Man",
          "u": "https://youtu.be/YoQyyB5xvLk?feature=shared",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /m/ + CVC (man · map · mop): corra parado por 5 segundos e congele quando ouvir man, map, mop!"
      },
      "1-11": {
          "g": "Mabi Tales",
          "t": "The Gingerbread Man",
          "u": "https://youtu.be/YoQyyB5xvLk?feature=shared",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /m/ + CVC (man · map · mop): corra parado por 5 segundos e congele quando ouvir man, map, mop!"
      },
      "1-12": {
          "g": "Mabi Tales",
          "t": "Pete the Cat: I Love My White Shoes",
          "u": "https://youtu.be/ew20Wt69Uls?si=OKiBNZztBmQMhI-J",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Rima -at (cat · hat · mat): aponte para os seus sapatos e rime cat, hat, mat, sat com a voz bem tranquila do Pete!"
      },
      "1-13": {
          "g": "Mabi Tales",
          "t": "Pete the Cat: I Love My White Shoes",
          "u": "https://youtu.be/ew20Wt69Uls?si=OKiBNZztBmQMhI-J",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Rima -at (cat · hat · mat): aponte para os seus sapatos e rime cat, hat, mat, sat com a voz bem tranquila do Pete!"
      },
      "1-14": {
          "g": "Mabi Tales",
          "t": "Elmer the Patchwork Elephant",
          "u": "https://youtu.be/DmD02WayhbA?si=AvUd1V2E0dQfLc7D",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /ɛ/ + CVC (red · pen · ten): fale 3 cores do Elmer e conte até ten segurando algo red ou uma pen!"
      },
      "1-15": {
          "g": "Mabi Tales",
          "t": "Elmer the Patchwork Elephant",
          "u": "https://youtu.be/DmD02WayhbA?si=AvUd1V2E0dQfLc7D",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /ɛ/ + CVC (red · pen · ten): fale 3 cores do Elmer e conte até ten segurando algo red ou uma pen!"
      },
      "1-16": {
          "g": "Mabi Tales",
          "t": "Snow White",
          "u": "https://youtu.be/k9vcFAZBzt0?si=oUASzeIPGBw3uGHR",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /w/ + CVC (web · wet · wig): olhe pela janela procurando algo white e balance os dedos falando web, wet, wig!"
      },
      "1-17": {
          "g": "Mabi Tales",
          "t": "Snow White",
          "u": "https://youtu.be/k9vcFAZBzt0?si=oUASzeIPGBw3uGHR",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /w/ + CVC (web · wet · wig): olhe pela janela procurando algo white e balance os dedos falando web, wet, wig!"
      },
      "1-18": {
          "g": "Mabi Tales",
          "t": "The Little Red Hen",
          "u": "https://youtu.be/CLqGLE5zTIk?si=m7XiIjwKLHnHSWne",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Rima -en (hen · pen · ten): bata as asinhas como a galinha (hen) rimando hen, pen, ten, men!"
      },
      "1-19": {
          "g": "Mabi Tales",
          "t": "The Little Red Hen",
          "u": "https://youtu.be/CLqGLE5zTIk?si=m7XiIjwKLHnHSWne",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Rima -en (hen · pen · ten): bata as asinhas como a galinha (hen) rimando hen, pen, ten, men!"
      },
      "1-20": {
          "g": "Mabi Tales",
          "t": "The Napping House",
          "u": "https://youtu.be/9zxmgpKLgDw?si=RW64-tVqioIFQENj",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Rima -ap (nap · cap · tap): dê um bocejo bem grande, bata 3 vezes no joelho (tap) e rime nap, cap, tap!"
      },
      "1-21": {
          "g": "Mabi Tales",
          "t": "The Napping House",
          "u": "https://youtu.be/9zxmgpKLgDw?si=RW64-tVqioIFQENj",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Rima -ap (nap · cap · tap): dê um bocejo bem grande, bata 3 vezes no joelho (tap) e rime nap, cap, tap!"
      },
      "1-22": {
          "g": "Mabi Tales",
          "t": "Pinocchio",
          "u": "https://youtu.be/X12Kdn03JkY?si=HYQoenzd-5CBNo9v",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Rima -in (pin · bin · fin): toque no nariz e rime pin, bin, fin — estique os braços bem longe na última palavra!"
      },
      "1-23": {
          "g": "Mabi Tales",
          "t": "Pinocchio",
          "u": "https://youtu.be/X12Kdn03JkY?si=HYQoenzd-5CBNo9v",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Rima -in (pin · bin · fin): toque no nariz e rime pin, bin, fin — estique os braços bem longe na última palavra!"
      },
      "1-24": {
          "g": "Mabi Tales",
          "t": "Pete's A Pizza",
          "u": "https://youtu.be/zFT5mKv7oJg?si=8NJSdyA0OuiMgkMc",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Rima -ot (pot · hot · top): finja abrir massa de pizza e colocar ingredientes no topo (top) falando pot, hot, top!"
      },
      "1-25": {
          "g": "Mabi Tales",
          "t": "Pete's A Pizza",
          "u": "https://youtu.be/zFT5mKv7oJg?si=8NJSdyA0OuiMgkMc",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Rima -ot (pot · hot · top): finja abrir massa de pizza e colocar ingredientes no topo (top) falando pot, hot, top!"
      },
      "1-26": {
          "g": "Mabi Tales",
          "t": "The Lion and the Mouse",
          "u": "https://youtu.be/iZ9xK7xIYmI?si=Or8OS1A1Bj754SYp",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Sons /l/ e /m/ (leg · log · mug): ruja como o leão para leg, log, lip e faça som de ratinho para mug, mop, mat!"
      },
      "1-27": {
          "g": "Mabi Tales",
          "t": "The Lion and the Mouse",
          "u": "https://youtu.be/iZ9xK7xIYmI?si=Or8OS1A1Bj754SYp",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Sons /l/ e /m/ (leg · log · mug): ruja como o leão para leg, log, lip e faça som de ratinho para mug, mop, mat!"
      },
      "1-28": {
          "g": "Mabi Tales",
          "t": "The Ugly Duckling",
          "u": "https://youtu.be/X4o5_8cEAHs?si=rdc1PnzxZ78UnNN2",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Som /ʌ/ + CVC (duck · bug · hug): ande rebolando como patinho (duck) e dê um abraço (hug) falando duck, bug, hug, sun!"
      },
      "1-29": {
          "g": "Mabi Tales",
          "t": "The Ugly Duckling",
          "u": "https://youtu.be/X4o5_8cEAHs?si=rdc1PnzxZ78UnNN2",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Som /ʌ/ + CVC (duck · bug · hug): ande rebolando como patinho (duck) e dê um abraço (hug) falando duck, bug, hug, sun!"
      },
      "1-30": {
          "g": "Mabi Tales",
          "t": "Ten Apples Up on Top!",
          "u": "https://youtu.be/8mKE7xOxaoA?si=M2izBEsJG6mKRTyh",
          "d": "Dia 1/2: Watch the Mabi Tale together in English!",
          "p": "Rima -op (top · hop · mop): equilibre um bichinho de pelúcia na cabeça (top) e dê 3 pulinhos falando top, hop, mop, pop!"
      },
      "1-31": {
          "g": "Mabi Tales",
          "t": "Ten Apples Up on Top!",
          "u": "https://youtu.be/8mKE7xOxaoA?si=M2izBEsJG6mKRTyh",
          "d": "Dia 2/2: Rewatch or retell the story together — or skip the screen and play the phonics & extra games!",
          "p": "Rima -op (top · hop · mop): equilibre um bichinho de pelúcia na cabeça (top) e dê 3 pulinhos falando top, hop, mop, pop!"
      }
  },
  "wolf-cubs-0": {
    "12-23": {
      "g": "Letters",
      "t": "Letters(A-Z) match",
      "u": "https://wordwall.net/resource/3036344/lettersa-z-match",
      "d": "Match letters A–M."
    },
    "12-24": {
      "g": "Letters",
      "t": "Alphabet match",
      "u": "https://wordwall.net/resource/110873327/esl/alphabet-match",
      "d": "Find and match five capital letters."
    },
    "12-25": {
      "g": "Alphabet listening",
      "t": "Phonics (Beginning Sounds)",
      "u": "https://wordwall.net/resource/116927872/phonics-beginning-sounds",
      "d": "Play the Day 1 alphabet song. Sing along."
    },
    "12-26": {
      "g": "Body words",
      "t": "Body parts",
      "u": "https://wordwall.net/resource/9429353/body-parts-match-up",
      "d": "Play the audio and match the first three body parts."
    },
    "12-27": {
      "g": "Clothing",
      "t": "Clothes, weather, seasons, activities",
      "u": "https://wordwall.net/resource/14605971/clothes-weather-seasons-activities",
      "d": "Sort the clothes for hot or cold days."
    },
    "12-28": {
      "g": "Feelings",
      "t": "Feelings and emotions",
      "u": "https://wordwall.net/resource/21717280/feelings-and-emotions",
      "d": "Play the first two listening questions and choose the feelings."
    },
    "12-29": {
      "g": "Weather",
      "t": "Weather (sunny, rainy, snowy, cloudy)",
      "u": "https://wordwall.net/resource/115542394/weather-sunny-rainy-snowy-cloudy",
      "d": "Find the sunny and rainy pictures."
    },
    "12-30": {
      "g": "Food words",
      "t": "Nursery 4 - WC Food",
      "u": "https://wordwall.net/resource/116692665/nursery-4-wc-food",
      "d": "In Pre-Lesson Activity 2, match the first three foods."
    },
    "12-31": {
      "g": "Food words",
      "t": "I LIKE I DON'T LIKE - FOOD",
      "u": "https://wordwall.net/resource/23643381/i-like-i-dont-like-food",
      "d": "Look at the first food pictures. Say the food names."
    },
    "1-1": {
      "g": "School words",
      "t": "SCHOOL SUPPLIES",
      "u": "https://wordwall.net/resource/67788690/esl/school-supplies-tchr-vivi",
      "d": "Do the picture match. Find the book, desk and chair."
    },
    "1-2": {
      "g": "Family words",
      "t": "Family - Flash cards",
      "u": "https://wordwall.net/resource/120504267/english/family",
      "d": "In the picture match, find the people you can name."
    },
    "1-3": {
      "g": "Story listening",
      "t": "Story listening",
      "u": "https://app.wizer.me/learn/H85A1N",
      "d": "Play the story. Listen for who it is about."
    },
    "1-4": {
      "g": "Rhyming",
      "t": "Kindergarten Nursery Rhymes",
      "u": "https://wordwall.net/resource/96311254/ckla-domain-1-kindergarten-nursery-rhymes",
      "d": "Play the song. Listen for cat and hat."
    },
    "1-5": {
      "g": "Classroom language",
      "t": "Greetings and classroom commands",
      "u": "https://wordwall.net/resource/99710413/english/greetings-and-classroom-commands",
      "d": "Open the greetings activity and try the first items."
    },
    "1-6": {
      "g": "Position words",
      "t": "IN ON UNDER - PREPOSITIONS",
      "u": "https://wordwall.net/resource/75282180/ingl%C3%A9s/in-on-under-prepositions",
      "d": "Do the picture match. Find in, on and under."
    },
    "1-7": {
      "g": "Habitat words",
      "t": "Animal homes",
      "u": "https://wordwall.net/resource/14723500/animal-homes",
      "d": "In the first activity, match the ocean and desert pictures."
    },
    "1-8": {
      "g": "Body words",
      "t": "Head Shoulders knees toes",
      "u": "https://wordwall.net/resource/60305392/esl-reader/head-shoulders-knees-toes",
      "d": "Listen again and match three body parts without looking at your earlier answers."
    },
    "1-9": {
      "g": "Action phrases",
      "t": "Find the Summer words",
      "u": "https://wordwall.net/resource/63743656/find-the-summer-words",
      "d": "In part A, match the first three phrases to pictures."
    },
    "1-10": {
      "g": "Sound blending",
      "t": "Blending CVC words",
      "u": "https://wordwall.net/resource/27776611/phonics/blending-cvc-words",
      "d": "Say the sounds, then blend three words."
    },
    "1-11": {
      "g": "Short-word spelling",
      "t": "CVC WORDS - BLENDING",
      "u": "https://wordwall.net/resource/115618714/cvc-words-blending",
      "d": "Look at the pictures and write two short words."
    },
    "1-12": {
      "g": "Letters",
      "t": "Letters(A-Z) match",
      "u": "https://wordwall.net/resource/3036344/lettersa-z-match",
      "d": "Match letters N–Z."
    },
    "1-13": {
      "g": "Letters",
      "t": "Alphabet match",
      "u": "https://wordwall.net/resource/110873327/esl/alphabet-match",
      "d": "Match five different capital letters."
    },
    "1-14": {
      "g": "Alphabet listening",
      "t": "Phonics (Beginning Sounds)",
      "u": "https://wordwall.net/resource/116927872/phonics-beginning-sounds",
      "d": "Play the Day 1 song again. Point to the letters you recognize."
    },
    "1-15": {
      "g": "Body words",
      "t": "Body parts",
      "u": "https://wordwall.net/resource/9429353/body-parts-match-up",
      "d": "Play the audio and match the next three body parts."
    },
    "1-16": {
      "g": "Clothing",
      "t": "Clothes, weather, seasons, activities",
      "u": "https://wordwall.net/resource/14605971/clothes-weather-seasons-activities",
      "d": "Play the clothing audio and tap the matching picture."
    },
    "1-17": {
      "g": "Feelings",
      "t": "Feelings and emotions",
      "u": "https://wordwall.net/resource/21717280/feelings-and-emotions",
      "d": "Play the next two listening questions and choose the feelings."
    },
    "1-18": {
      "g": "Weather",
      "t": "Weather (sunny, rainy, snowy, cloudy)",
      "u": "https://wordwall.net/resource/115542394/weather-sunny-rainy-snowy-cloudy",
      "d": "Find the snowy picture, then match the seasons."
    },
    "1-19": {
      "g": "Food words",
      "t": "Nursery 4 - WC Food",
      "u": "https://wordwall.net/resource/116692665/nursery-4-wc-food",
      "d": "In Pre-Lesson Activity 2, finish matching the foods."
    },
    "1-20": {
      "g": "Food words",
      "t": "I LIKE I DON'T LIKE - FOOD",
      "u": "https://wordwall.net/resource/23643381/i-like-i-dont-like-food",
      "d": "Look at the same pictures. Say \"I like\" and name one food."
    },
    "1-21": {
      "g": "School words",
      "t": "SCHOOL SUPPLIES",
      "u": "https://wordwall.net/resource/67788690/esl/school-supplies-tchr-vivi",
      "d": "Finish the picture match with the smaller classroom items."
    },
    "1-22": {
      "g": "Family words",
      "t": "Family - Flash cards",
      "u": "https://wordwall.net/resource/120504267/english/family",
      "d": "Finish the family picture match."
    },
    "1-23": {
      "g": "Story listening",
      "t": "Story listening",
      "u": "https://app.wizer.me/learn/H85A1N",
      "d": "Play the story again and try the first questions."
    },
    "1-24": {
      "g": "Rhyming",
      "t": "Kindergarten Nursery Rhymes",
      "u": "https://wordwall.net/resource/96311254/ckla-domain-1-kindergarten-nursery-rhymes",
      "d": "Try the rhyme match. Start with cat/hat and fish/dish."
    },
    "1-25": {
      "g": "Classroom language",
      "t": "Greetings and classroom commands",
      "u": "https://wordwall.net/resource/99710413/english/greetings-and-classroom-commands",
      "d": "Try the classroom words in the worksheet."
    },
    "1-26": {
      "g": "Position words",
      "t": "IN ON UNDER - PREPOSITIONS",
      "u": "https://wordwall.net/resource/75282180/ingl%C3%A9s/in-on-under-prepositions",
      "d": "Do the picture match again. Try three new pictures."
    },
    "1-27": {
      "g": "Habitat words",
      "t": "Animal homes",
      "u": "https://wordwall.net/resource/14723500/animal-homes",
      "d": "In the first activity, match the other habitat pictures."
    },
    "1-28": {
      "g": "Body words",
      "t": "Head Shoulders knees toes",
      "u": "https://wordwall.net/resource/60305392/esl-reader/head-shoulders-knees-toes",
      "d": "Play each item once, then replay any word you want to hear again."
    },
    "1-29": {
      "g": "Action phrases",
      "t": "Find the Summer words",
      "u": "https://wordwall.net/resource/63743656/find-the-summer-words",
      "d": "In part A, match three more phrases to pictures."
    },
    "1-30": {
      "g": "Sound blending",
      "t": "Blending CVC words",
      "u": "https://wordwall.net/resource/27776611/phonics/blending-cvc-words",
      "d": "Blend three more words. Say each whole word."
    },
    "1-31": {
      "g": "Short-word spelling",
      "t": "CVC WORDS - BLENDING",
      "u": "https://wordwall.net/resource/115618714/cvc-words-blending",
      "d": "Write two more short words. Say each sound before you type."
    }
  },
  "wolf-cubs-1": {
    "12-23": {
      "g": "Alphabet and words",
      "t": "Beginning Sounds / Alphabet",
      "u": "https://wordwall.net/resource/119113088/beginning-sounds-alphabet",
      "d": "Do the Day 1 picture match after the alphabet song."
    },
    "12-24": {
      "g": "School words",
      "t": "Classroom words",
      "u": "https://wordwall.net/resource/107684185/f21-classroom-words",
      "d": "Match the school words to the pictures."
    },
    "12-25": {
      "g": "Feelings",
      "t": "Emotions (happy, angry, sad, scared, sleepy)",
      "u": "https://wordwall.net/resource/89244335/emotions-happy-angry-sad-scared-sleepy",
      "d": "Match the feelings words and pictures."
    },
    "12-26": {
      "g": "Rhyming",
      "t": "Does it Rhyme with -at? CVC",
      "u": "https://wordwall.net/resource/120333142/does-it-rhyme-with-at-cvc",
      "d": "Match the rhyming words."
    },
    "12-27": {
      "g": "Picture comprehension",
      "t": "School objects",
      "u": "https://wordwall.net/resource/79179335/tt0-school-objects-match-up",
      "d": "Look at the pictures and answer the first four questions."
    },
    "12-28": {
      "g": "Room vocabulary",
      "t": "Furniture and Rooms",
      "u": "https://wordwall.net/resource/111970080/esol-furniture-and-rooms-bedroom-bathroom-living-room",
      "d": "Label the bedroom picture using the word bank."
    },
    "12-29": {
      "g": "Greetings",
      "t": "Hello / Goodbye",
      "u": "https://wordwall.net/resource/118568273/hello-goodbye",
      "d": "Sort the short greetings and goodbyes."
    },
    "12-30": {
      "g": "Animal vocabulary",
      "t": "Animals Habitats",
      "u": "https://wordwall.net/resource/12484708/animals-habitats",
      "d": "Match the animal and home words to pictures."
    },
    "12-31": {
      "g": "Sentence reading",
      "t": "Feelings (How are you? I am...)",
      "u": "https://wordwall.net/resource/36538957/feelings-how-are-you-i-am",
      "d": "Read the first sentences and choose the feelings."
    },
    "1-1": {
      "g": "Action phrases",
      "t": "Chores: jobs at home",
      "u": "https://wordwall.net/resource/113788156/englisch/chores-jobs-at-home",
      "d": "Watch the video and say three action phrases."
    },
    "1-2": {
      "g": "Video comprehension",
      "t": "Zoo animals",
      "u": "https://wordwall.net/resource/112090889/yp-zoo-animals",
      "d": "Watch the video and answer the first quiz questions."
    },
    "1-3": {
      "g": "Days of the week",
      "t": "Days of the week (order)",
      "u": "https://wordwall.net/resource/52512097/days-of-the-week-order",
      "d": "Put the days in order in Activity 1."
    },
    "1-4": {
      "g": "Plural sounds",
      "t": "Plural nouns (s, es, ies)",
      "u": "https://wordwall.net/resource/106376798/airplane-plural-nouns-s-es-ies",
      "d": "In section 4, listen and repeat the plural words."
    },
    "1-5": {
      "g": "Plural endings",
      "t": "Plural nouns + es",
      "u": "https://wordwall.net/resource/19299399/plural-nouns-es",
      "d": "In the first activity, try three regular plurals ending in -s."
    },
    "1-6": {
      "g": "Silent e",
      "t": "Silent e (long a words)",
      "u": "https://wordwall.net/resource/123291845/silent-e-long-a-words",
      "d": "Find five a-e words in the long A sort."
    },
    "1-7": {
      "g": "Long A vowel teams",
      "t": "Short A / Long A / AI & AY",
      "u": "https://wordwall.net/resource/24871237/english/219-sort-19-within-short-a-long-a-long-ai-ay-open",
      "d": "Watch the video. Find an ai word and an ay word."
    },
    "1-8": {
      "g": "Long A spelling",
      "t": "Long a patterns - ai, ay, a_e",
      "u": "https://wordwall.net/resource/110860689/%D8%A5%D9%86%D8%AC%D9%84%D9%8A%D8%B2%D9%8A/copy-1-of-long-a",
      "d": "Choose the spelling for the first three sentences."
    },
    "1-9": {
      "g": "Long A in context",
      "t": "Find long a words",
      "u": "https://wordwall.net/resource/23995923/find-long-a-words",
      "d": "Sort three ai words and three ay words."
    },
    "1-10": {
      "g": "Story comprehension",
      "t": "The Monkey and the Bird's Nest",
      "u": "https://app.wizer.me/learn/APO2PM",
      "d": "Try the first three story matches."
    },
    "1-11": {
      "g": "Short text comprehension",
      "t": "\"The Odd Pet\" by Julia Donaldson",
      "u": "https://app.wizer.me/learn/D571JH",
      "d": "Read the first part about Nelly and try question 1."
    },
    "1-12": {
      "g": "Alphabet and words",
      "t": "Beginning Sounds / Alphabet",
      "u": "https://wordwall.net/resource/119113088/beginning-sounds-alphabet",
      "d": "Redo the Day 1 picture match. Read each word aloud."
    },
    "1-13": {
      "g": "School words",
      "t": "Classroom words",
      "u": "https://wordwall.net/resource/107684185/f21-classroom-words",
      "d": "Choose the names of three school supplies."
    },
    "1-14": {
      "g": "Feelings",
      "t": "Emotions (happy, angry, sad, scared, sleepy)",
      "u": "https://wordwall.net/resource/89244335/emotions-happy-angry-sad-scared-sleepy",
      "d": "Play the listening questions and choose the feelings."
    },
    "1-15": {
      "g": "Rhyming",
      "t": "Does it Rhyme with -at? CVC",
      "u": "https://wordwall.net/resource/120333142/does-it-rhyme-with-at-cvc",
      "d": "Say each rhyme pair aloud. Listen for the ending."
    },
    "1-16": {
      "g": "Picture comprehension",
      "t": "School objects",
      "u": "https://wordwall.net/resource/79179335/tt0-school-objects-match-up",
      "d": "Answer the rest of the picture questions."
    },
    "1-17": {
      "g": "Room vocabulary",
      "t": "Furniture and Rooms",
      "u": "https://wordwall.net/resource/111970080/esol-furniture-and-rooms-bedroom-bathroom-living-room",
      "d": "Label the bathroom picture using the word bank."
    },
    "1-18": {
      "g": "Greetings",
      "t": "Hello / Goodbye",
      "u": "https://wordwall.net/resource/118568273/hello-goodbye",
      "d": "Finish sorting the longer phrases."
    },
    "1-19": {
      "g": "Animal vocabulary",
      "t": "Animals Habitats",
      "u": "https://wordwall.net/resource/12484708/animals-habitats",
      "d": "Sort the pictures into Animals and Homes."
    },
    "1-20": {
      "g": "Sentence reading",
      "t": "Feelings (How are you? I am...)",
      "u": "https://wordwall.net/resource/36538957/feelings-how-are-you-i-am",
      "d": "Try the sentence-matching activity."
    },
    "1-21": {
      "g": "Action phrases",
      "t": "Chores: jobs at home",
      "u": "https://wordwall.net/resource/113788156/englisch/chores-jobs-at-home",
      "d": "Match three action phrases to the pictures."
    },
    "1-22": {
      "g": "Video comprehension",
      "t": "Zoo animals",
      "u": "https://wordwall.net/resource/112090889/yp-zoo-animals",
      "d": "Watch again and finish the quiz."
    },
    "1-23": {
      "g": "Days of the week",
      "t": "Days of the week (order)",
      "u": "https://wordwall.net/resource/52512097/days-of-the-week-order",
      "d": "Start at Monday and check the order again."
    },
    "1-24": {
      "g": "Plural sounds",
      "t": "Plural nouns (s, es, ies)",
      "u": "https://wordwall.net/resource/106376798/airplane-plural-nouns-s-es-ies",
      "d": "Listen again and say the last sound you hear."
    },
    "1-25": {
      "g": "Plural endings",
      "t": "Plural nouns + es",
      "u": "https://wordwall.net/resource/19299399/plural-nouns-es",
      "d": "In the first activity, find glass and bus. Try their -es plurals."
    },
    "1-26": {
      "g": "Silent e",
      "t": "Silent e (long a words)",
      "u": "https://wordwall.net/resource/123291845/silent-e-long-a-words",
      "d": "Read five a-e words. Say the long A sound."
    },
    "1-27": {
      "g": "Long A vowel teams",
      "t": "Short A / Long A / AI & AY",
      "u": "https://wordwall.net/resource/24871237/english/219-sort-19-within-short-a-long-a-long-ai-ay-open",
      "d": "Sort the first six words by ai or ay."
    },
    "1-28": {
      "g": "Long A spelling",
      "t": "Long a patterns - ai, ay, a_e",
      "u": "https://wordwall.net/resource/110860689/%D8%A5%D9%86%D8%AC%D9%84%D9%8A%D8%B2%D9%8A/copy-1-of-long-a",
      "d": "Choose the spelling for the next three sentences."
    },
    "1-29": {
      "g": "Long A in context",
      "t": "Find long a words",
      "u": "https://wordwall.net/resource/23995923/find-long-a-words",
      "d": "Look for ai and ay in the sentences."
    },
    "1-30": {
      "g": "Story comprehension",
      "t": "The Monkey and the Bird's Nest",
      "u": "https://app.wizer.me/learn/APO2PM",
      "d": "Try three more story matches."
    },
    "1-31": {
      "g": "Short text comprehension",
      "t": "\"The Odd Pet\" by Julia Donaldson",
      "u": "https://app.wizer.me/learn/D571JH",
      "d": "Read the text again and try the true-or-false questions."
    }
  },
  "wolf-cubs-2": {
    "12-23": {
      "g": "Sight words",
      "t": "2nd grade sight words",
      "u": "https://wordwall.net/resource/118743953/hadley-2nd-grade-sight-words",
      "d": "Practice five words from the worksheet."
    },
    "12-24": {
      "g": "Compound words",
      "t": "Compound Words",
      "u": "https://wordwall.net/resource/27097934/compound-words-match-up",
      "d": "Match five pairs of smaller words."
    },
    "12-25": {
      "g": "Long A",
      "t": "Long A phoneme - AI / AY / A_E",
      "u": "https://wordwall.net/resource/31914380/english/tricky-spellings-long-a-phoneme-ai-ay-ae",
      "d": "Choose the spelling in the first five questions."
    },
    "12-26": {
      "g": "Long I",
      "t": "Long I (i_e, i, igh, ie, y)",
      "u": "https://wordwall.net/resource/31109825/orton-gillingham/long-i-ie-i-igh-ie-y",
      "d": "Try the sentences with words ending in y."
    },
    "12-27": {
      "g": "PH digraph",
      "t": "ph digraph",
      "u": "https://wordwall.net/resource/30698455/phonics/ph-digraph",
      "d": "Find five ph words in the word hunt."
    },
    "12-28": {
      "g": "R-controlled vowels",
      "t": "R-controlled vowels",
      "u": "https://wordwall.net/resource/39663857/alphabets/g6-estar7-u3-r-controlled-vowels",
      "d": "Choose the spelling in the first few questions."
    },
    "12-29": {
      "g": "R-controlled vowels",
      "t": "R-controlled sort",
      "u": "https://wordwall.net/resource/122232191/ela/r-controlled-sort",
      "d": "Start the sort with ar and or words."
    },
    "12-30": {
      "g": "Plural forms",
      "t": "Match Irregular plurals",
      "u": "https://wordwall.net/resource/5449977/match-irregular-plurals",
      "d": "Match the singular nouns to their plurals."
    },
    "12-31": {
      "g": "Irregular verbs",
      "t": "Irregular verbs - past tense",
      "u": "https://wordwall.net/resource/57722069/irregular-verbs-past-tense",
      "d": "Try the first few items on the worksheet."
    },
    "1-1": {
      "g": "Regular past tense",
      "t": "Regular Past Tense -ed Spelling",
      "u": "https://wordwall.net/resource/120160927/regular-past-tense-ed-spelling-quiz",
      "d": "Find three regular verbs in the grid."
    },
    "1-2": {
      "g": "Homophones",
      "t": "Homophones",
      "u": "https://wordwall.net/resource/84457295/ela/hmh-module-4-week-2-homophones-46",
      "d": "Choose a spelling in the first three sentences."
    },
    "1-3": {
      "g": "Prefixes",
      "t": "Prefixes un-, re-, pre-",
      "u": "https://wordwall.net/resource/107469832/prefixes-un-re-pre-anagram",
      "d": "Match re- and un- to their meanings."
    },
    "1-4": {
      "g": "Suffixes",
      "t": "Suffixes -ment, -ness, and -ful",
      "u": "https://wordwall.net/resource/112133083/suffixes-ment-ness-and-ful",
      "d": "Try the items with -ful and -less."
    },
    "1-5": {
      "g": "Word parts",
      "t": "Prefix - Suffix Game",
      "u": "https://wordwall.net/resource/99806712/prefix-suffix-game",
      "d": "Try the first three suffix questions."
    },
    "1-6": {
      "g": "Word meanings",
      "t": "Counting Money",
      "u": "https://wordwall.net/resource/109829650/counting-money-match-up",
      "d": "Choose the meanings in questions 1–3."
    },
    "1-7": {
      "g": "Story reading",
      "t": "Tarra and Bella",
      "u": "https://app.wizer.me/learn/R0E326",
      "d": "Read the story and try the first questions."
    },
    "1-8": {
      "g": "Short text comprehension",
      "t": "Parts of a story",
      "u": "https://app.wizer.me/learn/4E0142",
      "d": "Read the first part and try the first question."
    },
    "1-9": {
      "g": "Story listening",
      "t": "Library Lion",
      "u": "https://app.wizer.me/learn/2HVI7Y",
      "d": "Watch the story and answer questions 1 and 2."
    },
    "1-10": {
      "g": "Story elements",
      "t": "I Need My Monster",
      "u": "https://app.wizer.me/learn/OUPSXL",
      "d": "Watch and answer the character question."
    },
    "1-11": {
      "g": "Story sequence",
      "t": "The Rough Face Girl Comprehension Check",
      "u": "https://app.wizer.me/learn/EQGYVF",
      "d": "Read or watch the story and find Ali's first stop."
    },
    "1-12": {
      "g": "Sight words",
      "t": "2nd grade sight words",
      "u": "https://wordwall.net/resource/118743953/hadley-2nd-grade-sight-words",
      "d": "Practice five different words."
    },
    "1-13": {
      "g": "Compound words",
      "t": "Compound Words",
      "u": "https://wordwall.net/resource/27097934/compound-words-match-up",
      "d": "Try the compound-word sorting activity."
    },
    "1-14": {
      "g": "Long A",
      "t": "Long A phoneme - AI / AY / A_E",
      "u": "https://wordwall.net/resource/31914380/english/tricky-spellings-long-a-phoneme-ai-ay-ae",
      "d": "Choose the spelling in the next five questions."
    },
    "1-15": {
      "g": "Long I",
      "t": "Long I (i_e, i, igh, ie, y)",
      "u": "https://wordwall.net/resource/31109825/orton-gillingham/long-i-ie-i-igh-ie-y",
      "d": "Try the sentences with igh words."
    },
    "1-16": {
      "g": "PH digraph",
      "t": "ph digraph",
      "u": "https://wordwall.net/resource/30698455/phonics/ph-digraph",
      "d": "Choose the correct ph spellings in the quiz."
    },
    "1-17": {
      "g": "R-controlled vowels",
      "t": "R-controlled vowels",
      "u": "https://wordwall.net/resource/39663857/alphabets/g6-estar7-u3-r-controlled-vowels",
      "d": "Choose the spelling in the next few questions."
    },
    "1-18": {
      "g": "R-controlled vowels",
      "t": "R-controlled sort",
      "u": "https://wordwall.net/resource/122232191/ela/r-controlled-sort",
      "d": "Find three spellings with ear or ore."
    },
    "1-19": {
      "g": "Plural forms",
      "t": "Match Irregular plurals",
      "u": "https://wordwall.net/resource/5449977/match-irregular-plurals",
      "d": "Try three sentences in the fill-in activity."
    },
    "1-20": {
      "g": "Irregular verbs",
      "t": "Irregular verbs - past tense",
      "u": "https://wordwall.net/resource/57722069/irregular-verbs-past-tense",
      "d": "Review your first answers and try two more items."
    },
    "1-21": {
      "g": "Regular past tense",
      "t": "Regular Past Tense -ed Spelling",
      "u": "https://wordwall.net/resource/120160927/regular-past-tense-ed-spelling-quiz",
      "d": "Sort five verbs as regular or irregular."
    },
    "1-22": {
      "g": "Homophones",
      "t": "Homophones",
      "u": "https://wordwall.net/resource/84457295/ela/hmh-module-4-week-2-homophones-46",
      "d": "Choose a spelling in the next three sentences."
    },
    "1-23": {
      "g": "Prefixes",
      "t": "Prefixes un-, re-, pre-",
      "u": "https://wordwall.net/resource/107469832/prefixes-un-re-pre-anagram",
      "d": "Try five matches in the prefix activity."
    },
    "1-24": {
      "g": "Suffixes",
      "t": "Suffixes -ment, -ness, and -ful",
      "u": "https://wordwall.net/resource/112133083/suffixes-ment-ness-and-ful",
      "d": "Try three more suffix questions."
    },
    "1-25": {
      "g": "Word parts",
      "t": "Prefix - Suffix Game",
      "u": "https://wordwall.net/resource/99806712/prefix-suffix-game",
      "d": "Try the next three word-part questions."
    },
    "1-26": {
      "g": "Word meanings",
      "t": "Counting Money",
      "u": "https://wordwall.net/resource/109829650/counting-money-match-up",
      "d": "Try questions 4–6."
    },
    "1-27": {
      "g": "Story reading",
      "t": "Tarra and Bella",
      "u": "https://app.wizer.me/learn/R0E326",
      "d": "Reread and answer the remaining questions."
    },
    "1-28": {
      "g": "Short text comprehension",
      "t": "Parts of a story",
      "u": "https://app.wizer.me/learn/4E0142",
      "d": "Reread and answer the questions about rooms."
    },
    "1-29": {
      "g": "Story listening",
      "t": "Library Lion",
      "u": "https://app.wizer.me/learn/2HVI7Y",
      "d": "Watch again and answer the next two questions."
    },
    "1-30": {
      "g": "Story elements",
      "t": "I Need My Monster",
      "u": "https://app.wizer.me/learn/OUPSXL",
      "d": "Answer the question about where the story happens."
    },
    "1-31": {
      "g": "Story sequence",
      "t": "The Rough Face Girl Comprehension Check",
      "u": "https://app.wizer.me/learn/EQGYVF",
      "d": "Use the story to put the stops in order."
    }
  },
  "wolves": {
    "12-23": {
      "t": "There is/There are",
      "g": "Existence (There is/are)",
      "u": "https://wordwall.net/resource/104156713/ingl%C3%A9s/there-is-there-are-quiz"
    },
    "12-24": {
      "t": "Present Simple he/she/it +s",
      "g": "Super S / Agreement",
      "u": "https://wordwall.net/resource/10976301/present-simple-he-she-it-s"
    },
    "12-25": {
      "t": "Wh-Questions",
      "g": "WH-Questions",
      "u": "https://wordwall.net/resource/61481303/wh-questions-english-grammar-lesson"
    },
    "12-26": {
      "t": "Can/can't quiz",
      "g": "Modal Verbs (Ability)",
      "u": "https://wordwall.net/resource/21919805/can-cant-quiz"
    },
    "12-27": {
      "t": "Irregular verbs Past Simple (part 1)",
      "g": "Irregular Verbs",
      "u": "https://wordwall.net/resource/80052476/irregular-verbs-past-simple-part1"
    },
    "12-28": {
      "t": "Past Simple Regular Verbs",
      "g": "Regular Past (-ed)",
      "u": "https://wordwall.net/resource/115018277/english/ef-beginner-11a-past-simple-regular-verbs"
    },
    "12-29": {
      "t": "Have / Has",
      "g": "Possession & Agreement",
      "u": "https://wordwall.net/resource/117754493/have-has"
    },
    "12-30": {
      "t": "Present Simple: do / does / don't / doesn't",
      "g": "Questions & Auxiliaries",
      "u": "https://wordwall.net/resource/118487725/a1-english-grammar-activity-present-simple-do-does-dont"
    },
    "12-31": {
      "t": "Can, can't - Match up",
      "g": "Modal Verbs (Ability/Negative)",
      "u": "https://wordwall.net/resource/2612853/can-cant"
    },
    "1-1": {
      "t": "Was/Were - Past simple",
      "g": "Simple Past (was/were)",
      "u": "https://wordwall.net/resource/37732171/inglese/was-were-a-past-simple-quiz"
    },
    "1-2": {
      "t": "Regular and Irregular verbs in past",
      "g": "Irregular & Regular Verbs",
      "u": "https://wordwall.net/resource/111193734/a2-u5b-vocabulary-regular-and-irregular-verbs-in-past"
    },
    "1-3": {
      "t": "Present Simple - Quiz",
      "g": "Super S & Present Simple",
      "u": "https://wordwall.net/resource/122924426/present-simple"
    },
    "1-4": {
      "t": "How Many / There is / There are",
      "g": "Existence, Modals & Questions",
      "u": "https://wordwall.net/resource/115123261/kb2-unit-2-back-to-school-how-many-there-is-there-are"
    },
    "1-5": {
      "t": "Past Tense (Regular Verbs)",
      "g": "Regular Past (-ed Pronunciation)",
      "u": "https://wordwall.net/resource/34447675/past-tense-regular-verbs"
    },
    "1-6": {
      "t": "Who, What, Where, When",
      "g": "WH-Questions",
      "u": "https://wordwall.net/resource/114821040/english/who-what-where-when"
    },
    "1-7": {
      "t": "Irregular verbs Past Simple (part 2)",
      "g": "Irregular Verbs",
      "u": "https://wordwall.net/resource/68238703/english/irregular-verbs-past-simple-part2"
    },
    "1-8": {
      "t": "Subject-Verb Agreement - Quiz",
      "g": "Subject-Verb Agreement",
      "u": "https://wordwall.net/resource/6511884/subject-verb-agreement-quiz"
    },
    "1-9": {
      "t": "Past Simple (Affirmative / Negative / Questions)",
      "g": "Simple Past (Affirmative & Negative)",
      "u": "https://wordwall.net/resource/114265421/ingl%C3%A9s/past-simple-affirmative-negative-questions"
    },
    "1-10": {
      "t": "Must, mustn't, have to, don't have to",
      "g": "Modal Verbs (Obligation & Ability)",
      "u": "https://wordwall.net/resource/115854215/english-file-pre-inter-7c-must-mustnt-have-to-dont-have-to"
    },
    "1-11": {
      "t": "Past Simple mixed sentences",
      "g": "Simple Past & Auxiliaries",
      "u": "https://wordwall.net/resource/119929481/past-simple-mixed-sentences"
    },
    "1-12": {
      "t": "3rd Person Present Simple",
      "g": "Subject-Verb Agreement",
      "u": "https://wordwall.net/resource/82137902/3rd-person-present-simple"
    },
    "1-13": {
      "t": "Past simple 10 irregular verbs",
      "g": "Irregular Verbs",
      "u": "https://wordwall.net/resource/117348189/past-simple-10-irregular-verbs-linkt-it-2"
    },
    "1-14": {
      "t": "Word order questions Present Simple",
      "g": "Question Word Order",
      "u": "https://wordwall.net/resource/67024443/english/word-order-questions-present-simple"
    },
    "1-15": {
      "t": "Regular Past Tense - Speaking cards",
      "g": "Regular Past (-ed)",
      "u": "https://wordwall.net/resource/64993419/verb-cards-regular-past-tense"
    },
    "1-16": {
      "t": "Modal Verbs (Must / Should / Have to / May / Might / Can)",
      "g": "Modal Verbs (Advice, Obligation, Possibility)",
      "u": "https://wordwall.net/resource/89404784/modal-verbs-must-should-have-to-may-might-can"
    },
    "1-17": {
      "t": "Simple Past Quiz",
      "g": "Simple Past Mixed",
      "u": "https://wordwall.net/resource/3907074/simple-past-quiz"
    },
    "1-18": {
      "t": "Subject Verb agreement review",
      "g": "Subject-Verb Agreement",
      "u": "https://wordwall.net/resource/30533575/subject-verb-agreement-review"
    },
    "1-19": {
      "t": "Ask a Question - WHO WHAT WHERE WHEN WHY",
      "g": "Question Words",
      "u": "https://wordwall.net/resource/10398016/speech-language/ask-a-question-who-what-where-when-why"
    },
    "1-20": {
      "t": "Past Simple - Grammar Review",
      "g": "Regular Past (-ed Pronunciation)",
      "u": "https://wordwall.net/resource/28867846/teens-past-simple-grammar-review"
    },
    "1-21": {
      "t": "Irregular Past Simple Whack",
      "g": "Irregular Verbs",
      "u": "https://wordwall.net/resource/24327806/a2-irregular-past-simple-whack"
    },
    "1-22": {
      "t": "Should, must, have to",
      "g": "Modal Verbs Mixed",
      "u": "https://wordwall.net/resource/101251998/should-must-have-to"
    },
    "1-23": {
      "t": "Past Simple (regular verbs) - spelling rules",
      "g": "Simple Past Regular Verbs",
      "u": "https://wordwall.net/resource/113425615/past-simple-regular-verbs-spelling-rules"
    },
    "1-24": {
      "t": "Countable/uncountable (How much/How many?)",
      "g": "WH-Questions & Nouns",
      "u": "https://wordwall.net/resource/100040956/english/speakout-a2-revision-unit-2-food-countable"
    },
    "1-25": {
      "t": "Past tense irregular verbs - Maze chase",
      "g": "Irregular Verbs",
      "u": "https://wordwall.net/resource/99775313/esl/past-tense-irregular-verbs"
    },
    "1-26": {
      "t": "Subject-Verb Agreement Challenge",
      "g": "Subject-Verb Agreement (Mixed Tenses)",
      "u": "https://wordwall.net/resource/98152851/subject-verb-agreement-challenge"
    },
    "1-27": {
      "t": "Past Simple Quiz",
      "g": "Past Simple (Positive/Negative/Questions)",
      "u": "https://wordwall.net/resource/96840690/past-simple-quiz-a2-kids"
    },
    "1-28": {
      "t": "Regular Past Tense - Negative",
      "g": "Past Simple Spelling & Rules",
      "u": "https://wordwall.net/resource/69760371/ingilizce/6-7-regular-past-tense-negative"
    },
    "1-29": {
      "t": "Past Simple regular and irregular",
      "g": "Past Simple Regular & Irregular + Song",
      "u": "https://wordwall.net/resource/101675972/past-simple-regular-and-irregular"
    },
    "1-30": {
      "t": "Review Past Simple (Regular / Irregular / -ed Pronunciation)",
      "g": "Past Simple Regular & Irregular + Video Quiz",
      "u": "https://wordwall.net/resource/20524939/review-past-simple-regular-irregular-verbs-pronunciation-ed-id"
    },
    "1-31": {
      "t": "Vocabulary and Grammar review",
      "g": "Past Simple & Past Continuous Review",
      "u": "https://wordwall.net/resource/91962569/english-quiz-vocabulary-and-grammar-review"
    }
  },
  "advanced": {
    "12-23": {
      "t": "WAS / WERE - SIMPLE PAST",
      "g": "Simple Past (was/were)",
      "u": "https://wordwall.net/resource/117969074/was-were-quiz-simple-past"
    },
    "12-24": {
      "t": "IN ON AT",
      "g": "Time Expressions",
      "u": "https://wordwall.net/resource/10493081/inglese/in-on-at"
    },
    "12-25": {
      "t": "Zero and first conditional II",
      "g": "Conditionals (Zero & 1st)",
      "u": "https://wordwall.net/resource/24372758/zero-and-first-conditional-ii"
    },
    "12-26": {
      "t": "More School? Persuasive Writing Practice",
      "g": "6-Step Argument (Persuasion)",
      "u": "https://app.wizer.me/learn/E1H373"
    },
    "12-27": {
      "t": "Past Simple (Affirmative / Negative / Questions)",
      "g": "Simple Past (Regular & Negative)",
      "u": "https://wordwall.net/resource/114265421/ingl%C3%A9s/past-simple-affirmative-negative-questions"
    },
    "12-28": {
      "t": "Zero and First Conditional Quiz",
      "g": "Conditionals (Zero & 1st Quiz)",
      "u": "https://wordwall.net/pl/resource/89561831/angielski/zero-and-first-conditional-quiz"
    },
    "12-29": {
      "t": "Past Simple regular/irregular verbs",
      "g": "Simple Past (Regular & Irregular)",
      "u": "https://wordwall.net/resource/83095217/past-simple-regular-irregular-verbs"
    },
    "12-30": {
      "t": "Prepositions of time - IN, ON, AT",
      "g": "Time Expressions",
      "u": "https://wordwall.net/pt/resource/9375172/prepositions-of-time-in-on-at-new"
    },
    "12-31": {
      "t": "Fact or Opinion?",
      "g": "6-Step Argument (Claim & Evidence)",
      "u": "https://wordwall.net/resource/35898145/ingilizce/fact-or-opinion-5th-gr"
    },
    "1-1": {
      "t": "Review Past Simple (Regular / Irregular Verbs)",
      "g": "Simple Past & Auxiliaries",
      "u": "https://wordwall.net/resource/20524939/review-past-simple-regular-irregular-verbs-pronunciation-ed-id"
    },
    "1-2": {
      "t": "First conditional",
      "g": "Conditionals (1st Conditional)",
      "u": "https://wordwall.net/resource/29076756/first-conditional-quiz"
    },
    "1-3": {
      "t": "Irregular verbs Past Simple (part 1)",
      "g": "Irregular Verbs (Older Kids)",
      "u": "https://wordwall.net/resource/80052476/irregular-verbs-past-simple-part1"
    },
    "1-4": {
      "t": "Past Continuous - Was/Were",
      "g": "Time Expressions & Past Progressive",
      "u": "https://wordwall.net/resource/123266579/past-continuous-was-were-quiz"
    },
    "1-5": {
      "t": "Pros and cons of using mobile phones",
      "g": "6-Step Argument (Claims & Counterargument)",
      "u": "https://app.wizer.me/learn/WUIQOS"
    },
    "1-6": {
      "t": "Simple Past (Regular Verbs) - affirmative and negative",
      "g": "Simple Past (Regular Verbs)",
      "u": "https://wordwall.net/pl/resource/68866286/simple-past-regular-verbs-affirmative-and-negative"
    },
    "1-7": {
      "t": "Present Perfect (since/for)",
      "g": "Time Expressions (for & since)",
      "u": "https://wordwall.net/resource/75173907/present-perfect-since-for"
    },
    "1-8": {
      "t": "Second Conditional",
      "g": "Conditionals (Modals & 2nd Conditional)",
      "u": "https://wordwall.net/resource/68462398/english-file-pre-inter-9a-second-conditional"
    },
    "1-9": {
      "t": "PAST SIMPLE regular/irregular",
      "g": "Simple Past (Regular & Irregular)",
      "u": "https://wordwall.net/resource/104403174/past-simple-regular-irregular"
    },
    "1-10": {
      "t": "Past simple & Past continuous (While - When)",
      "g": "Time Expressions (when / while)",
      "u": "https://wordwall.net/resource/121904826/past-simple-past-continuous-while-when"
    },
    "1-11": {
      "t": "First conditional (B1)",
      "g": "Conditionals (1st Conditional)",
      "u": "https://wordwall.net/resource/67620592/esl/first-conditional-nef-int-b1"
    },
    "1-12": {
      "t": "Debate: Should Instagram Get Rid of Likes?",
      "g": "6-Step Argument (Debate)",
      "u": "https://app.wizer.me/learn/4RB9ZK"
    },
    "1-13": {
      "t": "Irregular verbs intermediate",
      "g": "Irregular Verbs (Older Kids)",
      "u": "https://wordwall.net/resource/96973556/irregular-verbs-intermediate"
    },
    "1-14": {
      "t": "Past simple vs Present Perfect",
      "g": "Time Expressions & Present Perfect",
      "u": "https://wordwall.net/resource/87470025/acpb-b06-past-simple-vs-present-perfect"
    },
    "1-15": {
      "t": "Zero, first, second and incorrect conditionals",
      "g": "Conditionals (0, 1st & 2nd)",
      "u": "https://wordwall.net/resource/117355285/zero-first-second-and-incorrect-conditionals"
    },
    "1-16": {
      "t": "Past Simple Past Continuous",
      "g": "Simple Past & Progressive",
      "u": "https://wordwall.net/resource/111968612/past-simple-past-continuous"
    },
    "1-17": {
      "t": "Opinion Writing Prompt",
      "g": "6-Step Argument (Opinion Essays)",
      "u": "https://app.wizer.me/learn/THBDGO"
    },
    "1-18": {
      "t": "Second conditional (Unjumble)",
      "g": "Conditionals (2nd Conditional)",
      "u": "https://wordwall.net/resource/32578098/second-conditional"
    },
    "1-19": {
      "t": "Present Perfect: ever, never, already, yet, just, still, since, for",
      "g": "Time Expressions",
      "u": "https://wordwall.net/resource/117327043/present-perfect-ever-never-already-yet-just-still-since-for"
    },
    "1-20": {
      "t": "Irregular Verbs Challenge",
      "g": "Irregular Verbs (Older Kids)",
      "u": "https://wordwall.net/resource/121833225/irregular-verbs-challenge"
    },
    "1-21": {
      "t": "Despite/in spite of/although/even though",
      "g": "6-Step Argument (Contrast Connectors)",
      "u": "https://wordwall.net/resource/52558785/despite-in-spite-of-although-even-though"
    },
    "1-22": {
      "t": "First vs. Second Conditional",
      "g": "Conditionals (1st & 2nd)",
      "u": "https://wordwall.net/resource/117455171/island-rule-discovery-first-vs-second-conditional"
    },
    "1-23": {
      "t": "Present Perfect and Past Simple Time markers",
      "g": "Time Expressions",
      "u": "https://wordwall.net/pl/resource/94748850/present-perfect-and-past-simple-time-markers"
    },
    "1-24": {
      "t": "R.A.C.E. Pre-Assessment",
      "g": "6-Step Argument (Essay & Linking)",
      "u": "https://app.wizer.me/learn/1Q5120"
    },
    "1-25": {
      "t": "Irregular verbs (forgive-lie)",
      "g": "Irregular Verbs (Older Kids)",
      "u": "https://wordwall.net/resource/117672200/irregular-verbs-p3-forgive-lie-quiz"
    },
    "1-26": {
      "t": "Zero and First Conditional Review",
      "g": "Conditionals (Zero & 1st Review)",
      "u": "https://wordwall.net/resource/17598549/zero-and-first-conditional-review"
    },
    "1-27": {
      "t": "Present Perfect vs Past Simple time expressions",
      "g": "Time Expressions (Drag & Drop)",
      "u": "https://wordwall.net/pl/resource/85414959/angielski/present-perfect-vs-past-simple-time-expressions"
    },
    "1-28": {
      "t": "CONNECTORS",
      "g": "6-Step Argument (Connectors)",
      "u": "https://wordwall.net/resource/113938820/connectors"
    },
    "1-29": {
      "t": "Conditional 0 1 2",
      "g": "Conditionals (Mixed)",
      "u": "https://wordwall.net/resource/116634965/conditional-0-1-2"
    },
    "1-30": {
      "t": "Present Perfect Simple/Continuous",
      "g": "Time Expressions (Simple & Continuous)",
      "u": "https://wordwall.net/resource/118725699/acpb-i03-present-perfect-simple-continuous-discussion"
    },
    "1-31": {
      "t": "Reading Comprehension (6th grade)",
      "g": "Comprehensive Past & Reading Review",
      "u": "https://app.wizer.me/learn/RI6LJ0"
    }
  }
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
 "Think 3":"https://youtube.com/playlist?list=PL2y4YLn5dvpif1RJEYvFb4srSlrvnKTFi&si=SYtgRSzPYanXSk6T",
 "The Alphabet Hip-Hop":"https://youtu.be/JhVAHfKm9Fw?si=WQZX55XF2csa_88F",
 "Phonics Song (Gracie's Corner)":"https://youtu.be/ptk68qC1woI?si=ViER_QvyZ0_t9mcO",
 "If You're Happy and You Know It":"https://www.youtube.com/watch?v=bKYCQkFDYjs&list=RDbKYCQkFDYjs&start_radio=1",
 "Apples and Bananas Song":"https://youtu.be/9yt2Dki5aVk?si=eWRcH9b5p7rDi8"
};

var level=null,S={days:{},bhc:0,name:"",teacher:""};
function clampBhc(v){var n=Number(v);return Number.isFinite(n)&&n>=0?Math.min(10,Math.floor(n)):0}
function skey(){return "vb2026-"+level}
function load(){
  var raw=null;
  try{raw=localStorage.getItem(skey())}catch(e){}
  var o=null;try{o=raw?JSON.parse(raw):null}catch(e){}
  S=(o&&typeof o==="object")?o:{};
  if(!S.days||typeof S.days!=="object")S.days={};
  S.bhc=clampBhc(S.bhc);
  S.name=S.name||"";S.teacher=S.teacher||"";
}
function rawSave(){try{localStorage.setItem(skey(),JSON.stringify(S))}catch(e){}}
function save(){rawSave();schedulePush()}
function rec(key){return S.days[key]||(S.days[key]={acts:[],sig:"",note:"",emo:["",""]})}
function isDayDone(r){return !!(r&&Array.isArray(r.acts)&&r.acts.indexOf(30)>-1)}
function extraIndexes(r,list){
  var out=[];
  (r&&Array.isArray(r.acts)?r.acts:[]).forEach(function(i){
    if(Number.isInteger(i)&&i>=0&&i<list.length&&i!==30&&out.indexOf(i)<0&&out.length<2)out.push(i);
  });
  return out;
}
function doneCount(){return DAYS.filter(function(x){return isDayDone(S.days[x.key])}).length}
function localSummary(){
  var activities=0,signed=0,run=0,best=0,streakBonus=0;
  DAYS.forEach(function(x){
    var r=S.days[x.key];
    if(isDayDone(r)){
      activities+=3+extraIndexes(r,LEVELS[level].lists[x.cat]).length;
      if(r.sig)signed++;
      run++;best=Math.max(best,run);
    }else{streakBonus+=Math.floor(run/5)*5;run=0}
  });
  streakBonus+=Math.floor(run/5)*5;
  var bhc=clampBhc(S.bhc),bhcBonus=bhc>=10?5:0;
  var bonus=S.online&&S.sum&&Number.isFinite(Number(S.sum.bonus))?Number(S.sum.bonus):0;
  return {days:doneCount(),activities:activities,signed:signed,streakBonus:streakBonus,
    bhc:bhc,bhcBonus:bhcBonus,
    auto:activities+streakBonus+bhcBonus,bonus:bonus,total:activities+streakBonus+bhcBonus+bonus,best:best};
}


/* Online saving: paste the Apps Script web app URL between the quotes to turn it on. */
var API="https://script.google.com/macros/s/AKfycbxnYrsVtSBSjNuvDNly17By3vFfzGrB1HH6jpFcwr6jaeEnNIgRx3pnn_okaASxGHPZ/exec";
var pushT=null,busy=false,again=false;
function post(obj){return fetch(API,{method:"POST",body:JSON.stringify(obj)}).then(function(r){return r.json()}).then(function(j){if(!j.ok)throw new Error(j.error||"Erro");return j})}
function setMsg(t,bad){var m=$("#onMsg");if(m){m.textContent=t;m.style.color=bad?"var(--mind)":""}}
function renderPts(){
  var el=$("#pts");if(!el||!level)return;
  var s=localSummary();
  el.textContent=s.total;
  $("#ptsNote").textContent="Obrigatória: 3 pts · Extras: até 2 pts (1 pt cada). Atividades "+s.activities+
    " · Sequência "+s.streakBonus+" · BHC "+s.bhcBonus+" ("+s.bhc+"/10) · Teacher "+s.bonus+" · Assinaturas "+s.signed+" (0 pts).";
}

function applySummary(s){S.sum=s;renderPts();if(level)$("#sumtxt").value=summary()}
function schedulePush(){if(!API||!S.online)return;clearTimeout(pushT);pushT=setTimeout(push,1500)}
function push(){
  var o=S.online;
  if(!API||!o)return;
  if(busy){again=true;return}
  busy=true;
  post({action:"save",level:level,name:o.name,pin:o.pin,session:o.session,teacher:o.teacher,state:{days:S.days,bhc:clampBhc(S.bhc)},answers:answersList()})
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
    S.bhc=Math.max(clampBhc(S.bhc),clampBhc(j.state&&j.state.bhc));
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
    var svBhc=clampBhc(j.state&&j.state.bhc);
    S.days=S.dirty?mergeDays(sv,S.days):mergeDays(S.days,sv);
    S.bhc=S.dirty?Math.max(clampBhc(S.bhc),svBhc):svBhc;
    applySummary(j.summary);rawSave();refresh();push();
  }).catch(function(){setMsg("Sem conexão com o servidor. Seu progresso está salvo neste aparelho.",true)});
}
function pad(n){return n<10?"0"+n:""+n}
function todayKey(){var t=new Date();var y=t.getFullYear(),m=t.getMonth()+1,d=t.getDate();if((y===2026&&m===12)||(y===2027&&m===1))return m+"-"+d;return ""}

function renderLanding(){
  $("#levels").innerHTML=Object.keys(LEVELS).map(function(id){var L=LEVELS[id],title=id==="wolves"?"Wolves 2 & 3":L.name;
    return '<a class="level" href="#'+id+'"><b>'+esc(title)+'</b><span>'+esc(L.blurb)+'</span><span class="go">Abrir calendário</span></a>'}).join("");
}
function renderTabs(){
  $("#tabs").innerHTML=Object.keys(LEVELS).map(function(id){var L=LEVELS[id];
    return '<a class="tab" href="#'+id+'"'+(id===level?' aria-current="page"':'')+'>'+esc(L.name)+(L.age?' · '+esc(L.age):'')+'</a>'}).join("");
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
    var r=S.days[key]||{},done=isDayDone(r);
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
function platformOf(wz){return wz&&wz.u&&wz.u.indexOf("wordwall.net")>-1?"Wordwall":(wz&&wz.u&&(wz.u.indexOf("youtu.be")>-1||wz.u.indexOf("youtube.com")>-1)?"YouTube":"Wizer.me")}
function renderMaterials(){
  var t=$("#matTitle"),l=$("#matList");if(!t||!l)return;
  if(level==="cubbies"){
    t.textContent="Como funciona o Cubbies";
    l.innerHTML="<li>1 história do Mabi Tales a cada 2 dias (o mesmo vídeo fica por 2 dias seguidos para evitar excesso de tela);</li><li>Não precisa de caderno nem lição escrita — tudo é oral, lúdico e em família;</li><li>Escolha até 2 brincadeiras extras por dia + o 5-Finger Breathing Brain Break.</li>";
  }else{
    t.textContent="Lista de materiais";
    var scriptName=(level==="wolf-cubs-0")?"O script do 5-Finger Breathing (MindUP Brain Break).":"O script do Brain Heart Coherence.";
    l.innerHTML="<li>Calendário da Vacation Bridge;</li><li>Um caderno para anotar;</li><li>"+scriptName+"</li>";
  }
}
function renderBhc(){
  var box=$("#bhcBoxes"),badge=$("#bhcBadge"),title=$("#bhcTitle"),guide=$("#bhcGuide");
  if(!box||!badge)return;
  var isFive=(level==="cubbies"||level==="wolf-cubs-0");
  if(title&&guide){
    if(isFive){
      title.textContent="5-Finger Breathing (MindUP Brain Break)";
      guide.innerHTML='<div class="five-finger"><p class="five-finger-note">Slowly trace the outside of your hand with your index finger: <strong>breathe in</strong> as you trace up a finger, and <strong>breathe out</strong> as you trace down.</p><svg class="five-finger-svg" viewBox="0 0 320 220" role="img" aria-label="5-Finger Breathing hand tracing diagram: trace up to breathe in, trace down to breathe out"><path d="M92 195 L82 142 C74 128 54 114 58 100 C62 88 76 94 92 114 L96 62 C96 48 114 48 114 62 L118 106 L124 42 C125 28 143 28 144 42 L148 104 L158 46 C160 32 178 34 176 48 L172 108 L188 64 C193 52 210 58 205 70 L186 128 C184 156 172 180 162 195 Z" fill="color-mix(in srgb, var(--success) 16%, var(--surface))" stroke="var(--success)" stroke-width="3" stroke-linejoin="round"/><circle cx="72" cy="152" r="5" fill="var(--brand)"/><text x="20" y="156" font-size="11" font-weight="700" fill="var(--brand)">Start here</text><text x="195" y="34" font-size="11" font-weight="700" fill="var(--success)">↑ Breathe in</text><text x="195" y="50" font-size="11" font-weight="700" fill="var(--muted)">↓ Breathe out</text><path d="M84 100 L90 70 M117 65 L120 40 M148 65 L152 40 M178 76 L184 58" stroke="var(--success)" stroke-width="2" stroke-dasharray="3 3" fill="none"/></svg></div>';
    }else{
      title.textContent="Brain Heart Coherence";
      guide.innerHTML='<ol><li>Get comfortable and close your eyes.</li><li>Take a deep breath in… out…</li><li>Now focus on your heart area. Think of the word “HAPPY”. Let yourself FEEL happy.</li><li>With your super powers, send happiness to your friends… Family… Brasília… Brasil…</li><li>Now gently go back to your happy heart.</li><li>Take a deep breath in… out…</li><li>Put a smile on your heart and a smile on your face.</li><li>When you are ready, open your eyes!</li></ol>';
    }
  }
  var count=clampBhc(S.bhc),done=count>=10;
  badge.textContent=done?"🏁 +5 pts conquistados!":count+"/10 · +5 pts na 🏁";
  badge.classList.toggle("done",done);
  var h="";
  for(var i=0;i<10;i++){
    var ck=i<count;
    h+='<label class="bhc-box"><input type="checkbox" data-bhc="'+i+'"'+(ck?' checked':'')+' aria-label="'+(isFive?'5-Finger Breathing ':'Brain Heart Coherence ')+(i+1)+' de 10"><span>'+(ck?'✓':(i+1))+'</span></label>';
  }
  h+='<span class="bhc-goal'+(done?' done':'')+'" title="Meta: 10 vezes = +5 pts" aria-hidden="true">🏁</span>';
  box.innerHTML=h;
  box.querySelectorAll("input[data-bhc]").forEach(function(cb){
    cb.addEventListener("change",function(){
      var idx=+cb.getAttribute("data-bhc");
      S.bhc=(idx<clampBhc(S.bhc))?idx:idx+1;
      save();refresh();
    });
  });
}
function monthName(m){return m===12?"Dec":"Jan"}
function summary(){
  var L=LEVELS[level],lines=[],points=localSummary();
  lines.push("Vacation Bridge · "+L.name+(L.age?" "+L.age:""));
  lines.push("Name: "+(S.name||"—")+"   Teacher: "+(S.teacher||"—")+(S.session?"   Session: "+S.session:""));
  lines.push("Dias concluídos: "+points.days+" de "+DAYS.length);
  lines.push("Pontos: "+points.total+" (Atividades "+points.activities+" · Sequência "+points.streakBonus+" · BHC "+points.bhcBonus+" ["+points.bhc+"/10] · Teacher "+points.bonus+")");
  DAYS.forEach(function(x){
    var r=S.days[x.key];if(!r)return;
    var list=L.lists[x.cat],extras=extraIndexes(r,list),done=isDayDone(r),wz=WIZER_BY_LEVEL[level][x.key];
    if(!done&&!extras.length&&!r.sig&&!r.note&&!(r.emo||[]).some(Boolean)&&!Object.keys(r.ans||{}).length)return;
    lines.push("");
    lines.push(monthName(x.m)+" "+x.d+" · "+CAT[x.cat]+(r.sig?" · Assinado: "+r.sig+" (0 pts)":" · Sem assinatura"));
    var plat=platformOf(wz);
    if(done){
      lines.push("  • [Obrigatória · 3 pts] "+plat+" ("+wz.g+": "+wz.t+")");
      if(wz.d)lines.push("      → "+wz.d);
    }else lines.push("  • "+plat+" pendente; extras ainda não pontuam.");
    extras.sort(function(a,b){return a-b}).forEach(function(i){
      var it=list[i],t=typeof it==="string"?it:it.t,an=ansOf(r,i,t);
      lines.push("  - ["+(done?"Extra · 1 pt":"Extra pendente · 0 pts")+"] "+t);
      if(an)lines.push("      → "+an);
    });
    if(r.note)lines.push("  Notas: "+r.note);
  });
  return lines.join("\n");
}

function refresh(){renderCal();renderStreak();renderMaterials();renderBhc();renderPts();$("#sumtxt").value=summary();renderLegacyCubs()}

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
  if(needsIn(t))return '<div class="ans"><textarea class="ansIn" maxlength="300" rows="2" aria-label="Sua resposta" placeholder="Digite aqui / Type here"></textarea>'+(API?'<div class="ai-row"><button type="button" class="btn ai-btn">Pedir feedback da IA ✨</button></div><div class="ai-box" hidden></div>':"")+'</div>';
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
  var day=DAYS.find(function(x){return x.key===key});if(!day)return;
  var L=LEVELS[level],list=L.lists[day.cat],r=rec(key),wz=WIZER_BY_LEVEL[level][key];
  if(!Array.isArray(r.acts))r.acts=[];
  var dt=new Date(day.m===12?2026:2027,day.m-1,day.d);
  var label=dt.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"});
  var dlg=$("#dlg");dlg.className=day.cat;
  var items=list.map(function(it,i){
    var t=typeof it==="string"?it:it.t;
    return '<div class="item extra-item" data-i="'+i+'"><label><input type="checkbox" data-i="'+i+'"'+(r.acts.indexOf(i)>-1?' checked':'')+'><span>'+esc(t)+'</span></label>'+linkHtml(t)+inputsHtml(t)+'</div>';
  }).join("");
  var plat=platformOf(wz);
  var wzCoach=(API&&plat==="Wizer.me")?('<div class="ai-coach"><p class="ai-coach-title">AI Writing Coach ✨ (opcional)</p>'+
    '<textarea id="wzAiIn" maxlength="1500" rows="2" placeholder="Cole aqui o que você escreveu no Wizer.me para receber feedback da IA..."></textarea>'+
    '<div class="ai-row" style="margin-top:0"><button type="button" class="btn ai-btn" id="wzAiBtn">Pedir feedback da IA ✨</button></div>'+
    '<div class="ai-box" id="wzAiBox" hidden></div></div>'):"";
  var mandatory='<section class="item wizer-card" aria-labelledby="wizerTitle">'+
    '<h3 id="wizerTitle">Atividade obrigatória · 3 pts</h3><p class="wizer-topic"><strong>'+esc(wz.g)+'</strong> — '+esc(wz.t)+'</p>'+
    (wz.d?'<p class="wizer-direction">'+esc(wz.d)+'</p>':'')+
    '<a class="btn wizer-link" href="'+esc(wz.u)+'" target="_blank" rel="noopener noreferrer">Abrir atividade no '+plat+'</a>'+
    '<label><input type="checkbox" id="wizer_check_30" data-i="30"'+(isDayDone(r)?' checked':'')+'><span>Concluí a atividade no '+plat+'</span></label>'+
    (wz&&wz.p?'<div class="phonics-box"><strong>Phonics Game do dia (opcional · sem tela) 🔤</strong><p>'+esc(wz.p)+'</p></div>':'')+'<p class="note">Ao desmarcar, os extras também serão desmarcados. Respostas, notas e assinatura continuam salvas.</p>'+wzCoach+'</section>';
  dlg.innerHTML='<div class="dh"><span class="ic">'+ico(day.cat)+'</span><div><h2 id="dTitle">'+esc(label)+'</h2><p>'+CAT[day.cat]+'</p></div><button type="button" class="x" id="dClose" aria-label="Fechar">&times;</button></div>'+
    '<div class="db">'+mandatory+'<h3 class="extras-title">Atividades extras · até 2 (1 pt cada)</h3><p class="hint" id="dHint" role="status"></p>'+items+
    '<label class="f">Notes (opcional)<textarea id="dNote" placeholder="Write here / Escreva aqui"></textarea></label>'+
    '<label class="f">Assinatura do responsável (0 pts)<input type="text" id="dSig" autocomplete="off" placeholder="Nome do responsável"></label>'+
    '<div class="row" style="margin-top:0"><button type="button" class="btn" id="dDone">Pronto</button></div></div>';
  $("#dNote").value=r.note||"";$("#dSig").value=r.sig||"";
  dlg.querySelectorAll(".emoIn").forEach(function(inp){inp.value=(r.emo&&r.emo[+inp.getAttribute("data-e")])||""});
  dlg.querySelectorAll(".ansIn").forEach(function(ta){var i=ta.closest(".item").getAttribute("data-i");ta.value=(r.ans&&r.ans[i])||""});
  function sync(){
    var done=isDayDone(r),n=extraIndexes(r,list).length;
    dlg.querySelectorAll(".extra-item").forEach(function(it){
      var cb=it.querySelector('input[type="checkbox"]'),off=!done||(!cb.checked&&n>=2);
      cb.disabled=off;it.classList.toggle("dis",off);
      it.querySelectorAll("textarea,.emoIn,.ai-btn").forEach(function(x){x.disabled=off});
      it.querySelectorAll(".rl a").forEach(function(a){
        if(off){a.setAttribute("aria-disabled","true");a.setAttribute("tabindex","-1")}
        else{a.removeAttribute("aria-disabled");a.removeAttribute("tabindex")}
      });
    });
    $("#dHint").textContent=!done?"Conclua e marque a atividade obrigatória ("+plat+") para desbloquear os extras. Extras antigos permanecem salvos, mas só pontuam depois da obrigatória.":
      (n===0?"Escolha até 2 extras, em qualquer ordem.":n===1?"1 de 2 extras escolhido. Você pode marcar mais 1.":"2 de 2 extras escolhidos. Muito bem!");
  }
  dlg.querySelectorAll('input[type="checkbox"]').forEach(function(cb){
    cb.addEventListener("change",function(){
      var i=+cb.getAttribute("data-i");
      if(i===30){
        r.acts=cb.checked?[30].concat(extraIndexes(r,list)):[];
        if(!cb.checked)dlg.querySelectorAll('.extra-item input[type="checkbox"]').forEach(function(x){x.checked=false});
      }else{
        var selected=extraIndexes(r,list),p=selected.indexOf(i);
        if(cb.checked&&isDayDone(r)&&p<0&&selected.length<2)selected.push(i);
        else if(!cb.checked&&p>-1)selected.splice(p,1);
        cb.checked=selected.indexOf(i)>-1;
        r.acts=(isDayDone(r)?[30]:[]).concat(selected);
      }
      save();sync();refresh();
    });
  });
  dlg.querySelectorAll(".extra-item .rl a").forEach(function(a){a.addEventListener("click",function(e){if(a.getAttribute("aria-disabled")==="true")e.preventDefault()})});
  function autoTick(el){
    if(!isDayDone(r)||el.disabled||!el.value.trim())return;
    var cb=el.closest(".item").querySelector('input[type="checkbox"]'),selected=extraIndexes(r,list);
    if(!cb.checked&&selected.length<2){cb.checked=true;selected.push(+cb.getAttribute("data-i"));r.acts=[30].concat(selected);sync()}
  }
  dlg.querySelectorAll(".emoIn").forEach(function(inp){
    inp.addEventListener("input",function(){
      if(inp.disabled||!isDayDone(r))return;
      r.emo=r.emo||["",""];r.emo[+inp.getAttribute("data-e")]=inp.value;autoTick(inp);save();refresh();
    });
  });
  dlg.querySelectorAll(".ansIn").forEach(function(ta){
    ta.addEventListener("input",function(){
      if(ta.disabled||!isDayDone(r))return;
      var i=ta.closest(".item").getAttribute("data-i");r.ans=r.ans||{};r.ans[i]=ta.value;autoTick(ta);save();refresh();
    });
  });
  $("#dNote").addEventListener("input",function(){r.note=this.value;save();refresh()});
  $("#dSig").addEventListener("input",function(){r.sig=this.value.trim();save();refresh()});
  $("#dClose").addEventListener("click",function(){dlg.close()});
  $("#dDone").addEventListener("click",function(){dlg.close()});
  function askAi(btn,box,promptText,textVal){
    var txt=(textVal||"").trim();
    if(txt.length<3){box.hidden=false;box.classList.add("err");box.textContent="Escreva pelo menos uma frase antes de pedir o feedback.";return}
    var old=btn.textContent;btn.disabled=true;btn.textContent="Analisando…";
    box.hidden=false;box.classList.remove("err");box.textContent="Lendo seu texto e preparando dicas…";
    post({action:"ai_feedback",level:level,prompt:promptText,text:txt})
      .then(function(j){box.classList.remove("err");box.textContent=j.feedback||"Sem resposta."})
      .catch(function(e){box.classList.add("err");box.textContent=e.message||"Erro ao pedir feedback."})
      .then(function(){btn.disabled=false;btn.textContent=old});
  }
  var wzBtn=$("#wzAiBtn");
  if(wzBtn){wzBtn.addEventListener("click",function(){askAi(wzBtn,$("#wzAiBox"),wz.g+" — "+wz.t,$("#wzAiIn").value)})}
  dlg.querySelectorAll(".extra-item .ai-btn").forEach(function(btn){
    btn.addEventListener("click",function(){
      var item=btn.closest(".extra-item"),i=+item.getAttribute("data-i"),it=list[i],q=typeof it==="string"?it:it.t;
      askAi(btn,item.querySelector(".ai-box"),q,item.querySelector(".ansIn").value);
    });
  });
  sync();
  if(!dlg.open){try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}}
}

$("#dlg").addEventListener("click",function(e){if(e.target===this)this.close()});

/* The old shared Cubs key is read-only; recovery always needs a chosen new track. */
function legacyCubs(){
  try{
    var data=JSON.parse(localStorage.getItem("vb2026-wolf-cubs"));
    return data&&typeof data==="object"&&data.days&&typeof data.days==="object"?data:null;
  }catch(e){return null}
}
function recoveredCubsLevel(){
  var found=null;
  ["wolf-cubs-0","wolf-cubs-1","wolf-cubs-2"].some(function(id){
    try{var data=JSON.parse(localStorage.getItem("vb2026-"+id));if(data&&data.legacySource==="wolf-cubs"){found=id;return true}}catch(e){}
    return false;
  });
  return found;
}
function canRecoverCubs(){return level&&level.indexOf("wolf-cubs-")===0&&!S.name&&!S.teacher&&!S.session&&!S.online&&!Object.keys(S.days).length}
function renderLegacyCubs(){
  var data=legacyCubs(),box=$("#legacyProgress"),button=$("#importLegacyBtn");
  box.hidden=!data||!!(level&&level.indexOf("wolf-cubs-")!==0);button.hidden=true;
  if(box.hidden)return;
  var previous=recoveredCubsLevel();
  if(previous){$("#legacyMessage").textContent="O progresso anterior foi recuperado em "+LEVELS[previous].name+". O registro original continua preservado neste aparelho.";return}
  if(!level){$("#legacyMessage").textContent="Wolf Cubs agora tem três trilhas. Escolha o nível do aluno para recuperar o progresso anterior. O registro original continua salvo neste aparelho.";return}
  if(!canRecoverCubs()){$("#legacyMessage").textContent="Este nível já tem dados. O progresso antigo de Wolf Cubs permanece preservado neste aparelho, sem substituir o que você já salvou aqui.";return}
  $("#legacyMessage").textContent="Se o progresso antigo de Wolf Cubs pertence a este aluno, você pode recuperá-lo em "+LEVELS[level].name+". Os novos Wizer.me precisam ser concluídos para os dias e extras pontuarem. Confira o nível antes de continuar.";
  button.hidden=false;
}
$("#importLegacyBtn").addEventListener("click",function(){
  var data=legacyCubs();if(!data||!canRecoverCubs()||recoveredCubsLevel()){renderLegacyCubs();return}
  S={days:JSON.parse(JSON.stringify(data.days)),bhc:0,name:typeof data.name==="string"?data.name:"",teacher:typeof data.teacher==="string"?data.teacher:"",
    session:typeof data.session==="string"?data.session:"",legacySource:"wolf-cubs"};
  rawSave();$("#fName").value=S.name;$("#fTeacher").value=S.teacher;$("#fSess").value=S.session;$("#fPin").value="";
  refresh();setMsg("Progresso anterior recuperado neste nível. Confira seus dados e entre novamente para salvar online.");
});

function route(){
  var h=location.hash.slice(1);
  level=LEVELS[h]?h:null;
  var app=$("#app"),landing=$("#landing"),tabs=$("#tabs");
  if(!level){
    landing.hidden=false;app.hidden=true;app.style.display="none";tabs.hidden=true;var hb=$("#homeBtn");if(hb)hb.hidden=true;
    $("#sub").textContent="Atividades de férias em inglês, de 23 de dezembro a 31 de janeiro.";
    renderLanding();renderLegacyCubs();return;
  }
  load();
  landing.hidden=true;app.hidden=false;app.style.display="flex";tabs.hidden=false;var hb=$("#homeBtn");if(hb)hb.hidden=false;
  $("#sub").textContent=LEVELS[level].name+(LEVELS[level].age?" · "+LEVELS[level].age:"")+" · December 23 – January 31";
  renderTabs();renderLegend();renderRes();
  $("#fName").value=S.name;$("#fTeacher").value=S.teacher;
  if(S.online&&(!S.online.session||!S.online.teacher))S.online=null;
  $("#online").hidden=!API;$("#fPin").value=S.online?S.online.pin:"";$("#fSess").value=S.online?S.online.session:(S.session||"");
  refresh();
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
  S={days:{},bhc:0,name:"",teacher:""};save();
  $("#fName").value="";$("#fTeacher").value="";refresh();flash("Progresso apagado neste aparelho.");
});
$("#goBtn").addEventListener("click",enter);
$("#fSess").addEventListener("change",function(){S.session=this.value;rawSave()});
$("#fPin").addEventListener("input",function(){this.value=this.value.replace(/\D/g,"").slice(0,4)});
window.addEventListener("hashchange",route);
route();
})();