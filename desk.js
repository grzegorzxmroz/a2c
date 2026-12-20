;(()=>{
  const logo = 'media/a2c-logo-cream-e7046e0907d0.svg'
  const shapes = {
    replay:'<path d="M3 4v6h6M3.3 10a9 9 0 1 1 .8 6"/>',
    layout:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="3"/><path d="m3.5 6 8.5 7 8.5-7"/>',
    movie:'<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m10 9 5 3-5 3Z"/>',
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
            <header><h2 id="signup-title">${title('mail','Demo waitlist')}</h2></header>
          </section>
        </div>
      </div>`
    const film=window.mountFilm(host,title)
    const signup=host.querySelector('#desk-signup')
    host.querySelector('[data-replay]').onclick=replay
    signup.addEventListener('focusin',film.pause)
    // Leave room for the software keyboard without moving the story camera.
    function keyboard(){
      const vv=window.visualViewport
      const editing=!host.inert&&host.contains(document.activeElement)&&document.activeElement.matches('input')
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
