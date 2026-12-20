;(()=>{
  const dialog=document.getElementById('waitlist-dialog')
  const form=dialog.querySelector('form'),email=form.elements.email
  const alert=form.querySelector('[role=alert]'),submit=form.querySelector('[type=submit]')
  const entry=dialog.querySelector('[data-entry]'),success=dialog.querySelector('[data-success]')
  const endpoint=form.dataset.endpoint||'/api/waitlist'
  let pending=false, done=false
  const content=document.getElementById('signup-content')
  const visible=()=>dialog.open || (content.parentElement!==dialog && !content.closest('[inert]'))
  const focus=()=>{
    if(!visible())return
    const target=form.inert?dialog.querySelector('[data-close]'):done?success:email
    target.focus({preventScroll:true})
  }
  // One form, including its pending request and confirmation, travels with the camera.
  function mount(slot){
    const target=slot||dialog
    if(content.parentElement!==target)target.append(content)
  }
  window.waitlist={mount}
  window.openWaitlist=()=>{
    if(!dialog.open && content.parentElement===dialog)dialog.showModal()
    focus()
  }
  dialog.querySelector('[data-close]').onclick=()=>dialog.close()
  const outside=e=>{
    const rect=dialog.getBoundingClientRect()
    return e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom
  }
  let down=false
  dialog.onpointerdown=e=>{down=outside(e)}
  dialog.onclick=e=>{if(down&&outside(e))dialog.close();down=false}
  const error='Enter a valid email address.'
  function message(text){
    alert.textContent=text
    if(text===error){
      email.setAttribute('aria-invalid','true')
      if(visible())email.focus({preventScroll:true})
    }else email.removeAttribute('aria-invalid')
  }
  email.oninput=()=>message('')
  form.addEventListener('submit',async e=>{
    e.preventDefault()
    if(form.inert||pending||done)return
    const address=email.value.trim()
    if(!email.validity.valid||!address.split('@')[1]?.includes('.'))return message(error)
    message('')
    if(location.protocol==='file:')return message('Open the website in your browser using the server link to sign up.')
    pending=true
    email.readOnly=submit.disabled=true
    submit.textContent='Joining…'
    const abort=new AbortController()
    const timer=setTimeout(()=>abort.abort(),10000)
    try{
      const response=await fetch(endpoint,{method:'POST',mode:'cors',credentials:'omit',
        redirect:'error',referrerPolicy:'no-referrer',cache:'no-store',
        signal:abort.signal,headers:{'Content-Type':'application/json'},body:JSON.stringify({email:address})})
      if(response.status===400)return message(error)
      if(response.status===429)return message('Please wait a minute and try again.')
      if(!response.ok||(await response.json()).ok!==true)throw Error()
      done=true
      form.reset()
      entry.hidden=true
      success.hidden=false
      dialog.setAttribute('aria-labelledby','wl-result')
      dialog.setAttribute('aria-describedby','wl-next')
      if(visible())success.focus({preventScroll:true})
    }catch{message('We couldn’t confirm your signup. Please try again.')}
    finally{
      clearTimeout(timer)
      pending=false
      email.readOnly=submit.disabled=false
      submit.textContent='Join the waitlist'
    }
  })
})()
