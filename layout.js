// The same registration is used by the desk cameras and the hall.
window.dayLayout=(w,h)=>{
  if(w<=h){
    const base=Math.min(w/745,h*.735/992)
    return {base,left:w*.5-648*base,top:h-992*base}
  }
  const base=Math.min(w/1586,h/905)
  const left=w-1586*base
  const top=(h-992*base)*(h>992*base?1:.5)
  return {base,left,top}
}
