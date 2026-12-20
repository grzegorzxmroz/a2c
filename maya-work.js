
;(() => {
  // Both the chart and the history table use the same illustrative sends.
  const history=[
    ['Oct 3','The fall edit',41,2.1],['Oct 7','Weekend pairs',48,2.9],
    ['Oct 12','Sand suede',37,2.2],['Oct 16','Back in stock',52,3.8],
    ['Oct 20','Care guide',43,2.0],['Oct 25','Everyday canvas',47,2.4],
    ['Oct 30','Studio notes',36,1.8],['Nov 3','New in leather',49,3.6],
    ['Nov 7','Fit guide',44,2.5],['Nov 11','Winter edit',56,4.2],
    ['Nov 16','Daily essentials',46,2.7],['Nov 20','Suede restock',53,3.1]
  ]
  const x=i=>84+66*i, y=rate=>310-7.6*(rate-30)
  const points=history.map((row,i)=>[x(i),y(row[2])])
  function reports(){
    const path='M'+points.map(pair=>pair.join(' ')).join(' L')
    return `
    <div class="mw-nav">
      <b>klaviyo</b>Home<br>Campaigns<br>Flows<br>Content<br>Audience<br><strong>Analytics</strong>Dashboards<br>Reports
    </div>
    <div class="mw-report">
      <div class="mw-title">Campaign performance <span>Last 60 days ⌄</span></div>
      <div class="mw-scroll">
        <div class="mw-plot">
          <b>Open rate</b>
          <svg viewBox="0 0 856 360">
            ${[30,40,50,60].map(rate=>`
              <path d="M84 ${y(rate)}h726" stroke="#ded7cb" stroke-width="2"/>
              <text x="15" y="${y(rate)+8}">${rate}%</text>`).join('')}
            <path d="${path} V310 H84Z" fill="#aec8e4" opacity=".72"/>
            <path d="${path}" fill="none" stroke="#315f99" stroke-width="8" stroke-linejoin="round"/>
            ${points.map(([cx,cy],i)=>`<circle cx="${cx}" cy="${cy}" r="8" fill="#315f99"/>
              ${i%2===0?`<text x="${cx}" y="346" text-anchor="middle">${history[i][0]}</text>`:''}`).join('')}
          </svg>
          <div class="mw-guide"><i></i><div></div></div>
        </div>
        <div class="mw-list">
          <div><b>Campaign</b><b>Sent</b><b>Open rate</b><b>Click rate</b></div>
          ${history.slice().reverse().map(([date,name,open,click])=>`
            <div><span>${name}</span><span>${date}</span><span>${open}%</span><span>${click.toFixed(1)}%</span></div>`).join('')}
        </div>
      </div>
    </div>`
  }
  window.makeMayaWork=function(root){
    root.innerHTML=`
      <div class="mw-pane mw-mail">
        <div class="mw-top"><b>←　Cobalt launch</b><span>Desktop　 /　 Mobile</span>Preview &amp; test <b>Exit</b></div>
        <div class="mw-side">
          <b>Content</b>　Styles<br><strong>Blocks</strong>
          <div><span>Text</span><span>Image</span><span>Button</span><span>Table</span><span>Divider</span><span>Social</span></div>
          <strong>Layouts</strong>Columns
        </div>
        <div class="mw-preview">
          <div class="mw-email">
            <div class="wordmark">Dayform</div>
            <div class="sneakers"></div>
            <div class="lockup">Meet your new<br>everyday</div>
            <div class="mw-shop">Shop Cobalt</div>
            <p>Our low-top, now in cobalt.<br>Soft suede and a flexible rubber sole.</p>
            <div class="mw-bottom">New arrivals　　All shoes　　Size guide</div>
          </div>
          <div class="mw-thumb"></div>
        </div>
      </div>
      <div class="mw-pane mw-stats">${reports()}</div>`
    const find=s=>root.querySelector('.mw-'+s)
    const mail=find('mail'),stats=find('stats')
    // Keep the entire front shoe in view, as in the wide mail-editor shot.
    find('email').style.transform='translateY(-120px)'
    find('thumb').style.transform='translateY(56px)'
    const guide=find('guide'),i=7,[cx,cy]=points[i]
    guide.lastElementChild.textContent=history[i][0]+'  ·  '+history[i][2]+'%'
    guide.style.height=(310-cy)+'px'
    guide.style.transform='translate('+cx+'px,'+cy+'px)'
    return function draw(phase){
      mail.hidden=phase!==1
      stats.hidden=phase!==2
    }
  }
})()
