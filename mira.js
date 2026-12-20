// Marketing scene adapted from q32-outreach for the two memory treatments.
;(()=>{
const brief=[
  'Draft an early access email in Klaviyo for the Cobalt waitlist. Exclude preorders.',
  'Use Lina’s shot on cream. Link to Cobalt. No discount.',
  'For launch day, draft a Meta sales ad with the blue shot. Target US site visitors from the last 30 days.'
]
const subject='Your early access to Cobalt starts now'
const question='What daily budget? You usually spend $150 per ad set.'
const options=['$150','$200']
const answer='$175'

const pieces={"find":"media/find-12bac63b32ff.webp","matched":"media/matched-c66b29882e26.webp","audience":"media/audience-0710643c9556.webp","paper":"media/paper-878da2cd5e91.webp","writing":"media/writing-0fcc96749389.webp","email":"media/email-d6637363d6bc.webp","start":"media/start-ab58b292f1f0.webp","campaign":"media/campaign-96a04cefe375.webp","target":"media/target-239c003daef4.webp","ask":"media/ask-ef9308d32e5e.webp","custom":"media/custom-b362d7623475.webp","reply":"media/reply-a8f05056839a.webp","resume":"media/resume-49619827a2c3.webp","paid":"media/paid-8993931f544f.webp","photo":"media/photo-d22ae5e6f4f4.webp","copy":"media/copy-1e58d9253b69.webp","creative":"media/creative-b3207dd4e3be.webp","sent":"media/sent-15cac74c15f2.webp","phone":"media/phone-bcf2e9417c5a.webp"}
const geometry={
  "find": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      679,
      630,
      24
    ],
    ".kv-total": [
      22,
      359,
      644,
      48
    ]
  },
  "matched": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      679,
      630,
      24
    ],
    ".kv-total": [
      22,
      390,
      644,
      37
    ]
  },
  "audience": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      679,
      630,
      24
    ],
    ".kv-total": [
      22,
      390,
      644,
      48
    ]
  },
  "paper": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      679,
      630,
      24
    ],
    ".kv-stage": [
      22,
      200,
      644,
      396
    ],
    ".kv-meta": [
      22,
      148,
      644,
      44
    ]
  },
  "writing": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      679,
      630,
      24
    ],
    ".kv-stage": [
      22,
      200,
      644,
      396
    ],
    ".kv-meta": [
      22,
      148,
      644,
      44
    ]
  },
  "ink": [
    {
      "x": 71,
      "y": 273,
      "w": 573,
      "h": 51.9375,
      "xs": [
        112.16,
        138.64,
        165.11,
        179.77,
        191.48,
        226.77,
        256.14,
        285.5,
        311.98,
        323.7,
        338.36,
        350.08
      ]
    },
    {
      "x": 71,
      "y": 337.9375,
      "w": 137.4375,
      "h": 20,
      "xs": [
        81.36,
        91.38,
        101.38,
        105.38,
        111.38,
        121.39,
        126.39,
        136.39,
        146.41,
        151.41,
        156.41,
        166.42,
        176.44,
        181.44,
        185.44,
        189.44,
        198.44,
        203.44,
        208.44
      ]
    },
    {
      "x": 71,
      "y": 361.6875,
      "w": 223.140625,
      "h": 20,
      "xs": [
        85.02,
        95.02,
        100.02,
        105.02,
        114.02,
        124.03,
        134.05,
        140.03,
        145.03,
        155.05,
        165.06,
        169.06,
        175.05,
        180.05,
        190.06,
        200.08,
        205.08,
        215.09,
        221.08,
        231.09,
        236.09,
        240.09,
        250.11,
        260.11,
        270.13,
        279.13,
        289.14,
        294.14
      ]
    },
    {
      "x": 71,
      "y": 408.4375,
      "w": 141.578125,
      "h": 48,
      "xs": []
    },
    {
      "x": 44,
      "y": 516,
      "w": 600,
      "h": 86,
      "xs": []
    }
  ],
  "email": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      679,
      630,
      24
    ],
    ".kv-stage": [
      22,
      200,
      644,
      423
    ],
    ".kv-meta": [
      22,
      148,
      644,
      44
    ]
  },
  "start": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ]
  },
  "campaign": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      24
    ]
  },
  "target": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      48
    ]
  },
  "ask": {
    ".ask-btn-other": [
      212.2,
      683,
      79.2,
      35
    ],
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      27
    ]
  },
  "custom": {
    ".ask-btn-other": [
      212.2,
      683,
      82,
      35
    ],
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      27
    ]
  },
  "reply": {
    ".ask-btn-other": [
      212.2,
      683,
      82,
      35
    ],
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      27
    ]
  },
  "resume": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      24
    ]
  },
  "paid": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      24
    ],
    ".mam-money": [
      38,
      298,
      220,
      43
    ]
  },
  "photo": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      24
    ],
    ".mam-mock": [
      417.9,
      207,
      200,
      302.8
    ]
  },
  "copy": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      24
    ],
    ".mam-mock": [
      417.9,
      207,
      200,
      302.8
    ]
  },
  "creative": {
    ".wchat-input": [
      13,
      757,
      618,
      44
    ],
    ".send-circle": [
      639,
      761,
      36,
      36
    ],
    ".wchat-text": [
      45,
      643,
      630,
      24
    ],
    ".mam-mock": [
      417.9,
      207,
      200,
      302.8
    ]
  },
  "sent": {
    "height": 171,
    "width": 1006
  },
  "phone": {
    "height": 316,
    "width": 563
  }
}
const {min,max,abs}=Math
const mix=(a,b,t)=>a+(b-a)*t
const clamp=t=>max(0,min(1,t))
function smooth(t,a=0,b=1){t=clamp((t-a)/(b-a));return t*t*(3-2*t)}
const pane=document.getElementById('mira')
const line=document.getElementById('mira-line')
const imageSet={...pieces,desk:'media/1-5f1b95904e5f.webp'}
const W=1600,H=1038
// Coordinates in the room drawing, identical to the glass in the wide shot.
const box={x:399,y:327,w:207.5,h:136}
const glassWidth=W/box.w,glassHeight=H/box.h
const corner=[[0,0],[207.5,0],[207.5,136],[22,136],[19,128],[16,122],[11,116],[5,112],[0,110]]
// Phase offsets for the agent activity highlight.
const work = [
  {from:6, ms:[2100,2100,1900,2250]},
  {from:12,ms:[2470,3100,3100]}
]
const scenes=[
  ['mira-pair',398,185,'Mira and Jules work side by side at Relay Audio.'],
  ['mira-close',415,190,'Mira has the Cobalt headphones beside her display.'],
  ['mira-desk',440,212,'In a2c, Lina has cleared two Cobalt photographs for advertising and email.'],
  ['mira-brief',1040,585,brief[0]],
  ['mira-image',880,476,brief[1]],
  ['mira-ads',1180,595,brief[2]],
  ['mira-send',750,445,'Mira sends one brief. a2c assigns the email to Klaviyo and the ad to Meta Ads.'],
  ['mira-agents',900,515,'Klaviyo and Meta Ads open alongside each other in a2c.'],
  ['mira-segment',780,460,'Klaviyo excludes 850 preorders from the 5,068 people on the waitlist. 4,218 remain.'],
  ['mira-question',925,510,'The Meta Ads agent asks Mira about the daily budget. '+question],
  ['mira-other',580,365,'Mira chooses Other in the Meta Ads chat.'],
  ['mira-answer',570,365,'Mira enters a daily budget of $175 in that same window.'],
  ['mira-budget',820,495,'The ad set now shows 175 USD a day for US website visitors in the last 30 days.'],
  ['mira-ad',900,490,'Meta Ads has built the Facebook feed ad with the photograph on blue.'],
  ['mira-email',1010,550,'Klaviyo excluded 850 preorders. The email is ready for 4,218 recipients.'],
  ['mira-drafts',840,470,'Both drafts are together on Mira’s screen in a2c.']
]
window.marketingScene=(stops,ctx)=>{
  for(const [i,[id,duration,fastDuration,description]] of scenes.entries()){
    stops.push({id,duration,fastDuration,description,walk:i<3})
  }
  let loaded=false
  const assets={}
  const ready=Promise.all(Object.entries(imageSet).map(async([name,path])=>{
    await window.artStage['mira']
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
    const start=3+i+(i?0:.32),length=clamp((u-start)/(i?.94:.64))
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
    const frame=(x,y,k)=>[x,y,k]
    const fromRoom=(x,y,k)=>frame(w/2+(502.75-x)*k,h/2+(395-y)*k,k)
    const fromApp=(x,y,k)=>fromRoom(box.x+x/glassWidth,box.y+y/glassHeight,k*glassWidth)
    const fit=(rx,y,z)=>fromRoom(rx-w/(2*z),y,z)
    const fitMonitor=min(w/1748,h/1210)
    const intro=fromRoom((w/2-f.tx)/f.zoom,(h/2-f.py)/f.zoom,f.zoom)
    const pair=fit(1036,545,min(w/831,h/563))
    const solo=fit(691,438,min(w/463,h/332))
    const empty=fromApp(portrait?800:786,519,fitMonitor)
    const prompt=portrait?fromApp(818,560,min(w/690,h/872)):fromApp(800,552,min(w/1680,h/1050))
    const both=fromApp(800,519,min(w/1632,h/1064))
    const recipients=portrait?fromApp(540,475,min(w/720,h/850)):both
    const dual=fromApp(800,495,min(w/1672,h/1000))
    const ask=portrait?fromApp(1244,480,min(w/717,h/858)):dual
    const email=portrait?recipients:dual
    const views=[intro,pair,solo,empty,prompt,prompt,prompt,prompt,recipients,recipients,ask,ask,ask,ask,ask,email,empty]
    const i=min(Math.floor(t),views.length-2)
    const a=views[i],b=views[i+1]
    // Dampen the position, preserving momentum over the three walking steps.
    const u=t-i,alpha=i<3?u:i===3?smooth(u,0,.49):i===7?smooth(u,.14,.76):i===9?smooth(u,.16,.53):i===14?smooth(u,0,.27):i===15?smooth(u,0,.58):smooth(u)
    const scale=a[2]*Math.pow(b[2]/a[2],alpha)
    const x=mix(a[0],b[0],alpha),y=mix(a[1],b[1],alpha)
    f.tx=x-502.75*scale
    f.py=y-395*scale
    f.zoom=scale
    // A single, temporary section label. The product views carry the story.
    if(!line.textContent)line.textContent='Marketing.'
    line.style.opacity=String(smooth(t,1.41,1.95)-smooth(t,2.04,2.46))
  }
  const screen=makeScreen(ctx,assets)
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
    ctx.globalAlpha=smooth(t,.31,1.34)
    if(ctx.globalAlpha>0)screen(t,read(t),w/h<.94)
    ctx.restore()
  }
  return {box,ready,project,glass}
}

// The glass has one local coordinate system, independent of scroll speed.
// Only the two agent windows are rendered from the offline application.
// The original Gmail desktop remains underneath until it folds into the strip.
function makeScreen(c,imgs){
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
    const focus=smooth(t,3.015,3.5)-smooth(t,7.05,7.7)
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
    const sent=smooth(t,6.31,6.66)-smooth(t,7.16,7.5)
    const panel=portrait?'phone':'sent'
    const replyHeight=geometry[panel].height
    const top=890-extra-sent*(replyHeight-28)
    rect(x,top,width,1018-top,19,'#3b3731','#605950')
    // Keep the original application tile, attachment controls and send icon.
    fade(1-sent,()=>desk(295,902,35,35,x+15,top+12,35,35))
    const status=writing?'Nothing needs you right now.':t<9.68?'Klaviyo and Meta Ads are working.':t<12.2?'Meta Ads needs you.':t<13.82?'Klaviyo and Meta Ads are working.':t<14.87?'Klaviyo is working.':'Nothing needs you right now.'
    fade(1-sent,()=>text(status,x+58,top+36,portrait?19:18))
    fade(sent,()=>{
      c.beginPath();c.rect(x+17,top+16,width-34,replyHeight*sent);c.clip()
      c.drawImage(imgs[panel],x+17,top+16,width-34,replyHeight)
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
  // Match the native activity sweep and count. The same playhead drives the
  // two windows, so scrubbing backwards also rewinds any work in progress.
  function activity(t){
    if(t<6.66||t>=14.87)return
    const elapsed=work.reduce((total,{from,ms})=>
      total+ms.reduce((n,d,i)=>n+d*clamp(t-from-i),0),0)+1150*clamp((t-10)/2)
    const lime='#e6ff4f'
    const count=t<13.82?2:1
    fade(smooth(t,6.66,6.89),()=>{
      text(count===2?'2 agents working':'1 agent working',1356,29,18,lime,490)
      rect(1337,17,9,9,5,lime)
    })
    for(const x of [196,900]){
      if(x===196?t<7.8:t<7.97||(t>=9.68&&t<12.2)||t>=13.82)continue
      const start=x+((elapsed/1800+(x===196?0:.46))%1)*930-242
      const g=c.createLinearGradient(start,0,start+242,0)
      g.addColorStop(0,'#e6ff4f00');g.addColorStop(.5,lime);g.addColorStop(1,'#e6ff4f00')
      c.fillStyle=g;c.fillRect(x+1,99,686,2)
    }
  }
  function draft(t,portrait){
    panel(196,'paper')
    // The font, tracking, photo and layout all come from the captured email.
    // Reveal one character at a time using the actual Range offsets. No
    // scaling or wiping of the photo while the Klaviyo agent writes.
    const timings=[[10.04,11.86],[12.25,12.95],portrait?[14.22,14.63]:[13.17,14.48],[14.65,14.74],[14.76,14.85]]
    for(const [i,{x,y,w,h,xs}] of geometry.ink.entries()){
      const [a,b]=timings[i]
      if(t<a)break
      const p=clamp((t-a)/(b-a)),n=Math.floor(xs.length*p)
      const right=xs.length?(n?xs[n-1]:x):x+w
      if(n||!xs.length)fade(xs.length?1:smooth(p),()=>{
        c.beginPath()
        c.rect(196+x-3,56+y-2,right-x+(p===1?6:3),min(h+4,565-y))
        c.clip()
        panel(196,'writing')
      })
      if(xs.length&&p<1)rect(196+right+1,56+y+1,2.4,h-1,1,'#183055')
    }
  }
  function ranges(t,portrait){
    if(t<8.17)enter(196,'find',smooth(t,7.34,7.8))
    else if(t<8.56)panel(196,'matched')
    else if(t<9.87)panel(196,'audience')
    else if(t<10.04)panel(196,'paper')
    else if(t<14.87)draft(t,portrait)
    else panel(196,'email')
  }
  function meta(t){
    if(t<8.05){enter(900,'start',smooth(t,7.54,7.97));return}
    if(t<9.06){panel(900,'campaign');return}
    if(t<9.68){panel(900,'target');return}
    if(t<10){panel(900,'ask');return}
    if(t<12.2){
      panel(900,t>=10.66?'custom':'ask')
      if(t>=11.04){
        // Recreate typing in the agent's own input with the actual UI pixels.
        const n=Math.min(4,Math.floor((t-11.04)*5)+1)
        const box=geometry.custom['.wchat-input']
        const x=900+box[0],y=56+box[1]
        rect(x+10,y+5,210,box[3]-10,1,'#262320')
        text(answer.slice(0,n),x+14,y+29,23,'#fffaf4',480)
        const pos=x+15+c.measureText(answer.slice(0,n)).width
        rect(pos,y+11,1.9,22,1,'#fffaf4')
        const [cx,cy,w,h]=geometry.reply['.send-circle']
        const im=imgs.reply
        c.drawImage(im,cx*im.width/688,cy*im.height/814,w*im.width/688,h*im.height/814,900+cx,56+cy,w,h)
      }
    }else if(t<12.52)panel(900,'resume')
    else if(t<13.06)panel(900,'paid')
    else if(t<13.46)panel(900,'photo')
    else if(t<13.82)panel(900,'copy')
    else panel(900,'creative')
    const [ox,oy,ow,oh]=geometry.ask['.ask-btn-other']
    const [sx,sy,sw,sh]=geometry.reply['.send-circle']
    if(t>10&&t<11.14){
      const v=smooth(t,10,10.64)
      const press=smooth(t,10.57,10.68)-smooth(t,10.68,10.84)
      fade(smooth(t,10,10.21)-smooth(t,10.92,11.14),()=>waitAt(900+ox+ow*.63+127*(1-v),56+oy+oh*.63-60*(1-v),1-press*.16))
    }
    if(t>12&&t<12.27){
      const v=smooth(t,12,12.17)
      const press=smooth(t,12.14,12.19)-smooth(t,12.19,12.24)
      fade(smooth(t,12,12.055)-smooth(t,12.2,12.27),()=>waitAt(900+sx+sw*.62-124*(1-v),56+sy+sh*.68-46*(1-v),1-press*.16))
    }
  }
  return (t,value,portrait)=>{
    c.drawImage(imgs.desk,0,0,W,H)
    const q=smooth(t,7.025,7.57)
    if(q>0){
      rect(163,46,1437,833,0,'#211f1a')
      const a=mix(196,13,q),b=mix(56,449,q)
      const width=mix(1392,142,q),height=mix(814,90,q)
      desk(196,56,1392,814,a,b,width,height)
      if(q>.88)fade((q-.88)/.12,()=>text('Inbox',16,561,17))
      ranges(t,portrait);meta(t)
    }
    activity(t)
    if(t>3)fade(smooth(t,3,3.22),()=>{
      rect(254,878,1090,160,1,'#211f1b')
      chat(t,value,portrait)
    })
    window.orderMemory.draw(c,'exclude',t,portrait)
    window.teamMemory(c,imgs,t-15,portrait,false)
    // The ink, pencil hatching and reflection live on the glass, never
    // above the sweater or bezel. No per-frame noise, even on reverse.
    c.fillStyle='rgba(233,194,153,.093)';c.fillRect(0,0,W,H)
    const wash=c.createLinearGradient(0,0,W,H)
    wash.addColorStop(0,'rgba(249,231,209,.115)')
    wash.addColorStop(.51,'rgba(249,231,209,.006)')
    wash.addColorStop(1,'rgba(90,65,41,.064)')
    c.fillStyle=wash;c.fillRect(0,0,W,H)
    fade(.43,()=>c.drawImage(paper,0,0,W,H))
    c.lineWidth=14;c.strokeStyle='#170f0b52';c.strokeRect(0,0,W,H)
  }
}

})()
