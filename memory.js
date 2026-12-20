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
