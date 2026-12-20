// A reversible motion cue on the display. The two rendered windows stay
// put. Small copies of their marks meet at the existing Memory control.
window.teamMemory=function teamMemory(c,imgs,t,portrait,ops){
  if(t<=0||t>=1.65)return
  const settle=(a,b)=>{const u=Math.max(0,Math.min(1,(t-a)/(b-a)));return u*u*(3-2*u)}
  const mix=(a,b,u)=>a+(b-a)*u
  const opacity=1-settle(1.02,1.58)
  const k=portrait?2.16:1.04
  const x=Array.isArray(ops)?(portrait?880:990):(portrait?797:863),y=portrait?69:34
  const open=settle(.47,.79)
  const left=x-k*246
  const badge=(cx,cy,w,h,r,fill,line)=>{
    c.beginPath();c.roundRect(cx-w/2,cy-h/2,w,h,r)
    c.fillStyle=fill;c.fill()
    if(line){c.lineWidth=1.6*k;c.strokeStyle=line;c.stroke()}
  }
  c.save()
  c.globalAlpha*=opacity
  if(open){
    c.save()
    c.globalAlpha*=open
    c.shadowColor='#16110c75';c.shadowBlur=9;c.shadowOffsetY=3
    const width=k*mix(106,492,open)
    badge(left+width/2,y,width,58*k,29*k,'#0f2144','#536282')
    c.restore()
  }
  const glyphs=Array.isArray(ops)?ops:ops?[[imgs.total,89,22,20],[imgs.save,65,360.1,36]]:[[imgs.email,89,22,20],[imgs.creative,89,22,20]]
  for(const [i,[im,sx,sy,d]] of glyphs.entries()){
    const start=portrait?.24:.12
    const q=settle(start+i*.035,.65+i*.02)
    const rise=Math.sin(Math.PI*q)
    const tx=left+(i?63:36)*k
    const cx=mix(Array.isArray(ops)?196+i*704+sx:285+i*704,tx,q)
    const cy=mix(Array.isArray(ops)?56+sy:78,y,q)+rise*(portrait?110:52)
    const size=mix(20,35*k,q)+rise*(portrait?70:38)
    const z=im.width/688
    c.save()
    c.globalAlpha*=settle(start,start+.1)
    c.translate(cx,cy);c.rotate((i?1:-1)*.14*rise)
    c.shadowColor='#110e0a66';c.shadowBlur=5;c.shadowOffsetY=2
    badge(0,0,size+4,size+4,size*.26,'#0f2144')
    c.shadowColor='transparent'
    c.beginPath();c.roundRect(-size/2,-size/2,size,size,size*.2);c.clip()
    c.drawImage(im,(sx-d/2)*z,(sy-d/2)*z,d*z,d*z,-size/2,-size/2,size,size)
    c.restore()
  }
  const written=settle(.69,.86)
  if(written){
    c.globalAlpha*=written
    c.translate(left+96*k,y+(1-written)*6*k)
    c.scale(k,k)
    c.fillStyle='#f4f0e8';c.font='520 27px DeskGeist, Arial, sans-serif';c.textBaseline='middle'
    c.fillText('Saved to team memory',0,1.3,338)
    // Trace the same path in reverse when the visitor scrolls back.
    // The thin line ends at the confirmation dot inside the dark badge.
    const progress=settle(.69,.94)
    c.save()
    c.beginPath();c.rect(-8,0,382*progress,24);c.clip()
    c.beginPath();c.moveTo(-6,18);c.lineTo(344,18)
    c.arcTo(359,18,359,3,15);c.lineTo(359,0)
    c.strokeStyle='#e6ff4f';c.lineWidth=2;c.stroke()
    c.restore()
    const check=settle(.88,.99)
    c.beginPath();c.arc(359,0,15*check,0,Math.PI*2);c.fillStyle='#e6ff4f';c.fill()
    if(check>.7){
      c.beginPath();c.moveTo(352,0);c.lineTo(357,5);c.lineTo(366,-5)
      c.lineJoin=c.lineCap='round';c.lineWidth=3.1;c.strokeStyle='#0f2144';c.stroke()
    }
  }
  c.restore()
}

// Both treatments stay inside the glass. The close-up uses the actual agent
// replies. The alternative puts the same information at the memory control.
window.orderMemory=(()=>{
  const band=false
  const ease=(v,a,b)=>{const u=Math.max(0,Math.min(1,(v-a)/(b-a)));return u*u*(3-2*u)}
  const stages={
    exclude:[13.88,14.96,15.02,15.85,540,557],
    recall:[6.03,6.96,7.12,8.48,800,684],
    balance:[12.98,13.96,14.04,14.82,1244,452]
  }
  const amplitude=(key,t)=>{
    const [a,b,c,d]=stages[key]
    return ease(t,a,b)-ease(t,c,d)
  }
  // Focus the existing room, rather than scaling a crop over the display.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)')
  function focus(f,w,h,progress,second,box){
    if(band || reduced.matches)return
    const key=second===0?'exclude':second<11?'recall':'balance'
    const t=second===0?progress:second-1
    const q=amplitude(key,t)
    if(!q)return
    const [, , , , cx,cy]=stages[key]
    const portrait=w/h<.94
    const centerX=box.x+(portrait&&key==='recall'?762:cx)*box.w/1600
    const centerY=box.y+cy*box.h/1038
    const span=portrait ? (key==='recall'?754:714) : (key==='recall'?1440:1240)
    const scale=Math.min(w/span,h/(portrait?1050:775))*1600/box.w
    const z=f.zoom*Math.pow(Math.max(1,scale/f.zoom),q)
    const ax=w*(w>h?.613:.5),ay=h*(w>h?.535:.56)
    f.tx=ax-((ax-f.tx)/f.zoom*(1-q)+centerX*q)*z
    f.py=ay-((ay-f.py)/f.zoom*(1-q)+centerY*q)*z
    f.zoom=z
  }
  const ink='#0f2144',lime='#e6ff4f',cream='#fffaf1'
  function line(c,x,y,px,pieces,maxWidth,center=false){
    c.save()
    c.textBaseline='middle'
    const face=accent=>(accent?650:510)+' '+px+'px DeskGeist,Arial,sans-serif'
    const spans=pieces.map(([s,accent])=>{
      c.font=face(accent)
      return [s,accent,c.measureText(s).width]
    })
    const width=spans.reduce((a,b)=>a+b[2],0)
    c.translate(x+(center?Math.max(0,maxWidth-width)/2:0),y)
    const k=Math.min(1,maxWidth/width)
    c.scale(k,k)
    for(const [text,accent,dx] of spans){
      c.font=face(accent)
      c.fillStyle=accent?lime:cream
      c.fillText(text,0,0)
      c.translate(dx,0)
    }
    c.restore()
  }
  const exclusion=[['850',true],[' preorders excluded']]
  const lookup=[['850',true],[' preorders from team memory']]
  const remaining=[['1,200 − '],['850',true],[' = 350 pairs left']]
  // Preserve the prompt, attachment controls and the actual activity chips.
  // Only the agent's statement in the response row is typeset at reading size.
  function reply(c,portrait,x,y,width){
    c.save()
    c.translate(x,y)
    c.fillStyle='#3b3731'
    if(portrait){
      c.fillRect(36,199,width-36,65)
      line(c,40,216,29,[['850',true],[' preorders']],width-52)
      line(c,40,248,27,[['from team memory']],width-52)
    }else{
      c.fillRect(37,103,width-37,38)
      line(c,42,122,31,lookup,width-56)
    }
    c.restore()
  }
  function draw(c,key,t,portrait){
    const show=amplitude(key,t)
    if(!show && band)return
    c.save()
    if(band){
      const parts=key==='exclude'?exclusion:key==='recall'?lookup:remaining
      const center=portrait?stages[key][4]:800
      const k=portrait?.94:1.42
      c.globalAlpha*=show
      c.translate(center,portrait?88:69)
      c.scale(k,k)
      c.translate(0,-12*(1-show))
      const half=key==='recall'?307:key==='exclude'?235:266
      c.shadowColor='#080c1e55';c.shadowBlur=10;c.shadowOffsetY=3
      c.beginPath();c.roundRect(-half,-39,half*2,78,17)
      c.fillStyle=ink;c.fill()
      c.shadowColor='transparent'
      c.strokeStyle='#657493';c.lineWidth=1.5;c.stroke()
      line(c,-half+28,1,37,parts,half*2-56,true)
    }else if(key==='exclude' && t>=14.87){
      c.fillStyle='#292622'
      c.fillRect(235,726,629,75)
      line(c,242,747,35,exclusion,590)
      line(c,242,784,23,[['4,218 recipients on the Cobalt waitlist']],595)
    }else if(key==='balance' && t>=13.91 && t<=15){
      c.fillStyle='#292622'
      c.fillRect(945,383,593,39)
      line(c,949,403,35,remaining,582)
    }
    c.restore()
  }
  return {focus,draw,reply,band}
})()
