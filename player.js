const toggle=document.getElementById('toggle');
const slider=document.getElementById('seek');
const clock=document.getElementById('time');
const status=document.getElementById('status');
const format=seconds=>Math.floor(seconds/60)+':'+String(Math.floor(seconds%60)).padStart(2,'0');
window.addEventListener('nagoya-ready',()=>{
  const film=window.nagoyaFilm;
  slider.max=film.duration;
  toggle.disabled=false;
  slider.disabled=false;
  status.hidden=true;
  const refresh=()=>{
    const position=film.position();
    slider.value=position;
    slider.setAttribute('aria-valuetext',format(position));
    clock.value=format(position)+' / '+format(film.duration);
    toggle.textContent=film.isPlaying()?'暫停':position>=film.duration?'重播':'播放';
  };
  toggle.addEventListener('click',()=>{
    if(film.isPlaying())film.pause();else film.play();
    refresh();
  });
  slider.addEventListener('input',()=>{film.seek(Number(slider.value));refresh()});
  window.addEventListener('nagoya-time',refresh);
  refresh();
});
function showFailure(){
  status.textContent='動畫載入失敗，請確認瀏覽器支援 WebGL，然後重新整理。';
}
window.addEventListener('nagoya-error',showFailure);
if(window.filmError)showFailure();

window.addEventListener('error',event=>{
  if(/(?:^|\/)film\.js$/.test(event.filename||''))showFailure();
});
