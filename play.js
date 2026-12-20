// Play story is opt-in. The next manual step resumes at the last painted frame.
// Each cue lists travel time, then time on the actual result, in milliseconds.
window.makePlayback=function({controller,keys,limit,change}){
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  const button=document.getElementById('playback'),start=document.getElementById('watch')
  const play=button.innerHTML
  const pauseIcon='<svg aria-hidden="true" width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="10" cy="10" r="9"/><path d="M8 6v8m4-8v8" stroke-width="2.2"/></svg>'
  const timing={
    // The brief, the clipboard and the email.
    0:[585,468],1:[648,297],3:[679,342],4:[300,225],5:[403,234],6:[277,450],
    // Stock check and the Slack reply.
    7:[545,99],8:[593,702],9:[253,180],10:[363,144],11:[221,63],
    12:[292,756],13:[221,72],14:[482,270],15:[205,621],
    // Brake at the two signs and leave time to read before the second door opens.
    47:[648,306],50:[348,0],52:[205,0],55:[420,1200],57:[390,0],
    60:[300,0],63:[269,0],66:[269,0],68:[253,405],
    // Excluding the 850 preorders, asking for a budget and saving the drafts.
    71:[585,171],74:[1169,279],76:[458,153],77:[245,531],78:[245,801],
    80:[498,198],83:[774,832],84:[356,585],
    // Receiving uses the same 850 preorders before preparing the report.
    86:[490,59],88:[514,171],91:[1225,243],92:[277,1264],95:[995,828],
    96:[324,189],98:[608,90],99:[427,855],100:[403,549],
    101:[553,549],104:[838,0]
  }
  const total=keys.slice(1).reduce((sum,key)=>sum+timing[key][0]+timing[key][1],0)
  const length=Math.ceil(total/1000)
  const label='Play story · '+length+'s'
  start.title='Play story · '+length+' seconds'
  start.querySelector('span').textContent=label
  let active=false, frame=0, last=0, previous=0, focusNext=false
  let step=0, elapsed=0, origin=0, duration=0
  function cue(u){
    step=Math.floor(u)+1
    origin=u
    elapsed=0
    if(step<keys.length)duration=timing[keys[step]][0]*(step-u)
  }
  function toggle(running){
    active=running
    change(active)
    button.innerHTML=active?pauseIcon:play
    button.title=active?'Pause story':'Play story'
    button.setAttribute('aria-label',button.title)
    start.setAttribute('aria-label',active?button.title:start.title)
    start.classList.toggle('is-playing',active)
    start.querySelector('span').textContent=active?button.title:label
  }
  function pause(){
    if(!active)return
    cancelAnimationFrame(frame)
    toggle(false)
  }
  function tick(now){
    if(!active)return
    if(Math.abs(controller.position-previous)>.00001||document.hidden||document.querySelector('dialog[open]')){
      pause()
      return
    }
    const dt=Math.max(0,Math.min(66,now-last))
    last=now
    if(step<=limit()){
      elapsed+=dt
      const t=Math.min(1,elapsed/duration)
      // No easing between consecutive steps of the walk through the corridor.
      const walk=step>=17&&step<=24
      const travel=keys[step]===55?t+t*t*(1-t):keys[step]===57?t*t*(2-t):t
      const k=reduced.matches?Number(t===1):walk?travel:(.45*t+.55*t*t*(3-2*t))
      const x=t===1?step:origin+(step-origin)*k
      // The control fades out before the workspace can accept focus.
      if(step===keys.length-1&&document.activeElement===button)focusNext=true
      if(x!==previous){controller.present(x);previous=x}
      if(elapsed>=duration+timing[keys[step]][1]){
        if(step===keys.length-1){
          pause()
          if(focusNext){
            const target=document.querySelector('#desk-film:not([hidden]) :is(#film-start,video):not([hidden]), #desktop [data-view="about"]:not([hidden])')
            target?.focus({preventScroll:true})
          }
          return
        }
        cue(step)
      }
    }
    frame=requestAnimationFrame(tick)
  }
  function run(){
    if(active)return
    const x=controller.position
    if(x>=keys.length-1)return
    focusNext=false
    controller.freeze()
    if(!step||previous!==x)cue(x)
    previous=x
    toggle(true)
    if(document.activeElement===start)button.focus({preventScroll:true})
    last=performance.now()
    frame=requestAnimationFrame(tick)
  }
  function stop(){
    pause()
    step=0
  }
  function switchState(){active?pause():run()}
  start.onclick=run
  button.onclick=switchState
  addEventListener('pagehide',pause)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
  return {pause,stop,start:run,toggle:switchState}
}
