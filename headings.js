// The story has one voice. All changes are tied to the same scroll position.
window.officeTitles=function(day,relay,stops,replay){
  const $=id=>document.getElementById(id)
  const manual=$('manual'),outcome=$('outcome')
  const veil=$('titlePaper'),desktop=$('desktop')
  const desk=window.makeDesk(desktop,replay)
  const brand=desktop.querySelector('.dk-bar img')
  const mark=brand.cloneNode(false)
  mark.id='approachLogo'
  mark.alt=''
  mark.hidden=true
  desktop.before(mark)
  const stacked=matchMedia('(max-width:740px) and (orientation:portrait), (max-width:900px) and (min-height:820px)')
  let landing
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
    // A persistent line belongs to each company. It only changes as the second
  // door opens. No cursor, tab, calculation or actor gets an extra caption.
  function layout(){
    landing=brand.getBoundingClientRect()
  }
  day.hidden=relay.hidden=true
  function annotate(u,t,screen,phone){
    const tall=innerWidth<=innerHeight
    const light=ramp(u,-.54,-.06)
    const second=u>=56
    show(manual,second?0:light)
    // Keep the words on the paper while Sam is in view. Transfer them to
    // the cleared glass only after his windows have folded away.
    const onGlass=t>=.64
    const reveal=onGlass?ramp(t,.64,.98):1-ramp(t,.39,.64)
    show(outcome,second?reveal*(1-ramp(t,2.52,2.98)):0)
    veil.classList.toggle('side',!tall)
    veil.classList.toggle('zoom',tall)
    veil.style.opacity=light*(1-ramp(t,.41,.8))
    // The same second sentence tracks the monitor as it becomes the site.
    const arrival=onGlass?1:0
    const originX=innerWidth*(tall?.5:.026),originY=innerHeight*(tall?.087:.46)
    const size=tall?Math.min(innerWidth*.09,innerHeight*.04):Math.min(innerWidth*.033,innerHeight*.057)
    const targetX=screen?.x??originX
    const targetY=screen?.y??originY
    const letter=Math.min((screen?.width??0)*.097,(phone?.114:.088)*innerWidth,.14*innerHeight)
    outcome.style.left=originX+(targetX-originX)*arrival+'px'
    outcome.style.top=originY+(targetY-originY)*arrival+'px'
    outcome.style.fontSize=size+(letter-size)*arrival+'px'
    outcome.style.setProperty('--shift',50*(tall?1:arrival)+'%')
    outcome.style.setProperty('--lit',100*ramp(arrival,.21,.65)+'%')
  }

  function draw(u,screen){
    const t=u-saved
    const phone=stacked.matches
    annotate(u,t,screen,phone)
    mark.hidden=!(screen&&t>0&&t<4)
    if(!mark.hidden){
      const lock=ramp(t,phone?.57:1.04,phone?1.64:2.33)
      const aim=landing.y+landing.height*.5
      const x=Math.max(landing.x,screen.logoX)
      const y=Math.max(aim,screen.logoY)
      // Stay on the glass until the bezel
      // itself leaves the frame. Only the width can settle earlier.
      mark.style.left=(x+(landing.x-x)*ramp(t,2.77,3))+'px'
      mark.style.top=y+'px'
      mark.style.width=(screen.logoW+(landing.width-screen.logoW)*lock)+'px'
    }
    const openingDesk=ramp(t,phone?2.77:2.25,phone?3.03:3.00)
    desktop.style.visibility=openingDesk>0?'visible':'hidden'
    desktop.style.opacity=openingDesk
    desktop.style.setProperty('--arrive',openingDesk)
    // The app shell follows the logo. The windows settle as the last words leave the glass.
    desktop.style.setProperty('--shell',ramp(t,2.38,3.18))
    desktop.style.setProperty('--chat',ramp(t,2.72,3.51))
    desktop.style.setProperty('--film',ramp(t,2.88,3.69))
    desktop.style.setProperty('--signup',ramp(t,3.01,3.91))
    desk.draw(t===4,openingDesk>0)
  }
  return {layout,draw,desk,ready:desk.ready}
}
