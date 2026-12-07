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
 "wolf-cubs-0":{name:"Wolf Cubs 0",age:"Age 5",blurb:"Letras, vocabulário e escuta com atividades curtinhas do Wizer.me.",res:cubsExtras.res,lists:cubsExtras.lists},
 "wolf-cubs-1":{name:"Wolf Cubs 1",age:"Age 6",blurb:"Leitura inicial, sons, rimas e frases curtas com Wizer.me.",res:cubsExtras.res,lists:cubsExtras.lists},
 "wolf-cubs-2":{name:"Wolf Cubs 2",age:"Ages 7–8",blurb:"Ortografia, prefixos/sufixos e histórias curtas com Wizer.me.",res:cubsExtras.res,lists:cubsExtras.lists},
 wolves:LEVELS.wolves,advanced:LEVELS.advanced
};

/* Daily worksheets supplied in the author's guide and linked Cubs source docs. */
var WIZER_BY_LEVEL={
  "wolf-cubs-0": {
    "12-23": {
      "t": "Match uppercase and lowercase letters",
      "g": "Letters",
      "u": "https://app.wizer.me/category/ela/AZD1YY-uppercase-and-lowercase-matching",
      "d": "Match letters A–M."
    },
    "12-24": {
      "t": "Alphabet match",
      "g": "Letters",
      "u": "https://app.wizer.me/category/ela/VMPGJ1-uppercase-and-lowercase-matching",
      "d": "Find and match five capital letters."
    },
    "12-25": {
      "t": "Alphabet song and picture words",
      "g": "Alphabet listening",
      "u": "https://app.wizer.me/category/ela/OGTLPW-week-2-aprende-en-casa-ciclo-1",
      "d": "Play the Day 1 alphabet song. Sing along."
    },
    "12-26": {
      "t": "Body parts",
      "g": "Body words",
      "u": "https://app.wizer.me/category/biology/LSWARF-match-the-body-parts",
      "d": "Play the audio and match the first three body parts."
    },
    "12-27": {
      "t": "Clothes and weather",
      "g": "Clothing",
      "u": "https://app.wizer.me/category/english/46PTBB-final-worksheet",
      "d": "Sort the clothes for hot or cold days."
    },
    "12-28": {
      "t": "Listen for feelings",
      "g": "Feelings",
      "u": "https://app.wizer.me/category/english/JNM83O-wizer-11-feelings-1st-grade",
      "d": "Play the first two listening questions and choose the feelings."
    },
    "12-29": {
      "t": "Weather pictures",
      "g": "Weather",
      "u": "https://app.wizer.me/category/worksheet/K3P3OS-weather-seasons-and-clothes",
      "d": "Find the sunny and rainy pictures."
    },
    "12-30": {
      "t": "Lunch pictures",
      "g": "Food words",
      "u": "https://app.wizer.me/category/worksheet/4K0ISP-cefr-year-1-unit-4-lunchtime",
      "d": "In Pre-Lesson Activity 2, match the first three foods."
    },
    "12-31": {
      "t": "Food words",
      "g": "Food words",
      "u": "https://app.wizer.me/category/english/XZQ9AL-i-like...-i-don-t-like...",
      "d": "Look at the first food pictures. Say the food names."
    },
    "1-1": {
      "t": "School supplies",
      "g": "School words",
      "u": "https://app.wizer.me/category/english/10I98O-grammar-worksheet---school-supplies",
      "d": "Do the picture match. Find the book, desk and chair."
    },
    "1-2": {
      "t": "Family words",
      "g": "Family words",
      "u": "https://app.wizer.me/category/english/7X53NS-english-short-quiz-family-members",
      "d": "In the picture match, find the people you can name."
    },
    "1-3": {
      "t": "Story listening",
      "g": "Story listening",
      "u": "https://app.wizer.me/category/english/NZIC0G-listen-to-the-story-and-answer-the-questions.",
      "d": "Play the story. Listen for who it is about."
    },
    "1-4": {
      "t": "Rhyming pairs",
      "g": "Rhyming",
      "u": "https://app.wizer.me/category/worksheet/0ZZBDI-where-are-they",
      "d": "Play the song. Listen for cat and hat."
    },
    "1-5": {
      "t": "Greetings and classroom words",
      "g": "Classroom language",
      "u": "https://app.wizer.me/category/english/CZGW0D-greetings-and-classroom-commands",
      "d": "Open the greetings activity and try the first items."
    },
    "1-6": {
      "t": "Where is the cat?",
      "g": "Position words",
      "u": "https://app.wizer.me/worksheets/023IC4-prepositions-of-place",
      "d": "Do the picture match. Find in, on and under."
    },
    "1-7": {
      "t": "Animal homes",
      "g": "Habitat words",
      "u": "https://app.wizer.me/worksheets/RDPK7S-habitats",
      "d": "In the first activity, match the ocean and desert pictures."
    },
    "1-8": {
      "t": "Body-part review",
      "g": "Body words",
      "u": "https://app.wizer.me/category/biology/LSWARF-match-the-body-parts",
      "d": "Listen again and match three body parts without looking at your earlier answers."
    },
    "1-9": {
      "t": "Beach pictures",
      "g": "Action phrases",
      "u": "https://app.wizer.me/category/english/8M15OC-english-exercises-unit-9",
      "d": "In part A, match the first three phrases to pictures."
    },
    "1-10": {
      "t": "Listen and blend CVC words",
      "g": "Sound blending",
      "u": "https://app.wizer.me/category/worksheet/CM6UFI-cvc-blending-short-vowel-review",
      "d": "Say the sounds, then blend three words."
    },
    "1-11": {
      "t": "Write CVC words",
      "g": "Short-word spelling",
      "u": "https://app.wizer.me/category/worksheet/XAJF2V-write-cvc-words",
      "d": "Look at the pictures and write two short words."
    },
    "1-12": {
      "t": "Match uppercase and lowercase letters",
      "g": "Letters",
      "u": "https://app.wizer.me/category/ela/AZD1YY-uppercase-and-lowercase-matching",
      "d": "Match letters N–Z."
    },
    "1-13": {
      "t": "Alphabet match",
      "g": "Letters",
      "u": "https://app.wizer.me/category/ela/VMPGJ1-uppercase-and-lowercase-matching",
      "d": "Match five different capital letters."
    },
    "1-14": {
      "t": "Alphabet song and picture words",
      "g": "Alphabet listening",
      "u": "https://app.wizer.me/category/ela/OGTLPW-week-2-aprende-en-casa-ciclo-1",
      "d": "Play the Day 1 song again. Point to the letters you recognize."
    },
    "1-15": {
      "t": "Body parts",
      "g": "Body words",
      "u": "https://app.wizer.me/category/biology/LSWARF-match-the-body-parts",
      "d": "Play the audio and match the next three body parts."
    },
    "1-16": {
      "t": "Clothes and weather",
      "g": "Clothing",
      "u": "https://app.wizer.me/category/english/46PTBB-final-worksheet",
      "d": "Play the clothing audio and tap the matching picture."
    },
    "1-17": {
      "t": "Listen for feelings",
      "g": "Feelings",
      "u": "https://app.wizer.me/category/english/JNM83O-wizer-11-feelings-1st-grade",
      "d": "Play the next two listening questions and choose the feelings."
    },
    "1-18": {
      "t": "Weather pictures",
      "g": "Weather",
      "u": "https://app.wizer.me/category/worksheet/K3P3OS-weather-seasons-and-clothes",
      "d": "Find the snowy picture, then match the seasons."
    },
    "1-19": {
      "t": "Lunch pictures",
      "g": "Food words",
      "u": "https://app.wizer.me/category/worksheet/4K0ISP-cefr-year-1-unit-4-lunchtime",
      "d": "In Pre-Lesson Activity 2, finish matching the foods."
    },
    "1-20": {
      "t": "Food words",
      "g": "Food words",
      "u": "https://app.wizer.me/category/english/XZQ9AL-i-like...-i-don-t-like...",
      "d": "Look at the same pictures. Say “I like” and name one food."
    },
    "1-21": {
      "t": "School supplies",
      "g": "School words",
      "u": "https://app.wizer.me/category/english/10I98O-grammar-worksheet---school-supplies",
      "d": "Finish the picture match with the smaller classroom items."
    },
    "1-22": {
      "t": "Family words",
      "g": "Family words",
      "u": "https://app.wizer.me/category/english/7X53NS-english-short-quiz-family-members",
      "d": "Finish the family picture match."
    },
    "1-23": {
      "t": "Story listening",
      "g": "Story listening",
      "u": "https://app.wizer.me/category/english/NZIC0G-listen-to-the-story-and-answer-the-questions.",
      "d": "Play the story again and try the first questions."
    },
    "1-24": {
      "t": "Rhyming pairs",
      "g": "Rhyming",
      "u": "https://app.wizer.me/category/worksheet/0ZZBDI-where-are-they",
      "d": "Try the rhyme match. Start with cat/hat and fish/dish."
    },
    "1-25": {
      "t": "Greetings and classroom words",
      "g": "Classroom language",
      "u": "https://app.wizer.me/category/english/CZGW0D-greetings-and-classroom-commands",
      "d": "Try the classroom words in the worksheet."
    },
    "1-26": {
      "t": "Where is the cat?",
      "g": "Position words",
      "u": "https://app.wizer.me/worksheets/023IC4-prepositions-of-place",
      "d": "Do the picture match again. Try three new pictures."
    },
    "1-27": {
      "t": "Animal homes",
      "g": "Habitat words",
      "u": "https://app.wizer.me/worksheets/RDPK7S-habitats",
      "d": "In the first activity, match the other habitat pictures."
    },
    "1-28": {
      "t": "Body-part review",
      "g": "Body words",
      "u": "https://app.wizer.me/category/biology/LSWARF-match-the-body-parts",
      "d": "Play each item once, then replay any word you want to hear again."
    },
    "1-29": {
      "t": "Beach pictures",
      "g": "Action phrases",
      "u": "https://app.wizer.me/category/english/8M15OC-english-exercises-unit-9",
      "d": "In part A, match three more phrases to pictures."
    },
    "1-30": {
      "t": "Listen and blend CVC words",
      "g": "Sound blending",
      "u": "https://app.wizer.me/category/worksheet/CM6UFI-cvc-blending-short-vowel-review",
      "d": "Blend three more words. Say each whole word."
    },
    "1-31": {
      "t": "Write CVC words",
      "g": "Short-word spelling",
      "u": "https://app.wizer.me/category/worksheet/XAJF2V-write-cvc-words",
      "d": "Write two more short words. Say each sound before you type."
    }
  },
  "wolf-cubs-1": {
    "12-23": {
      "t": "Alphabet and picture words",
      "g": "Alphabet and words",
      "u": "https://app.wizer.me/category/ela/OGTLPW-week-2-aprende-en-casa-ciclo-1",
      "d": "Do the Day 1 picture match after the alphabet song."
    },
    "12-24": {
      "t": "Read school words",
      "g": "School words",
      "u": "https://app.wizer.me/category/english/10I98O-grammar-worksheet---school-supplies",
      "d": "Match the school words to the pictures."
    },
    "12-25": {
      "t": "Feelings vocabulary",
      "g": "Feelings",
      "u": "https://app.wizer.me/category/english/JNM83O-wizer-11-feelings-1st-grade",
      "d": "Match the feelings words and pictures."
    },
    "12-26": {
      "t": "Rhyme review",
      "g": "Rhyming",
      "u": "https://app.wizer.me/category/worksheet/0ZZBDI-where-are-they",
      "d": "Match the rhyming words."
    },
    "12-27": {
      "t": "School objects",
      "g": "Picture comprehension",
      "u": "https://app.wizer.me/category/english/PKUNNE-school-objects",
      "d": "Look at the pictures and answer the first four questions."
    },
    "12-28": {
      "t": "Rooms and objects",
      "g": "Room vocabulary",
      "u": "https://app.wizer.me/category/english/27QX01-2b-home-sweet-home-house-vocabulary",
      "d": "Label the bedroom picture using the word bank."
    },
    "12-29": {
      "t": "Hello and goodbye",
      "g": "Greetings",
      "u": "https://app.wizer.me/category/english/78FR1M-hello-and-goodbye",
      "d": "Sort the short greetings and goodbyes."
    },
    "12-30": {
      "t": "Animals and homes",
      "g": "Animal vocabulary",
      "u": "https://app.wizer.me/category/english/PJTA30-weekend-task-grade2-q2-week16",
      "d": "Match the animal and home words to pictures."
    },
    "12-31": {
      "t": "Feelings in sentences",
      "g": "Sentence reading",
      "u": "https://app.wizer.me/category/english/41XAG5-feelings",
      "d": "Read the first sentences and choose the feelings."
    },
    "1-1": {
      "t": "Jobs at home",
      "g": "Action phrases",
      "u": "https://app.wizer.me/worksheets/BUFT7D-vocabulary-housework-household-chores",
      "d": "Watch the video and say three action phrases."
    },
    "1-2": {
      "t": "At the zoo",
      "g": "Video comprehension",
      "u": "https://app.wizer.me/worksheets/PQPMLZ-peppa-pig-at-the-zoo--class-4",
      "d": "Watch the video and answer the first quiz questions."
    },
    "1-3": {
      "t": "Days of the week",
      "g": "Days of the week",
      "u": "https://app.wizer.me/category/worksheet/JX7VN4-cefr-year-2-unit-5-freetime-1",
      "d": "Put the days in order in Activity 1."
    },
    "1-4": {
      "t": "Listen for plural endings",
      "g": "Plural sounds",
      "u": "https://app.wizer.me/category/english/FA1DJS-student-s-book-u2---where-are-my-keys",
      "d": "In section 4, listen and repeat the plural words."
    },
    "1-5": {
      "t": "Plural endings",
      "g": "Plural endings",
      "u": "https://app.wizer.me/category/worksheet/GY7HTS-english-plural-forms",
      "d": "In the first activity, try three regular plurals ending in -s."
    },
    "1-6": {
      "t": "Silent-e words",
      "g": "Silent e",
      "u": "https://app.wizer.me/category/ela/F56Y25-word-sort-for-long-a-a-e-ai-ay",
      "d": "Find five a-e words in the long A sort."
    },
    "1-7": {
      "t": "Long A with ai and ay",
      "g": "Long A vowel teams",
      "u": "https://app.wizer.me/category/ela/WB2HH1-phonics-ai-ay-ai-ay-say-the-long-a-sound",
      "d": "Watch the video. Find an ai word and an ay word."
    },
    "1-8": {
      "t": "Choose a long A word",
      "g": "Long A spelling",
      "u": "https://app.wizer.me/category/ela/0XW3DZ-long-a-ai-ay",
      "d": "Choose the spelling for the first three sentences."
    },
    "1-9": {
      "t": "Find long A in sentences",
      "g": "Long A in context",
      "u": "https://app.wizer.me/category/ela/ZVBHIJ-long-vowel-a-sound--ay-and--ai",
      "d": "Sort three ai words and three ay words."
    },
    "1-10": {
      "t": "The Monkey and the Bird’s Nest",
      "g": "Story comprehension",
      "u": "https://app.wizer.me/category/worksheet/GEHM8J-reading-u6",
      "d": "Try the first three story matches."
    },
    "1-11": {
      "t": "Read about Nelly",
      "g": "Short text comprehension",
      "u": "https://app.wizer.me/category/english/F6YCGE-elementary-exercise-2",
      "d": "Read the first part about Nelly and try question 1."
    },
    "1-12": {
      "t": "Alphabet and picture words",
      "g": "Alphabet and words",
      "u": "https://app.wizer.me/category/ela/OGTLPW-week-2-aprende-en-casa-ciclo-1",
      "d": "Redo the Day 1 picture match. Read each word aloud."
    },
    "1-13": {
      "t": "Read school words",
      "g": "School words",
      "u": "https://app.wizer.me/category/english/10I98O-grammar-worksheet---school-supplies",
      "d": "Choose the names of three school supplies."
    },
    "1-14": {
      "t": "Feelings vocabulary",
      "g": "Feelings",
      "u": "https://app.wizer.me/category/english/JNM83O-wizer-11-feelings-1st-grade",
      "d": "Play the listening questions and choose the feelings."
    },
    "1-15": {
      "t": "Rhyme review",
      "g": "Rhyming",
      "u": "https://app.wizer.me/category/worksheet/0ZZBDI-where-are-they",
      "d": "Say each rhyme pair aloud. Listen for the ending."
    },
    "1-16": {
      "t": "School objects",
      "g": "Picture comprehension",
      "u": "https://app.wizer.me/category/english/PKUNNE-school-objects",
      "d": "Answer the rest of the picture questions."
    },
    "1-17": {
      "t": "Rooms and objects",
      "g": "Room vocabulary",
      "u": "https://app.wizer.me/category/english/27QX01-2b-home-sweet-home-house-vocabulary",
      "d": "Label the bathroom picture using the word bank."
    },
    "1-18": {
      "t": "Hello and goodbye",
      "g": "Greetings",
      "u": "https://app.wizer.me/category/english/78FR1M-hello-and-goodbye",
      "d": "Finish sorting the longer phrases."
    },
    "1-19": {
      "t": "Animals and homes",
      "g": "Animal vocabulary",
      "u": "https://app.wizer.me/category/english/PJTA30-weekend-task-grade2-q2-week16",
      "d": "Sort the pictures into Animals and Homes."
    },
    "1-20": {
      "t": "Feelings in sentences",
      "g": "Sentence reading",
      "u": "https://app.wizer.me/category/english/41XAG5-feelings",
      "d": "Try the sentence-matching activity."
    },
    "1-21": {
      "t": "Jobs at home",
      "g": "Action phrases",
      "u": "https://app.wizer.me/worksheets/BUFT7D-vocabulary-housework-household-chores",
      "d": "Match three action phrases to the pictures."
    },
    "1-22": {
      "t": "At the zoo",
      "g": "Video comprehension",
      "u": "https://app.wizer.me/worksheets/PQPMLZ-peppa-pig-at-the-zoo--class-4",
      "d": "Watch again and finish the quiz."
    },
    "1-23": {
      "t": "Days of the week",
      "g": "Days of the week",
      "u": "https://app.wizer.me/category/worksheet/JX7VN4-cefr-year-2-unit-5-freetime-1",
      "d": "Start at Monday and check the order again."
    },
    "1-24": {
      "t": "Listen for plural endings",
      "g": "Plural sounds",
      "u": "https://app.wizer.me/category/english/FA1DJS-student-s-book-u2---where-are-my-keys",
      "d": "Listen again and say the last sound you hear."
    },
    "1-25": {
      "t": "Plural endings",
      "g": "Plural endings",
      "u": "https://app.wizer.me/category/worksheet/GY7HTS-english-plural-forms",
      "d": "In the first activity, find glass and bus. Try their -es plurals."
    },
    "1-26": {
      "t": "Silent-e words",
      "g": "Silent e",
      "u": "https://app.wizer.me/category/ela/F56Y25-word-sort-for-long-a-a-e-ai-ay",
      "d": "Read five a-e words. Say the long A sound."
    },
    "1-27": {
      "t": "Long A with ai and ay",
      "g": "Long A vowel teams",
      "u": "https://app.wizer.me/category/ela/WB2HH1-phonics-ai-ay-ai-ay-say-the-long-a-sound",
      "d": "Sort the first six words by ai or ay."
    },
    "1-28": {
      "t": "Choose a long A word",
      "g": "Long A spelling",
      "u": "https://app.wizer.me/category/ela/0XW3DZ-long-a-ai-ay",
      "d": "Choose the spelling for the next three sentences."
    },
    "1-29": {
      "t": "Find long A in sentences",
      "g": "Long A in context",
      "u": "https://app.wizer.me/category/ela/ZVBHIJ-long-vowel-a-sound--ay-and--ai",
      "d": "Look for ai and ay in the sentences."
    },
    "1-30": {
      "t": "The Monkey and the Bird’s Nest",
      "g": "Story comprehension",
      "u": "https://app.wizer.me/category/worksheet/GEHM8J-reading-u6",
      "d": "Try three more story matches."
    },
    "1-31": {
      "t": "Read about Nelly",
      "g": "Short text comprehension",
      "u": "https://app.wizer.me/category/english/F6YCGE-elementary-exercise-2",
      "d": "Read the text again and try the true-or-false questions."
    }
  },
  "wolf-cubs-2": {
    "12-23": {
      "t": "Sight words",
      "g": "Sight words",
      "u": "https://app.wizer.me/category/worksheet/158CJQ-sight-words---wc2",
      "d": "Practice five words from the worksheet."
    },
    "12-24": {
      "t": "Compound words",
      "g": "Compound words",
      "u": "https://app.wizer.me/category/worksheet/D7DQXF-3.2-compound-words",
      "d": "Match five pairs of smaller words."
    },
    "12-25": {
      "t": "Long A spelling",
      "g": "Long A",
      "u": "https://app.wizer.me/category/ela/S0OD1F-spelling-option-with-ai-ay-and-a-e",
      "d": "Choose the spelling in the first five questions."
    },
    "12-26": {
      "t": "Long I spelling",
      "g": "Long I",
      "u": "https://app.wizer.me/category/ela/04E1WB-long-i-i-ie-y-igh",
      "d": "Try the sentences with words ending in y."
    },
    "12-27": {
      "t": "The ph sound",
      "g": "PH digraph",
      "u": "https://app.wizer.me/category/english/XC9ECJ-ph-ph-phonics",
      "d": "Find five ph words in the word hunt."
    },
    "12-28": {
      "t": "R-controlled vowels",
      "g": "R-controlled vowels",
      "u": "https://app.wizer.me/category/ela/IHER79-spelling-week-6-r-controlled-vowels",
      "d": "Choose the spelling in the first few questions."
    },
    "12-29": {
      "t": "Sort r-controlled spellings",
      "g": "R-controlled vowels",
      "u": "https://app.wizer.me/category/worksheet/OIEZB7-u-1-w-4-orange-spelling",
      "d": "Start the sort with ar and or words."
    },
    "12-30": {
      "t": "Irregular plurals",
      "g": "Plural forms",
      "u": "https://app.wizer.me/worksheets/SSL12V-regular-and-irregular-plural-nouns",
      "d": "Match the singular nouns to their plurals."
    },
    "12-31": {
      "t": "Irregular verb review",
      "g": "Irregular verbs",
      "u": "https://app.wizer.me/category/worksheet/UFR5X0-irregular-verb",
      "d": "Try the first few items on the worksheet."
    },
    "1-1": {
      "t": "Regular -ed verbs",
      "g": "Regular past tense",
      "u": "https://app.wizer.me/category/worksheet/0CPW13-what-did-you-do-last-weekend",
      "d": "Find three regular verbs in the grid."
    },
    "1-2": {
      "t": "Homophones",
      "g": "Homophones",
      "u": "https://app.wizer.me/category/ela/NBY4FT-homophones-using-context-to-determine-word-spelling",
      "d": "Choose a spelling in the first three sentences."
    },
    "1-3": {
      "t": "Prefixes",
      "g": "Prefixes",
      "u": "https://app.wizer.me/category/ela/QKDOIP-practice-with-dis--un--re--mis--and-pre--prefixes",
      "d": "Match re- and un- to their meanings."
    },
    "1-4": {
      "t": "Suffixes",
      "g": "Suffixes",
      "u": "https://app.wizer.me/category/ela/IU8CB8-new-suffixes--ful--less--ment--ness--ish--en--able",
      "d": "Try the items with -ful and -less."
    },
    "1-5": {
      "t": "Word parts review",
      "g": "Word parts",
      "u": "https://app.wizer.me/category/ela/WBR29S-2--affixes-prefixes-and-suffixes",
      "d": "Try the first three suffix questions."
    },
    "1-6": {
      "t": "Money vocabulary",
      "g": "Word meanings",
      "u": "https://app.wizer.me/category/ela/HTPG4Q-6.4-money-madness-vocabulary",
      "d": "Choose the meanings in questions 1–3."
    },
    "1-7": {
      "t": "Tarra and Bella",
      "g": "Story reading",
      "u": "https://app.wizer.me/worksheets/21IQLN-week-2-day-2-reading-comprehension",
      "d": "Read the story and try the first questions."
    },
    "1-8": {
      "t": "My House",
      "g": "Short text comprehension",
      "u": "https://app.wizer.me/category/english/1SWZ36-reading-comprehension-my-house",
      "d": "Read the first part and try the first question."
    },
    "1-9": {
      "t": "Library Lion",
      "g": "Story listening",
      "u": "https://app.wizer.me/category/ela/EDU5P2-library-lion-reading-comprehension-quiz",
      "d": "Watch the story and answer questions 1 and 2."
    },
    "1-10": {
      "t": "I Need My Monster",
      "g": "Story elements",
      "u": "https://app.wizer.me/category/worksheet/IJ62EH-language-arts---------mr.-herrera",
      "d": "Watch and answer the character question."
    },
    "1-11": {
      "t": "Ali and the Magic Carpet",
      "g": "Story sequence",
      "u": "https://app.wizer.me/worksheets/4QP15X-activity-2-w4-u5-seasons-and-weather",
      "d": "Read or watch the story and find Ali’s first stop."
    },
    "1-12": {
      "t": "Sight words",
      "g": "Sight words",
      "u": "https://app.wizer.me/category/worksheet/158CJQ-sight-words---wc2",
      "d": "Practice five different words."
    },
    "1-13": {
      "t": "Compound words",
      "g": "Compound words",
      "u": "https://app.wizer.me/category/worksheet/D7DQXF-3.2-compound-words",
      "d": "Try the compound-word sorting activity."
    },
    "1-14": {
      "t": "Long A spelling",
      "g": "Long A",
      "u": "https://app.wizer.me/category/ela/S0OD1F-spelling-option-with-ai-ay-and-a-e",
      "d": "Choose the spelling in the next five questions."
    },
    "1-15": {
      "t": "Long I spelling",
      "g": "Long I",
      "u": "https://app.wizer.me/category/ela/04E1WB-long-i-i-ie-y-igh",
      "d": "Try the sentences with igh words."
    },
    "1-16": {
      "t": "The ph sound",
      "g": "PH digraph",
      "u": "https://app.wizer.me/category/english/XC9ECJ-ph-ph-phonics",
      "d": "Choose the correct ph spellings in the quiz."
    },
    "1-17": {
      "t": "R-controlled vowels",
      "g": "R-controlled vowels",
      "u": "https://app.wizer.me/category/ela/IHER79-spelling-week-6-r-controlled-vowels",
      "d": "Choose the spelling in the next few questions."
    },
    "1-18": {
      "t": "Sort r-controlled spellings",
      "g": "R-controlled vowels",
      "u": "https://app.wizer.me/category/worksheet/OIEZB7-u-1-w-4-orange-spelling",
      "d": "Find three spellings with ear or ore."
    },
    "1-19": {
      "t": "Irregular plurals",
      "g": "Plural forms",
      "u": "https://app.wizer.me/worksheets/SSL12V-regular-and-irregular-plural-nouns",
      "d": "Try three sentences in the fill-in activity."
    },
    "1-20": {
      "t": "Irregular verb review",
      "g": "Irregular verbs",
      "u": "https://app.wizer.me/category/worksheet/UFR5X0-irregular-verb",
      "d": "Review your first answers and try two more items."
    },
    "1-21": {
      "t": "Regular -ed verbs",
      "g": "Regular past tense",
      "u": "https://app.wizer.me/category/worksheet/0CPW13-what-did-you-do-last-weekend",
      "d": "Sort five verbs as regular or irregular."
    },
    "1-22": {
      "t": "Homophones",
      "g": "Homophones",
      "u": "https://app.wizer.me/category/ela/NBY4FT-homophones-using-context-to-determine-word-spelling",
      "d": "Choose a spelling in the next three sentences."
    },
    "1-23": {
      "t": "Prefixes",
      "g": "Prefixes",
      "u": "https://app.wizer.me/category/ela/QKDOIP-practice-with-dis--un--re--mis--and-pre--prefixes",
      "d": "Try five matches in the prefix activity."
    },
    "1-24": {
      "t": "Suffixes",
      "g": "Suffixes",
      "u": "https://app.wizer.me/category/ela/IU8CB8-new-suffixes--ful--less--ment--ness--ish--en--able",
      "d": "Try three more suffix questions."
    },
    "1-25": {
      "t": "Word parts review",
      "g": "Word parts",
      "u": "https://app.wizer.me/category/ela/WBR29S-2--affixes-prefixes-and-suffixes",
      "d": "Try the next three word-part questions."
    },
    "1-26": {
      "t": "Money vocabulary",
      "g": "Word meanings",
      "u": "https://app.wizer.me/category/ela/HTPG4Q-6.4-money-madness-vocabulary",
      "d": "Try questions 4–6."
    },
    "1-27": {
      "t": "Tarra and Bella",
      "g": "Story reading",
      "u": "https://app.wizer.me/worksheets/21IQLN-week-2-day-2-reading-comprehension",
      "d": "Reread and answer the remaining questions."
    },
    "1-28": {
      "t": "My House",
      "g": "Short text comprehension",
      "u": "https://app.wizer.me/category/english/1SWZ36-reading-comprehension-my-house",
      "d": "Reread and answer the questions about rooms."
    },
    "1-29": {
      "t": "Library Lion",
      "g": "Story listening",
      "u": "https://app.wizer.me/category/ela/EDU5P2-library-lion-reading-comprehension-quiz",
      "d": "Watch again and answer the next two questions."
    },
    "1-30": {
      "t": "I Need My Monster",
      "g": "Story elements",
      "u": "https://app.wizer.me/category/worksheet/IJ62EH-language-arts---------mr.-herrera",
      "d": "Answer the question about where the story happens."
    },
    "1-31": {
      "t": "Ali and the Magic Carpet",
      "g": "Story sequence",
      "u": "https://app.wizer.me/worksheets/4QP15X-activity-2-w4-u5-seasons-and-weather",
      "d": "Use the story to put the stops in order."
    }
  },
  "wolves": {
    "12-23": {
      "t": "There is/there are — Grade 3 English",
      "g": "Existence (There is/are)",
      "u": "https://app.wizer.me/category/english/YR4UVS-there-is-there-are"
    },
    "12-24": {
      "t": "Subject-Verb agreement",
      "g": "Super S / Agreement",
      "u": "https://app.wizer.me/preview-legacy/U4CI8X"
    },
    "12-25": {
      "t": "\"Wh\" Questions",
      "g": "WH-Questions",
      "u": "https://app.wizer.me/preview-legacy/NN0EXD"
    },
    "12-26": {
      "t": "Modal Verb Can — Grade 4 English",
      "g": "Modal Verbs (Ability)",
      "u": "https://app.wizer.me/worksheets/VP9XO0-modal-verb-can"
    },
    "12-27": {
      "t": "Irregular Verbs — Grade 2 English",
      "g": "Irregular Verbs",
      "u": "https://app.wizer.me/category/english/NI0RA1-irregular-verbs"
    },
    "12-28": {
      "t": "past simple (regular verbs)",
      "g": "Regular Past (-ed)",
      "u": "https://app.wizer.me/preview-legacy/FVM11G"
    },
    "12-29": {
      "t": "Have \\ Has — Grade 5 English",
      "g": "Possession & Agreement",
      "u": "https://app.wizer.me/category/english/FI1KTA-have-has"
    },
    "12-30": {
      "t": "Auxiliary verbs do, does, don't, doesn't",
      "g": "Questions & Auxiliaries",
      "u": "https://app.wizer.me/worksheets/4F918H-auxiliary-verbs-do-does-don-t-doesn-t"
    },
    "12-31": {
      "t": "can + can't — Grade 4 English",
      "g": "Modal Verbs (Ability/Negative)",
      "u": "https://app.wizer.me/worksheets/267PUU-can-can-t"
    },
    "1-1": {
      "t": "Simple Past Tense was/were",
      "g": "Simple Past (was/were)",
      "u": "https://app.wizer.me/category/english/A7NTJA-simple-past-tense-was-were"
    },
    "1-2": {
      "t": "Regular and Irregular Verbs — Grade 4 ELA",
      "g": "Irregular & Regular Verbs",
      "u": "https://app.wizer.me/category/ela/D3W2LF-regular-and-irregular-verbs"
    },
    "1-3": {
      "t": "Present Simple — Grade 5 English",
      "g": "Super S & Present Simple",
      "u": "https://app.wizer.me/category/english/JCWYHX-present-simple"
    },
    "1-4": {
      "t": "there is/ there are. how many, can, posses.adj",
      "g": "Existence, Modals & Questions",
      "u": "https://app.wizer.me/preview-legacy/RPJMPH"
    },
    "1-5": {
      "t": "Past regular verbs",
      "g": "Regular Past (-ed Pronunciation)",
      "u": "https://app.wizer.me/category/english/PN2OQ7-past-regular-verbs"
    },
    "1-6": {
      "t": "Wh questions",
      "g": "WH-Questions",
      "u": "https://app.wizer.me/category/english/35LE4O-wh-questions"
    },
    "1-7": {
      "t": "Irregular verbs — Grade 5 English",
      "g": "Irregular Verbs",
      "u": "https://app.wizer.me/worksheets/JNML74-irregular-verbs"
    },
    "1-8": {
      "t": "Subject-Verb Agreement — Grade 5 ELA",
      "g": "Subject-Verb Agreement",
      "u": "https://app.wizer.me/worksheets/IESL4R-subject-verb-agreement"
    },
    "1-9": {
      "t": "PAST SIMPLE: AFFIRMATIVE & NEGATIVE",
      "g": "Simple Past (Affirmative & Negative)",
      "u": "https://app.wizer.me/category/worksheet/CNX35E-past-simple-affirmative-negative"
    },
    "1-10": {
      "t": "Have to/don't have to, can/can't",
      "g": "Modal Verbs (Obligation & Ability)",
      "u": "https://app.wizer.me/worksheets/5HBFEK-have-to-don-t-have-to-can-can-t"
    },
    "1-11": {
      "t": "Simple past tense",
      "g": "Simple Past & Auxiliaries",
      "u": "https://app.wizer.me/category/english/KLXC83-simple-past-tense"
    },
    "1-12": {
      "t": "Subject-Verb Agreement (Grade 4)",
      "g": "Subject-Verb Agreement",
      "u": "https://app.wizer.me/preview-legacy/1ILJON"
    },
    "1-13": {
      "t": "Past Simple irregular verbs",
      "g": "Irregular Verbs",
      "u": "https://app.wizer.me/preview-legacy/PNSIY7"
    },
    "1-14": {
      "t": "Making Questions and word order",
      "g": "Question Word Order",
      "u": "https://app.wizer.me/worksheets/AOOG6S-making-questions-and-word-order"
    },
    "1-15": {
      "t": "PAST SIMPLE Regular Verbs",
      "g": "Regular Past (-ed)",
      "u": "https://app.wizer.me/worksheets/RCIMTH-past-simple-regular-verbs"
    },
    "1-16": {
      "t": "Modal verbs (must, should, might, may)",
      "g": "Modal Verbs (Advice, Obligation, Possibility)",
      "u": "https://app.wizer.me/category/english/SZEPZB-modal-verbs-"
    },
    "1-17": {
      "t": "The Past Simple Tense",
      "g": "Simple Past Mixed",
      "u": "https://app.wizer.me/preview-legacy/DS11YQ"
    },
    "1-18": {
      "t": "Subject-Verb Agreement Part 1",
      "g": "Subject-Verb Agreement",
      "u": "https://app.wizer.me/preview-legacy/AKUYMP"
    },
    "1-19": {
      "t": "Question words",
      "g": "Question Words",
      "u": "https://app.wizer.me/worksheets/4SAOXQ-question-words"
    },
    "1-20": {
      "t": "B - English test: past simple",
      "g": "Regular Past (-ed Pronunciation)",
      "u": "https://app.wizer.me/category/worksheet/OEDDRF-b---english-test-past-simple"
    },
    "1-21": {
      "t": "test IRREGULAR VERBS nº1 to 10",
      "g": "Irregular Verbs",
      "u": "https://app.wizer.me/worksheets/13LBMA-test-irregular-verbs-no1-to-10-escola-el-turo"
    },
    "1-22": {
      "t": "Modal verbs — Grade 6 English",
      "g": "Modal Verbs Mixed",
      "u": "https://app.wizer.me/worksheets/1A3N78-modal-verbs"
    },
    "1-23": {
      "t": "Simple Past Tense Regular Verbs",
      "g": "Simple Past Regular Verbs",
      "u": "https://app.wizer.me/category/english/LH45Z8-simple-past-tense-regular-verbs"
    },
    "1-24": {
      "t": "QUIZ WH- QUESTIONS/COUNTABLE-UNCOUNTABLE NOUNS",
      "g": "WH-Questions & Nouns",
      "u": "https://app.wizer.me/worksheets/QPPCP9-quiz-wh--questions-countable-uncountable-nouns"
    },
    "1-25": {
      "t": "Past simple - Irregular verbs 7th grade",
      "g": "Irregular Verbs",
      "u": "https://app.wizer.me/worksheets/R1YD0K-past-simple---irregular-verbs-7th-grade"
    },
    "1-26": {
      "t": "Subject Verb Agreement (Grade 4)",
      "g": "Subject-Verb Agreement (Mixed Tenses)",
      "u": "https://app.wizer.me/preview-legacy/U4D2OZ"
    },
    "1-27": {
      "t": "Past Simple",
      "g": "Past Simple (Positive/Negative/Questions)",
      "u": "https://app.wizer.me/preview-legacy/MCM608"
    },
    "1-28": {
      "t": "past simple - exercises",
      "g": "Past Simple Spelling & Rules",
      "u": "https://app.wizer.me/preview-legacy/VLHYPB"
    },
    "1-29": {
      "t": "Past Simple regular & irregular verbs (Melita Antunovic)",
      "g": "Past Simple Regular & Irregular + Song",
      "u": "https://app.wizer.me/preview-legacy/58M2XQ"
    },
    "1-30": {
      "t": "Past Simple regular & irregular verbs (Kamila Zápecová)",
      "g": "Past Simple Regular & Irregular + Video Quiz",
      "u": "https://app.wizer.me/preview-legacy/M91NOE"
    },
    "1-31": {
      "t": "UNIT 4 TEST (level 5)",
      "g": "Past Simple & Past Continuous Review",
      "u": "https://app.wizer.me/category/english/F0UKTE-unit-4-test-level-5"
    }
  },
  "advanced": {
    "12-23": {
      "t": "Simple Past Tense was/were — Grade 6 English",
      "g": "Simple Past (was/were)",
      "u": "https://app.wizer.me/category/english/A7NTJA-simple-past-tense-was-were"
    },
    "12-24": {
      "t": "Prepositions of Time \"in, on, at\" — Grade 6",
      "g": "Time Expressions",
      "u": "https://app.wizer.me/worksheets/WTDF4T-prepositions-of-time-in-on-at"
    },
    "12-25": {
      "t": "Conditionals Types Zero and First — Grade 6 English",
      "g": "Conditionals (Zero & 1st)",
      "u": "https://app.wizer.me/worksheets/HQU3ID-conditionals-types-zero-and-first"
    },
    "12-26": {
      "t": "More School? Persuasive Writing Practice",
      "g": "6-Step Argument (Persuasion)",
      "u": "https://app.wizer.me/worksheets/IIAF9P-more-school-persuasive-writing-practice"
    },
    "12-27": {
      "t": "PAST SIMPLE: AFFIRMATIVE & NEGATIVE",
      "g": "Simple Past (Regular & Negative)",
      "u": "https://app.wizer.me/category/worksheet/CNX35E-past-simple-affirmative-negative"
    },
    "12-28": {
      "t": "Zero and First Conditional Quiz — Grade 6 English",
      "g": "Conditionals (Zero & 1st Quiz)",
      "u": "https://app.wizer.me/worksheets/CA8IBC-zero-and-first-conditional-quiz"
    },
    "12-29": {
      "t": "Past Simple regular & irregular verbs — Grade 7 ELA",
      "g": "Simple Past (Regular & Irregular)",
      "u": "https://app.wizer.me/worksheets/6MIIMS-past-simple-regular-irregular-verbs"
    },
    "12-30": {
      "t": "Prepositions of time \"in, on, at\" — Grade 6",
      "g": "Time Expressions",
      "u": "https://app.wizer.me/worksheets/PILE3N-prepositions-of-time-in-on-at"
    },
    "12-31": {
      "t": "Persuasive vs. Argumentative Writing — Grade 6 ELA",
      "g": "6-Step Argument (Claim & Evidence)",
      "u": "https://app.wizer.me/worksheets/ANZD20-persuasive-vs.-argumentative-writing"
    },
    "1-1": {
      "t": "Simple past tense (was/were, did, regular vs. irregular)",
      "g": "Simple Past & Auxiliaries",
      "u": "https://app.wizer.me/category/english/KLXC83-simple-past-tense"
    },
    "1-2": {
      "t": "The FIRST CONDITIONAL",
      "g": "Conditionals (1st Conditional)",
      "u": "https://app.wizer.me/preview-legacy/U0GCU9"
    },
    "1-3": {
      "t": "Past simple - Irregular verbs 7th grade",
      "g": "Irregular Verbs (Older Kids)",
      "u": "https://app.wizer.me/worksheets/R1YD0K-past-simple---irregular-verbs-7th-grade"
    },
    "1-4": {
      "t": "Past Continuous — Grade 6–8 English",
      "g": "Time Expressions & Past Progressive",
      "u": "https://app.wizer.me/worksheets/X2IK7Q-past-continuous"
    },
    "1-5": {
      "t": "Learn Argumentative Text: Claims, Evidence & Counterargument",
      "g": "6-Step Argument (Claims & Counterargument)",
      "u": "https://app.wizer.me/category/ela/17IUY0-argumentative-text"
    },
    "1-6": {
      "t": "Simple Past Tense Regular Verbs — Grade 8 English",
      "g": "Simple Past (Regular Verbs)",
      "u": "https://app.wizer.me/category/english/LH45Z8-simple-past-tense-regular-verbs"
    },
    "1-7": {
      "t": "THE Present Perfect Simple with for and since — Grade 7",
      "g": "Time Expressions (for & since)",
      "u": "https://app.wizer.me/worksheets/G46SW7-the-present-perfect-simple-with-for-and-since"
    },
    "1-8": {
      "t": "Modal verbs & 2nd conditional (Year 6)",
      "g": "Conditionals (Modals & 2nd Conditional)",
      "u": "https://app.wizer.me/preview-legacy/EQKHAO"
    },
    "1-9": {
      "t": "Past Simple regular & irregular verbs — Grade 8 ELA",
      "g": "Simple Past (Regular & Irregular)",
      "u": "https://app.wizer.me/worksheets/93HWTM-past-simple-regular-irregular-verbs"
    },
    "1-10": {
      "t": "Past Simple - Past Progressive (when / while)",
      "g": "Time Expressions (when / while)",
      "u": "https://app.wizer.me/category/worksheet/TF9W4C-past-simple---past-progressive"
    },
    "1-11": {
      "t": "FIRST CONDITIONAL — Grade 8 English",
      "g": "Conditionals (1st Conditional)",
      "u": "https://app.wizer.me/category/english/0QXJTS-first-conditional"
    },
    "1-12": {
      "t": "Writing your argument for a debate — Grade 8",
      "g": "6-Step Argument (Debate)",
      "u": "https://app.wizer.me/worksheets/GBP3DA-writing-your-argument-for-a-debate"
    },
    "1-13": {
      "t": "IRREGULAR VERBS 2 — Grade 8 English",
      "g": "Irregular Verbs (Older Kids)",
      "u": "https://app.wizer.me/worksheets/M608QI-irregular-verbs-2"
    },
    "1-14": {
      "t": "Past simple and PRESENT PERFECT - test — Grade 7",
      "g": "Time Expressions & Present Perfect",
      "u": "https://app.wizer.me/worksheets/6EONMK-past-simple-and-present-perfect---test"
    },
    "1-15": {
      "t": "Zero, first and second conditionals — Grade 7–8",
      "g": "Conditionals (0, 1st & 2nd)",
      "u": "https://app.wizer.me/worksheets/1CC0PW-zero-first-and-second-conditionals"
    },
    "1-16": {
      "t": "Past Progressive - Past Simple #2 — Grade 8",
      "g": "Simple Past & Progressive",
      "u": "https://app.wizer.me/worksheets/5QNTQ6-past-progressive--past-simple-2"
    },
    "1-17": {
      "t": "WRITING: OPINION ESSAYS",
      "g": "6-Step Argument (Opinion Essays)",
      "u": "https://app.wizer.me/category/ela/28FYXZ-writing-opinion-essays"
    },
    "1-18": {
      "t": "second conditional — Grade 8 English",
      "g": "Conditionals (2nd Conditional)",
      "u": "https://app.wizer.me/worksheets/P46R0P-second-conditional"
    },
    "1-19": {
      "t": "Present perfect — Grade 8 English",
      "g": "Time Expressions",
      "u": "https://app.wizer.me/worksheets/EF677S-present-perfect"
    },
    "1-20": {
      "t": "IRREGULAR VERBS - 5 — Grade 8 English",
      "g": "Irregular Verbs (Older Kids)",
      "u": "https://app.wizer.me/worksheets/Y37L93-irregular-verbs---5"
    },
    "1-21": {
      "t": "Conjunctions (despite, although, even though)",
      "g": "6-Step Argument (Contrast Connectors)",
      "u": "https://app.wizer.me/worksheets/V3VRMB-conjuctions-despite-although-..."
    },
    "1-22": {
      "t": "First & Second Conditional — Grade 8 English",
      "g": "Conditionals (1st & 2nd)",
      "u": "https://app.wizer.me/worksheets/F4JS4O-first-second-conditional"
    },
    "1-23": {
      "t": "Present perfect vs past simple",
      "g": "Time Expressions",
      "u": "https://app.wizer.me/preview-legacy/ED6E1T"
    },
    "1-24": {
      "t": "Argumentative Essay Structure & Linking Words",
      "g": "6-Step Argument (Essay & Linking)",
      "u": "https://app.wizer.me/category/english/FQQOFO-argumentative-essay"
    },
    "1-25": {
      "t": "Irregular verbs - p. 140 (A) — Grade 9 English",
      "g": "Irregular Verbs (Older Kids)",
      "u": "https://app.wizer.me/worksheets/MRC2FF-irregular-verbs---p.-140-a"
    },
    "1-26": {
      "t": "ZERO AND FIRST CONDITIONAL — Grade 8–10",
      "g": "Conditionals (Zero & 1st Review)",
      "u": "https://app.wizer.me/category/english/MXWEKR-zero-and-first-conditional"
    },
    "1-27": {
      "t": "Past Simple/Present Perfect Time Expressions — Grade 9",
      "g": "Time Expressions (Drag & Drop)",
      "u": "https://app.wizer.me/worksheets/W9AW13-past-simple-present-perfect-simple-present-perfect-continuous"
    },
    "1-28": {
      "t": "Connectors — Grade 9 English",
      "g": "6-Step Argument (Connectors)",
      "u": "https://app.wizer.me/worksheets/QY068H-connectors"
    },
    "1-29": {
      "t": "Conditionals — Grade 8 English",
      "g": "Conditionals (Mixed)",
      "u": "https://app.wizer.me/worksheets/0Q0DTX-conditionals"
    },
    "1-30": {
      "t": "PRESENT PERFECT Simple and Continuous — Grade 9",
      "g": "Time Expressions (Simple & Continuous)",
      "u": "https://app.wizer.me/worksheets/6DZ56M-present-perfect-simple-and-continuous"
    },
    "1-31": {
      "t": "Right on 2 Test M6",
      "g": "Comprehensive Past & Reading Review",
      "u": "https://app.wizer.me/preview/CWVEND"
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
  var bonus=S.online&&S.sum&&Number.isFinite(Number(S.sum.bonus))?Number(S.sum.bonus):0;
  return {days:doneCount(),activities:activities,signed:signed,streakBonus:streakBonus,
    auto:activities+streakBonus,bonus:bonus,total:activities+streakBonus+bonus,best:best};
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
  $("#ptsNote").textContent="Wizer.me: 3 pts · Extras: até 2 pts (1 pt cada). Atividades "+s.activities+
    " · Sequência "+s.streakBonus+" · Teacher "+s.bonus+" · Assinaturas "+s.signed+" (0 pts).";
}

function applySummary(s){S.sum=s;renderPts();if(level)$("#sumtxt").value=summary()}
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
  $("#levels").innerHTML=Object.keys(LEVELS).map(function(id){var L=LEVELS[id],title=id==="wolves"?"Wolves 2 & 3":L.name;
    return '<a class="level" href="#'+id+'"><b>'+esc(title)+'</b><span>'+esc(L.blurb)+'</span><span class="go">Abrir calendário</span></a>'}).join("");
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
function monthName(m){return m===12?"Dec":"Jan"}
function summary(){
  var L=LEVELS[level],lines=[],points=localSummary();
  lines.push("Vacation Bridge · "+L.name+" "+L.age);
  lines.push("Name: "+(S.name||"—")+"   Teacher: "+(S.teacher||"—")+(S.session?"   Session: "+S.session:""));
  lines.push("Dias concluídos: "+points.days+" de "+DAYS.length);
  lines.push("Pontos: "+points.total+" (Atividades "+points.activities+" · Sequência "+points.streakBonus+" · Teacher "+points.bonus+")");
  DAYS.forEach(function(x){
    var r=S.days[x.key];if(!r)return;
    var list=L.lists[x.cat],extras=extraIndexes(r,list),done=isDayDone(r),wz=WIZER_BY_LEVEL[level][x.key];
    if(!done&&!extras.length&&!r.sig&&!r.note&&!(r.emo||[]).some(Boolean)&&!Object.keys(r.ans||{}).length)return;
    lines.push("");
    lines.push(monthName(x.m)+" "+x.d+" · "+CAT[x.cat]+(r.sig?" · Assinado: "+r.sig+" (0 pts)":" · Sem assinatura"));
    if(done){
      lines.push("  • [Obrigatória · 3 pts] Wizer.me ("+wz.g+": "+wz.t+")");
      if(wz.d)lines.push("      → "+wz.d);
    }else lines.push("  • Wizer.me pendente; extras ainda não pontuam.");
    extras.sort(function(a,b){return a-b}).forEach(function(i){
      var it=list[i],t=typeof it==="string"?it:it.t,an=ansOf(r,i,t);
      lines.push("  - ["+(done?"Extra · 1 pt":"Extra pendente · 0 pts")+"] "+t);
      if(an)lines.push("      → "+an);
    });
    if(r.note)lines.push("  Notas: "+r.note);
  });
  return lines.join("\n");
}

function refresh(){renderCal();renderStreak();renderPts();$("#sumtxt").value=summary();renderLegacyCubs()}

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
  var mandatory='<section class="item wizer-card" aria-labelledby="wizerTitle">'+
    '<h3 id="wizerTitle">Atividade obrigatória · 3 pts</h3><p class="wizer-topic"><strong>'+esc(wz.g)+'</strong> — '+esc(wz.t)+'</p>'+
    (wz.d?'<p class="wizer-direction">'+esc(wz.d)+'</p>':'')+
    '<a class="btn wizer-link" href="'+esc(wz.u)+'" target="_blank" rel="noopener noreferrer">Abrir folha no Wizer.me</a>'+
    '<label><input type="checkbox" id="wizer_check_30" data-i="30"'+(isDayDone(r)?' checked':'')+'><span>Concluí a atividade no Wizer.me</span></label>'+
    '<p class="note">Ao desmarcar, os extras também serão desmarcados. Respostas, notas e assinatura continuam salvas.</p></section>';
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
      it.querySelectorAll("textarea,.emoIn").forEach(function(x){x.disabled=off});
      it.querySelectorAll(".rl a").forEach(function(a){
        if(off){a.setAttribute("aria-disabled","true");a.setAttribute("tabindex","-1")}
        else{a.removeAttribute("aria-disabled");a.removeAttribute("tabindex")}
      });
    });
    $("#dHint").textContent=!done?"Conclua e marque a atividade obrigatória do Wizer.me para desbloquear os extras. Extras antigos permanecem salvos, mas só pontuam depois da obrigatória.":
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
  S={days:JSON.parse(JSON.stringify(data.days)),name:typeof data.name==="string"?data.name:"",teacher:typeof data.teacher==="string"?data.teacher:"",
    session:typeof data.session==="string"?data.session:"",legacySource:"wolf-cubs"};
  rawSave();$("#fName").value=S.name;$("#fTeacher").value=S.teacher;$("#fSess").value=S.session;$("#fPin").value="";
  refresh();setMsg("Progresso anterior recuperado neste nível. Confira seus dados e entre novamente para salvar online.");
});

function route(){
  var h=location.hash.slice(1);
  level=LEVELS[h]?h:null;
  var app=$("#app"),landing=$("#landing"),tabs=$("#tabs");
  if(!level){
    landing.hidden=false;app.hidden=true;app.style.display="none";tabs.hidden=true;
    $("#sub").textContent="Atividades de férias em inglês, de 23 de dezembro a 31 de janeiro.";
    renderLanding();renderLegacyCubs();return;
  }
  load();
  landing.hidden=true;app.hidden=false;app.style.display="flex";tabs.hidden=false;
  $("#sub").textContent=LEVELS[level].name+" · "+LEVELS[level].age+" · December 23 – January 31";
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
  S={days:{},name:"",teacher:""};save();
  $("#fName").value="";$("#fTeacher").value="";refresh();flash("Progresso apagado neste aparelho.");
});
$("#goBtn").addEventListener("click",enter);
$("#fSess").addEventListener("change",function(){S.session=this.value;rawSave()});
$("#fPin").addEventListener("input",function(){this.value=this.value.replace(/\D/g,"").slice(0,4)});
window.addEventListener("hashchange",route);
route();
})();
