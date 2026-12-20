;(()=>{
  const logo = 'media/a2c-logo-cream-e7046e0907d0.svg'
  const icons = {
    play:'<circle cx="12" cy="12" r="10"/><path d="M10 8v8l6-4z"/>',
    faq: '<circle cx="12" cy="12" r="9"/><path d="M9 9a3 2.8 0 1 1 5 2c-1.6 1.4-2 1.4-2 2.7M12 17v.02"/>',
    replay: '<path d="M3 4v6h6M3.3 10a9 9 0 1 1 .8 6"/>',
    close: '<path d="m6 6 12 12M6 18 18 6"/>',
    expand: '<path d="M5 12h14M12 5v14"/>',
    next: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  }
  const icon = key => '<svg aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[key]+'</svg>'

  const questions=[
    ['What does a2c do?', 'You describe the work in one place. AI agents open your ecommerce tools, carry out the steps and save the result to your team’s shared memory.'],
    ['Which tools can the agents use?', 'We set up a2c around the tools your team already uses, from your storefront and warehouse software to your ad accounts and spreadsheets. We check the access each workflow needs with your team.'],
    ['How does shared memory work?', 'An agent can pick up where another teammate left off. In the story, marketing excludes 850 preorders from an email. Operations uses that same count to work out how many of the 1,200 pairs are still available.'],
    ['What if an agent needs more information?', 'It asks in the window where it’s working. For example, an ads agent can ask for a daily budget while another agent finishes the email.'],
    ['How do we get started?', 'Join the waitlist for a demo. Bring a task your team repeats. We’ll walk through how agents could do it and what we’d need to connect.'],
    ['How much does a2c cost?', 'We haven’t published prices yet. We can discuss setup and ongoing costs during the demo.']
  ]
  const badge=key=>'<span class="dk-badge" aria-hidden="true">'+icon(key==='faq'?'faq':'play')+'</span>'
  const labels={faq:'FAQ',about:'About a2c'}
  const thumb=key=>`<button class="dk-thumb" type="button" data-key="${key}" data-view="${key}" aria-label="${labels[key]}" ${key==='faq'?'aria-haspopup="dialog"':'aria-controls="desk-film"'}>
      <span class="dk-paper" aria-hidden="true">
        <span class="dk-snapshot"><span class="dk-strip"><i></i><i></i><i></i>${labels[key]}</span>
        ${key==='faq'?'<span class="dk-content">'+questions.slice(0,5).map(([q])=>'<span class="preview-question">'+q+icon('expand')+'</span>').join('')+'</span>'
        :'<span class="poster"><img alt="" fetchpriority="low" src="media/poster-3f9e509abc6f.jpg"><span>▶　1:27</span></span>'}
        </span>
      </span>${badge(key)}<span class="dk-label">${labels[key]}</span></button>`
  window.makeDesk=(host,replay)=>{
    host.innerHTML=`
      <div class="dk-bar">
        <a class="dk-home" href="#start" aria-label="a2c – Back to start"><img src="${logo}" width="54" height="18" alt="a2c" draggable="false"></a>
        <button type="button" data-replay>${icon('replay')} Replay story</button>
      </div>
      <div class="dk-space">
        <div class="dk-center">
          <h2 id="dk-question">What would you like to<br> hand off to agents?</h2>
          <button type="button" id="join" data-view="waitlist" aria-haspopup="dialog">Join the waitlist ${icon('next')}</button>
        </div>
        <nav class="dk-rail" aria-label="Workspace windows">${thumb('faq')}${thumb('about')}</nav>
      </div>
      <dialog id="dk-panel" data-key="faq" aria-labelledby="dk-title" data-native-scroll>
        <div class="dk-titlebar">
          <h2 id="dk-title">${badge('faq')} FAQ</h2>
          <button type="button" data-close aria-label="Close FAQ" autofocus>${icon('close')}</button>
        </div>
        <div class="dk-content">
          <div class="dk-faq">${questions.map(([q,a])=>`<details><summary>${q} ${icon('expand')}</summary><p>${a}</p></details>`).join('')}</div>
        </div>
      </dialog>`
    const film=window.mountFilm(host)
    const panel=host.querySelector('#dk-panel')
    const resize=el=>el.firstElementChild.style.transform='scale('+el.offsetWidth/600+')'
    const observer=new ResizeObserver(entries=>entries.forEach(item=>resize(item.target)))
    const papers=host.querySelectorAll('.dk-paper')
    for(const paper of papers)observer.observe(paper)
    const hide=()=>{if(panel.open)panel.close()}
    function show(){
      if(panel.open)return
      panel.showModal()
      panel.querySelector('.dk-content').scrollTop=0
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const a=papers[0].getBoundingClientRect(),b=panel.getBoundingClientRect()
        const x=a.left+a.width/2-b.left-b.width/2, y=a.top+a.height/2-b.top-b.height/2
        panel.animate([{transform:'translate('+x+'px,'+y+'px) scale('+Math.min(a.width/b.width,a.height/b.height)+')',opacity:.36},
          {transform:'none',opacity:1}],{duration:270,easing:'cubic-bezier(.3,0,.1,1)'})
      }
    }
    host.querySelector('[data-replay]').onclick=replay
    panel.querySelector('[data-close]').onclick=hide
    let outside=false
    panel.onpointerdown=e=>{outside=e.target===panel}
    panel.onclick=e=>{if(outside&&e.target===panel)hide();outside=false}
    function draw(isActive){
      if(host.inert===!isActive)return
      host.inert=!isActive
      if(isActive)papers.forEach(resize)
      else {film.pause();hide()}
    }
    const ready=Promise.all([document.fonts.load('535 48px DeskGeist'),...[...host.querySelectorAll('img')].map(img=>img.decode())])
    return {ready,draw,show,hide,film}
  }
})()
