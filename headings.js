// The story has one voice. All changes are tied to the same playhead.
window.officeTitles=function(day,relay,stops,replay){
  const $=id=>document.getElementById(id)
  const manual=$('manual'),outcome=$('outcome'),doors=$('door-title'),stage=$('stage')
  const veil=$('titlePaper'),desktop=$('desktop')
  const desk=window.makeDesk(desktop,replay)
  const brand=desktop.querySelector('.dk-bar img')
  const mark=brand.cloneNode(false)
  mark.id='approachLogo'
  mark.alt=''
  mark.hidden=true
  desktop.before(mark)
  const stacked=matchMedia('(max-width:740px) and (orientation:portrait), (max-width:900px) and (min-height:820px)')
  let landing,height,inset
  const saved=100
  const ramp=(u,a,b)=>{const x=Math.max(0,Math.min(1,(u-a)/(b-a)));return x*x*(3-2*x)}
  function show(el,alpha){
    el.style.opacity=alpha
    el.setAttribute('aria-hidden',alpha<.5)
  }
  const grain=document.createElement('canvas')
  grain.width=1120;grain.height=766
  grain.getContext('2d').drawImage($('pencil'),0,0)
  grain.setAttribute('aria-hidden','true')
  grain.className='dk-grain'
  desktop.append(grain)
  // Use the physical gap above the brass signs. A narrow screen has more
  // plaster above the two doors than between them.
  function placeDoors(wall){
    const above=innerWidth/height<.92
    const ceiling=Math.max(0,wall.Y(-505))
    const lintel=wall.Y(12)
    const size=above?Math.min(innerWidth*.096,height*.078,(lintel-ceiling)/2.8):wall.s*64
    doors.style.left=(above?innerWidth/2:wall.X(832))+'px'
    doors.style.top=(above?(ceiling+lintel)/2:wall.Y(225))+'px'
    doors.style.fontSize=size+'px'
  }
  function layout(){
    height=stage.clientHeight
    inset=stage.offsetTop
    stage.classList.toggle('landscape',innerWidth>height)
    landing=brand.getBoundingClientRect()
  }
  day.hidden=relay.hidden=true
  function annotate(u,t,screen,phone){
    const tall=innerWidth<=height
    const light=ramp(u,-.54,-.06)
    const first=light*(1-ramp(u,51.9,53.35))
    const second=ramp(u,56.30,57)
    show(manual,first)
    show(doors,ramp(u,54.1,55)*(1-ramp(u,55.4,56.30)))
    // Keep the words on the paper while Sam is in view. Transfer them to
    // the cleared glass only after his windows have folded away.
    const onGlass=t>=.64
    const reveal=onGlass?ramp(t,.64,.98):1-ramp(t,.39,.64)
    show(outcome,second*reveal*(1-ramp(t,2.52,2.98)))
    veil.classList.toggle('side',!tall)
    veil.classList.toggle('zoom',tall)
    // The brass plaque crosses the second caption only on the approach.
    const sign=ramp(u,58,60)*(1-ramp(u,62,65))
    const closeup=window.orderMemory.band?0:ramp(u,81.85,82.8)*(1-ramp(u,83.1,83.86))
      +ramp(u,91,91.85)*(1-ramp(u,92,93.5))+ramp(u,97.9,99)*(1-ramp(u,99,99.9))
    veil.style.setProperty('--edge-fade',sign+closeup)
    veil.style.opacity=(first+second)*(1-ramp(t,.41,.8))
    // The same second sentence tracks the monitor as it becomes the site.
    const arrival=onGlass?1:0
    const originX=innerWidth*(tall?.5:.026),originY=height*(tall?.087:.46)
    const size=tall?Math.min(innerWidth*.09,height*.04):Math.min(innerWidth*.033,height*.057)
    const targetX=screen?.x??originX
    const targetY=screen?.y??originY
    const letter=Math.min((screen?.width??0)*.097,(phone?.114:.088)*innerWidth,.14*height)
    outcome.style.left=originX+(targetX-originX)*arrival+'px'
    outcome.style.top=originY+(targetY-originY)*arrival+'px'
    outcome.style.fontSize=size+(letter-size)*arrival+'px'
    outcome.style.setProperty('--shift',50*(tall?1:arrival)+'%')
    outcome.style.setProperty('--lit',100*ramp(arrival,.21,.65)+'%')
  }

  function draw(u,screen,wall){
    if(u>=54.1&&u<=56.3)placeDoors(wall)
    const t=u-saved
    const phone=stacked.matches
    annotate(u,t,screen,phone)
    mark.hidden=!(screen&&t>0&&t<4)
    if(!mark.hidden){
      const lock=ramp(t,phone?.57:1.04,phone?1.64:2.33)
      const aim=landing.y+landing.height*.5-inset
      const x=Math.max(landing.x,screen.logoX)
      const y=Math.max(aim,screen.logoY)
      // Stay on the glass until the bezel
      // itself leaves the frame. Only the width can settle earlier.
      mark.style.left=(x+(landing.x-x)*ramp(t,2.77,3))+'px'
      mark.style.top=inset+y+'px'
      mark.style.width=(screen.logoW+(landing.width-screen.logoW)*lock)+'px'
    }
    const openingDesk=ramp(t,phone?2.77:2.25,phone?3.03:3.00)
    desktop.style.visibility=openingDesk>0?'visible':'hidden'
    desktop.style.opacity=openingDesk
    desktop.style.setProperty('--arrive',openingDesk)
    // The app shell follows the logo. The windows settle as the last words leave the glass.
    desktop.style.setProperty('--shell',ramp(t,2.38,3.18))
    desktop.style.setProperty('--film',ramp(t,2.88,3.69))
    desktop.style.setProperty('--signup',ramp(t,3.01,3.91))
    desk.draw(t===4,openingDesk>0)
  }
  return {layout,draw,desk,ready:desk.ready}
}
