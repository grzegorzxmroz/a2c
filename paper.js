;(()=>{
  // The drawing stays still when a cursor or a tab moves. One seeded set of
  // graphite marks at monitor scale, with a much lighter wash in the middle.
  const sheet=document.getElementById('pencil'),ctx=sheet.getContext('2d')
  let seed=135
  const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
  const jitter=()=>rand()-.5
  const W=sheet.width,H=sheet.height
  const grain=ctx.createImageData(W,H)
  for(let i=0;i<grain.data.length;i+=4){
    const white=rand()>.42
    const base=white?252:69
    grain.data[i]=base+10
    grain.data[i+1]=base
    grain.data[i+2]=base-12
    grain.data[i+3]=12+rand()*(white?36:20)
  }
  ctx.putImageData(grain,0,0)
  ctx.lineCap=ctx.lineJoin='round'
  function sketch(x,y,dx,dy,w,alpha){
    ctx.globalAlpha=alpha
    ctx.lineWidth=w
    ctx.beginPath()
    ctx.moveTo(x,y)
    ctx.quadraticCurveTo(x+dx*.42+jitter()*2,y+dy*.43+jitter()*2,x+dx,y+dy)
    ctx.stroke()
  }
  for(let i=0;i<2260;i++){
    const x=rand()*W,y=rand()*H
    const darkness=Math.max(.08,1.05-Math.min(x,y,W-x,H-y)/118)
    const len=2+rand()*19
    const theta=(rand()>.76?2.36:-.18)+jitter()*.57
    ctx.strokeStyle=rand()<.52?'#674728':'#fff9e6'
    const count=3+rand()*6
    for(let n=0;n<count;n++){
      const offset=rand()*len*.34
      sketch(x+n*1.35+offset,y+n*1.38+offset,Math.cos(theta)*len,Math.sin(theta)*len,
        .24+rand()*.77,.021+rand()*(.032+darkness*.112))
    }
  }
  ctx.strokeStyle='#553924'
  for(const height of [0,53,102,765]){
    for(let x=0;x<W;x+=23+rand()*49){
      if(height===53&&x>80&&x<780)continue
      sketch(x,height+jitter()*2,39+rand()*75,jitter()*2,.5+rand(),.21)
    }
  }
})()
