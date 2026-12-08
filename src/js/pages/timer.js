let timerId;
const timer={total:15*60,remaining:15*60,end:0,selection:'900',done:false};
let audio;
function timerPage(){
 return title('Practice timer','Extended practice and exam-pace presets')+
 `<div class="panel"><div class="controls"><label for="preset">Preset</label> <select id="preset">
 <optgroup label="Extended practice"><option value="900">Part (a) · 15 min</option><option value="1500">Part (b) · 25 min</option><option value="3000">Part (c) · 50 min</option></optgroup>
 <optgroup label="Exam pace"><option value="360">Part (a) · 6 min</option><option value="660">Part (b) · 11 min</option><option value="1200">Part (c) · 20 min</option><option value="2400">One Paper 1 question · 40 min</option><option value="6300">Paper 2 · 105 min</option></optgroup></select></div>
 <div id="clock" class="clock" role="timer"></div><progress id="timer-progress" class="progress time-progress" aria-label="Elapsed practice time"></progress>
 <div class="controls"><button class="primary" data-do="start-timer">Start</button><button data-do="pause-timer">Pause</button><button data-do="reset-timer">Reset</button></div><p id="timer-status" class="status" aria-live="polite"></p></div>
 <p class="note">Use extended practice when you are learning to plan and check longer answers. For a timed Paper 1, use about 40 minutes per complete question.</p>`;
}
function displayTimer(){
 const clock=$('#clock');
 if(!clock)return;
 const s=timer.remaining;
 clock.textContent=`${Math.floor(s/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`;
 $('#timer-progress').max=timer.total;$('#timer-progress').value=timer.total-s;
 $('[data-do=start-timer]').disabled=!!timer.end;
 $('[data-do=pause-timer]').disabled=!timer.end;
 $('#timer-status').textContent=timer.done?'Time’s up. Review your answer.':'';
}
function resetTimer(){
 clearInterval(timerId);timer.end=0;timer.done=false;timer.remaining=timer.total;displayTimer();
}
function tickTimer(){
 timer.remaining=Math.max(0,Math.ceil((timer.end-Date.now())/1000));
 if(timer.remaining===0){
  clearInterval(timerId);timer.end=0;timer.done=true;
  if(audio?.state==='running'){
   const o=audio.createOscillator(), gain=audio.createGain();
   o.frequency.value=700;o.connect(gain);gain.connect(audio.destination);
   const t=audio.currentTime;gain.gain.setValueAtTime(.13,t);gain.gain.exponentialRampToValueAtTime(.001,t+.43);
   o.start(t);o.stop(t+.45);
  }
 }
 displayTimer();
}
function startTimer(){
 if(timer.end)return;
 if(!timer.remaining)resetTimer();
 try{audio??=new (window.AudioContext||window.webkitAudioContext)();audio.resume().catch(()=>{});}catch{}
 timer.end=Date.now()+timer.remaining*1000;
 timerId=setInterval(tickTimer,150);tickTimer();
}
function pauseTimer(){
 if(!timer.end)return;
 tickTimer();clearInterval(timerId);timer.end=0;displayTimer();
}

registerPage('timer', { label: 'Timer', render: timerPage, after: () => { $('#preset').value = timer.selection; displayTimer(); } });
registerAction('start-timer', startTimer);
registerAction('pause-timer', pauseTimer);
registerAction('reset-timer', resetTimer);
onChange('preset', field => { timer.selection = field.value; timer.total = Number(field.value); resetTimer(); });
