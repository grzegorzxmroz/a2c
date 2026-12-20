// One reversible playhead for both companies. Based on q27's door controller.
// An isolated wheel notch, key or short stroke asks for exactly one stop.
// A continuous input can cross a scene without starting a queue of movies.
;(() => {
  'use strict'
  window.makeScroll = function makeScroll({stops, render, container}) {
    if (!stops?.length || !container || typeof render !== 'function') {
      throw new TypeError('Expected stops, render and a story container')
    }
    const last = stops.length - 1
    const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x))
    // Narrow, readable regions of the original drawings. During a quick
    // pass spend more of the motion here, without pausing or running a timer.
    // [visible distance before the stop, distance after, extra ms in transit]
    const cues={
      'stock-question':[.11,.22,161],'stock-result':[.13,.37,268],'stock-post':[.11,.21,162],
      'copy-subject':[.17,.23,200],'switch-to-email':[.11,.50,240],
      downstairs:[.15,.22,275],team:[.3,.22,200],
      'mira-ads':[.18,.15,210],'mira-question':[.22,.21,240],
      'mira-drafts':[.12,.15,250],'jules-preview':[.10,.14,220],
      'mira-segment':[.13,.18,220],'jules-send':[.13,.2,245],'jules-question':[.13,.18,240],outcome:[.15,.43,250]
    }
    const landmarks=new Set(['answer','paste-subject','neighbours','marketing',
      'mira-desk','jules-desk','jules-result',...Object.keys(cues)])
    const door=stops.findIndex(s=>s.id==='marketing')
    const team=stops.findIndex(s=>s.id==='team')
    const insideEntry=dir=>dir>0 ? destination>=door&&destination<team
                                 : destination>door&&destination<=team
    const rates=stops.map(({id,duration,walk,fastDuration})=>{
      // The final few centimetres reveal the title after the counter.
      if(id==='team')return [255,fastDuration]
      if(walk)return [duration,fastDuration]
      if(id==='mira-drafts'||id==='jules-result')return [495,220]
      return [clamp(duration*.44,270,440),clamp(duration*.19,153,225)]
    })
    const stride = 400 // CSS pixels per action for native scrollbar / direct seek
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const root = document.documentElement
    const original = [container.style.height, root.style.overscrollBehaviorY, root.style.overflowAnchor]
    root.style.overscrollBehaviorY = 'none'
    root.style.overflowAnchor = 'none'
    const events = new AbortController()
    const listen = (type, fn, passive=true) =>
      window.addEventListener(type, fn, {passive, signal:events.signal})

    let u=0, destination=0, velocity=0, gain=1, frame=0, stamp=0
    let origin=0, lastPush=0
    let wheel=null, finger=null, pageY=0, height=0

    function paint() {
      const y = Math.round(u*stride)
      if (Math.abs(window.scrollY-y)>.5) window.scrollTo({top:y, behavior:'instant'})
      pageY=window.scrollY
      render(u)
    }
    function measure() {
      height=root.clientHeight
      container.style.height=(height+last*stride)+'px'
    }
    function go(value) {
      if (events.signal.aborted || !Number.isFinite(value)) return
      cancelAnimationFrame(frame)
      frame=velocity=0
      wheel=finger=null
      origin=u=destination=clamp(value,0,last)
      paint()
    }
    function resize() {
      measure()
      paint()
    }
    listen('resize',resize)
    listen('scroll',()=>{
      if (root.clientHeight!==height) return resize()
      if (Math.abs(window.scrollY-pageY)>.5) go(window.scrollY/stride)
    })

    // Cruise through intermediate actions when the reader keeps scrolling.
    // Brake only for the current destination. New requests change the path
    // immediately, including during acceleration or deceleration.
    function pace(step,dt){
      // Only soften a passing view. A reader leaving a resting frame or
      // reversing always moves immediately. The scalar never reaches zero.
      if(gain===1||!step||!dt)return step
      const direction=Math.sign(destination-u)
      const k=Math.round(u+direction*step*.5),cue=cues[stops[k].id]
      if(!cue||k===origin||k===destination)return step
      const [a,b,extra]=cue
      // Sample the leading edge too. A single slow frame during a walk
      // can otherwise cross the narrow band of a fully visible headline.
      const center=k+(b-a)*.5
      const look=clamp((center-u)*direction,0,step*.5)
      const t=(u+direction*look-k+a)/(a+b)
      if(t<=0||t>=1)return step
      const weight=6*t*(1-t)*extra/(a+b)
      return step/(1+weight*step/dt)
    }
    function tick(now) {
      frame=0
      const dt=clamp(now-stamp,0,50)
      stamp=now
      const dir=Math.sign(destination-u)
      if (!dir) return
      const edge=dir>0 ? Math.floor(u)+1 : Math.ceil(u)
      const [normal,fast]=rates[edge]
      const rest=now-lastPush
      // Under heavy input, reduce any remaining backlog after release.
      const catchUp=gain>1?clamp((rest-115)/90,0,1):0
      const ms=Math.max(fast,normal/gain)*(1-.29*catchUp)
      const ramp=Math.min(65,ms*.18)
      const cruise=1/(ms-ramp)
      const a=cruise/ramp
      const left=Math.abs(destination-u)
      const ideal=Math.min(cruise, Math.sqrt(2*a*left))
      let step
      if(stops[edge].walk){
        // Exact critically damped response to the latest destination. Each
        // extra notch changes that destination instead of adding timed clips.
        const omega=7.6/ms
        const lag=omega*left-velocity
        const decay=Math.exp(-omega*dt)
        step=Math.min(left,dt/66,left-(left+lag*dt)*decay)
        velocity=Math.min(1/66,(velocity+omega*lag*dt)*decay)
        // Stop the short-step velocity exactly at the boundary with an
        // authored animation, even if a further request is already queued.
        const boundary=dir>0?edge:edge-1
        if(!stops[edge+dir]?.walk && dir*(destination-boundary)>0 && step>=dir*(boundary-u)){
          step=dir*(boundary-u)
          velocity=0
        }
      }else{
        velocity=clamp(ideal, velocity-a*dt, velocity+a*dt)
        step=velocity*dt
      }
      step=pace(step,dt)
      // Distance budget, shared by every cue in a burst. If the last
      // input is already behind us, do not add more time for each cue
      // still in the path. Bound catch-up speed on a very long roll.
      // When a long burst ends just past a cue, give that one exposed
      // frame room to move before catching up. Retarget on the very next
      // input. Leaving a resting cue never incurs this adjustment.
      const passing=cues[stops[destination-dir]?.id]
      const grace=passing&&Math.abs(destination-origin)>2?Math.min(300,passing[2]*.74):0
      const released=rest-grace
      if(gain>1 && released>110 && dt>0){
        const remaining=Math.max(dt,427-released+dt)
        const minimum=Math.min(dt/72,left*dt/remaining)
        step=Math.max(step,minimum*clamp((released-110)/85,0,1))
      }
      if (reduced.matches || step>=left-(stops[edge].walk ? .0045 : 1e-7)) {
        u=destination
        velocity=0
      } else {
        u+=dir*step
      }
      paint()
      if (u!==destination && !frame && !events.signal.aborted) frame=requestAnimationFrame(tick)
    }
    function request(dir) {
      if (events.signal.aborted) return
      const moving=Math.sign(destination-u)
      lastPush=performance.now()
      if (moving===dir) {
        // A long roll can deliver dozens of notches per second. Bound
        // outstanding travel on either side of the current picture.
        const ahead=Math.abs(destination-u)
        const walking=stops[dir>0?Math.floor(u)+1:Math.ceil(u)]?.walk
        if (ahead<(walking?3.55:2.33)) destination=clamp(destination+dir,0,last)
        gain=Math.min(2.4,gain+.85)
      } else {
        // Reverse from what is on screen, forgetting all unrendered travel.
        // Opposite requests in one animation frame cancel each other.
        velocity=0
        origin=Math.round(u)
        gain=moving ? 1.5 : 1
        destination=moving && Number.isInteger(u) ? u :
          clamp(dir>0 ? Math.floor(u)+1 : Math.ceil(u)-1,0,last)
      }
      if (u===destination || frame) return
      stamp=performance.now()
      if (reduced.matches) tick(stamp)
      else frame=requestAnimationFrame(tick)
    }

    const native=e=>e.defaultPrevented || e.target.closest?.(
      'input,textarea,select,[contenteditable]:not([contenteditable=false]),[data-native-scroll]'
    )
    listen('wheel',e=>{
      if (document.fullscreenElement || native(e) || e.ctrlKey || e.metaKey || !e.deltaY || !e.cancelable ||
          Math.abs(e.deltaX)>Math.abs(e.deltaY)) return
      e.preventDefault()
      const dir=Math.sign(e.deltaY)
      const px=Math.abs(e.deltaY)*(e.deltaMode===1 ? 36 : e.deltaMode===2 ? height : 1)
      // Use the time of input, so a busy paint cannot split a single fling.
      const now=e.timeStamp || performance.now()
      const gap=wheel ? now-wheel.time : Infinity
      if(wheel && wheel.dir!==dir && gap<60 && px<clamp(wheel.peak*.20,8,14))return
      // Separate a new push from momentum at the source. Never wait for a
      // transition to finish. A fresh peak can start inside a decaying tail.
      // Let a decaying touchpad stroke settle.
      // An isolated upward fluctuation can be a coalesced tail sample.
      const newPulse=wheel && gap>85 &&
        (gap>170 || (px>=8 && (px>=wheel.prev || px>=18)))
      // Mechanical detents can vary by one or two pixels when coalesced.
      // Repeated samples in the declining tail of a fling are not detents.
      const steady=wheel && Math.abs(px-wheel.prev)<=Math.max(1,px*.06)
      const notch=wheel && steady && px>=16 && (
        (wheel.steady && now-wheel.start>=35) || (gap>=36 && px===wheel.prev))
      const push=wheel && px>=Math.max(14,wheel.peak*.26,wheel.low*1.9,wheel.low+8) &&
          ((wheel.prev>wheel.low && px>wheel.prev) || px>=Math.max(23,wheel.peak*.53,wheel.low*2.8+9))
      if (!wheel || wheel.dir!==dir || newPulse || notch || push) {
        wheel={dir, start:now, sum:0, prev:px, peak:px, low:Infinity, sent:false,
          steady:true,plateau:now}
      }else if(!steady){
        wheel.steady=false
        wheel.plateau=now
      }
      wheel.time=now
      wheel.sum+=px
      wheel.peak=Math.max(wheel.peak,px)
      if (px<.72*wheel.peak) wheel.low=Math.min(px,wheel.low)
      // A sustained even roll advances further. A taper from a single fling
      // keeps its original destination regardless of the total pixel count.
      const rolling=now-wheel.start>=134 && now-wheel.plateau>=95 &&
        px>=8 && px>=wheel.prev
      if ((!wheel.sent && wheel.sum>=6) || rolling) {
        wheel.sent=true
        wheel.start=now
        wheel.sum=0
        request(dir)
      }else if(wheel.sent && wheel.sum>=285 && px>=wheel.peak*.69 &&
          !landmarks.has(stops[destination].id)){
        // Count only the driven part of a long trackpad stroke. A single
        // stroke cannot leak from an arrival into typing or past a question.
        // Bring the three desks into view in two long strokes. Keep the
        // same first threshold for a short stroke and settle on the team.
        wheel.sum-=insideEntry(dir)?120:200
        request(dir)
      }
      wheel.prev=px
    },false)

    listen('touchstart',e=>{
      finger=wheel=null
      // Mobile Chrome may assign touches beside the frame to the video. Keep
      // vertical moves on the story, and horizontal scrubbing in the player.
      if (document.fullscreenElement || native(e) || e.touches.length!==1 || window.visualViewport?.scale>1.01) return
      const p=e.touches[0]
      finger={x:p.clientX,y:p.clientY,dir:0,distance:0,media:!!e.target.closest?.('video')}
    })
    listen('touchmove',e=>{
      if (!finger || e.touches.length!==1 || !e.cancelable) return
      const p=e.touches[0]
      const dy=finger.y-p.clientY
      if (!finger.dir && Math.abs(p.clientX-finger.x)>Math.abs(dy)) {
        if(finger.media)finger=null
        return
      }
      e.preventDefault()
      const dir=Math.sign(dy)
      if (dir===finger.dir) {
        finger.y=p.clientY
        finger.distance+=Math.abs(dy)
      } else if (Math.abs(dy)>=12) {
        finger.dir=dir
        finger.y=p.clientY
        finger.distance=Math.abs(dy)-12
        request(dir)
      } else return
      const stride=clamp(height*.17,96,156)
      while(finger.distance>=stride && !landmarks.has(stops[destination].id)){
        finger.distance-=stride
        request(dir)
      }
    },false)
    listen('touchend',()=>{finger=null})
    listen('touchcancel',()=>{finger=null})
    listen('keydown',e=>{
      if (document.querySelector("dialog[open]") || e.target.closest?.('video') || native(e) || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key===' ' && e.target.closest?.('button,a,[role=button]')) return
      const dir=e.key===' ' ? (e.shiftKey ? -1 : 1) :
        ['ArrowDown','ArrowRight','PageDown'].includes(e.key) ? 1 :
        ['ArrowUp','ArrowLeft','PageUp'].includes(e.key) ? -1 : 0
      if (!dir && e.key!=='Home' && e.key!=='End') return
      e.preventDefault()
      if (!dir) go(e.key==='End' ? last : 0)
      else if (!e.repeat || Math.abs(destination-u)<1) request(dir)
    },false)

    measure()
    go(window.scrollY/stride)
    return {
      get position() {return u},
      go,
      next() {request(1)},
      prev() {request(-1)},
      destroy() {
        if (events.signal.aborted) return
        events.abort()
        cancelAnimationFrame(frame)
        ;[container.style.height, root.style.overscrollBehaviorY, root.style.overflowAnchor]=original
      }
    }
  }
})()
