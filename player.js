// Native media controls keep captions, seeking and fullscreen available on touch screens.
;(() => {
  const dialog = document.createElement('dialog')
  dialog.id = 'film-dialog'
  dialog.setAttribute('aria-labelledby', 'film-title')
  dialog.setAttribute('data-native-scroll', '')
  dialog.innerHTML = `
    <header>
      <h2 id="film-title">About a2c</h2>
      <button type="button" class="listen" hidden>
        <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9h4l5-4v14l-5-4H3ZM16 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>
        </svg>Unmute
      </button>
      <button type="button" class="dismiss" aria-label="Close film">
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
          <path d="M5 5l14 14M19 5L5 19"/>
        </svg>
      </button>
    </header>
    <video controls playsinline preload="none" tabindex="0" autofocus aria-labelledby="film-title">
      <track kind="subtitles" srclang="en" label="English">
    </video>`
  const video = dialog.querySelector('video')
  const track = dialog.querySelector('track')
  const listen = dialog.querySelector('.listen')
  document.body.append(dialog)
  let intro = false
  function reflectSound(){
    listen.hidden = !intro || !video.muted
  }
  video.addEventListener('volumechange', reflectSound)
  listen.addEventListener('click', () => {
    video.muted = false
    reflectSound()
    focus(video)
    if(video.paused)video.play().catch(()=>{})
  })

  let origin = null
  let outside = false
  const focus = element => element?.focus({preventScroll:true})
  const onBackdrop = event => {
    const b = dialog.getBoundingClientRect()
    return event.target === dialog && (event.clientX < b.left || event.clientX > b.right ||
      event.clientY < b.top || event.clientY > b.bottom)
  }

  function showFilm({autoplay = true, opening = false, trigger = document.activeElement} = {}) {
    if (dialog.open) return dialog
    intro = opening
    origin = trigger
    video.muted = opening
    reflectSound()
    outside = false
    if (!video.hasAttribute('src')) {
      video.poster = 'media/a2c-poster-14a6301d8750.jpg'
      track.src = 'data:text/vtt;charset=utf-8;base64,V0VCVlRUCgowMDowMDowMC4wNjcgLS0+IDAwOjAwOjAzLjEzMwozLjMgbWlsbGlvbiBzdG9yZXMgcnVuIG9uIFNob3BpZnkuCgowMDowMDowMy4yMzMgLS0+IDAwOjAwOjA2LjEzMwpBbmQgdGhleSBjaG9vc2UgZnJvbSAyMSwwMDAgYXBwcy4KCjAwOjAwOjA3LjIwMCAtLT4gMDA6MDA6MDkuNDMzCkludHJvZHVjaW5nIGEyYywKCjAwOjAwOjA5LjcwMCAtLT4gMDA6MDA6MTIuNjAwCm9uZSBjb21tYW5kIGNlbnRlcgpmb3IgeW91ciBicmFuZOKAmXMgQUkgYWdlbnRzLgoKMDA6MDA6MTIuODAwIC0tPiAwMDowMDoxNS41MzMKSXQgd29ya3MgaW5zaWRlIHRoZSB0b29scwp5b3UgYWxyZWFkeSB1c2UsCgowMDowMDoxNS43NjcgLS0+IDAwOjAwOjE5LjUzMwphbmQgZXZlcnkgdGFzayBnZXRzIHRoZSByaWdodCBtb2RlbAphbmQgYSB0ZWFtIG9mIGFnZW50cy4KCjAwOjAwOjIwLjIwMCAtLT4gMDA6MDA6MjEuNzY3CkxldOKAmXMgc2VlIGl0IGluIGFjdGlvbi4KCjAwOjAwOjIyLjE2NyAtLT4gMDA6MDA6MjQuOTMzIGxpbmU6MApXaW4gYmFjayBldmVyeW9uZSB3aG8KYWJhbmRvbmVkIGNoZWNrb3V0IHRoaXMgd2Vlay4KCjAwOjAwOjI1LjAwMCAtLT4gMDA6MDA6MjcuNjAwIGxpbmU6MApPaCwgYW5kIGZpZ2h0IHRoYXQgY2hhcmdlYmFjawpmcm9tIFR1ZXNkYXkuCgowMDowMDoyNy42NjcgLS0+IDAwOjAwOjI5LjU2NyBsaW5lOjAKQW5kIEkgc2F3IEdyw7xuc+KAmSBwcm9kdWN0IHBhZ2UuCgowMDowMDoyOS42MzMgLS0+IDAwOjAwOjMxLjcwMCBsaW5lOjAKVGVzdCBvdXJzIGFnYWluc3QgdGhhdCBsYXlvdXQuCgowMDowMDozMS45MzMgLS0+IDAwOjAwOjM0LjM2NwphMmMgc3BsaXRzIHRoYXQgaW50byB0aHJlZSB0YXNrcwoKMDA6MDA6MzQuNDMzIC0tPiAwMDowMDozNy4xNjcKYW5kIGZpbGxzIGluIHRoZSBkZXRhaWxzCmZyb20gb3VyIG93biBkYXRhLgoKMDA6MDA6MzcuOTMzIC0tPiAwMDowMDo0MS44NjcKVGhlIHdpbi1iYWNrIGlzIGRyYWZ0ZWQgaW4gS2xhdml5bywKaW4gb3VyIGJyYW5k4oCZcyB2b2ljZS4KCjAwOjAwOjQyLjI2NyAtLT4gMDA6MDA6NDQuNzMzIGxpbmU6MApOb3RoaW5nIGdvZXMgb3V0IHVudGlsIEkgYXBwcm92ZS4KCjAwOjAwOjQ1LjMzMyAtLT4gMDA6MDA6NDcuNDY3Ckkgc2FpZCwg4oCcRmlnaHQgdGhlIGNoYXJnZWJhY2su4oCdCgowMDowMDo0Ny42NjcgLS0+IDAwOjAwOjQ5LjQ2NwpJdCBwdWxsZWQgdGhlIG9yZGVyLCB0aGUgdHJhY2tpbmcsCgowMDowMDo0OS41MzMgLS0+IDAwOjAwOjUyLjMwMAphbmQgdGhlIHN1cHBvcnQgY2hhdCwKYW5kIGJ1aWx0IHRoZSBjYXNlLgoKMDA6MDA6NTMuMDMzIC0tPiAwMDowMDo1NC40MzMKQW5kIHRoZSBwcm9kdWN0IHBhZ2U/CgowMDowMDo1NC41MDAgLS0+IDAwOjAwOjU2LjkwMApJdCByZWJ1aWx0IG91cnMgaW4gdGhhdCBsYXlvdXQKCjAwOjAwOjU3LjQ2NyAtLT4gMDA6MDA6NTkuMDMzIGxpbmU6MAphbmQgc2V0IHVwIHRoZSB0ZXN0LgoKMDA6MDE6MDEuMDY3IC0tPiAwMDowMTowNC4yMDAKTWVhbndoaWxlLCBNYXlhIGFza2VkIGZvcgpuZXcgTWV0YSBhZHMgaW4gU2xhY2suCgowMDowMTowNC40NjcgLS0+IDAwOjAxOjA3LjM2NwpUaGUgYWdlbnRzIGJ1aWx0IHRocmVlCmZyb20gd2hhdCB3b3JrZWQgYmVmb3JlLAoKMDA6MDE6MDcuNTY3IC0tPiAwMDowMTowOS4zMzMKYW5kIE1heWEgaGl0IHB1Ymxpc2guCgowMDowMToxMC43MDAgLS0+IDAwOjAxOjE0LjQ2NwpCZWZvcmUgYTJjLCBlYWNoIHRlYW1tYXRl4oCZcyBBSQp3b3JrZWQgYWxvbmUuCgowMDowMToxNC42NjcgLS0+IDAwOjAxOjE4LjIwMApOb3cgZXZlcnkgYWdlbnTigJlzIHdvcmsKZ29lcyBpbnRvIG9uZSB0ZWFtIG1lbW9yeS4KCjAwOjAxOjE4LjczMyAtLT4gMDA6MDE6MjAuMDAwClNvIHdoZW4gc29tZW9uZSBhc2tzLAoKMDA6MDE6MjAuMDY3IC0tPiAwMDowMToyMi4xNjcK4oCcRGlkbuKAmXQgd2UgYWxyZWFkeSB0ZXN0CmZyZWUgc2hpcHBpbmc/4oCdCgowMDowMToyMi4yMzMgLS0+IDAwOjAxOjI0LjA2NyBsaW5lOjAKdGhlIGFuc3dlciBpcyByaWdodCB0aGVyZS4KCg=='
      video.src = 'media/a2c-720.mp4'
    }
    // Only the entry view starts with subtitles. Keep the end card's
    // normal playback with sound after an explicit click.
    track.track.mode = intro ? 'showing' : 'disabled'
    dialog.showModal()
    focus(video)
    // Native controls stay available if autoplay is disabled.
    if (autoplay) video.play().catch(() => {})
    return dialog
  }

  function finish() {
    if (dialog.open) return
    video.pause()
    if(intro){
      // A quick dismissal also cancels a download still in flight.
      video.removeAttribute('src')
      video.load()
      intro=false
      reflectSound()
    }else if (video.readyState && video.currentTime) video.currentTime = 0
    const previous = origin
    origin = null
    if (previous?.isConnected && !previous.closest('[inert]')) focus(previous)
  }

  function hideFilm() {
    if (dialog.open) {
      dialog.close()
      finish()
    }
    return dialog
  }

  dialog.querySelector('.dismiss').addEventListener('click', hideFilm)
  dialog.addEventListener('cancel', event => {
    event.preventDefault()
    hideFilm()
  })
  dialog.addEventListener('close', finish)
  // Both ends must land outside so scrubbing or dragging off the video never closes it.
  dialog.addEventListener('pointerdown', event => { outside = onBackdrop(event) })
  dialog.addEventListener('pointercancel', () => { outside = false })
  dialog.addEventListener('click', event => {
    if (outside && onBackdrop(event)) hideFilm()
    outside = false
  })
  // Keep the story still while leaving native video shortcuts, pinch and controls intact.
  for (const type of ['wheel', 'touchstart', 'touchmove', 'keydown']) {
    dialog.addEventListener(type, event => event.stopPropagation(), {passive:true})
  }
  window.addEventListener('pagehide', () => { if (dialog.open) video.pause() })
  window.showFilm = showFilm
  window.hideFilm = hideFilm
})()
