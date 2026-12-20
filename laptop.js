// Generated from the existing illustration and q33-dayform/build.mjs.
// Laptop and front monitor share the original camera and room. Only the
// application inside the glass changes. All transforms depend on position.
window.stockDesk=({projection,applyCamera})=>{
  const $=id=>document.getElementById(id)
  const {min,max,sin,PI}=Math
  const mix=(a,b,t)=>a+(b-a)*t
  const ease=(v,a,b)=>{const t=max(0,min(1,(v-a)/(b-a)));return t*t*(3-2*t)}
    function outline(el,left,top,width,height,d){
    const clip='path("'+d.trim().replace(/\s+/g,' ').replace(/[\d.]+/g,n=>(+n/6).toFixed(3))+'")'
    Object.assign(el.style,{width:width+'px',height:height+'px',
      backgroundPosition:-left+'px '+-(top+790)+'px',clipPath:clip})
  }
  const hand=$('nFigure').firstElementChild
  outline(hand,353,390,164,148,`
    M 292 449 Q 313 460 351 514 L 386 593 L 415 594
    L 426 585 L 426 539 Q 410 502 422 464 Q 427 437 451 427
    L 416 365 Q 411 355 423 355 L 478 443 Q 484 423 499 435
    L 511 441 Q 516 447 506 473 L 526 479 L 529 495 L 537 506
    Q 534 519 516 530 L 492 562 L 486 600 C 499 621 530 686 493 744
    L 468 742 L 382 716 L 320 677 L 306 577 L 278 546 Z`)
  // The sleeve behind her writing hand stays in front of the keyboard
  // even when we are past the elbow. This edge never crosses her wrist.
  const sleeve=document.createElement('div')
  sleeve.className='nSleeve'
  $('nFigure').before(sleeve)
  outline(sleeve,353,390,164,148,`
    M 104 470 L 310 460 Q 351 504 385 592
    C 410 643 403 706 443 798 L 88 796 Z`)
  function keyboard(){
    const rows=['esc ☼ ☀ ⊞ ⌕ ◉ ☾ ⏮ ▶ ⏭ ◁ ◀ ◢ ◎','§ 1 2 3 4 5 6 7 8 9 0 – = ⌫',
      'tab Q W E R T Y U I O P [ ] ∖','caps A S D F G H J K L ; ’ ↵',
      'shift Z X C V B N M , . / shift','fn ⌃ ⌥ ⌘ _ ⌘ ⌥ ← ↕ →']
    for(const text of rows){
      const row=document.createElement('div')
      for(const value of text.split(' ')){
        const key=document.createElement('span')
        if(value==='_')key.className='space'
        else{
          if(value.length>1||value==='⌫'||value==='↵')key.className='wide'
          key.textContent=value
        }
        row.append(key)
      }
      $('nKeys').append(row)
    }
  }
    const screen=projection([[419,440.32],[472.5,443.07],[465.1,487.88],[413,482.36]]).scale(1120/1200,766/840)
    const keyboardMatrix=projection([[410.75,486.48],[467,492.1],[449.6,513.2],[385.5,505.84]]).scale(1120/1200,766/455)
    const centre=screen.transformPoint({x:600,y:420})
    const cx=centre.x/centre.w,cy=centre.y/centre.w

  keyboard()
  const layer=$('nRoom'),display=$('nGlass'),figure=$('nFigure'),keybed=$('nKeys')
  const app=window.stockWindow()
  for(const name of ['nPaper','nKeyGrain']){
    const el=$(name)
    el.getContext('2d').drawImage($('pencil'),0,0,el.width,el.height)
  }
  const work=document.createElement('div')
  work.id='mayaWork'
  work.hidden=true
  $('glass').querySelector('.wash').before(work)
  const update=window.makeMayaWork(work)
  let state=-1
  function draw(u,wide,w,h){
    const changed=u<6.87?0:u<8?1:2
    if(state!==changed){
      state=changed
      work.hidden=!state
      if(state)update(state)
    }
    const z=ease(u,7,8)-ease(u,15,16)
    const portrait=w<=h,compact=w/h<=.7
    const paper=$('paper')
    paper.style.maskImage=portrait&&z>.38?'linear-gradient(black '+(100-85*ease(z,.38,.84))+'%,transparent '+(100-78*ease(z,.38,.84))+'%)':''
    const opacity=ease(u,6.52,6.9)
    layer.style.opacity=opacity
    layer.hidden=!opacity||u>50
    if(layer.hidden)return
    const depth=portrait?min(w/(compact?32.8:56.2),h*.64/38.5):min(w*.688/53,h*.76/38.5)
    const scale=wide.a*Math.pow(depth/wide.a,z)
    const a=scale,b=-.044*z*scale,c=.118*z*scale,d=scale*(1-.132*z)
    const origin=wide.transformPoint({x:cx,y:cy})
    const tx=mix(origin.x,w*(portrait?.5:.621),z)
    const ty=mix(origin.y,h*(portrait?.54:.49),z)+sin(PI*z)*z*.11*h
    const view=new DOMMatrix([a,b,c,d,tx-a*cx-c*cy,ty-b*cx-d*cy])
    if(z>0)applyCamera(view,scale,z)
    display.style.transform=view.multiply(screen).toString()
    keybed.style.transform=view.multiply(keyboardMatrix).toString()
    keybed.style.opacity=ease(z,.59,.731)
    sleeve.style.transform=view.translate(353,390).toString()
    const near=ease(z,.66,.97)
    figure.style.transform=view.translate(429-17*near,475+58*near).scale(1+.43*near).translate(-76,-85).toString()
    figure.style.filter='blur('+(.14+.24*near).toFixed(2)+'px)'
    const blur=min(4.5,max(0,.395/(scale*.044*(devicePixelRatio||1))-.68))
    display.style.filter=blur>.05?'blur('+blur.toFixed(2)+'px)':'none'
    app(min(15,max(8,u)),compact)
  }
  return {draw}
}
