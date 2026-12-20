;(()=>{
  const logo = 'media/a2c-logo-cream-e7046e0907d0.svg'
  const shapes = {
    replay:'<path d="M3 4v6h6M3.3 10a9 9 0 1 1 .8 6"/>',
    layout:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3.5 6 8.5 7 8.5-7"/>',
    movie:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
    up:'<path d="M12 20V4m-7 7 7-7 7 7"/>',
  }
  const icon = key => '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+shapes[key]+'</svg>'
  const title = (key,text) => '<span aria-hidden="true" class="window-dots"><i></i><i></i><i></i></span>'+icon(key)+text
  window.makeDesk=(host,replay)=>{
    host.innerHTML=`
      <div class="dk-bar">
        <a class="dk-home" href="#start" aria-label="a2c – Back to start"><img src="${logo}" width="54" height="18" alt="a2c" draggable="false"></a>
        <span class="dk-workspace">${icon('layout')} Workspace</span>
        <button type="button" data-replay>${icon('replay')} Replay story</button>
      </div>
      <div class="dk-space">
        <div class="dk-windows">
          <button type="button" data-view="about" aria-controls="desk-film" hidden>
            <img src="media/poster-3f9e509abc6f.jpg" fetchpriority="low" alt="">${icon('movie')} About a2c
          </button>
          <section id="desk-signup" class="dk-window" aria-labelledby="signup-title">
            <header><h2 id="signup-title">${title('mail','Get a demo')}</h2></header>
          </section>
        </div>
        <form id="desk-chat" aria-label="Find an example in the story or film" role="search" autocomplete="off">
          <div class="dk-line">
            <span class="dk-assistant" aria-hidden="true"><img src="media/a2c-logo-ink-9612206b5337.svg" alt=""></span>
            <label for="desk-task">What would you like to hand off to agents?</label>
            <span data-chat-reply role="status" hidden></span>
          </div>
          <div class="dk-compose">
            <textarea id="desk-task" rows="1" maxlength="800" placeholder="Find an example…" enterkeyhint="search" aria-label="Search the story and film"></textarea>
            <button type="submit" aria-label="Find an example" title="Find an example">${icon('up')}</button>
          </div>
        </form>
      </div>`
    const film=window.mountFilm(host,title)
    const signup=host.querySelector('#desk-signup')
    const chat=host.querySelector('#desk-chat')
    const task=chat.querySelector('textarea')
    const label=chat.querySelector('label')
    const reply=chat.querySelector('[data-chat-reply]')
    host.querySelector('[data-replay]').onclick=replay
    for(const panel of [chat,signup])panel.addEventListener('focusin',film.pause)
    // These are cues in the public concept film. Search runs in this page.
    const chapters=[
      [/\b(approv\w*|review|permission|sign.off|before sending|human check)\b/i,42,'Review before sending'],
      [/\b(charge.?backs?|disputes?|payment disputes?|evidence)\b/i,45,'Dispute a chargeback'],
      [/\b(a[ /-]?b test\w*|product pages?|landing pages?|pdp|layout|conversion test\w*)\b/i,53,'Test a product page'],
      [/\b(ads?|meta|facebook|instagram|campaigns?|creative\w*|retarget\w*|slack)\b/i,61,'Create Meta ads'],
      [/\b(e.?mails?|mailings?|klaviyo|abandon\w*|checkouts?|carts?|win.?back|retention)\b/i,37,'Win back shoppers'],
      [/\b(memory|remember\w*|teammates?|shared|context)\b/i,70,'Share team memory'],
      [/\b(shopify|tools?|connect\w*|integrat\w*)\b/i,12,'Work across tools'],
      [/\b(agents?|multi.?task\w*|parallel|workflow\w*|automat\w*)\b/i,31,'How agents split work']
    ]
    // Product availability lives in the illustrated story. A tool name
    // (Sheets, Shopify, Slack) alone doesn't tell us which task to show.
    const stockTask=/\b(stock(?:s|take|out)?|inventory|pre[ -]?orders?|warehouses?|availability|available (?:pairs|units)|(?:pairs|units) (?:left|remaining)|po\s*#?\s*1842)\b/i
    const otherTask=/\b(charge.?backs?|disputes?|(?:meta|facebook|instagram) ads?|(?:create|write|draft|launch|make|run|build) (?:\w+ ){0,3}(?:ads?|campaigns?|e-?mails?)|a[ /-]?b test\w*|win.?back)\b/i
    const cue=document.createElement('button')
    cue.type='button'
    task.oninput=()=>{
      label.hidden=false
      reply.hidden=true
      reply.replaceChildren()
    }
    task.onkeydown=e=>{
      if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){
        e.preventDefault()
        chat.requestSubmit()
      }
    }
    chat.onsubmit=e=>{
      e.preventDefault()
      const query=task.value.trim()
      if(!query)return task.focus()
      const words=query.replace(/[‐‑‒–—]/g,'-').replace(/\s+/g,' ')
      if(stockTask.test(words)&&!otherTask.test(words)){
        cue.textContent='▶ 350 pairs left · See stock check'
        cue.setAttribute('aria-label','Replay the Cobalt stock check. 350 pairs left after preorders.')
        cue.onclick=film.playStock
      }else{
        const match=chapters.find(([pattern])=>pattern.test(words))
        const [,time,name]=match||chapters.at(-1)
        const clock=Math.floor(time/60)+':'+String(time%60).padStart(2,'0')
        cue.textContent='▶ '+(match?name:'Explore how agents work')+' · '+clock
        cue.setAttribute('aria-label','Play About a2c at '+clock+', '+name)
        cue.onclick=()=>film.playAt(time)
      }
      reply.replaceChildren(cue)
      label.hidden=true
      reply.hidden=false
      cue.focus({preventScroll:true})
    }
    // Leave room for the software keyboard without moving the story camera.
    function keyboard(){
      const vv=window.visualViewport
      const editing=!host.inert&&host.contains(document.activeElement)&&document.activeElement.matches('input,textarea')
      const raised=editing&&vv&&vv.scale<1.02&&innerHeight-vv.height>110
      host.classList.toggle('editing',!!raised)
      if(raised){
        host.style.setProperty('--visible-top',vv.offsetTop+'px')
        host.style.setProperty('--visible-height',vv.height+'px')
      }
    }
    window.visualViewport?.addEventListener('resize',keyboard)
    window.visualViewport?.addEventListener('scroll',keyboard)
    host.addEventListener('focusin',keyboard)
    host.addEventListener('focusout',()=>requestAnimationFrame(keyboard))
    function draw(isActive,visible){
      window.waitlist.mount(visible?signup:null)
      if(host.inert===!isActive)return
      if(!isActive){
        film.pause()
        if(host.contains(document.activeElement))document.activeElement.blur()
      }
      host.inert=!isActive
      keyboard()
    }
    const ready=Promise.all([document.fonts.load('535 48px DeskGeist'),...[...host.querySelectorAll('img')].map(img=>img.decode())])
    return {ready,draw,film}
  }
})()
