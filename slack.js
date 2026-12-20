;(() => {
  'use strict'
  // Reuse the strokes and avatar colors from Nina’s earlier channel.
  const paths={
    left:'M20 12H4m7-7-7 7 7 7',
    right:'M4 12h16m-7-7 7 7-7 7',
    clock:'M4 6a9 9 0 1 1-1 8M3 3v5h5m4-1v6l4 2',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
    help:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-12-3a3 3 0 0 1 6 0c0 3-3 2-3 5m0 3v.1',
    home:'M3 10 12 3l9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z',
    dm:'M14 13H8l-5 3V6a3 3 0 0 1 3-3h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2Zm5-5a3 3 0 0 1 2 3v10l-5-3h-6a2 2 0 0 1-2-2',
    bell:'M12 3a6 6 0 0 1 6 6c0 5 3 6 3 7 0 1-1 1-2 1H5c-1 0-2 0-2-1 0-1 3-2 3-7a6 6 0 0 1 6-6Zm-3 17q3 3 6 0',
    file:'M6 3h7l5 5v13H6zM13 3v6h5M9 13h6m-6 4h6',
    star:'m12 2 3 6.3 7 1-5 4.9 1.1 7-6.1-3.3-6.1 3.3 1.1-7-5-4.9 7-1Z',
    plus:'M4 12h16M12 4v16',
    more:'M5 12h.2M12 12h.2M19 12h.2',
    down:'m6 9 6 6 6-6',
    edit:'M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4m-1 6 9-9 4 4-9 9-5 1Z',
    thread:'M17 18H9l-6 4V7a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3Zm-9-9h7m-7 4h4',
    headset:'M3 15v-3a9 9 0 0 1 18 0v3M3 14q0-2 2-2h2v8H5q-2 0-2-2Zm18 0q0-2-2-2h-2v8h2q2 0 2-2Z',
    user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
    smile:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9v.5m6-.5v.5M8 14q4 5 8 0',
    send:'m3 3 18 9-18 9 2-9Zm2 9h15',
    tag:'M6 3h12v18l-6-4-6 4z',
    hash:'M10 3 6 21M18 3l-4 18M4 8h17M3 16h17',
    folder:'M3 19V6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1Z',
    bold:'M7 3h6a4.5 4.5 0 0 1 0 9H7m0-9v18h7a4.5 4.5 0 0 0 0-9h-1',
    italic:'M10 3h9M5 21h9M15 3 9 21',
    strike:'M17 7c-.8-5-10-5-10 0 0 2 2 3 5 4m4 4c3 6-8 8-10 2M3 12h18',
    link:'M8 11 5 14a4 4 0 1 0 5 6l4-4M16 13l3-3a4 4 0 1 0-5-6l-4 4M8 16l8-8',
    ordered:'M10 6h11M10 12h11M10 18h11M3 5l2-1v5M3 15c1-3 5-1 3 1l-3 3h4',
    bullets:'M10 6h11M10 12h11M10 18h11M4 6h.25M4 12h.25M4 18h.25',
    quote:'M4 4v16M9 6h12M9 12h12M9 18h7',
    code:'M7 7l-5 5 5 5M17 7l5 5-5 5M14 4l-4 16',
    block:'M5 4h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V6q0-2 2-2M10 9l-3 3 3 3m4-6 3 3-3 3',
    camera:'M5 6h8q2 0 2 2v8q0 2-2 2H5q-2 0-2-2V8q0-2 2-2M15 10l6-3v10l-6-3',
    mic:'M9 6a3 3 0 1 1 6 0v5a3 3 0 1 1-6 0ZM5 11a7 7 0 1 0 14 0m-7 7v3'
  }
  window.makeStockSlack=function(){
    const room=document.getElementById('nSlack')
    for(const node of room.querySelectorAll('[data-os]')){
      node.innerHTML='<svg viewBox="0 0 24 24"><path d="'+paths[node.dataset.os]+'"/></svg>'
    }
    const message=room.querySelector('#opMessage')
    const send=room.querySelector('#opSend')
    const reply=room.querySelector('.os-reply')
    const answer=reply.querySelector('.os-copy')
    // A hard line break on the narrow crop stays in the same place as
    // the reply is typed. The hit targets do not move on focus or send.
    const lead=answer.firstChild.data, tail=answer.lastElementChild.textContent
    const [first,second]=message.children
    let previous=-1
    const clamp=n=>Math.max(0,Math.min(1,n))
    const draw=(t,compact)=>{
      room.classList.toggle('os-compact',!!compact)
      const posted=t>=2.75
      const length=posted?0:Math.floor(clamp(t-1)*(lead.length+tail.length))
      if(length!==previous){
        first.textContent=lead.slice(0,length)
        second.textContent=tail.slice(0,Math.max(0,length-lead.length))
        previous=length
      }
      room.classList.toggle('os-focus',t>=.91&&!posted)
      room.classList.toggle('os-written',length>0)
      room.classList.toggle('os-pressed',t>=2.68&&!posted)
      send.disabled=!length
      reply.hidden=!posted
      const q=clamp((t-2.75)*4)
      room.style.setProperty('--os-push',String(q*(2-q)))
    }
    draw(0,false)
    return draw
  }
})()
