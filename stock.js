// One workbook for the six sizes. All values in the last column are
// derived from the visible receipts, less the pairs already spoken for.
window.stockWindow=()=>{
  const $=id=>document.getElementById(id)
  const {min,max,sin,PI}=Math
  const root=$('nWindow'),sheet=$('opSheets'),grid=$('opGrid'),room=$('nSlack')
  const sTab=$('opSlackTab'),gTab=$('opSheetTab'),slack=window.makeStockSlack()
  const pointer=$('nPointer'),fx=$('opFx'),address=$('opAddress')
  const ease=(v,a,b)=>{const t=max(0,min(1,(v-a)/(b-a)));return t*t*(3-2*t)}
  const data=[[6,38,26,38],[7,48,60,72],[8,64,56,120],[9,73,55,96],[10,56,41,67],[11,47,38,50]]
  const create=(parent,name)=>{
    const el=document.createElement('div')
    el.className=name
    parent.append(el)
    return el
  }
  function line(className,values){
    const row=create(grid,'opRow '+className)
    for(const text of values){
      const cell=create(row,'')
      cell.textContent=text
    }
    return row
  }
  line('opLetters',['','A','B','C','D','E','F','G','H'])
  line('opHeaders',[1,'Size','Reno','Austin','Preorders','Left','','',''])
  const records=data.map(([size,west,south,reserved],i)=>{
    const row=line('opData',[i+2,'US '+size,west,south,reserved,'','','',''])
    const cell=row.children[5]
    const value=create(cell,'opValue')
    const left=west+south-reserved
    value.textContent=left
    return {row,cell,value,left}
  })
  line('opEmpty',['8','','','','','','','',''])
  const first=records[0].cell,formula='=B2+C2-D2'
  const edit=create(first,'opExpr'),area=create(grid,'opFill')
  const references=['#225ab5','#b35322','#74449d'].map((ink,i)=>{
    const el=records[0].row.children[2+i]
    el.style.setProperty('--color',ink)
    el.style.setProperty('--tint',ink+'13')
    return el
  })
  const pos=(el,x=.5,y=.5)=>{
    let a=el.offsetWidth*x,b=el.offsetHeight*y
    for(let n=el;n&&n!==root;n=n.offsetParent){
      a+=n.offsetLeft+n.offsetParent.clientLeft
      b+=n.offsetTop+n.offsetParent.clientTop
    }
    return [a,b]
  }
  let compactMode=null,targets
  function measure(compact){
    root.classList.toggle('opCompact',compact)
    room.hidden=sheet.hidden=false
    slack(0,compact)
    const focus=pos($('opMessage'),.12),post=pos($('opSend'))
    const corner=pos(first,1,1),bottom=pos(records.at(-1).cell,1,1)
    const [x,y]=pos(grid,0,0)
    const [l,top]=pos(first,0,0)
    area.style.left=l-x+'px'
    area.style.top=top-y+'px'
    area.style.width=first.offsetWidth+'px'
    targets={focus,post,corner,bottom,top,first:pos(first,.79,.53),slack:pos(sTab,.46),sheet:pos(gTab,.44)}
    compactMode=compact
  }
  const arc=(a,b,t,offset=0)=>[a[0]+(b[0]-a[0])*t+sin(PI*t)*offset,a[1]+(b[1]-a[1])*t]
  function render(u,compact){
    if(compactMode!==compact)measure(compact)
    const m=targets
    const inSheets=u>=8.56&&u<12.67
    const filled=u>=11.75
    const entering=u>9.14&&u<10.33
    const count=Math.floor(formula.length*ease(u,9.14,9.94))
    const dragging=u>=11.05&&u<11.75
    const stretch=ease(u,11.06,11.68)
    room.hidden=inSheets
    sheet.hidden=!inSheets
    gTab.classList.toggle('active',inSheets)
    sTab.classList.toggle('active',!inSheets)
    const domain=inSheets?'docs.google.com':'app.slack.com'
    if($('opHost').textContent!==domain)$('opHost').textContent=domain
    slack(max(0,u-12),compact)
    const isFirst=u>=10.33
    if(inSheets){
      const text=formula.slice(0,count)
      if(fx.textContent!==text){
        fx.textContent=text
        edit.innerHTML=text.replace(/[BCD]2/g,ref=>'<span style="color:'+references[ref.charCodeAt(0)-66].style.getPropertyValue('--color')+'">'+ref+'</span>')
      }
      edit.hidden=!entering
      sheet.classList.toggle('formulaEditing',entering)
      first.classList.toggle('opCellActive',!filled)
      references.forEach((ref,i)=>ref.classList.toggle('opRef',entering&&count>=3+i*3))
      for(const [i,{value,row,left}] of records.entries()){
        value.hidden=i===0?!isFirst:!filled
        row.classList.toggle('opSelected',i===0||filled)
        row.classList.toggle('opZero',filled&&left===0)
      }
      address.textContent=filled?'E2:E7':'E2'
      area.hidden=!(filled||dragging)
      area.classList.toggle('drag',dragging)
      area.style.height=(m.corner[1]-m.top+stretch*(m.bottom[1]-m.corner[1]))+'px'
    }
    const start=compact?[720,516]:[890,515]
    const away=[m.post[0]-95,m.post[1]-40]
    let cursor=start
    if(u<8.56)cursor=arc(start,m.sheet,ease(u,8.05,8.49),-36)
    else if(u<10.36)cursor=arc(m.sheet,m.first,ease(u,8.56,9),-26)
    else if(u<11.06)cursor=arc(m.first,m.corner,ease(u,10.36,10.94),-3)
    else if(u<12.1)cursor=arc(m.corner,m.bottom,stretch)
    else if(u<12.67)cursor=arc(m.bottom,m.slack,ease(u,12.1,12.63),64)
    else if(u<14)cursor=arc(m.slack,m.focus,ease(u,12.67,12.99),-24)
    else if(u<14.76)cursor=arc(m.focus,m.post,ease(u,14.01,14.63),-25)
    else cursor=arc(m.post,away,ease(u,14.77,15))
    const press=[8.52,9.06,11.06,12.65,13,14.72].reduce((z,x)=>min(z,.78+.22*ease(Math.abs(u-x),0,.085)),1)
    pointer.classList.toggle('drag',u>=10.91&&u<11.76)
    pointer.style.opacity=String(1-ease(u,9.13,9.24)+ease(u,10.35,10.48)-ease(u,13,13.13)+ease(u,14,14.15))
    pointer.style.transform='translate('+(cursor[0]-2)+'px,'+(cursor[1]-2)+'px) scale('+press+')'
  }
  return render
}
