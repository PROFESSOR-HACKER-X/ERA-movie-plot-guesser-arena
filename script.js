function toast(m){var t=document.getElementById('toast');t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2200);}

var QUESTIONS=[
{clue:"A young farm boy leaves home with two robots and an old mentor to rescue a princess from a giant space station.",options:["Star Wars: A New Hope","Dune","Flash Gordon","The Last Starfighter"],answer:"Star Wars: A New Hope",level:"easy"},
{clue:"A ship's crew answers a distress call and brings a deadly creature aboard that hunts them one by one.",options:["Alien","Predator","Event Horizon","The Thing"],answer:"Alien",level:"easy"},
{clue:"A boy discovers he is a wizard and starts school at a castle full of moving staircases and secret rooms.",options:["The Chronicles of Narnia","Harry Potter and the Philosopher's Stone","Percy Jackson","Eragon"],answer:"Harry Potter and the Philosopher's Stone",level:"easy"},
{clue:"A hobbit is given a powerful ring and must travel across the land to destroy it in a volcano.",options:["The Hobbit","Willow","The Lord of the Rings: The Fellowship of the Ring","Stardust"],answer:"The Lord of the Rings: The Fellowship of the Ring",level:"easy"},
{clue:"A man wakes up and learns his whole world is a computer simulation, and he may be the one to free humanity.",options:["Inception","The Matrix","Tron","Dark City"],answer:"The Matrix",level:"easy"},
{clue:"A great white shark terrorises a beach town while its police chief tries to close the beaches.",options:["Deep Blue Sea","Jaws","The Meg","Shark Tale"],answer:"Jaws",level:"easy"},
{clue:"An archaeologist races rival treasure hunters to find a lost sacred chest before it falls into the wrong hands.",options:["National Treasure","The Mummy","Raiders of the Lost Ark","Tomb Raider"],answer:"Raiders of the Lost Ark",level:"easy"},
{clue:"A boxer from a poor neighbourhood gets one unlikely shot at the heavyweight champion.",options:["Rocky","Raging Bull","Creed","Million Dollar Baby"],answer:"Rocky",level:"easy"},
{clue:"A young lion prince runs away after his father's death, then returns to reclaim his place.",options:["Madagascar","The Lion King","Tarzan","The Jungle Book"],answer:"The Lion King",level:"easy"},
{clue:"A clown fish crosses the ocean with a forgetful blue fish to find his missing son.",options:["Shark Tale","Finding Nemo","The Little Mermaid","Moana"],answer:"Finding Nemo",level:"easy"},
{clue:"A thief who steals secrets from dreams is hired to plant an idea inside a target's mind instead.",options:["Shutter Island","Inception","Interstellar","Tenet"],answer:"Inception",level:"hard"},
{clue:"Two detectives hunt a killer who chooses victims by the seven deadly sins.",options:["Zodiac","Se7en","The Silence of the Lambs","Prisoners"],answer:"Se7en",level:"hard"},
{clue:"A banker is sentenced to life in prison and quietly plans his escape over many years.",options:["Escape from Alcatraz","The Shawshank Redemption","The Green Mile","Papillon"],answer:"The Shawshank Redemption",level:"easy"},
{clue:"A mafia family passes power from an ageing don to his reluctant youngest son.",options:["Goodfellas","Scarface","The Godfather","Casino"],answer:"The Godfather",level:"easy"},
{clue:"A billionaire builds a powered suit of armour after escaping captors in a cave.",options:["Batman Begins","Iron Man","RoboCop","Ant-Man"],answer:"Iron Man",level:"easy"},
{clue:"A group of children follow a treasure map while being chased by escaped criminals.",options:["Stand by Me","The Goonies","E.T.","Hook"],answer:"The Goonies",level:"hard"},
{clue:"A robot left alone on a ruined Earth falls in love and follows a sleek visitor into space.",options:["Robots","WALL-E","Big Hero 6","The Iron Giant"],answer:"WALL-E",level:"easy"},
{clue:"A man relives the same day again and again until he learns to change himself.",options:["Groundhog Day","Edge of Tomorrow","Palm Springs","Source Code"],answer:"Groundhog Day",level:"hard"},
{clue:"A pianist hides in the ruins of his occupied city during the Second World War.",options:["Schindler's List","The Pianist","Saving Private Ryan","Life Is Beautiful"],answer:"The Pianist",level:"hard"},
{clue:"A chef rat secretly helps a clumsy kitchen worker cook in a famous Paris restaurant.",options:["Ratatouille","Flushed Away","Stuart Little","Charlotte's Web"],answer:"Ratatouille",level:"easy"},
{clue:"A man with no short-term memory tattoos clues on his body while hunting his wife's killer.",options:["Memento","Insomnia","The Prestige","Gone Girl"],answer:"Memento",level:"hard"},
{clue:"A young woman boards a luxury ocean liner and falls for a poor artist before disaster strikes.",options:["The Notebook","Titanic","Poseidon","Atonement"],answer:"Titanic",level:"easy"},
{clue:"A retired gunfighter is hired to protect a town from a corrupt sheriff and his men.",options:["Unforgiven","The Magnificent Seven","True Grit","Tombstone"],answer:"Unforgiven",level:"hard"},
{clue:"A girl enters a wardrobe and finds a snowy land ruled by a witch, where a lion is returning.",options:["The Golden Compass","The Chronicles of Narnia","Alice in Wonderland","Bridge to Terabithia"],answer:"The Chronicles of Narnia",level:"easy"},
{clue:"A jazz musician who dies too soon tries to get back to Earth for his big break.",options:["Coco","Soul","Inside Out","Up"],answer:"Soul",level:"hard"},
{clue:"A retired secret agent is pulled back in when a new threat targets his old service.",options:["Skyfall","Mission: Impossible","Jason Bourne","Kingsman"],answer:"Skyfall",level:"hard"}
];
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}
if(typeof document!=='undefined'){
var game={qs:[],idx:0,score:0,streak:0,bestStreak:0,correct:0,time:20,timerId:null,locked:false};
var best=+(localStorage.getItem('era-movie-best')||0);
document.getElementById('best').textContent=best;
function start(){
 var diff=document.getElementById('diff').value;
 var pool=QUESTIONS.filter(function(q){return diff==='all'||q.level===diff;});
 game.qs=shuffle(pool).slice(0,10);game.idx=0;game.score=0;game.streak=0;game.bestStreak=0;game.correct=0;
 document.getElementById('startCard').style.display='none';
 document.getElementById('resultCard').style.display='none';
 document.getElementById('gameCard').style.display='block';
 showQ();
}
function updateStats(){document.getElementById('round').textContent=(game.idx+1)+'/'+game.qs.length;document.getElementById('score').textContent=game.score;document.getElementById('streak').textContent=game.streak;document.getElementById('timer').textContent=game.time;document.getElementById('timeBar').style.width=(game.time/20*100)+'%';}
function showQ(){
 if(game.idx>=game.qs.length)return finish();
 game.locked=false;game.time=20;
 var q=game.qs[game.idx];
 document.getElementById('clue').textContent=q.clue;
 document.getElementById('feedback').textContent='';
 var box=document.getElementById('options');box.innerHTML='';
 shuffle(q.options).forEach(function(opt){
  var b=document.createElement('button');b.className='ghost';b.textContent=opt;b.style.minHeight='56px';
  b.onclick=function(){answer(opt,b);};
  box.appendChild(b);
 });
 updateStats();
 clearInterval(game.timerId);
 game.timerId=setInterval(function(){game.time--;updateStats();if(game.time<=0){clearInterval(game.timerId);answer(null,null);}},1000);
}
function answer(opt,btn){
 if(game.locked)return;game.locked=true;clearInterval(game.timerId);
 var q=game.qs[game.idx];
 Array.from(document.getElementById('options').children).forEach(function(b){b.disabled=true;if(b.textContent===q.answer)b.style.background='linear-gradient(180deg,#b8f0c8,#6fc98a)';});
 if(opt===q.answer){var pts=100+game.time*5+game.streak*20;game.score+=pts;game.streak++;game.correct++;game.bestStreak=Math.max(game.bestStreak,game.streak);document.getElementById('feedback').textContent='Correct. +'+pts+' points.';}
 else{game.streak=0;if(btn)btn.style.background='linear-gradient(180deg,#ffb4b4,#e06c6c)';document.getElementById('feedback').textContent=(opt?'Wrong. ':'Time up. ')+'Correct answer: '+q.answer;}
 updateStats();
 setTimeout(function(){game.idx++;showQ();},1600);
}
function finish(){
 document.getElementById('gameCard').style.display='none';
 document.getElementById('resultCard').style.display='block';
 document.getElementById('finalScore').textContent=game.score;
 document.getElementById('correctCount').textContent=game.correct+'/'+game.qs.length;
 document.getElementById('bestStreak').textContent=game.bestStreak;
 if(game.score>best){best=game.score;localStorage.setItem('era-movie-best',best);document.getElementById('best').textContent=best;}
 document.getElementById('verdict').textContent=game.correct>=8?'Outstanding. You are a true movie master.':game.correct>=5?'Great run. A few more films and you will be unstoppable.':'Good try. Watch, guess and play again to beat your best.';
}
document.getElementById('startBtn').onclick=start;
document.getElementById('againBtn').onclick=function(){document.getElementById('resultCard').style.display='none';document.getElementById('startCard').style.display='block';};
}
if(typeof module!=='undefined'&&module.exports){module.exports={QUESTIONS:QUESTIONS};}
