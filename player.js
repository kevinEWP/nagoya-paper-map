const toggle=document.getElementById('toggle');
const slider=document.getElementById('seek');
const clock=document.getElementById('time');
const status=document.getElementById('status');
const surface=document.getElementById('surface');
const controls=document.getElementById('controls');
const format=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');

window.addEventListener('nagoya-ready',()=>{
  const film=window.nagoyaFilm;
  let hideTimer=0;
  slider.max=film.duration;
  toggle.disabled=false;
  slider.disabled=false;
  surface.disabled=false;
  status.hidden=true;

  function setControls(visible){
    clearTimeout(hideTimer);
    if(!visible&&controls.contains(document.activeElement))surface.focus({preventScroll:true});
    controls.inert=!visible;
    surface.setAttribute('aria-expanded',String(visible));
  }
  function scheduleHide(){
    clearTimeout(hideTimer);
    if(film.isPlaying()){
      hideTimer=setTimeout(()=>{
        if(!controls.querySelector(':focus-visible'))setControls(false);
      },2400);
    }
  }
  function refresh(){
    const position=film.position();
    slider.value=position;
    slider.setAttribute('aria-valuetext',format(position));
    clock.value=format(position)+' / '+format(film.duration);
    toggle.textContent=film.isPlaying()?'暫停':position>=film.duration?'重播':'播放';
    if(!film.isPlaying()&&controls.inert)setControls(true);
  }
  toggle.addEventListener('click',()=>{
    if(film.isPlaying()){
      film.pause();
      setControls(true);
    }else{
      film.play();
      setControls(false);
    }
    refresh();
  });
  surface.addEventListener('click',event=>{
    setControls(true);
    if(event.detail===0)toggle.focus({preventScroll:true});
    scheduleHide();
  });
  slider.addEventListener('input',()=>{film.seek(Number(slider.value));scheduleHide()});
  slider.addEventListener('pointerdown',()=>clearTimeout(hideTimer));
  slider.addEventListener('pointerup',scheduleHide);
  slider.addEventListener('pointercancel',scheduleHide);
  controls.addEventListener('focusout',scheduleHide);
  window.addEventListener('nagoya-time',refresh);
  setControls(true);
  refresh();
});

function showFailure(){
  status.textContent='動畫載入失敗，請確認瀏覽器支援 WebGL，然後重新整理。';
}
window.addEventListener('nagoya-error',showFailure);
if(window.filmError)showFailure();
window.addEventListener('error',event=>{
  if(/(?:^|\/)film\.js(?:\?|$)/.test(event.filename||''))showFailure();
});
