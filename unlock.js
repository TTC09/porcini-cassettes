'use strict';
(() => {
  const WEEK=7*24*60*60*1000, STORE='porcini-access-v1';
  const page=document.getElementById('unlock-page'),form=document.getElementById('unlock-form');
  const input=document.getElementById('unlock-code'),submit=document.getElementById('unlock-submit'),status=document.getElementById('unlock-status');
  const from64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
  const to64=bytes=>btoa(String.fromCharCode(...bytes));
  let config=null,key=null,until=0,expiryTimer=0,attempts=0,nextTry=0,loadingFinished=false;
  const audioURLs=new Map(),pendingAudio=new Map();
  const configReady=fetch('lock-config.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw new Error('Configuration unavailable');return r.json()}).then(value=>{config=value;return value});
  configReady.catch(()=>{});
  const valid=()=>!!key&&Date.now()<until;
  async function verify(candidate){
    const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(config.check.iv)},candidate,from64(config.check.data));
    if(new TextDecoder().decode(bytes)!=='Porcini cassette collection: access confirmed.')throw new Error('Invalid key');
  }
  function lock(message='Enter our shared code to open the tapes.'){
    key=null;until=0;clearTimeout(expiryTimer);
    submit.disabled=false;submit.textContent='Unlock the tapes';
    try{localStorage.removeItem(STORE)}catch{}
    const audio=document.getElementById('audio');audio.pause();audio.removeAttribute('src');audio.load();
    for(const url of audioURLs.values())URL.revokeObjectURL(url);audioURLs.clear();pendingAudio.clear();
    const dialog=document.getElementById('recording-dialog');if(dialog.open)dialog.close();
    document.body.classList.add('locked');document.body.style.overflow='';
    document.getElementById('library').hidden=true;document.getElementById('library').inert=true;
    document.getElementById('room').hidden=true;
    status.textContent=message;input.value='';
    if(loadingFinished){page.hidden=false;input.focus({preventScroll:true})}
    window.dispatchEvent(new Event('porcini-locked'));
  }
  function grant(candidate,expiresAt){
    key=candidate;until=expiresAt;clearTimeout(expiryTimer);
    submit.disabled=false;
    expiryTimer=setTimeout(()=>lock('A week has passed. Enter our code to settle in again.'),Math.max(0,until-Date.now()));
    page.hidden=true;input.value='';document.body.classList.remove('locked');
    const library=document.getElementById('library');library.hidden=false;library.inert=false;
    window.dispatchEvent(new Event('porcini-unlocked'));
  }
  async function afterLoading(){
    loadingFinished=true;
    page.hidden=false;submit.disabled=true;status.textContent='Preparing your tapes…';
    try{
      await configReady;
      if(!crypto.subtle)throw new Error('Secure browser required');
      let saved=null;try{saved=JSON.parse(localStorage.getItem(STORE))}catch{}
      const now=Date.now();
      if(saved&&saved.version===config.version&&Number.isFinite(saved.issuedAt)&&Number.isFinite(saved.expiresAt)&&saved.issuedAt<=now&&saved.expiresAt>now&&saved.expiresAt-saved.issuedAt===WEEK){
        try{const candidate=await crypto.subtle.importKey('raw',from64(saved.key),{name:'AES-GCM'},false,['decrypt']);await verify(candidate);grant(candidate,saved.expiresAt);return}catch{}
      }
      lock();
    }catch{lock('The tapes could not load. Check your connection and refresh this page.');submit.disabled=true}
  }
  form.addEventListener('submit',async event=>{
    event.preventDefault();if(submit.disabled)return;
    if(Date.now()<nextTry){status.textContent='Take a little breath, then try again.';return}
    if(!input.value){status.textContent='Enter our shared code first.';input.focus();return}
    submit.disabled=true;submit.textContent='Opening the tapes…';status.textContent='';
    try{
      await configReady;
      const material=await crypto.subtle.importKey('raw',new TextEncoder().encode(input.value),{name:'PBKDF2'},false,['deriveBits']);
      const raw=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',salt:from64(config.salt),iterations:config.iterations,hash:'SHA-256'},material,256));
      const candidate=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']);
      await verify(candidate);
      const issuedAt=Date.now(),expiresAt=issuedAt+WEEK;
      try{localStorage.setItem(STORE,JSON.stringify({version:config.version,key:to64(raw),issuedAt,expiresAt}))}catch{status.textContent='Unlocked for this visit. Browser storage is unavailable.'}
      raw.fill(0);attempts=0;nextTry=0;grant(candidate,expiresAt);
    }catch{attempts++;nextTry=Date.now()+Math.min(15000,1000*Math.max(1,attempts-2));status.textContent='That code doesn’t fit this tape. Try again.';input.value='';input.focus()}
    finally{submit.disabled=false;submit.textContent='Unlock the tapes'}
  });
  async function getAudio(id){
    if(!valid()){lock('Enter our code to continue the story.');throw new Error('Locked')}
    if(audioURLs.has(id))return audioURLs.get(id);
    if(pendingAudio.has(id))return pendingAudio.get(id);
    const activeKey=key,track=config.tracks.find(item=>item.id===id);
    if(!track)throw new Error('Unknown tape');
    const task=(async()=>{
      const response=await fetch(track.path);if(!response.ok)throw new Error('Audio unavailable');
      const plain=await crypto.subtle.decrypt({name:'AES-GCM',iv:from64(track.iv)},activeKey,await response.arrayBuffer());
      if(!valid()||key!==activeKey)throw new Error('Access expired');
      const url=URL.createObjectURL(new Blob([plain],{type:track.type}));audioURLs.set(id,url);return url;
    })();
    pendingAudio.set(id,task);
    try{return await task}finally{pendingAudio.delete(id)}
  }
  function checkExpiry(){if(key&&!valid())lock('A week has passed. Enter our code to settle in again.')}
  document.addEventListener('visibilitychange',checkExpiry);window.addEventListener('pageshow',checkExpiry);
  document.getElementById('lock-tapes').addEventListener('click',()=>lock('The tapes are locked. Come back whenever you’re ready.'));
  window.PorciniLock=Object.freeze({afterLoading,isUnlocked:valid,getAudio,lock});
})();
