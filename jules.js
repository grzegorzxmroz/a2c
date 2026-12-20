;(()=>{
const brief=[
  'How many Cobalt pairs from PO 1842 are left for Mira’s launch? Deduct preorders by warehouse.',
  'Every morning at 8 am PT, report yesterday’s Cobalt receipts in Slack. Only count pairs that passed QA.',
  'Skip empty days. Keep it off and preview it with PO 1842.'
]
const question='Where should the daily Cobalt report go?'
const answer='#launch'
const options=['#operations',answer,'DM to you']

const pieces={"received":"media/received-08d8cc5cef8d.webp","reserved":"media/reserved-6178f12e8669.webp","total":"media/total-856dbcba4bc8.webp","prepare":"media/prepare-e158b6d34556.webp","ask":"media/ask-f1ab388ff329.webp","schedule":"media/schedule-2cfa7c6c0459.webp","source":"media/source-d0e7781b4983.webp","deduct":"media/deduct-6d4ca6acc2c4.webp","route":"media/route-e5a6a2d2370c.webp","save":"media/save-558cfc8b0d12.webp","test":"media/test-5a9e46a2b6aa.webp","report":"media/report-aa064e5d3b2b.webp","sent":"media/sent-41612aec7fad.webp","phone":"media/phone-1fe5494374da.webp","document":"media/document-054c94d99e32.webp"}
const geometry={"received":{".wchat-text":[45,663,630,52],".gs-sum":[532.4,583.5,135.6,30]},"reserved":{".wchat-text":[45,663,630,52],".gs-sum":[547.4,583.5,120.6,30]},"total":{".wchat-text":[45,663,630,26],".gs-sum":[547.4,583.5,120.6,30]},"prepare":{".wchat-text":[45,645,630,26]},"ask":{".ask-btn:nth-child(2)":[208.4,689,109.8,36],".wchat-text":[45,645,630,28]},"schedule":{".wchat-text":[45,645,630,26],".n8-chain":[34,215.8,620,106.5],".n8-root":[10,54,668,545],".n8-step":[34,215.8,138,106.5]},"source":{".wchat-text":[45,645,630,26],".n8-chain":[34,215.8,620,106.5],".n8-root":[10,54,668,545],".n8-step":[34,215.8,138,106.5]},"deduct":{".wchat-text":[45,645,630,26],".n8-chain":[34,215.8,620,106.5],".n8-root":[10,54,668,545],".n8-step":[34,215.8,138,106.5]},"route":{".wchat-text":[45,645,630,26],".n8-chain":[34,215.8,620,106.5],".n8-root":[10,54,668,545],".n8-step":[34,215.8,138,106.5]},"save":{".wchat-text":[45,645,630,26],".n8-chain":[34,215.8,620,106.5],".n8-root":[10,54,668,545],".n8-step":[34,215.8,138,106.5],".n8-logo":[47,342.1,36,36]},"test":{".wchat-text":[45,645,630,26],".n8-chain":[34,215.8,620,106.5],".n8-root":[10,54,668,545],".n8-step":[34,215.8,138,106.5],".n8-logo":[47,342.1,36,36]},"report":{".wchat-text":[45,645,630,26],".n8-dry":[34,440.9,620,290.7],".n8-chain":[34,215.8,620,106.5],".n8-out":[47,568.4,594,127.4],".n8-root":[10,54,668,545],".n8-step":[34,215.8,138,106.5],".n8-logo":[47,342.1,36,36]},"scroll":{"height":688,"viewport":545},"sent":{"height":171,"width":1006},"phone":{"height":345,"width":563}}
const {min,max,abs}=Math
const mix=(a,b,t)=>a+(b-a)*t
const clamp=t=>max(0,min(1,t))
function smooth(t,a=0,b=1){t=clamp((t-a)/(b-a));return t*t*(3-2*t)}
const pane=document.getElementById('jules')
const line=document.getElementById('jules-line')
const imageSet={...pieces,desk:'media/2-2636c1ead3ee.webp'}
const W=1600,H=1038
// Coordinates in the room drawing, identical to the glass in the wide shot.
const box={x:817.6,y:327,w:208,h:136}
const glassWidth=W/box.w,glassHeight=H/box.h
const corner=[[0,0],[208,0],[208,136],[12,136],[9.5,129],[7,123],[4,118],[0,114]]
// Phase offsets for the agent activity highlight.
const work=[
  {from:7,ms:[2560,2420,2230,2440]},
  {from:11,ms:[1990,2360,2350,2400]}
]
const scenes=[
  ['depart',460,210,'Mira’s two drafts stay on her display.'],
  ['desks',500,230,'Mira and Jules share a desk, with the Cobalt headphones between them.'],
  ['close',490,225,'Jules handles operations.'],
  ['desk',460,210,'Stock receipts are open in a2c. Reno received 720 pairs and Columbus received 480.'],
  ['brief',1210,680,brief[0]],
  ['timing',1160,610,brief[1]],
  ['sample',860,495,brief[2]],
  ['send',830,485,'a2c recalls Mira excluded 850 preorders from her email. Two agents start work.'],
  ['received',850,500,'Google Sheets shows a total of 1,200 pairs that passed inspection.'],
  ['reserved',850,500,'There are 850 preorders. This leaves 222 pairs in Reno and 128 in Columbus.'],
  ['question',925,510,question],
  ['channel',830,485,'Jules selects #launch. The agent starts building a daily report in n8n.'],
  ['workflow',870,510,'The agent connects the receipt log and deducts preorders at each warehouse.'],
  ['saved',880,510,'The agent saves the workflow, switched off, and tests it on PO 1842.'],
  ['preview',980,570,'1,200 passed inspection. After 850 preorders, 350 pairs remain. The Slack report is a preview.'],
  ['result',840,470,'The receipt calculation and Slack report preview are saved to team memory.']
]
window.operationsScene=(stops,ctx)=>{
  stops.at(-1).description='Both drafts are on Mira’s screen. Saved to team memory.'
  for(const [i,[id,duration,fastDuration,description]] of scenes.entries()){
    stops.push({id:'jules-'+id,duration,fastDuration,description,walk:i<4})
  }
  let loaded=false
  const assets={}
  const ready=Promise.all(Object.entries(imageSet).map(async([name,path])=>{
    await window.artStage['jules']
    const img=new Image()
    img.src=path
    await img.decode()
    // As in the hallway, pin the first decode at source size. Otherwise
    // Chrome can reuse a thumbnail when a zoom is played in reverse.
    const surface=document.createElement('canvas')
    surface.width=img.naturalWidth
    surface.height=img.naturalHeight
    surface.getContext('2d').drawImage(img,0,0)
    assets[name]=surface
  })).then(()=>{loaded=true})
  const read=u=>brief.map((text,i)=>{
    const start=4+i+(i?0:.32),length=clamp((u-start)/(i?.94:.64))
    const speed=.93*length+.07*smooth(length)
    return text.slice(0,Math.floor(speed*text.length+1e-6))
  }).filter(Boolean).join(' ')
  // The lens stays perpendicular to the monitor. All moves, including those
  // inside the glass, are expressed in the same room coordinates.
  function project(t,f,w,h){
    const value=read(t)
    pane.dataset.promptLength=value.length
    pane.setAttribute('aria-hidden',t<=0?'true':'false')
    if(!t){line.style.opacity='0';return}
    const portrait=w/h<.94
    // For the move between desks, interpolate the right edge in room
    // coordinates. Both screens are fixed parts of one drawing throughout.
    const room=(right,cy,k)=>[right,cy,k]
    const app=(cx,cy,k)=>room(box.x+cx/glassWidth+w/(2*k*glassWidth),box.y+cy/glassHeight,k*glassWidth)
    const start=room((w-f.tx)/f.zoom,(h/2-f.py)/f.zoom,f.zoom)
    const headphones=room(min(810,max(693,start[0]+54)),424,min(w/420,h/287))
    const both=room(1038,445,min(w/785,h/333))
    const solo=room(1038,425,min(w/(portrait?431:478),h/283))
    const center=app(800,519,min(w/1748,h/1210))
    center[0]=min(1038,center[0])
    const prompt=portrait?app(818,555,min(w/690,h/872)):app(800,552,min(w/1680,h/1050))
    const pair=app(800,495,min(w/1672,h/1000))
    const source=portrait?app(540,475,min(w/720,h/850)):pair
    const auto=portrait?app(1244,475,min(w/720,h/850)):pair
    const views=[start,headphones,both,solo,center,prompt,prompt,prompt,prompt,source,source,auto,auto,auto,auto,auto,center]
    const i=min(Math.floor(t),views.length-2),a=views[i],b=views[i+1],u=t-i
    const q=i<4?u:i===4?smooth(u,0,.49):i===8?smooth(u,.31,.83):i===10?smooth(u,.29,.62):i===15?smooth(u,0,.58):smooth(u)
    const z=a[2]*Math.pow(b[2]/a[2],q)
    const right=i<4?mix(a[0],b[0],q):mix(a[0]-w/(2*a[2]),b[0]-w/(2*b[2]),q)+w/(2*z)
    f.tx=w-right*z
    f.py=h/2-mix(a[1],b[1],q)*z
    f.zoom=z
    line.style.opacity=String(smooth(t,2.4,2.9)-smooth(t,3.05,3.47))
  }
  function enter(t,f,w,h){
    const focusX=box.x+800/glassWidth,focusY=box.y+500/glassHeight
    const a=f.tx+focusX*f.zoom,b=f.py+focusY*f.zoom
    const cover=max(w*glassWidth/1224,h*glassHeight/758)
    const u=clamp(t/3.62)
    const k=.48*u+.52*smooth(u)
    const align=smooth(t,0,2.77)
    const x=mix(a,w/2,align),y=mix(b,h/2,align)
    f.zoom*=Math.pow(cover/f.zoom,k)
    f.tx=x-focusX*f.zoom
    f.py=y-focusY*f.zoom
    const unit=f.zoom/glassWidth
    return {x,y,width:box.w*f.zoom,
      logoX:f.tx+box.x*f.zoom+23*unit,
      logoY:f.py+box.y*f.zoom+22*f.zoom/glassHeight,logoW:46*unit}
  }
  const screen=makeScreen(ctx,assets)
  // Reuse the two production windows, their selection and the report scroll.
  // The desk player has its own canvas so the story camera never moves.
  window.artStage.stockReplay=ready.then(()=>canvas=>{
    const c=canvas.getContext('2d',{alpha:false})
    const paint=makeScreen(c,assets,true)
    return seconds=>{
      const pan=smooth(seconds,2.85,4.2)
      // Frame the four lines of the launch calculation between the
      // timestamp above and the source footer below, even on a phone.
      const zoom=smooth(seconds,5.65,6.7)
      const width=mix(688,428,zoom)
      const x=mix(196,900,pan)+25*zoom
      const y=mix(95,140,pan)+238*zoom
      const t=seconds<2.8?8.06+seconds*.34:
        seconds<4.2?9.012+(seconds-2.8)*1.5:min(14,11.112+(seconds-4.2)*1.16)
      c.save()
      c.scale(canvas.width/width,canvas.width/width)
      c.translate(-x,-y)
      paint(t,'',false)
      c.restore()
    }
  })
  function glass(t,f,w,h){
    if(!loaded)return
    const zoom=f.zoom
    ctx.save()
    ctx.translate(f.tx+box.x*zoom,f.py+box.y*zoom)
    ctx.scale(zoom,zoom)
    ctx.beginPath()
    for(const [x,y] of corner)ctx.lineTo(x,y)
    ctx.closePath();ctx.clip()
    ctx.scale(1/glassWidth,1/glassHeight)
    ctx.globalAlpha=smooth(t,.32,1.97)
    if(ctx.globalAlpha>0)screen(t-1,read(t),w/h<.94)
    ctx.restore()
  }
  return {box,ready,project,glass,enter}
}

function makeScreen(c,imgs,replay=false){
  const paper=document.getElementById('pencil')
  const rect=(x,y,w,h,r,fill,border)=>{
    c.beginPath();c.roundRect(x,y,w,h,r)
    if(fill){c.fillStyle=fill;c.fill()}
    if(border){c.strokeStyle=border;c.lineWidth=1.35;c.stroke()}
  }
  const fade=(a,fn)=>{
    if(a<=0)return
    c.save();c.globalAlpha*=a;fn();c.restore()
  }
  const text=(s,x,y,px=18,colour='#faf6eb',weight=410)=>{
    c.font=weight+' '+px+'px Inter, Arial, sans-serif'
    c.fillStyle=colour;c.fillText(s,x,y)
  }
  const desk=(x,y,w,h,x0=x,y0=y,w0=w,h0=h)=>{
    const d=imgs.desk
    c.drawImage(d,x*d.width/W,y*d.height/H,w*d.width/W,h*d.height/H,x0,y0,w0,h0)
  }
  function waitAt(x,y,v){
    c.save()
    c.translate(x,y)
    c.scale(v,v)
    const shape=new Path2D('M1 2 L3 28 L10 21 L16 34 L21 31 L15 19 L26 19 Z')
    c.fillStyle='#24221e';c.lineJoin='round';c.lineWidth=2.3
    c.strokeStyle='#fffcf5';c.stroke(shape);c.fill(shape)
    c.restore()
  }
  function chat(t,value,portrait){
    const focus=smooth(t,3.015,3.5)-smooth(t,7.32,7.8)
    const narrow=(portrait?1:0)*focus
    const width=mix(1040,597,narrow)
    const x=(W-width)/2
    const writing=t<6.34
    const shown=writing?value:''
    const inset=33
    const px=portrait?23:19
    const height=portrait?30:26
    const action=166-102*narrow
    const lines=['']
    c.font='440 '+px+'px Inter, Arial, sans-serif'
    for(const word of shown.split(' ')){
      const n=lines.length-1
      const next=lines[n]+(lines[n]?' ':'')+word
      if(c.measureText(next).width>width-inset*2-action)lines.push(word)
      else lines[n]=next
    }
    const rows=lines.slice(-3)
    const extra=t>=6&&t<7?(2*height)*(1-smooth(t,6.32,6.69)):(rows.length-1)*height
    const sent=smooth(t,6.31,6.66)-smooth(t,7.36,7.61)
    const panel=portrait?'phone':'sent'
    const replyHeight=geometry[panel].height
    const top=890-extra-sent*(replyHeight-28)
    rect(x,top,width,1018-top,19,'#3b3731','#605950')
    // Keep the original application tile, attachment controls and send icon.
    fade(1-sent,()=>desk(295,902,35,35,x+15,top+12,35,35))
    const status=writing?'Nothing needs you right now.':t<8.83?'Receiving and Automation are working.':t<9.67?'Automation is working.':t<10.28?'Automation needs you.':t<13.91?'Automation is working.':'Nothing needs you right now.'
    fade(1-sent,()=>text(status,x+58,top+36,portrait?19:18))
    fade(sent,()=>{
      c.beginPath();c.rect(x+17,top+16,width-34,replyHeight*sent);c.clip()
      c.drawImage(imgs[panel],x+17,top+16,width-34,replyHeight)
      if(!window.orderMemory.band && !replay)window.orderMemory.reply(c,portrait,x+17,top+16,width-34)
    })
    const bx=x+17,bw=width-34-action
    rect(bx,950-extra,bw,52+extra,12,'#272420',writing?'#a6987b':'#4c4742')
    const rowY=983-extra
    if(!shown)text('Tell a2c what to do…',bx+16,rowY,px,'#c6beb2')
    else rows.forEach((s,i)=>text(s,bx+16,rowY+i*height,px,'#fffaf0',440))
    if(writing&&t>=3.29){
      c.font='440 '+px+'px Inter, Arial, sans-serif'
      const cx=bx+17+c.measureText(rows.at(-1)).width
      rect(cx,974,2.1,px+4,1,'#faf2dc')
    }
    if(narrow<.95)fade(1-narrow,()=>desk(1135,950,108,53,x+width-177,950,108,53))
    const press=1-.12*(smooth(t,6.16,6.27)-smooth(t,6.27,6.37))
    const size=54*press
    desk(1250,948,54,55,x+width-44-size/2,976-size/2,size,size)
    if(t>6&&t<6.51){
      const k=smooth(t,6,6.21)
      fade(smooth(t,6,6.08)-smooth(t,6.32,6.51),()=>waitAt(x+width-37-103*(1-k),976-47*(1-k),press))
    }
  }
  function panel(x,name){
    const im=imgs[name]
    c.save()
    c.beginPath();c.roundRect(x,56,688,814,15);c.clip()
    c.drawImage(im,x,56,688,814)
    c.restore()
  }
  function enter(x,name,q){
    if(q<=0)return
    c.save()
    c.translate(x+344,460+65*(1-q))
    c.scale(.91+.09*q,.91+.09*q)
    c.translate(-x-344,-460)
    fade(q,()=>panel(x,name))
    c.restore()
  }
  // Inside the same makeScreen closure as the shared drawing primitives.
  // Local time starts at 3 on the empty prompt, exactly as at Mira's desk.
  function activity(t){
    if(t<6.68||t>=13.91)return
    const elapsed=work.reduce((total,{from,ms})=>
      total+ms.reduce((n,d,i)=>n+d*clamp(t+1-from-i),0),0)
    const asking=t>=9.67&&t<10.28,checking=t<8.83
    const colour=asking?'#f8bc54':'#e6ff4f'
    fade(smooth(t,6.68,6.9),()=>{
      text(asking?'1 agent needs you':checking?'2 agents working':'1 agent working',1356,29,18,colour,490)
      rect(1337,17,9,9,5,colour)
    })
    for(const x of [196,900]){
      if(x===196?t<7.78||!checking:t<8.05||asking)continue
      const start=x+((elapsed/1800+(x===196?0:.46))%1)*930-242
      const g=c.createLinearGradient(start,0,start+242,0)
      g.addColorStop(0,'#e6ff4f00');g.addColorStop(.5,'#e6ff4f');g.addColorStop(1,'#e6ff4f00')
      c.fillStyle=g;c.fillRect(x+1,99,686,2)
    }
  }
  function report(t){
    panel(900,t>=13.91?'report':'test')
    // Scroll the actual n8n output under its fixed header and chat.
    const [x,y,w,h]=geometry.report['.n8-root']
    const distance=geometry.scroll.height-h
    const top=distance*smooth(t,13.18,13.79)
    c.save()
    c.beginPath();c.roundRect(900+x,56+y,w,h,9);c.clip()
    c.drawImage(imgs.document,900+x,56+y-top,w,geometry.scroll.height)
    c.restore()
  }
  function workflow(t){
    if(t<9.67){enter(900,'prepare',smooth(t,7.69,8.05));return}
    if(t<10.28)panel(900,'ask')
    else if(t<10.91)panel(900,'schedule')
    else if(t<11.38)panel(900,'source')
    else if(t<11.83)panel(900,'deduct')
    else if(t<12.36)panel(900,'route')
    else if(t<12.84)panel(900,'save')
    else if(t<13.18)panel(900,'test')
    else report(t)
    if(t>10&&t<10.4){
      const [x,y,w,h]=geometry.ask['.ask-btn:nth-child(2)']
      const q=smooth(t,10,10.22)
      const press=smooth(t,10.19,10.255)-smooth(t,10.255,10.35)
      fade(smooth(t,10,10.07)-smooth(t,10.28,10.4),()=>
        waitAt(900+x+w*.59+155*(1-q),56+y+h*.6-78*(1-q),1-.15*press))
    }
  }
  return (t,value,portrait)=>{
    c.drawImage(imgs.desk,0,0,W,H)
    const q=smooth(t,7.34,7.78)
    const exit=t-15
    if(q>0){
      rect(163,46,1437,833,0,'#211f1a')
      // Tile the original Sheets window in place. Its grid keeps the same
      // scale until the narrower layout switches to a bottom chat.
      if(q<1){
        c.save()
        c.beginPath();c.roundRect(196,56,mix(1392,688,q),814,15);c.clip()
        desk(196,56,1392,814)
        c.restore()
      }
      if(exit<=0){
        fade(smooth(q,.55,1),()=>panel(196,t<8.26?'received':t<8.83?'reserved':'total'))
        workflow(t)
      } else {
        // Collapse the exact two finished windows, preserving the scroll in the report.
        for(let i=0;i<2;i++){
          const u=smooth(exit,.04+i*.08,.69+i*.08)
          const k=mix(1,.18,u)
          fade(1-smooth(u,.69,1),()=>{
            c.translate(mix(540+i*704,88,u),mix(463,124+138*i,u))
            c.scale(k,k)
            c.translate(-540-i*704,-463)
            if(i)report(15)
            else panel(196,'total')
          })
        }
      }
    }
    activity(t)
    if(exit>0){
      rect(0,875,1600,164,0,'#211f1a')
      fade(smooth(exit,.52,1.36),()=>rect(0,45,165,835,0,'#211f1a'))
      // The DOM wordmark carries the same logo all the way to the website.
      rect(0,0,86,45,0,'#272420')
      fade(smooth(exit,.36,1.32),()=>rect(0,0,1600,46,0,'#211f1a'))
    }
    if(t>3)fade(smooth(t,3,3.22)*(1-smooth(exit,.82,1.36)),()=>{
      rect(254,878,1090,160,1,'#211f1b')
      chat(t,value,portrait)
    })
    if(!replay)window.orderMemory.draw(c,t<10?'recall':'balance',t,portrait)
    window.teamMemory(c,imgs,t-14,portrait,true)

    // The ink, pencil hatching and reflection live on the glass, never
    // above the sweater or bezel. No per-frame noise, even on reverse.
    c.fillStyle='rgba(233,194,153,.093)';c.fillRect(0,0,W,H)
    const wash=c.createLinearGradient(0,0,W,H)
    wash.addColorStop(0,'rgba(249,231,209,.115)')
    wash.addColorStop(.51,'rgba(249,231,209,.006)')
    wash.addColorStop(1,'rgba(90,65,41,.064)')
    c.fillStyle=wash;c.fillRect(0,0,W,H)
    // The glass becomes the desktop as the agent windows fold into the rail.
    const arrival=smooth(exit,.18,.98)
    fade(arrival,()=>rect(0,0,W,H,0,'#0F2144'))
    fade(mix(.43,.18,arrival),()=>c.drawImage(paper,0,0,W,H))
    c.lineWidth=14;c.strokeStyle='#170f0b52';c.strokeRect(0,0,W,H)
  }
}

})()
