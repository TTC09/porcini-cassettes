'use strict';
const stories=[
  {
    "id": "tired-moon",
    "audio": "assets/audio/tired-moon.mp3",
    "title": "The Story of the Tired Moon",
    "label": "The Story of the<br>Tired Moon",
    "art": "assets/tired-moon.png",
    "color": "#9eacc2",
    "tags": [
      "Soothing",
      "Time to rest"
    ],
    "description": "Even the moon needs a quiet moment. A gentle bedtime story about feeling tired, finding comfort, and the little things that light up our lives.",
    "room": "Even the moon<br>needs to rest."
  },
  {
    "id": "bella-river",
    "audio": "assets/audio/bella-river.mp3",
    "title": "Bella the Beaver and the River",
    "label": "Bella the Beaver<br>and the River",
    "art": "assets/bella-river.png",
    "color": "#9aa68a",
    "tags": [
      "Gentle",
      "Finding balance"
    ],
    "description": "Bella wants to build a particularly strong dam, but the river has a lesson of its own. A gentle woodland story about finding balance when strength alone is not enough.",
    "room": "Slow down.<br>Find your flow."
  },
  {
    "id": "starfish-carlos",
    "audio": "assets/audio/starfish-carlos.mp3",
    "title": "Little Starfish Carlos",
    "label": "Little Starfish<br>Carlos",
    "art": "assets/starfish-carlos.png",
    "color": "#8eb5ae",
    "tags": [
      "Comforting",
      "A little wonder"
    ],
    "description": "Carlos dreams of bringing the starry sky to the ocean floor. A tender story about keeping a little hope, trying again, and seeing the beauty in your efforts.",
    "room": "A little hope.<br>A sea of dreams."
  }
];
const $=id=>document.getElementById(id),audio=$('audio');let selected=0,turn=0,visualTurn=0,wheelFrame=0,travelling=false,inRoom=false,urls=new Map(stories.map((s,i)=>[i,s.audio])),sleepEnd=0,volume=.7,touchX=null,gesture=null,suppressTapeClickUntil=0,randomTimer=0;
let reduced=localStorage.getItem('afterhours-motion')==='reduced'||matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.classList.toggle('reduced',reduced);$('motion').textContent=reduced?'Motion off':'Motion on';$('motion').setAttribute('aria-pressed',String(reduced));
stories.forEach((s,i)=>{const b=document.createElement('button');b.className='cassette';b.style.setProperty('--color',s.color);b.setAttribute('aria-label',`Listen to ${s.title}`);b.innerHTML=`<div class="cassette-physical"><img class="cassette-photo" src="${s.art}" width="800" height="512" alt="" draggable="false"><div class="cassette-print" aria-hidden="true"><span class="cassette-brand-line">PORCINI CASSETTE'S <span>SIDE A · 0${i+1}</span></span><h3>${s.label}</h3></div></div>`;b.addEventListener('click',()=>{if(performance.now()<suppressTapeClickUntil)return;if(i===selected)enterRoom();else move(i===((selected+1)%3)?1:-1)});b.addEventListener('mouseenter',()=>{if(i===selected)$('story-info').classList.add('hovered')});b.addEventListener('mouseleave',()=>$('story-info').classList.remove('hovered'));$('wheel').append(b)});
function layout(){const width=$('wheel').clientWidth;const radius=Math.min(280,width*.64);[...$('wheel').children].forEach((b,i)=>{const angle=(i*120-visualTurn*120)*Math.PI/180;const x=Math.sin(angle)*radius,y=(1-Math.cos(angle))*53;const scale=1-(1-Math.cos(angle))*.23;const front=i===selected;b.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) rotate(${Math.sin(angle)*22}deg) scale(${scale})`;b.style.opacity=String(.27+.73*Math.max(0,Math.cos(angle)));b.style.filter=front?'none':'blur(1px) saturate(.55)';b.style.zIndex=String(Math.round(10+Math.cos(angle)*5));b.classList.toggle('active',front);b.tabIndex=front?0:-1;b.setAttribute('aria-hidden',String(!front))});}
function update(){const s=stories[selected];$('story-number').textContent=`TONIGHT'S STORY / 0${selected+1}`;$('story-title').textContent=s.title;$('tags').replaceChildren(...s.tags.map(t=>{const span=document.createElement('span');span.textContent=t;return span}));$('story-description').textContent=s.description;$('position').innerHTML=`0${selected+1} <span>/ 03</span>`;layout()}
function move(delta){if(travelling||inRoom||document.body.classList.contains("booting"))return;clearTimeout(randomTimer);cancelAnimationFrame(wheelFrame);const from=visualTurn;turn+=delta;selected=((turn%3)+3)%3;update();if(reduced){visualTurn=turn;layout();return}const started=performance.now();function frame(now){const t=Math.min(1,(now-started)/850),ease=1-Math.pow(1-t,3);visualTurn=from+(turn-from)*ease;layout();if(t<1)wheelFrame=requestAnimationFrame(frame)}wheelFrame=requestAnimationFrame(frame)}
$('previous').onclick=()=>move(-1);$('next').onclick=()=>move(1);$('enter').onclick=enterRoom;window.addEventListener('resize',layout);
document.addEventListener('keydown',e=>{if($('recording-dialog').open||/INPUT|SELECT/.test(e.target.tagName))return;if(!inRoom){if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}if(e.key==='ArrowRight'){e.preventDefault();move(1)}}else if(e.code==='Space'&&e.target===document.body){e.preventDefault();togglePlay()}else if(e.key==='Escape')leaveRoom()});
const gestureSurface=$('wheel');
gestureSurface.addEventListener('pointerdown',e=>{if(e.button!==0)return;gesture={x:e.clientX,y:e.clientY,id:e.pointerId,dragging:false};});
gestureSurface.addEventListener('pointermove',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;if(Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)*1.25){gesture.dragging=true;gestureSurface.setPointerCapture(e.pointerId);e.preventDefault();}});
gestureSurface.addEventListener('pointerup',e=>{if(!gesture||gesture.id!==e.pointerId)return;const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;if(gesture.dragging&&Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.25){suppressTapeClickUntil=performance.now()+600;move(dx<0?1:-1);}if(gestureSurface.hasPointerCapture(e.pointerId))gestureSurface.releasePointerCapture(e.pointerId);gesture=null;});
gestureSurface.addEventListener('pointercancel',()=>{gesture=null;});
let scrollDistance=0,lastSideScroll=0,scrollReset=0;
document.querySelector('.wheel-area').addEventListener('wheel',e=>{if(travelling||inRoom)return;const horizontal=Math.abs(e.deltaX)>Math.abs(e.deltaY);if(!horizontal&&!e.shiftKey)return;const delta=horizontal?e.deltaX:e.deltaY;if(!delta)return;e.preventDefault();clearTimeout(scrollReset);scrollReset=setTimeout(()=>{scrollDistance=0},180);if(performance.now()-lastSideScroll<750)return;scrollDistance+=delta;if(Math.abs(scrollDistance)>=35){move(scrollDistance>0?1:-1);lastSideScroll=performance.now();scrollDistance=0;}},{passive:false});
$('surprise').addEventListener('click',()=>{if(travelling||inRoom)return;const offset=1+Math.floor(Math.random()*(stories.length-1));move(offset);announce('Porcini picked '+stories[selected].title+'.');randomTimer=setTimeout(enterRoom,reduced?200:950);});
function transition(callback){if(travelling)return;travelling=true;const duration=reduced?450:1900;$('portal').classList.remove('travel');void $('portal').offsetWidth;$('portal').classList.add('travel');setTimeout(callback,duration*.47);setTimeout(()=>{$('portal').classList.remove('travel');travelling=false},duration)}
function announce(t){$('announcement').textContent=t}
function enterRoom(){if(travelling||document.body.classList.contains('booting'))return;clearTimeout(randomTimer);sleepEnd=0;audio.pause();setAudio();if(urls.has(selected))audio.play().catch(()=>{announce('Press play to start your recording.')});transition(()=>{inRoom=true;$('library').hidden=true;$('room').hidden=false;$('playing-title').textContent=stories[selected].title;$('room-title').innerHTML=stories[selected].room;document.body.style.overflow='hidden';$('back').focus({preventScroll:true});announce(`Listening room. ${stories[selected].title}.`)})}
function leaveRoom(){if(travelling)return;audio.pause();sleepEnd=0;$('sleep').value='0';$('timer-status').textContent='';transition(()=>{inRoom=false;$('room').hidden=true;$('library').hidden=false;document.body.style.overflow='';layout();$('wheel').children[selected].focus({preventScroll:true})})}
$('back').onclick=leaveRoom;
function setAudio(){const url=urls.get(selected);audio.pause();audio.removeAttribute('src');if(url)audio.src=url;audio.load();audio.volume=volume;$('audio-status').textContent=url?'Ready when you are':'This story is unavailable';$('play').textContent='▶';$('play').setAttribute('aria-label','Play story');$('seek').value=0;$('elapsed').textContent='0:00';$('duration').textContent='0:00'}
function togglePlay(){if(!urls.has(selected)){showRecordings();return}if(audio.paused)audio.play().catch(()=>{$('audio-status').textContent='This audio could not play. Try an MP3 recording.'});else audio.pause()}
$('play').onclick=togglePlay;audio.addEventListener('play',()=>{$('play').textContent='Ⅱ';$('play').setAttribute('aria-label','Pause story');$('audio-status').textContent='Playing · settle in';document.body.classList.add('is-playing')});audio.addEventListener('pause',()=>{$('play').textContent='▶';$('play').setAttribute('aria-label','Play story');document.body.classList.remove('is-playing');if(urls.has(selected))$('audio-status').textContent=audio.ended?'The story is over. Rest well.':'Paused · take your time'});audio.addEventListener('ended',()=>{$('audio-status').textContent='The story is over. Rest well.';sleepEnd=0;$('sleep').value='0';$('timer-status').textContent=''});audio.addEventListener('error',()=>{if(audio.getAttribute('src'))$('audio-status').textContent='Unsupported recording. Try an MP3 file.'});
function clock(n){if(!Number.isFinite(n))return '0:00';return `${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`}
audio.addEventListener('loadedmetadata',()=>{$('duration').textContent=clock(audio.duration)});audio.addEventListener('timeupdate',()=>{$('elapsed').textContent=clock(audio.currentTime);$('seek').value=Number.isFinite(audio.duration)&&audio.duration>0?audio.currentTime/audio.duration*100:0});$('seek').addEventListener('input',()=>{if(Number.isFinite(audio.duration)&&audio.duration>0)audio.currentTime=Number($('seek').value)/100*audio.duration});$('volume').addEventListener('input',()=>{volume=Number($('volume').value);audio.volume=volume});$('light').addEventListener('input',()=>{$('room-shade').style.opacity=Number($('light').value)/100});
$('sleep').addEventListener('change',()=>{sleepEnd=Number($('sleep').value)?Date.now()+Number($('sleep').value)*60000:0;audio.volume=volume;$('timer-status').textContent=sleepEnd?'Set':''});setInterval(()=>{if(!sleepEnd)return;const left=(sleepEnd-Date.now())/1000;if(left<=0){audio.pause();sleepEnd=0;$('sleep').value='0';$('timer-status').textContent='Rest well';audio.volume=volume}else{$('timer-status').textContent=clock(left);audio.volume=volume*Math.min(1,left/10)}},1000);
$('motion').onclick=()=>{reduced=!reduced;document.body.classList.toggle('reduced',reduced);localStorage.setItem('afterhours-motion',reduced?'reduced':'on');$('motion').textContent=reduced?'Motion off':'Motion on';$('motion').setAttribute('aria-pressed',String(reduced))};
function showRecordings(){renderRecordings();$('recording-dialog').showModal()}
$('recordings').onclick=showRecordings;$('room-settings').onclick=showRecordings;$('close-dialog').onclick=()=>$('recording-dialog').close();$('recording-dialog').addEventListener('click',e=>{if(e.target===$('recording-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
function renderRecordings(){$('recording-list').replaceChildren(...stories.map((s,i)=>{const row=document.createElement('div');row.className='recording-row';const title=document.createElement('strong');title.textContent=s.title;const status=document.createElement('span');status.className='file-status';status.textContent=['Moonlight and forest insects · 4:44','Woodland and gentle rain · 4:53','Ocean dreams and soft waves · 6:20'][i];row.append(title,status);return row}))}
update();

const loadingStarted=performance.now();
setTimeout(()=>{document.body.classList.remove('booting');document.body.classList.add('is-ready');$('library').inert=false;$('loading-screen').setAttribute('aria-hidden','true');layout();setTimeout(()=>{$('loading-screen').hidden=true},450)},2500);
