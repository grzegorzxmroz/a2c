window.paintOffice=function(ctx,images,view,matrix,position,settled=0){
  const {w,h,top,phone,left}=view
  const inverse=matrix.inverse()
  const corners=[[0,0],[w,0],[0,h],[w,h]].map(([x,y])=>inverse.transformPoint({x,y}))
  const l=Math.max(0,Math.floor(Math.min(...corners.map(p=>p.x)))-2)
  const high=Math.floor(Math.min(...corners.map(p=>p.y)))-2
  const t=Math.max(-790,high)
  const r=Math.min(1586,Math.ceil(Math.max(...corners.map(p=>p.x)))+2)
  const b=Math.min(1990,Math.ceil(Math.max(...corners.map(p=>p.y)))+2)
  ctx.save()
  ctx.transform(matrix.a,matrix.b,matrix.c,matrix.d,matrix.e,matrix.f)
  const draw=(name,x,y)=>{
    const image=images[name]
    const start=Math.max(l,x),end=Math.min(r,x+image.width)
    const high=Math.max(t,y),low=Math.min(b,y+image.height)
    if(end<=start||low<=high)return
    ctx.drawImage(image,start-x,high-y,end-start,low-high,start,high,end-start,low-high)
  }
  draw('office',0,-790)
  if(high< -790){
    ctx.save()
    ctx.translate(0,-790)
    ctx.scale(1,-1)
    ctx.drawImage(images.office,0,0,1586,350,0,0,1586,350)
    ctx.restore()
  }
  // The door can expose a few pixels of plaster beyond the top right
  // corner of the original room on a nearly square desktop viewport.
  if(r===1586&&t<300)ctx.drawImage(images.office,0,0,116,1090,1586,-790,116,1090)
  if(position>=8)draw('pair',692,250)
  if(position>=19)draw('friend',938,365)
  // Soft margin on wide displays, soft plaster above the title in portrait.
  if(left>.1&&l<201){
    const g=ctx.createLinearGradient(0,0,201,0)
    g.addColorStop(0,'#fbeee0');g.addColorStop(1,'#fbeee000')
    ctx.fillStyle=g;ctx.fillRect(-1,t,202,b-t)
  }
  if((top>0||phone)&&t<130){
    const g=ctx.createLinearGradient(0,0,0,130)
    g.addColorStop(0,'#fbeee077');g.addColorStop(1,'#fbeee000')
    ctx.fillStyle=g;ctx.fillRect(l,t,r-l,130-t)
  }
  ctx.restore()
}
