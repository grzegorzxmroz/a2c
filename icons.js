;(()=>{
  const glyphs={
    cross:'M5 5l14 14M5 19 19 5',plus:'M4 12h16M12 4v16',back:'M20 12H4m7-7-7 7 7 7',
    next:'M4 12h16m-7-7 7 7-7 7',reload:'M20 10a8 8 0 1 0-.8 6M20 4v6h-6',
    sliders:'M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0',
    star:'m12 2 3.1 6.4 7 1-5 5 1.2 7-6.3-3.3-6.3 3.3 1.2-7-5-5 7-1z',
    puzzle:'M4 6h5a3 3 0 1 1 6 0h3v4a3 3 0 1 1 0 6v5h-5a3 3 0 1 0-6 0H3v-6a3 3 0 1 0 0-6V6Z',
    more:'M12 4v.8M12 12v.8M12 20v.8',dots:'M4 12h.8M12 12h.8M20 12h.8',
    write:'M12 4H6Q3 4 3 7v11q0 3 3 3h11q3 0 3-3v-6m-11 3 1-4 8-8q3-1 3 3l-8 8-4 1Z',
    search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
    images:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2ZM3 17l5-5 4 4 3-3 6 6M15 8a1 1 0 1 1 2 0 1 1 0 1 1-2 0',
    down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',check:'m5 12 4 4L19 6',
    add:'M12 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M1 21a7 6 0 1 1 14 0M16 11h7m-3.5-3.5v7',
    temp:'M12 3q2 0 3 1m3 1q2 2 2 3m1 3v3m-1 3-2 2m-3 1-3 1m-2-1-3 1m-3 0 1-3m-1-4v-3m1-3 2-3',
    mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 11a7 7 0 1 0 14 0M12 18v4',
    wave:'M4 10v4m4-8v13m4-16v17m4-13v10m4-7v4',send:'M12 20V4M5 11l7-7 7 7',
    copy:'M5 8h9q2 0 2 2v9q0 2-2 2H5q-2 0-2-2v-9q0-2 2-2ZM8 5q0-2 2-2h9q2 0 2 2v9q0 2-2 2',
    upvote:'M7 10v11H3V10zM7 10q5-4 5-8 5 0 3 7h4q3 0 2 4l-2 7q0 1-3 1H7',
    share:'M12 15V3m-5 5 5-5 5 5M4 12v7q0 2 2 2h12q2 0 2-2v-7',
    again:'M20 10A8.5 8.5 0 0 0 4 8M20 4v6h-6M4 14a8.5 8.5 0 0 0 16 2M4 20v-6h6',
    mail:'M4 5h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V7q0-2 2-2ZM2 7l10 6 10-6',
    smile:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M8.5 10v.4M15.5 10v.4M8 15q4 5 8 0',
    person:'M13 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM1 21a8 6 0 1 1 16 0ZM16 5q3 3 0 6m3-9q5 6 0 12'
  }
  for(const node of document.querySelectorAll('[data-icon]')){
    const name=node.dataset.icon,down=name==='downvote'
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 24 24')
    const path=document.createElementNS(svg.namespaceURI,'path')
    path.setAttribute('d',glyphs[down?'upvote':name])
    path.setAttribute('fill','none')
    path.setAttribute('stroke','currentColor')
    path.setAttribute('stroke-linecap','round')
    path.setAttribute('stroke-linejoin','round')
    path.setAttribute('stroke-width', ['more','dots'].includes(name)?3:name==='wave'?2.35:1.75)
    if(down)path.setAttribute('transform','translate(0 24) scale(1 -1)')
    svg.append(path);node.append(svg)
  }
})()
