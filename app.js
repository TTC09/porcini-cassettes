'use strict';
const stories=[
  {
    "id": "tired-moon",
    "audio": "assets/locked/tired-moon.bin",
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
    "audio": "assets/locked/bella-river.bin",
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
    "audio": "assets/locked/starfish-carlos.bin",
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
const $=id=>document.getElementById(id),audio=$('audio');let selected=0,turn=0,visualTurn=0,wheelFrame=0,travelling=false,inRoom=false,urls=new Map(),gesture=null,suppressTapeClickUntil=0,randomTimer=0;
const reduced=false;
document.body.classList.remove('reduced');
stories.forEach((s,i)=>{const b=document.createElement('button');b.className='cassette';b.style.setProperty('--color',s.color);b.setAttribute('aria-label',`Listen to ${s.title}`);b.innerHTML=`<div class="cassette-physical"><img class="cassette-photo" src="${s.art}" width="800" height="512" alt="" draggable="false"><div class="cassette-print" aria-hidden="true"><span class="cassette-brand-line">PORCINI CASSETTE'S <span>SIDE A · 0${i+1}</span></span><h3>${s.label}</h3></div></div>`;b.addEventListener('click',()=>{if(performance.now()<suppressTapeClickUntil)return;if(i===selected)enterRoom();else move(i===((selected+1)%3)?1:-1)});b.addEventListener('mouseenter',()=>{if(i===selected)$('story-info').classList.add('hovered')});b.addEventListener('mouseleave',()=>$('story-info').classList.remove('hovered'));$('wheel').append(b)});
function layout(){const width=$('wheel').clientWidth;const radius=Math.min(280,width*.64);[...$('wheel').children].forEach((b,i)=>{const angle=(i*120-visualTurn*120)*Math.PI/180;const x=Math.sin(angle)*radius,y=(1-Math.cos(angle))*53;const scale=1-(1-Math.cos(angle))*.23;const front=i===selected;b.style.transform=`translate(-50%,-50%) translate(${x}px,${y}px) rotate(${Math.sin(angle)*22}deg) scale(${scale})`;b.style.opacity=String(.27+.73*Math.max(0,Math.cos(angle)));b.style.filter=front?'none':'blur(1px) saturate(.55)';b.style.zIndex=String(Math.round(10+Math.cos(angle)*5));b.classList.toggle('active',front);b.tabIndex=front?0:-1;b.setAttribute('aria-hidden',String(!front))});}
function update(){const s=stories[selected];$('story-number').textContent=`TONIGHT'S STORY / 0${selected+1}`;$('story-title').textContent=s.title;$('tags').replaceChildren(...s.tags.map(t=>{const span=document.createElement('span');span.textContent=t;return span}));$('story-description').textContent=s.description;layout()}
function move(delta){if(!PorciniLock.isUnlocked()||travelling||inRoom||document.body.classList.contains("booting"))return;clearTimeout(randomTimer);cancelAnimationFrame(wheelFrame);const from=visualTurn;turn+=delta;selected=((turn%3)+3)%3;update();if(reduced){visualTurn=turn;layout();return}const started=performance.now();function frame(now){const t=Math.min(1,(now-started)/850),ease=1-Math.pow(1-t,3);visualTurn=from+(turn-from)*ease;layout();if(t<1)wheelFrame=requestAnimationFrame(frame)}wheelFrame=requestAnimationFrame(frame)}
$('enter').onclick=enterRoom;window.addEventListener('resize',layout);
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
let audioRequest=0;
async function enterRoom(){
  if(!PorciniLock.isUnlocked()||travelling||document.body.classList.contains('booting'))return;
  const request=++audioRequest,index=selected;
  clearTimeout(randomTimer);audio.pause();
  transition(()=>{inRoom=true;$('library').hidden=true;$('room').hidden=false;$('playing-title').textContent=stories[index].title;document.body.style.overflow='hidden';$('back').focus({preventScroll:true});announce(`Listening room. ${stories[index].title}.`)});
  $('audio-status').textContent='Opening your tape…';$('seek').value=0;$('elapsed').textContent='0:00';$('duration').textContent='0:00';$('room-shade').style.opacity='.2';
  try{
    const url=await PorciniLock.getAudio(stories[index].id);
    if(request!==audioRequest||!PorciniLock.isUnlocked()||index!==selected)return;
    urls.set(index,url);setAudio();
    audio.play().catch(()=>{announce('Press play to start the story.');$('audio-status').textContent='Ready when you are';});
  }catch{if(request===audioRequest&&PorciniLock.isUnlocked())$('audio-status').textContent='The tape could not load. Go back and try again.';}
}

function leaveRoom(){if(travelling)return;++audioRequest;audio.pause();transition(()=>{inRoom=false;$('room').hidden=true;$('library').hidden=false;document.body.style.overflow='';layout();$('wheel').children[selected].focus({preventScroll:true})})}
$('back').onclick=leaveRoom;
function setAudio(){const url=urls.get(selected);audio.pause();audio.removeAttribute('src');if(url)audio.src=url;audio.currentTime=0;audio.load();audio.volume=.7;updateRoomLighting();$('audio-status').textContent=url?'Ready when you are':'This story is unavailable';$('play').textContent='▶';$('play').setAttribute('aria-label','Play story');$('seek').value=0;$('elapsed').textContent='0:00';$('duration').textContent='0:00'}
function togglePlay(){if(!PorciniLock.isUnlocked())return;if(!urls.has(selected)){showRecordings();return}if(audio.paused)audio.play().catch(()=>{$('audio-status').textContent='The story could not load. Please refresh and try again.'});else audio.pause()}
$('play').onclick=togglePlay;audio.addEventListener('play',()=>{$('play').textContent='Ⅱ';$('play').setAttribute('aria-label','Pause story');$('audio-status').textContent='Playing · settle in';document.body.classList.add('is-playing')});audio.addEventListener('pause',()=>{$('play').textContent='▶';$('play').setAttribute('aria-label','Play story');document.body.classList.remove('is-playing');if(urls.has(selected))$('audio-status').textContent=audio.ended?'The story is over. Rest well.':'Paused · take your time'});audio.addEventListener('ended',()=>{$('audio-status').textContent='The story is over. Rest well.';updateRoomLighting(1)});audio.addEventListener('error',()=>{if(audio.getAttribute('src'))$('audio-status').textContent='The story could not load. Please check your connection.'});

function updateRoomLighting(forcedProgress){
  const progress=Number.isFinite(forcedProgress)?forcedProgress:(Number.isFinite(audio.duration)&&audio.duration>0?audio.currentTime/audio.duration:0);
  const bounded=Math.max(0,Math.min(1,progress));
  const eased=bounded*bounded*(3-2*bounded);
  $('room-shade').style.opacity=String(.2+.74*eased);
  $('room').style.setProperty('--story-progress',String(bounded));
}
audio.addEventListener('seeking',()=>updateRoomLighting());
audio.addEventListener('seeked',()=>updateRoomLighting());
audio.addEventListener('emptied',()=>updateRoomLighting(0));

function clock(n){if(!Number.isFinite(n))return '0:00';return `${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`}
audio.addEventListener('durationchange',()=>{$('duration').textContent=clock(audio.duration)});
audio.addEventListener('loadedmetadata',()=>{$('duration').textContent=clock(audio.duration);updateRoomLighting()});audio.addEventListener('timeupdate',()=>{updateRoomLighting();$('elapsed').textContent=clock(audio.currentTime);$('seek').value=Number.isFinite(audio.duration)&&audio.duration>0?audio.currentTime/audio.duration*100:0});$('seek').addEventListener('input',()=>{if(Number.isFinite(audio.duration)&&audio.duration>0)audio.currentTime=Number($('seek').value)/100*audio.duration});
function showRecordings(){if(!PorciniLock.isUnlocked())return;renderRecordings();$('recording-dialog').showModal()}
$('recordings').onclick=showRecordings;$('room-settings').onclick=showRecordings;$('close-dialog').onclick=()=>$('recording-dialog').close();$('recording-dialog').addEventListener('click',e=>{if(e.target===$('recording-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
function renderRecordings(){
  const durations=['4:44','4:53','6:20'];
  const settings=['Moonlight & forest insects','Woodland & gentle rain','Ocean dreams & soft waves'];
  $('recording-list').replaceChildren(...stories.map((s,i)=>{
    const card=document.createElement('button');
    card.type='button';card.className='story-tape-card';
    card.setAttribute('aria-label',`Listen to ${s.title}, ${durations[i]}`);
    const visual=document.createElement('span');visual.className='story-tape-visual';visual.setAttribute('aria-hidden','true');
    const art=document.createElement('img');art.src=s.art;art.alt='';art.width=800;art.height=512;
    const print=document.createElement('span');print.className='story-tape-print';print.innerHTML=s.label;
    visual.append(art,print);
    const copy=document.createElement('span');copy.className='story-tape-copy';
    const title=document.createElement('strong');title.textContent=s.title;
    const setting=document.createElement('span');setting.className='story-tape-setting';setting.textContent=settings[i];
    const meta=document.createElement('span');meta.className='story-tape-meta';
    const duration=document.createElement('span');duration.textContent=`${s.tags[0]} · ${durations[i]}`;
    const listen=document.createElement('span');listen.className='story-tape-listen';listen.innerHTML='<span aria-hidden="true">▶</span> Listen';
    meta.append(duration,listen);copy.append(title,setting,meta);card.append(visual,copy);
    card.addEventListener('click',()=>{
      if(travelling)return;
      clearTimeout(randomTimer);cancelAnimationFrame(wheelFrame);
      selected=i;turn=i;visualTurn=i;update();$('recording-dialog').close();enterRoom();
    });
    return card;
  }));
}
update();

const loadingStarted=performance.now();
setTimeout(()=>{document.body.classList.remove('booting');document.body.classList.add('is-ready');$('loading-screen').setAttribute('aria-hidden','true');setTimeout(()=>{$('loading-screen').hidden=true},450);PorciniLock.afterLoading();},2500);

window.addEventListener('porcini-unlocked',()=>{inRoom=false;travelling=false;layout();});
window.addEventListener('porcini-locked',()=>{++audioRequest;inRoom=false;travelling=false;clearTimeout(randomTimer);cancelAnimationFrame(wheelFrame);urls.clear();document.body.classList.remove('is-playing');});
