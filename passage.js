// The studio builds source-sized plates once. This compositor keeps one
// viewport-sized surface alive from the corridor to the three desks.
;(()=>{
  const {min,max,sin,cos,PI}=Math
  const $=id=>document.getElementById(id)
  const mix=(a,b,t)=>a+(b-a)*t
  const ease=(v,a=0,b=1)=>{const t=max(0,min(1,(v-a)/(b-a)));return t*t*(3-2*t)}
  const horizon=900-724*1.62/2.12
  const images={
    office:'media/office-e6045e708251.webp',
    pair:'media/pair-ea340f694a86.webp',
    friend:'media/friend-da4b4ce1272a.webp',
    plant:'media/plant-18137f215a04.webp',
    leaves:'media/leaves-862134301ee7.webp',
    hall:'media/hall-32aeaaa3a6d6.webp',

    relay:'media/relay-9abc380b06f8.webp',
    left:'media/left-1b6cf82a30f3.webp',
    right:'media/right-bec3a274b0eb.webp'
  }
  window.mountPassage=function(stops){
    const summary=stops?stops.length-1:-1
    const full=!!stops,stage=$('stage'),canvas=$('scene'),title=$('relayHeading')
    const ctx=canvas.getContext('2d',{alpha:false})
    const day=window.dayProjection(stage),relay=window.relayProjection
    // The camera is still expressed in the three original exit intervals.
    // Use identical walking response on both sides of the two door swings.
    const [back,threshold,neighbours]=day.steps
    const exit=[
      [.54,{id:'leave-table',description:'The camera begins to move away from the sample table.'}],
      [.8,{id:'approach-door',description:'The edge of the open door passes the first desk.'}],
      [1,back],
      [1.25,{id:'jamb',description:'The Dayform door frame comes into view.'}],
      [2,threshold],
      [2.46,{id:'landing',description:'The Relay Audio sign is visible next to Dayform.'}],
      [2.73,{id:'next-door',description:'The door next to Dayform comes into view.'}],
      [3,neighbours]
    ]
    if(full){
      const pace=relay.stops.slice(relay.openingSteps+1)
      for(const [i,[,stop]] of exit.entries()){
        const {duration,fastDuration}=pace[i]
        stops.push({...stop,duration,fastDuration,walk:true})
      }
      stops.push(...relay.stops.slice(1))
    }
    const marks=[0,...exit.map(([value])=>value)]
    const landing=full?exit.length:3
    const decode=async key=>{
      const url=images[key]
      const img=new Image()
      img.src=url
      await img.decode()
      // Pin the original resolution before the narrow first glimpse.
      // Chrome otherwise reuses a lower-resolution decode after a reversal.
      if(['relay','left','right'].includes(key)){
        const layer=document.createElement('canvas')
        layer.width=img.naturalWidth
        layer.height=img.naturalHeight
        const base=layer.getContext('2d',{alpha:false})
        base.drawImage(img,0,0)
        images[key]=layer
      }else images[key]=img
    }
    const firstRoom=Promise.all(['office','pair','friend'].map(decode)).then(()=>{loaded=true})
    const roomReady=firstRoom.then(()=>Promise.all(['plant','leaves','hall','relay','left','right'].map(decode)))
    window.artStage={mira:roomReady}
    const mira=window.marketingScene(stops,ctx)
    window.artStage.jules=mira.ready
    const stopMira=stops.findIndex(s=>s.id==='mira-drafts')-stops.findIndex(s=>s.id==='team')
    const jules=window.operationsScene(stops,ctx)
    const stopJules=stops.length-1-stops.findIndex(s=>s.id==='mira-drafts')
    let screen=null, doorWall
    let w,h,ratio,view,d,loaded=false,last=-1
    function layout(){
      d=day.layout()
      view=relay.layout(d)
      w=d.w;h=d.h
      if(full){
        // Keep the text clear at each pause. Between positions 2 and 3
        // the projected edge of the second plaque travels linearly.
        marks[1]=d.phone?.62:.54
        const first=d.near.X(1032),last=d.far.X(1032)
        marks[6]=2+max(.46,min(.66,(first-.987*w)/(first-last)))
        marks[7]=(marks[6]+3)/2
      }
      ratio=min(devicePixelRatio||1,2.5,Math.sqrt(9040000/(w*h)),4096/max(w,h))
      const width=Math.ceil(w*ratio),height=Math.ceil(h*ratio)
      if(canvas.width!==width||canvas.height!==height){
        canvas.width=width;canvas.height=height
      }
      ctx.setTransform(ratio,0,0,ratio,0,0)
      ctx.imageSmoothingQuality='low'
      title.classList.toggle('landscapeTitle',view.short)
      for(const key of ['x','y','size'])title.style.setProperty('--'+key,view[key]+'px')
      last=-1
    }
    function plate(img,x,y,s){
      const l=max(0,-x/s),r=min(img.width,(w-x)/s)
      const t=max(0,-y/s),b=min(img.height,(h-y)/s)
      if(r<=l||b<=t)return
      ctx.drawImage(img,l,t,r-l,b-t,x+l*s,y+t*s,(r-l)*s,(b-t)*s)
    }
    function crop(x,y,r,b){
      const a=max(0,Math.floor(x*ratio)/ratio),c=max(0,Math.floor(y*ratio)/ratio)
      const w1=min(w,Math.ceil(r*ratio)/ratio)-a,h1=min(h,Math.ceil(b*ratio)/ratio)-c
      if(w1<=0||h1<=0)return false
      ctx.save()
      ctx.beginPath();ctx.rect(a,c,w1,h1);ctx.clip()
      return true
    }
    function shade(x,y,r,b,s,v){
      const width=42*s
      for(const [a,f,dx,dy] of [[x,y,1,0],[r,y,-1,0],[x,y,0,1],[x,b,0,-1]]){
        if(dx&&(a<-width||a>w+width)||dy&&(f<-width||f>h+width))continue
        const g=ctx.createLinearGradient(a,f,a+dx*width,f+dy*width)
        g.addColorStop(0,'rgba(63,31,9,'+(.34+v*.17)+')')
        g.addColorStop(.065,'rgba(63,31,9,'+(.05+v*.17)+')')
        g.addColorStop(.44,'rgba(63,31,9,'+v*.07+')')
        g.addColorStop(1,'rgba(63,31,9,0)')
        ctx.fillStyle=g
        ctx.fillRect(dx<0?a-width:x,dy<0?f-width:y,dx?width:r-x,dy?width:b-y)
      }
    }
    // Perspective-correct resampling of each leaf in device-aligned strips.
    // Interpolate the reciprocal scale as well as the source coordinate.
    // No perspective CSS filter or offscreen layer scales with camera distance.
    function panel(left,hinge,edge,s,k,H,angle){
      const img=left?images.left:images.right
      const dir=left?-1:1,depth=Math.sin(angle)
      const x0=left?edge:hinge,x1=left?hinge:edge
      const K0=left?k:s,K1=left?s:k
      const a=H+(176-horizon)*K0,b=H+(176-horizon)*K1
      const c=H+(900-horizon)*K0,e=H+(900-horizon)*K1
      const tw=12*k*depth
      const edgeX=edge+tw*dir
      if((left&&edgeX>w)||(!left&&edgeX<0))return
      if(x1>x0&&x1>0&&x0<w){
        if(Math.abs(K1-K0)<.00025)ctx.drawImage(img,x0,a,x1-x0,c-a)
        else{
          const n=min(3,max(1,Math.floor((x1-x0)*ratio/456)))
          const first=max(0,Math.floor(x0*ratio)),end=min(canvas.width,Math.ceil(x1*ratio))
          const source=u=>img.width*u*K1/(u*K1+(1-u)*K0)
          let sx=source(max(0,(first/ratio-x0)/(x1-x0)))
          for(let l=first;l<end;l+=n){
            const r=min(l+n,end),t=min(1,(r/ratio-x0)/(x1-x0)),mid=((l+r)*.5/ratio-x0)/(x1-x0)
            const right=source(t)
            ctx.drawImage(img,sx,0,right-sx,img.height,l/ratio,mix(a,b,mid),(r-l)/ratio,mix(K0,K1,mid)*724)
            sx=right
          }
        }
        ctx.fillStyle='rgba(53,30,7,'+(depth*(left?.082:.168))+')'
        ctx.beginPath();ctx.moveTo(x0,a);ctx.lineTo(x1,b);ctx.lineTo(x1,e);ctx.lineTo(x0,c);ctx.closePath();ctx.fill()
      }
      if(tw<.08)return
      const y=H+(176-horizon)*k,low=y+724*k
      const g=ctx.createLinearGradient(edgeX,0,edge,0)
      for(const [i,col] of [[0,'#89684e'],[.14,'#c19976'],[.4,'#d1b393'],[.95,'#deb997'],[1,'#98795f']])g.addColorStop(i,col)
      ctx.fillStyle=g
      ctx.fillRect(edgeX,y,-dir*tw*1.1,low-y)
      const metal=ctx.createLinearGradient(0,y+390*k,0,y+424*k)
      for(const [f,color] of [[0,'#a28a69'],[.36,'#665842'],[.43,'#dcc59e'],[.53,'#79644e'],[.65,'#64533d'],[1,'#a78d65']])metal.addColorStop(f,color)
      ctx.fillStyle=metal
      ctx.beginPath();ctx.roundRect(edgeX-dir*tw*.19,y+390*k,-dir*tw*.58,34*k,tw*.12);ctx.fill()
      ctx.fillStyle='#544030'
      ctx.beginPath();ctx.roundRect(edgeX+dir*tw*.2,y+405*k,-dir*tw*.65,5*k,tw*.14);ctx.fill()
      if(low<h){
        ctx.save()
        ctx.translate(edgeX,low)
        ctx.rotate(Math.atan2((900-horizon)*(s-k),hinge-edgeX))
        const len=Math.hypot((900-horizon)*(s-k),hinge-edgeX)
        const shadow=ctx.createLinearGradient(0,-10*s,0,10*s)
        shadow.addColorStop(0,'#40190200');shadow.addColorStop(.5,'rgba(64,25,2,'+depth*.23+')');shadow.addColorStop(1,'#40190200')
        ctx.fillStyle=shadow
        ctx.fillRect(0,-10*s,len,20*s)
        ctx.restore()
      }
    }
    let current=''
    function draw(offset,world,position){
      if(!loaded)return
      const index=offset-landing
      const u=index<0?relay.interpolate(marks,offset):3+relay.poseAt(view,index)
      const pose=position>=8?3:0
      const stamp=full&&u===0?world.toString()+pose:''
      if(last===u&&current===stamp)return
      last=u;current=stamp
      ctx.fillStyle='#fbeee0'
      ctx.fillRect(0,0,w,h)
      const progress=max(0,index-(relay.stops.length-1))
      const p=u-3,f=relay.project(view,max(0,p))
      mira.project(min(stopMira,progress),f,w,h)
      const second=max(0,progress-stopMira)
      jules.project(min(second,stopJules),f,w,h)
      // Reframe the whole drawing, including the three displays, together.
      // Keep the windows clear of the headline even on small tablets.
      if(progress>0){
        const q=ease(progress,.25,2.74)
        if(w>h){
          // For a wide view, allow for the title at the edge of the
          // illustration. Keep the entire monitor visible during work.
          const k=1-q*min(.248,.41*h/w)
          f.tx=w+(f.tx-w)*k
          f.py=h/2+(f.py-h/2)*k
          f.zoom*=k
        }else{
          // Bound the physical 136-unit glass height, including 4:3 tablets.
          const k=1-q*max(0,1-h*.665/(136*f.zoom))
          f.tx=w/2+(f.tx-w/2)*k
          f.py=h/2+(f.py-h/2)*k+h*.034*q
          f.zoom*=k
        }
      }
      window.orderMemory.focus(f,w,h,progress,second,second?jules.box:mira.box)
      screen=second>=stopJules?jules.enter(second-stopJules,f,w,h):null
      const g=day.project(min(u,4)),inHall=p>=0
      doorWall=g
      const s=inHall?f.s:g.s,H=inHall?f.H:g.H
      const x=inHall?f.rx-1402*s:g.X(0),T=H+(176-horizon)*s,B=H+(900-horizon)*s
      const L=x+263*s,R=x+591*s
      const {near,far,base,left,top,phone}=d
      const z=u<2?g.scale:mix(near.scale,far.scale,g.p)
      const tx=u<2?g.tx:mix(near.tx,far.tx,g.p)
      const ty=H-330*z
      const live=full&&u<.52
      if(full){
        $('suite').style.opacity=1-ease(u,.03,.52)
        if(u>0||position===summary)$('paper').style.opacity=phone?1-ease(u,.01,.46):0
        if(live){
          const q=z/base
          $('dayWorld').style.transform='matrix('+q+',0,0,'+q+','+(tx-left*q)+','+(ty-top*q)+')'
        }
      }
      if(full&&u===0){
        window.paintOffice(ctx,images,d,world,position)
        return
      }
      const covered=L<=0&&R>=w&&T<=0&&B>=h
      const inside=inHall&&f.lx<=0&&f.rx>=w&&T<=0&&B>=h
      if(!covered&&!inside){
        plate(images.hall,x-460*s,H-(horizon+972)*s,s)
        const extra=max(0,(w/d.far.s-1510)*.5)
        if((extra>34||w/h>=1.58)&&x+220*s>0){
          const wide=extra>34
          const img=wide?images.plant:images.leaves
          const width=wide?129*1.65:114*(201+extra)/113
          ctx.drawImage(img,x-extra*s,H-horizon*s,width*s,img.height*s)
        }
      }
      if(R>0&&L<w&&crop(L,T,R,B)){
        if(p<1){
          ctx.fillStyle='#fbeee0'
          ctx.fillRect(0,0,w,h)
          if(full){
            window.paintOffice(ctx,images,d,new DOMMatrix([z,0,0,z,tx,ty]),position)
          }else plate(images.day,tx,ty-520*z,z)
        }
        const a=p>1?0:g.a,k=p>1?s:g.k,edge=p>1?L:g.ex
        panel(true,R,edge,s,k,H,a)
        if(!covered)shade(L,T,R,B,s,(1-g.swing)*ease(u,.82,1.36))
        ctx.restore()
      }
      if(inHall&&f.rx>0&&f.lx<w&&crop(f.lx,T,f.rx,B)){
        if(f.a>0){
          const x=f.tx-604*f.zoom,y=f.py-1200*f.zoom
          plate(images.relay,x,y,f.zoom)
          if(progress>0&&f.tx+607*f.zoom>0)mira.glass(progress,f,w,h)
          if(second>0&&f.tx+1026*f.zoom>0)jules.glass(second,f,w,h)

          // Continue only the empty carpet or plaster on extra tall screens.
          const floor=y+images.relay.height*f.zoom
          if(y>0||floor<h){
            const put=(edge,src,rows)=>{
              const width=images.relay.width
              ctx.save()
              ctx.translate(x,edge)
              ctx.scale(f.zoom,-f.zoom)
              ctx.drawImage(images.relay,0,src,width,rows,0,src===0?0:-rows,width,rows)
              ctx.restore()
            }
            if(y>0)put(y,0,360)
            if(floor<h)put(floor,images.relay.height-480,480)
          }
        }
        panel(false,f.lx,f.edge,s,f.k,H,f.a)
        shade(f.lx,T,f.rx,B,s,sin(f.a))
        ctx.restore()
      }
    }
    return {layout,draw,firstRoom,roomReady,marketing:mira.ready,stock:jules.ready,get screen(){return screen},get wall(){return d.far},get doorWall(){return doorWall||d.far},ready:Promise.all([roomReady,mira.ready,jules.ready])}
  }
})()
