// The playhead lives in the player, never in the browser's scroll position.
window.makePlayhead=function({stops,render}){
  let position=0
  return {
    get position(){return position},
    go(x){
      if(!Number.isFinite(x))return
      position=Math.min(stops.length-1,Math.max(0,x))
      render(position)
    }
  }
}

window.bindStoryInput=function({controller,playback,goLink,end}){
  const signup=document.getElementById('waitlist-dialog')
  function start(){
    if(!signup.open && controller.position===0 && !playback.started)playback.start()
  }
  addEventListener('wheel',e=>{
    if(!e.ctrlKey&&!e.metaKey&&e.deltaY>Math.abs(e.deltaX))start()
  },{passive:true})
  let first
  addEventListener('touchstart',e=>{
    first=e.touches.length===1&&!signup.open&&controller.position===0?e.touches[0]:null
  },{passive:true})
  addEventListener('touchmove',e=>{
    if(!first||e.touches.length!==1)return
    const finger=e.touches[0]
    const dy=first.clientY-finger.clientY, dx=first.clientX-finger.clientX
    if(Math.max(Math.abs(dy),Math.abs(dx))<12)return
    first=null
    if(dy>Math.abs(dx))start()
  },{passive:true})
  for(const name of ['touchend','touchcancel'])addEventListener(name,()=>{first=null},{passive:true})
  addEventListener('keydown',e=>{
    if(e.defaultPrevented||signup.open||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||
       e.target.closest?.('input,textarea,select,video,[contenteditable=true]'))return
    const key=e.key
    if(key===' '&&e.target.closest?.('button,a'))return
    if(key==='Home'&&controller.position!==0)goLink('start')
    else if(controller.position===end)return
    else if(key==='End'||(key==='Escape'&&playback.started))goLink('desktop')
    else if(key===' '&&!e.repeat)playback.toggle()
    else if((key==='ArrowDown'||key==='PageDown')&&!e.repeat)start()
    else return
    e.preventDefault()
  })
}
