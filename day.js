;(()=>{
  const {min,max,sin,cos,PI}=Math
  const clamp=(n,lo=0,hi=1)=>max(lo,min(hi,n))
  const mix=(a,b,t)=>a+(b-a)*t
  const ease=(v,a=0,b=1)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)}
  const m=724/2.12
  const horizon=900-1.62*m

  window.dayProjection=stage=>{
    const title=document.getElementById('type') || {style:{setProperty(){}}}
    let view
    function layout(){
      const w=stage.clientWidth,h=stage.clientHeight
      const {top,base,left}=window.dayLayout(w,h)
      const clearance=left/base
      const center=top>0?187*base+top*.5:top+base*mix(187,478,ease(clearance,120,305))
      title.style.setProperty('--title-center',center+'px')
      title.style.setProperty('--title-size',min(w*.0505,base*(80+clearance*.09),h*.092)+'px')
      const narrow=ease(1.37-w/h,0,.95)
      const phone=w<=h
      const lens=max(w*.70,h*.68)
      const bScale=min(h/917,max(w/mix(1529.6367,1280,narrow),h/2810))
      const aScale=max(w/mix(804.02,679,narrow),h/1425)
      const atB=lens/(bScale*m),atA=lens/(aScale*m)
      const endH=h*mix(.36,.435,narrow)
      view={w,h,top,base,left,lens,narrow,phone,atA,atB,endH}
      // Keep crop constraints at the approved stops. Between them the office
      // follows the same projected progress as the corridor, never a crop limit.
      view.near=project(2)
      view.far=project(3)
      return view
    }
    function project(u){
      const {w,h,base,left,top,lens,narrow,phone,atA,atB,endH}=view
      const travel=min(3,u), enter=ease(travel,0,1.42)
      // The scroll controller already eases each stroke. Interpolate the
      // projected wall in screen space, then recover the camera distance.
      const p=clamp(travel-2)
      const pull=p*atA/mix(atB,atA,p)
      const swing=ease(u,3,4)
      // The vanishing line is shared by the carpet, the threshold and
      // both doors. A small reframing moves the title out of the picture.
      const H=mix(top+330*base,endH,enter)
      const approach=mix(-.67,atA,travel/2)
      const advance=travel<2?approach:mix(atA,atB,pull)
      const d=advance*m
      const s=lens/max(d,1)
      // Keep the full Dayform plaque in the near stop, even on a tall phone.
      const goal=mix(max(420+70*narrow,820-w*atA*m/(2*lens)),800+5*narrow,pull)
      const shift=ease(travel,.84,1.95)
      const extent=w/(2*s)
      const aim=clamp(mix(425,goal,shift),extent+1-max(0,(w*m*atB/lens-1510)/2),max(1584-extent,800))
      const sliding=p>0&&p<1
      const x0=sliding?mix(view.near.X(0),view.far.X(0),p):w/2-aim*s
      const X=x=>x0+x*s
      const Y=y=>H+(y-horizon)*s
      const L=X(263),R=X(591),T=Y(176),B=Y(900)
      const l=max(0,L),r=min(w,R),t=max(0,T),b=min(h,B)
      const covered=l===0&&t===0&&r===w&&b===h
      // Hold on the B composition throughout the latch movement.
      const a=86*(1-swing)*PI/180, ca=cos(a),sa=sin(a)
      const z=d+328*sa, k=lens/z
      // Keep the visible opening in step with the jambs. Solve for the
      // projection centre from the handle-side edge, keeping the hinge fixed.
      const edge=sliding?mix(view.near.edge,view.far.edge,p):0
      const vista=sliding?(edge-x0-(591-328*ca-12*sa)*k)/(s-k):mix(425,505,pull)
      const ox=x0+vista*s
      const free=591-vista-328*ca
      const ex=ox+free*k,up=H+(176-horizon)*k,down=H+(900-horizon)*k
      const thick=12*sa*k
      // Match the exact initial framing, including its out-of-shot
      // margins. The desk recedes as soon as the leaf covers its right edge.
      const f=clamp(d/(d+2.10*m))
      const target=lens/((max(advance,atA)+2.10)*469)
      const aimX=ox+(426-vista)*s*f
      const path=clamp(travel/2)
      const roomPath=path*path*(1.85-.85*path)
      const cover=min(ex,r)
      const margin=max(0,left-l)
      const minScale=max((cover-l-margin)/1586,min(h-min(H,endH),B-H)/1358,min(base,(H-t)/1120))
      const scale=max(mix(base,min(base,target),roomPath),minScale)
      const tx=clamp(mix(left,aimX-751*scale,ease(travel,phone ? .32 : 1.14,1.98)),cover-1586*scale,l+margin)
      return {travel,p,swing,H,s,X,Y,L,R,T,B,l,r,t,b,covered,a,ca,sa,z,k,free,ox,ex,up,down,thick,scale,tx,edge:ex-thick}
    }

    return {layout,project,steps:[
      {id:'step-back',duration:1900,fastDuration:1220,description:'The camera backs away from the sample table.'},
      {id:'threshold',duration:1540,fastDuration:1030,description:'The Dayform sign is visible next to the open door.'},
      {id:'neighbours',duration:1910,fastDuration:1250,description:'Dayform is next door to Relay Audio. The Dayform door is still open.'},
    ]}
  }
})()
