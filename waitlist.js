;(()=>{
  const dialog=document.getElementById('waitlist-dialog')
  window.openWaitlist=()=>{if(!dialog.open)dialog.showModal()}
  dialog.querySelector('[data-close]').onclick=()=>dialog.close()
  let startedOutside=false
  const outside=e=>{
    const rect=dialog.getBoundingClientRect()
    return e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom
  }
  dialog.onpointerdown=e=>{startedOutside=outside(e)}
  dialog.onclick=e=>{if(startedOutside&&outside(e))dialog.close();startedOutside=false}
})()
