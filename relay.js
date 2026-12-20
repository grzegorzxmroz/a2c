// The last open Dayform composition is the start of this short study.
// Both doors share the painted wall, the same horizon and a single scroll clock.
;(()=>{
  const {min,max,sin,cos,PI}=Math
  const clamp=x=>min(1,max(0,x))
  const mix=(a,b,t)=>a+(b-a)*t
  const ease=(x,a=0,b=1)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t)}
  const m=724/2.12,horizon=900-1.62*m
  const L=1074,R=1402,top=176,bottom=900,angle=77*PI/180
  const stops=[
    ['neighbours',0,0,'Dayform and Relay Audio share a landing. The door to Dayform is open.'],
    ['turning',365,165,'The Dayform door swings shut as the Relay Audio door starts to open.'],
    ['glimpse',365,165,'As Dayform closes, the next door opens onto a pair of blue headphones.'],
    ['opening',365,165,'The door opens wider onto the first desk at Relay Audio.'],
    ['welcome',365,165,'The first colleague comes into view beside the headphones.'],
    ['marketing',365,165,'A colleague at Relay Audio is working in a2c on an email about those headphones.'],
    ['threshold-in',390,175,'Past the threshold, the next desk comes into view.'],
    ['second-desk',355,160,'The operations workspace comes into view.'],
    ['enter',370,165,'The second colleague is checking stock in a2c.'],
    ['third-desk',380,170,'A third colleague is sitting alongside the operations team.'],
    ['reports',355,160,'The finance screen comes into view.'],
    ['finance',365,165,'The third colleague has financial reports open in a2c.'],
    ['counter',390,175,'A wooden counter shows the same ten million dollars in sales.'],
    ['team',350,160,'This is how AI-native DTC teams work today. Three colleagues work side by side in a2c.']
  ].map(([id,duration,fastDuration,description],i)=>({id,duration,fastDuration,description,walk:i>0}))
  const openingSteps=stops.findIndex(s=>s.id==='marketing')
  function poseAt(view,index){
    return index>=openingSteps ? 2+(index-openingSteps) : interpolate(view.doorMarks,index)
  }
  const $=id=>document.getElementById(id)
  const move=(el,x,y,s,sy=s)=>el.style.transform='matrix('+s+',0,0,'+sy+','+x+','+y+')'
  // Visible width at the handle side, including the thickness of the door.
  function gap(frame,angle){
    const {s,lens,rx,ox}=frame
    const c=cos(angle),a=sin(angle)
    return (s*328*(1-c)+s*a*(328*(rx-ox)/lens-12))/(1+328*s*a/lens)
  }
  function opening({s,lens,rx,ox},width){
    const b=(rx-width-ox)/lens-12/328
    return Math.acos((1-width/(328*s))/Math.hypot(1,b))-Math.atan(b)
  }
  function layout(day){
    const {w,h,lens,far}=day, phone=w<=h
    const portrait=w/h<.925
    const short=portrait&&w/h>.5
    const size=short?min(w*.072,h*.051):portrait?min(w*.104,h*.054):min(w*.0455,h*.08)
    const x=portrait?w*.06:w*.0385,y=portrait?h*.03:h*.055
    const lineH=short?max(.435*h,.058*h+size*2+600*w/1490):phone?.435*h:.36*h
    const start={lens,s:far.s,H:far.H,rx:far.X(R),ox:w/2}
    const s=phone?max(w/651,h/1480):w/804.02
    const aim=phone?min(1158,856+(w*.5-9)/s):1237
    const vista=phone?998:1238
    const near={lens,s,H:lineH,rx:w/2+(R-aim)*s,ox:w/2+(vista-aim)*s}
    const natural=f=>lens/((lens/(f.s*m)+2.20)*385)
    start.zoom=natural(start)
    start.open=130*start.zoom
    near.open=gap(near,angle)
    // Fit the unoccluded triangle of carpet behind the moving leaf on tablets.
    const bottomY=near.H+(bottom-horizon)*s
    const k=lens/(lens/s+328*sin(angle))
    const corner=near.H+(bottom-horizon)*k
    const floor=328*s-(328*s-near.open-12*k*sin(angle))*clamp((bottomY-h)/(bottomY-corner))
    near.zoom=max(natural(near),floor/692,near.open/600)
    // Keep the entire chair bases and the wooden counter. On a portrait
    // display use the space over the windows for the line of type.
    const z=portrait?w/(short?1490:1380):max(w/2070,min(w/1785,(h-near.H-.046*h)/650))
    const tx=w-1585*z
    near.zoom=min(near.zoom,z*.992)
    near.tx=near.rx-693*near.zoom

    // Find the travel needed for both sides of the physical door to leave
    // frame. Progress is linear in projected distance, including in reverse.
    const rx=w*1.03
    let lo=s,hi=max(s*9,h/112)
    for(let i=0;i<38;i++){
      const test=(lo+hi)/2
      const width=gap({rx,s:test,lens,ox:rx+(vista-R)*test},angle)
      if(width<rx+.035*w)lo=test
      else hi=test
    }
    const finishH=min(near.H,h*.954-650*z)
    const finish={s:max(hi,(near.H+.13*h)/(horizon-top),(h-finishH+8)/(bottom-horizon)),rx,zoom:z,tx,H:finishH}
    // Each step ends in the space between faces. At 1415 the third
    // display is clear but the counter is still behind the right jamb.
    const at=x=>{
      const distance=(x-693)*near.zoom
      return distance/(distance+finish.rx-tx-x*z)
    }
    // Clear the last letter of the plaque before the first pause.
    const tip=f=>f.rx-(R-1031)*f.s
    const hideSign=(tip(near)+w*.012)/(tip(near)-tip(finish))
    const threshold=max(at(849),min(at(967),hideSign))
    const second=at(1092),third=at(1218),finance=at(1415)
    const dx=near.tx+1562*near.zoom-w
    const counter=max(at(1562),dx/(dx+23*z))
    const marks=[0,threshold,(threshold+second)/2,second,third,
      (third+finance)/2,finance,counter,1]
    // Keep the whole Dayform plaque at each intermediate stop and pause
    // either side of the first operator's head as the leaf swings past it.
    const sign=f=>f.rx-770*f.s
    const reveal=min(.58,(sign(start)-.018*w)/(sign(start)-sign(near)))
    const beforeHead=(274*start.zoom-start.open)/(near.open-start.open-274*(near.zoom-start.zoom))
    const doorMarks=[0,.45,1,1+min(.24,reveal*.45,beforeHead),1+reveal,2]
    return {start,near,finish,w,h,vista,lens,size,x,y,portrait,marks,short,doorMarks}
  }
  function interpolate(marks,offset){
    const count=marks.length-1
    const step=min(count,max(0,offset))
    const n=min(count-1,Math.floor(step)),p=step-n
    // A monotone Hermite path carries speed over each intermediate mark.
    // Easing belongs to the input, so a quick roll is one continuous move.
    const delta=i=>marks[i+1]-marks[i]
    const slope=i=>{
      if(!i)return delta(0)
      if(i===count)return delta(count-1)
      const a=delta(i-1),b=delta(i)
      return 2*a*b/(a+b)
    }
    return mix(marks[n],marks[n+1],ease(p))+
      p*(1-p)*((1-p)*slope(n)-p*slope(n+1))
  }
  function project(v,u){
    const {start,near,finish,w,h,vista,lens}=v
    const q=clamp(u-1),t=interpolate(v.marks,u-2)
    const take=key=>u<2?mix(start[key],near[key],q):mix(near[key],finish[key],t)
    const s=take('s'),rx=take('rx'),H=take('H')
    const ox=u<2?mix(start.ox,near.ox,q):rx+(vista-R)*s
    const lx=rx-328*s,ty=H+(top-horizon)*s,by=H+(bottom-horizon)*s
    // The second leaf is already moving during the first door's swing.
    // The controller never has a destination with both doors closed.
    const width=u<1?start.open*ease(u,.36,1):mix(start.open,near.open,q)
    const a=u>=2?angle:width<=0?0:opening({rx,s,ox,lens},width)
    const k=lens/(lens/s+328*sin(a))
    const edge=ox+((lx-ox)/s+328*cos(a))*k,thick=12*k*sin(a)
    const up=H+(top-horizon)*k,down=H+(bottom-horizon)*k
    const zoom=take('zoom'),tx=u<2?rx-693*zoom:mix(near.tx,finish.tx,t),py=H-190*zoom
    return {s,H,ox,lx,rx,ty,by,a,k,edge,up,down,thick,zoom,tx,py}
  }
  window.relayProjection={layout,project,stops,interpolate,poseAt,openingSteps}
})()
