;(()=>{
  'use strict'
  const $=id=>document.getElementById(id)
  const {min,max,sin,PI}=Math
  const clamp=x=>max(0,min(1,x))
  const mix=(a,b,t)=>a+(b-a)*t
  const ramp=(x,a,b)=>clamp((x-a)/(b-a))
  const smooth=(x,a,b)=>{const t=ramp(x,a,b);return t*t*(3-2*t)}
  const put=(el,text)=>{if(el.textContent!==text)el.textContent=text}
  const hide=(el,hidden)=>{if(el.hidden!==hidden)el.hidden=hidden}
  const prompt='Write a subject line and preview text for our cobalt low-tops.'
  if ('scrollRestoration' in history) history.scrollRestoration='manual'
  const stage=$('stage'),glass=$('glass'),paper=$('paper')
  const chat=$('chat'),email=$('klaviyo'),gTab=$('gTab'),kTab=$('kTab'),host=$('host')
  const composer=$('composer'),question=$('question'),greeting=$('greeting'),message=$('message')
  const answer=$('answer'),conversation=$('conversation'),sub=$('subject'),preview=$('preview')
  const subjectField=$('subjectField'),previewField=$('previewField'),send=$('send')
  const pointer=$('pointer'),menu=$('menu'),next=$('next'),replay=$('replay')
  put(message,prompt)
  // Register the browser in the four original glass corners. The room and
  // the display share a camera. There is only one head and one monitor case.
  const quad=[[458.72,525.45],[676.25,533.03],[676.25,677.68],[458.89,662.25]]
  function projection([[x0,y0],[x1,y1],[x2,y2],[x3,y3]]){
    const dx1=x1-x2,dx2=x3-x2,dx3=x0-x1+x2-x3
    const dy1=y1-y2,dy2=y3-y2,dy3=y0-y1+y2-y3
    const det=dx1*dy2-dx2*dy1
    const g=(dx3*dy2-dx2*dy3)/det/1120,h=(dx1*dy3-dx3*dy1)/det/766
    return new DOMMatrix([(x1-x0)/1120+g*x1,(y1-y0)/1120+g*y1,0,g,
      (x3-x0)/766+h*x3,(y3-y0)/766+h*y3,0,h,0,0,1,0,x0,y0,0,1])
  }
  const screen=projection(quad)
  let w,h,phone,base,first,near,prior=-1,cameraAt=-1,metrics
  const center=screen.transformPoint({x:560,y:383})
  const cx=center.x/center.w, cy=center.y/center.w
  function layout(){
    w=stage.clientWidth;h=stage.clientHeight;phone=w<=h
    const frame=window.dayLayout(w,h)
    const {left,top}=frame
    base=frame.base
    first=[left+cx*base,top+cy*base]
    near=phone?[w*.5,h*.545,min(w/(w/h<=.7?144:231),h*.622/151)]:
      [w*.615,h*.495,min(w*.686/217.5,h*.799/151)]
    route.layout();titles.layout(route.wall,frame);drawn=NaN
    cameraAt=-1

  }
  let worldBase,zoomBase
  function camera(u){
    const z=smooth(u,0,1)-smooth(u,10,11)
    if(cameraAt===z)return
    cameraAt=z
    const scale=base*Math.pow(near[2]/base,z)
    const a=scale,b=-.019*z*scale,c=.004*z*scale,d=scale*(1+.048*z)
    const tx=mix(first[0],near[0],z)-cx*a-cy*c,ty=mix(first[1],near[1],z)-cx*b-cy*d
    const world=new DOMMatrix([a,b,c,d,tx,ty])
    worldBase=world
    zoomBase=scale
    applyCamera(world,scale,z)
  }
  let cameraMatrix
  function applyCamera(world,scale,z=0){
    cameraMatrix=world
    glass.style.transform=world.multiply(screen).toString()
    // Prefilter fine print as the glass recedes. Otherwise a single letter
    // can flicker between a black dot and a white one across the room.
    const blur=min(3.2,max(0,.41/(scale*.165*(devicePixelRatio||1))-.66))
    glass.style.filter=blur>.05?'blur('+blur.toFixed(2)+'px)':'none'
    // At phone width the office rises into the headline on the approach.
    // Keep paper under the words until the headline has left the frame.
    paper.style.opacity=phone?
      max(1-smooth(z,.10,.38),smooth(z,.41,.81)):smooth(z,.09,.9)
  }
  function box(el){
    let x=0,y=0,node=el
    while(node&&node!==glass){
      x+=node.offsetLeft+(node.offsetParent?.clientLeft||0)
      y+=node.offsetTop+(node.offsetParent?.clientTop||0)
      node=node.offsetParent
    }
    return {x,y,w:el.offsetWidth,h:el.offsetHeight}
  }
  function at(rect,x=.5,y=.5){return [rect.x+rect.w*x,rect.y+rect.h*y]}
  // Measure on the unprojected 1120 x 766 page, avoiding a forced layout
  // on every frame. Recompute for the phone crop, font load and orientation.
  function measure(){
    chat.hidden=conversation.hidden=false
    composer.classList.add('multiline')
    composer.style.top='246px'
    put(question,prompt)
    const submit=at(box(send)),source=[box(sub),box(preview)]
    email.hidden=false
    const fields=[box(subjectField),box(previewField)]
    metrics={submit,source,fields,g:at(box(gTab),.52),k:at(box(kTab),.47)}
  }
  function arc(start,end,t,bow=0){
    return [mix(start[0],end[0],t)+bow*sin(t*PI),mix(start[1],end[1],t)]
  }
  function press(u,...times){
    return times.reduce((k,x)=>min(k,.79+.21*smooth(Math.abs(u-x),0,.105)),1)
  }
  function drawPointer(p,s,text=false){
    pointer.style.transform='translate3d('+(p[0]-1)+'px,'+(p[1]-1)+'px,0) scale('+s+')'
    pointer.classList.toggle('text',text)
  }
  function context(copy,pos){
    hide(menu,false)
    menu.style.transform='translate('+pos[0]+'px,'+pos[1]+'px)'
    put(menu.querySelector('strong'),copy?'Copy':'Paste')
    put(menu.querySelector('span'),copy?'⌘C':'⌘V')
  }
  function transfer(u){
    // One four-action phrase per field. Re-using the exact same rhythm
    // makes the second trip recognizable before the new words even land.
    const n=u>=6.5?1:0,t=u-3-4*n,{g,k,source,fields}=metrics
    const rect=source[n],dest=fields[n],start=at(rect,.009),end=at(rect,.99)
    const copied=[end[0]-105,end[1]+18],here=[copied[0]+82,copied[1]+29]
    const entry=[dest.x+20,dest.y+dest.h/2]
    const pasted=[entry[0]+156,entry[1]+16],there=[pasted[0]+89,pasted[1]+31]
    const last=at(fields[0],.72)
    const begin=n?g:[metrics.submit[0]-40,metrics.submit[1]-25]
    const typing=smooth(t,.23,.724)
    sub.style.setProperty('--selected', (n===0&&t<1.53?typing*100:0)+'%')
    preview.style.setProperty('--selected',(n===1&&t<1.53?typing*100:0)+'%')
    const selecting=t>=.2&&t<.77
    let pos
    if(t<.23)pos=arc(begin,start,smooth(t,n?-.185:.025,.23),-13)
    else if(t<.76)pos=arc(start,end,typing)
    else if(t<1.14)pos=arc(end,here,smooth(t,.76,.966),13)
    else if(t<1.53)pos=arc(here,k,smooth(t,1.14,1.51),57)
    else if(t<1.95)pos=arc(k,entry,smooth(t,1.55,1.91),-36)
    else if(t<2.62)pos=arc(entry,there,smooth(t,1.95,2.425),12)
    else if(n||t<3.12)pos=arc(there,n?at(dest,.82):last,smooth(t,2.62,3),17)
    else pos=arc(last,g,smooth(t,3.12,3.49),-15)
    // Keep the Copy menu legible at rest. Paste has its own pointer move,
    // a selected menu item and a separate, settled view of the filled field.
    if(t>=.76&&t<1.13)context(true,copied)
    else if(t>=1.945&&t<2.6)context(false,pasted)
    else hide(menu,true)
    if(u>=6.5&&u<6.815)pos=g
    drawPointer(pos,press(t,1.07,1.51,1.909,2.53,3.48),selecting||t>=1.874&&t<1.95)
  }
  function browser(u){
    const kl=(u>=4.53&&u<6.5)||u>=8.53
    hide(chat,kl);hide(email,!kl)
    gTab.classList.toggle('active',!kl);kTab.classList.toggle('active',kl)
    put(host,kl?'klaviyo.com':'chatgpt.com')
    const sent=u>=2.215
    const length=Math.floor(prompt.length*ramp(u,1.025,1.94))
    const writing=!sent&&length>0
    hide(greeting,sent);hide(conversation,!sent)
    put(question,writing?prompt.slice(0,length):'')
    composer.classList.toggle('multiline',writing)
    composer.style.top=(sent?552:writing?246:272)+'px'
    hide(send.firstElementChild,writing);hide(send.lastElementChild,!writing)
    answer.style.clipPath='inset(0 -8px '+(100-100*smooth(u,2.378,2.98))+'% -8px)'
    put(subjectField.firstElementChild,u>=5.6?sub.textContent:'')
    put(previewField.firstElementChild,u>=9.6?preview.textContent:'')
    subjectField.classList.toggle('focus',u>=4.901&&u<6.5)
    previewField.classList.toggle('focus',u>=8.901)
    if(u>=3){transfer(u)}
    else{
      hide(menu,true)
      sub.style.setProperty('--selected','0%')
      preview.style.setProperty('--selected','0%')
      const from=w/h<=.7?[313,414]:[303,414]
      const end=metrics.submit
      const pos=arc(arc(from,end,smooth(u,1.86,2.13),38),[end[0]-40,end[1]-25],smooth(u,2.22,2.92))
      drawPointer(pos,press(u,2.16),u<1.078)
      pointer.style.opacity=1-smooth(u,1.025,1.11)+smooth(u,1.81,1.94)
    }
    if(u>=3)pointer.style.opacity=1
  }
  // Both manual steps and Play story use the original illustration keys.
  const source=Array.from({length:48},()=>({}))
  const route=window.mountPassage(source)
  if(source.length!==101||source[68].id!=='team')throw Error('Office illustration has changed')
  const titles=window.officeTitles($('firstHeading'),$('relayHeading'),source,()=>{goLink('start');playback.start()})
  const stock=window.stockDesk({projection,applyCamera})
  const keys=[-1,0,1,3,4,5,6,7,8,9,10,11,12,13,14,15,47,50,52,55,57,60,63,66,68,71,74,76,77,78,80,83,84,86,88,91,92,95,96,98,99,100,101,104]
  const captions=[
    ['start','Your team works across tools. Your team directs agents.'],
    ['office','AI helps, but the work is done by you.'],
    ['arrive','Maya has ChatGPT and Klaviyo open in two tabs.'],
    ['answer','ChatGPT suggests the subject and preview text for a shoe launch.'],
    ['copy-subject','Maya selects and copies the suggested subject.'],
    ['switch-to-email','She switches to Klaviyo and chooses Paste.'],
    ['paste-subject','The subject is in Klaviyo. The preview text is still blank.'],
    ['before-send','Back in the office. Is every size in stock?'],
    ['stock-question','Nina in operations sees Maya’s question in Slack about the Cobalt launch.'],
    ['stock-log','She opens the launch sheet with two warehouses and preorders by size.'],
    ['stock-formula','In E2, Nina adds the two receipts and subtracts preorders.'],
    ['stock-first','The first size has 26 pairs left. Nina reaches for the fill handle.'],
    ['stock-result','Nina fills the column. All 120 pairs in US size 8 are reserved.'],
    ['stock-reply','She returns to Maya’s question in Slack.'],
    ['stock-write','Nina types a reply. Hold size 8. All 120 pairs are reserved.'],
    ['stock-post','Nina sends the update to the launch channel.'],
    ['downstairs','AI helps, but the work is done by you.'],
  ]
  const stops=keys.map((key,i)=>{
    const [id,description]=captions[i]||[source[key]?.id,source[key]?.description]
    if(key===101)return {id:'outcome',description:'You prompt. AI does the work.',walk:true,duration:490,fastDuration:240}
    if(key===104)return {id:'desktop',description:'About a2c. Join the waitlist. What would you like to hand off to agents?',walk:true,duration:970,fastDuration:440}
    const moving=[0,1,7,8,86,88].includes(key)||(key>=47&&key<=71)
    const duration=moving?([0,1,7,47,71].includes(key)?645:key===8?735:430):1120
    const caption=key===55?{id:'doors',description:'Now see how it should work.'}:{id,description}
    return {...caption,duration,walk:moving,fastDuration:Math.round(duration*.47)}
  })
  const end=keys.length-1
  const stopFor=key=>keys.indexOf(key)
  const entries={start:0,dayform:1,compare:1,check:stopFor(8),sizes:stopFor(12),manual:stopFor(47),
    doors:stopFor(55),relay:stopFor(68),team:stopFor(68),marketing:stopFor(71),mira:stopFor(71),drafts:stopFor(83),exclude:stopFor(83),recall:stopFor(92),
    operations:stopFor(88),jules:stopFor(88),result:stopFor(99),memory:stopFor(100),outcome:stopFor(101),desktop:end,about:end}
  const cover=$('cover'),nav=$('routeNav'),header=document.querySelector('.openingNav')
  const [dayProgress,relayProgress]=header.querySelectorAll('.progress i')
  let playing=false
  let drawn=NaN,through=0
  // The wide office is one shared stop. The laptop moves in office space,
  // then the camera rejoins the existing corridor at key 47.
  function routeVisible(x,paused=false){
    // A paused visitor must be able to resume until the desktop is interactive.
    const pausedAtEnd=paused&&x>end-.73&&x<end
    nav.hidden=(!pausedAtEnd&&x>=end-.45)||(x===0&&!playing)
    nav.style.opacity=pausedAtEnd?1:1-smooth(x,end-.73,end-.45)
  }
  function render(x){
    const waiting=x>through&&x!==end
    if(waiting)x=through
    const a=Math.floor(x),b=Math.min(end,a+1)
    const local=x-a
    const u=keys[a]===15?15+local:mix(keys[a],keys[b],local)
    // 47 resets the paper at the exit. Keep the final background pose
    // without activating that reset when the camera is inside the laptop.
    const pos=u>=47?47:u>=7.9?46:max(0,u)
    if(u!==drawn){
      const onLaptop=u>7&&u<16
      const moving=onLaptop||drawn>7&&drawn<16
      drawn=u
      if(moving)cameraAt=-1
      camera(u<=6?u:min(11,10+u-6))
      browser(min(6,pos))
      stock.draw(u,worldBase,w,h)
    }
    const opening=x<1
    const coverLocked=waiting&&through===0
    cover.hidden=!opening&&!coverLocked
    cover.inert=x>0&&!coverLocked
    if(!cover.hidden)animateSpread(coverLocked?0:x)
    if(opening)cameraAt=-1
    if(x!==end)route.draw(max(0,u-47),cameraMatrix,pos)
    titles.draw(u,route.screen,route.doorWall)
    $('waiting').hidden=!waiting
    routeVisible(x)
    // Keep the site header until the monitor turns into the app's own bar.
    header.hidden=u>=102.23
    header.inert=u>102.05
    header.style.opacity=1-smooth(u,101.7,102.23)
    header.style.setProperty('--reading',smooth(x,.22,.85))
    dayProgress.style.setProperty('--played',clamp(x/entries.doors))
    relayProgress.style.setProperty('--played',clamp((x-entries.doors)/(entries.outcome-entries.doors)))
    if(x===0 && prior>0)titles.desk.film.reset()
    if(Number.isInteger(x)&&prior!==x)put($('spoken'),stops[x].description)
    prior=x
  }
  let front
  function measureSpread(){
    const spread=$('spread'),img=$('today').querySelector('img')
    const hidden=cover.hidden;cover.hidden=false
    front={y:spread.offsetTop,width:img.offsetWidth,left:spread.offsetLeft+img.offsetLeft,
      top:spread.offsetTop+img.offsetTop-stage.offsetTop,frame:window.dayLayout(w,h)}
    cover.hidden=hidden
  }
  function animateSpread(x){
    const t=smooth(x,0,1)
    if(x){
      // The title and the second room move away from the original live
      // drawing. There is only one camera, right down to the browser tabs.
      const k=mix(front.width/1586,base,t)
      const dx=mix(front.left,front.frame.left,t)
      const dy=mix(front.top+790*front.width/1586,front.frame.top,t)
      applyCamera(new DOMMatrix([k,0,0,k,dx,dy]),k,0)
      paper.style.opacity=t*(phone?1:0)
    }
    cover.style.setProperty('--fade',1-smooth(x,0,.36))
    cover.style.setProperty('--open',t)
    cover.classList.toggle('travelling',x>0)
  }
  layout();measure();measureSpread()
  $('cover').after($('waiting'))
  const controller=window.makeScroll({
    stops,render,goLink,onInput:()=>playback.stop(),toggle:()=>playback.toggle()
  })
  const playback=window.makePlayback({controller,keys,limit:()=>through,change(active){
    playing=active
    nav.classList.toggle('running',active)
    routeVisible(controller.position,!active)
  }})
  function seek(x){playback.stop();controller.go(x)}

  // The waitlist pauses at the current frame. The same form lands on the desktop.
  const signup=$('waitlist-dialog')
  const resolveName=name=>({film:'about',contact:'waitlist'})[name]||name
  const hash=()=>resolveName(location.hash.slice(1)||'start')
  const replace=(key,pos,under)=>history.replaceState({key,pos,under},'', '#'+key)
  function closeAll(){
    titles.desk.film.pause()
    if(signup.open)signup.close()
  }
  function restore(state){
    playback.stop()
    closeAll()
    const key=hash()
    const pos=state?.pos??entries[key]??0
    controller.go(pos)
    if(key==='about')titles.desk.film.open()
    else if(key==='waitlist')window.openWaitlist()
  }
  function goLink(name){
    const key=resolveName(name)
    if(key!=='waitlist'&&!Object.hasOwn(entries,key))return
    if(key==='waitlist')playback.pause()
    else playback.stop()
    controller.freeze()
    const here=controller.position
    if(key==='about' && here===end){
      titles.desk.film.open(true)
      return
    }
    const under=here===end?'desktop':hash()
    replace(under,here)
    closeAll()
    const target=key==='waitlist'?here:entries[key]
    history.pushState({key,pos:target,under},'', '#'+key)
    if(key==='dayform'&&here===0)controller.next()
    else if(target!==here)controller.go(target)
    if(key==='about')titles.desk.film.open(true)
    else if(key==='waitlist')window.openWaitlist()
  }
  signup.addEventListener('close',()=>{
    if(!signup.open&&hash()==='waitlist'){
      const pos=controller.position
      replace(history.state?.under||(pos===end?'desktop':'start'),pos)
    }
  })
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href^="#"],[data-view]')
    if(!link||e.defaultPrevented||e.metaKey||e.ctrlKey||e.altKey||e.shiftKey)return
    e.preventDefault()
    goLink(link.dataset.view||link.hash.slice(1))
    if(link.id==='skip-story'){
      // Re-entering from a minimized film or a stock replay keeps that state.
      const target=document.querySelector('#desk-film:not([hidden]) :is(#desk-film-title,#stock-back):not([hidden]), #desktop [data-view="about"]:not([hidden])')
      target?.focus({preventScroll:true})
    }
  })
  addEventListener('popstate',e=>restore(e.state))
  history.scrollRestoration='manual'
  if(!location.hash||location.hash==='#start')seek(0)
  else restore(history.state)
  function resize(){layout();measure();measureSpread();render(controller.position)}
  addEventListener('resize',resize)
  const firstPaint=Promise.all([document.fonts.ready,route.firstRoom])
  const ready=Promise.all([titles.ready,firstPaint,route.roomReady,route.marketing,route.stock,route.ready].map(async(p,i)=>{
    await p
    if(i===0)return
    await firstPaint
    through=Math.max(through,[0,entries.manual,entries.team,stopFor(84),stopFor(100),end][i])
    stage.classList.add('ready')
    resize()
  })).catch(err=>{
    $('waiting').hidden=false
    put($('waiting'),'The illustration couldn’t load. Reload the page to try again.')
    console.error(err)
    throw err
  })
  window.story={ready,stops,keys,get position(){return controller.position},go:seek,sample:seek,open:goLink}
})()
