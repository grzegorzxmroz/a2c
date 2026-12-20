// The About window lives on the desktop. Fetch media only on an explicit Play.
window.mountFilm = (host,title) => {
  const panel = document.createElement('section')
  panel.id = 'desk-film'
  panel.className = 'dk-window'
  panel.setAttribute('aria-labelledby','desk-film-title')
  panel.innerHTML = `
    <header>
      <h2 id="desk-film-title" tabindex="-1">${title('movie','About a2c')}</h2>
      <button id="stock-back" type="button" hidden>← About a2c</button>
      <button id="stock-toggle" type="button" hidden>Pause</button>
      <button type="button" id="film-minimize" aria-label="Minimize About a2c">
        <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18"><path d="M3 11h12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
      </button>
    </header>
    <div class="film-frame">
      <canvas id="stock-replay" width="1280" height="720" hidden role="img" aria-label="Cobalt, purchase order 1842. Of 1,200 pairs that passed inspection, 850 are reserved. 350 remain for launch, 222 in Reno and 128 in Columbus."></canvas>
      <video playsinline controls preload="none" tabindex="0" aria-labelledby="desk-film-title" hidden>
        <track kind="subtitles" srclang="en" label="English">
      </video>
      <button id="film-start" type="button" aria-label="Play About a2c">
        <img alt="" fetchpriority="low" src="media/poster-3f9e509abc6f.jpg" width="1280" height="720">
        <span class="film-play"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M6 4.7a1.5 1.5 0 0 1 2.26-1.3L21 10.7a1.5 1.5 0 0 1 0 2.6L8.26 20.6A1.5 1.5 0 0 1 6 19.3Z" fill="currentColor"/></svg></span>
        <span class="film-time">1:27</span>
      </button>
    </div>
    <div class="chapters">
      <label id="task-label" for="choose-task">What would you like to hand off to agents?</label>
      <div class="chapter-list">
        <select id="choose-task" aria-labelledby="task-label task-action">
          <option value="" id="task-action" disabled selected>Watch an example</option>
          <option value="stock">Check stock after preorders</option>
          <option value="37">Win back shoppers</option>
          <option value="45">Dispute a chargeback</option>
          <option value="53">Test a product page</option>
          <option value="61">Create Meta ads</option>
          <option value="70">Share team memory</option>
        </select>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="m3 6 5 5 5-5" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5"/></svg>
      </div>
    </div>`
  host.querySelector('.dk-windows').prepend(panel)
  const thumb = host.querySelector('[data-view="about"]')
  const video = panel.querySelector('video')
  const start = panel.querySelector('#film-start')
  const stock=panel.querySelector('#stock-replay')
  const back=panel.querySelector('#stock-back')
  const toggle=panel.querySelector('#stock-toggle')
  const heading=panel.querySelector('h2')
  const duration=6.7
  let paint,frame=0,elapsed=0,started=0
  function pause(){
    video.pause()
    cancelAnimationFrame(frame)
    frame=0
    toggle.textContent=elapsed>=duration?'Replay':'Resume'
  }
  function tick(now){
    elapsed=Math.min(duration,Math.max(0,(now-started)/1000))
    paint(elapsed)
    if(elapsed<duration)frame=requestAnimationFrame(tick)
    else pause()
  }
  function resume(){
    if(!paint||stock.hidden||frame)return
    if(elapsed>=duration)elapsed=0
    toggle.textContent='Pause'
    started=performance.now()-elapsed*1000
    tick(started)
  }
  function exitStock(){
    if(stock.hidden)return
    pause()
    stock.hidden=back.hidden=toggle.hidden=true
    heading.hidden=false
    video.hidden=!video.hasAttribute('src')
    start.hidden=!video.hidden
  }
  async function playStock(){
    pause()
    open()
    heading.hidden=video.hidden=start.hidden=true
    stock.hidden=back.hidden=toggle.hidden=false
    back.focus({preventScroll:true})
    elapsed=0
    toggle.disabled=true
    toggle.textContent='Loading…'
    const setup=await window.artStage.stockReplay
    if(stock.hidden)return
    paint??=setup(stock)
    toggle.disabled=false
    if(matchMedia('(prefers-reduced-motion: reduce)').matches||panel.hidden||host.inert){
      elapsed=duration
      paint(duration)
      pause()
    }else resume()
  }
  back.onclick=()=>{
    exitStock()
    const target=start.hidden?video:start
    target.focus({preventScroll:true})
  }
  toggle.onclick=()=>frame?pause():resume()
  function open(focus=false){
    panel.hidden = false
    thumb.hidden = true
    host.classList.add('film-open')
    if(focus)(!stock.hidden?back:start.hidden?video:start).focus({preventScroll:true})
  }
  function reset(){
    exitStock()
    pause()
    if(video.hasAttribute('src')){
      video.removeAttribute('src')
      video.load()
    }
    video.hidden = true
    start.hidden = false
    start.querySelector('.film-time').textContent = '1:27'
    open()
  }
  panel.querySelector('#film-minimize').onclick = () => {
    pause()
    panel.hidden = true
    thumb.hidden = false
    host.classList.remove('film-open')
    thumb.focus({preventScroll:true})
  }
  function playAt(seconds){
    exitStock()
    open()
    video.hidden = false
    start.hidden = true
    if(!video.hasAttribute('src') || video.error){
      video.querySelector('track').src = 'data:text/vtt;charset=utf-8;base64,V0VCVlRUCgowMDowMDowMC4wNjcgLS0+IDAwOjAwOjAzLjEzMwozLjMgbWlsbGlvbiBzdG9yZXMgcnVuIG9uIFNob3BpZnkuCgowMDowMDowMy4yMzMgLS0+IDAwOjAwOjA2LjEzMwpBbmQgdGhleSBjaG9vc2UgZnJvbSAyMSwwMDAgYXBwcy4KCjAwOjAwOjA3LjIwMCAtLT4gMDA6MDA6MDkuNDMzCkludHJvZHVjaW5nIGEyYywKCjAwOjAwOjA5LjcwMCAtLT4gMDA6MDA6MTIuNjAwCm9uZSBjb21tYW5kIGNlbnRlcgpmb3IgeW91ciBicmFuZOKAmXMgQUkgYWdlbnRzLgoKMDA6MDA6MTIuODAwIC0tPiAwMDowMDoxNS41MzMKSXQgd29ya3MgaW5zaWRlIHRoZSB0b29scwp5b3UgYWxyZWFkeSB1c2UsCgowMDowMDoxNS43NjcgLS0+IDAwOjAwOjE5LjUzMwphbmQgZXZlcnkgdGFzayBnZXRzIHRoZSByaWdodCBtb2RlbAphbmQgYSB0ZWFtIG9mIGFnZW50cy4KCjAwOjAwOjIwLjIwMCAtLT4gMDA6MDA6MjEuNzY3CkxldOKAmXMgc2VlIGl0IGluIGFjdGlvbi4KCjAwOjAwOjIyLjE2NyAtLT4gMDA6MDA6MjQuOTMzIGxpbmU6MApXaW4gYmFjayBldmVyeW9uZSB3aG8KYWJhbmRvbmVkIGNoZWNrb3V0IHRoaXMgd2Vlay4KCjAwOjAwOjI1LjAwMCAtLT4gMDA6MDA6MjcuNjAwIGxpbmU6MApPaCwgYW5kIGZpZ2h0IHRoYXQgY2hhcmdlYmFjawpmcm9tIFR1ZXNkYXkuCgowMDowMDoyNy42NjcgLS0+IDAwOjAwOjI5LjU2NyBsaW5lOjAKQW5kIEkgc2F3IEdyw7xuc+KAmSBwcm9kdWN0IHBhZ2UuCgowMDowMDoyOS42MzMgLS0+IDAwOjAwOjMxLjcwMCBsaW5lOjAKVGVzdCBvdXJzIGFnYWluc3QgdGhhdCBsYXlvdXQuCgowMDowMDozMS45MzMgLS0+IDAwOjAwOjM0LjM2NwphMmMgc3BsaXRzIHRoYXQgaW50byB0aHJlZSB0YXNrcwoKMDA6MDA6MzQuNDMzIC0tPiAwMDowMDozNy4xNjcKYW5kIGZpbGxzIGluIHRoZSBkZXRhaWxzCmZyb20gb3VyIG93biBkYXRhLgoKMDA6MDA6MzcuOTMzIC0tPiAwMDowMDo0MS44NjcKVGhlIHdpbi1iYWNrIGlzIGRyYWZ0ZWQgaW4gS2xhdml5bywKaW4gb3VyIGJyYW5k4oCZcyB2b2ljZS4KCjAwOjAwOjQyLjI2NyAtLT4gMDA6MDA6NDQuNzMzIGxpbmU6MApOb3RoaW5nIGdvZXMgb3V0IHVudGlsIEkgYXBwcm92ZS4KCjAwOjAwOjQ1LjMzMyAtLT4gMDA6MDA6NDcuNDY3Ckkgc2FpZCwg4oCcRmlnaHQgdGhlIGNoYXJnZWJhY2su4oCdCgowMDowMDo0Ny42NjcgLS0+IDAwOjAwOjQ5LjQ2NwpJdCBwdWxsZWQgdGhlIG9yZGVyLCB0aGUgdHJhY2tpbmcsCgowMDowMDo0OS41MzMgLS0+IDAwOjAwOjUyLjMwMAphbmQgdGhlIHN1cHBvcnQgY2hhdCwKYW5kIGJ1aWx0IHRoZSBjYXNlLgoKMDA6MDA6NTMuMDMzIC0tPiAwMDowMDo1NC40MzMKQW5kIHRoZSBwcm9kdWN0IHBhZ2U/CgowMDowMDo1NC41MDAgLS0+IDAwOjAwOjU2LjkwMApJdCByZWJ1aWx0IG91cnMgaW4gdGhhdCBsYXlvdXQKCjAwOjAwOjU3LjQ2NyAtLT4gMDA6MDA6NTkuMDMzIGxpbmU6MAphbmQgc2V0IHVwIHRoZSB0ZXN0LgoKMDA6MDE6MDEuMDY3IC0tPiAwMDowMTowNC4yMDAKTWVhbndoaWxlLCBNYXlhIGFza2VkIGZvcgpuZXcgTWV0YSBhZHMgaW4gU2xhY2suCgowMDowMTowNC40NjcgLS0+IDAwOjAxOjA3LjM2NwpUaGUgYWdlbnRzIGJ1aWx0IHRocmVlCmZyb20gd2hhdCB3b3JrZWQgYmVmb3JlLAoKMDA6MDE6MDcuNTY3IC0tPiAwMDowMTowOS4zMzMKYW5kIE1heWEgaGl0IHB1Ymxpc2guCgowMDowMToxMC43MDAgLS0+IDAwOjAxOjE0LjQ2NwpCZWZvcmUgYTJjLCBlYWNoIHRlYW1tYXRl4oCZcyBBSQp3b3JrZWQgYWxvbmUuCgowMDowMToxNC42NjcgLS0+IDAwOjAxOjE4LjIwMApOb3cgZXZlcnkgYWdlbnTigJlzIHdvcmsKZ29lcyBpbnRvIG9uZSB0ZWFtIG1lbW9yeS4KCjAwOjAxOjE4LjczMyAtLT4gMDA6MDE6MjAuMDAwClNvIHdoZW4gc29tZW9uZSBhc2tzLAoKMDA6MDE6MjAuMDY3IC0tPiAwMDowMToyMi4xNjcK4oCcRGlkbuKAmXQgd2UgYWxyZWFkeSB0ZXN0CmZyZWUgc2hpcHBpbmc/4oCdCgowMDowMToyMi4yMzMgLS0+IDAwOjAxOjI0LjA2NyBsaW5lOjAKdGhlIGFuc3dlciBpcyByaWdodCB0aGVyZS4KCg=='
      video.src = 'media/a2c-720.mp4'
    }
    if(seconds)video.currentTime=seconds
    video.focus({preventScroll:true})
    video.play().catch(() => {
      // Keep native controls if playback is blocked. A failed transfer can be retried.
      if(video.error){
        video.hidden = true
        start.hidden = false
        start.querySelector('.film-time').textContent = 'Retry'
      }
    })
  }
  start.onclick = () => playAt(0)
  // The selector is a list of actions. Reset it on use so choosing the same
  // chapter again also works. The inventory check lives in the story, and
  // opening it preserves both the film position and the email draft.
  const choose=panel.querySelector('#choose-task')
  choose.onfocus=pause
  choose.onchange=()=>{
    const chapter=choose.value
    if(!chapter)return
    choose.selectedIndex=0
    if(chapter==='stock')playStock()
    else playAt(Number(chapter))
  }
  addEventListener('pagehide',pause)
  open()
  return {open,pause,reset,playAt,playStock}
}
