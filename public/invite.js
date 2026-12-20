import { formId } from './config.js'
import { deliver } from './delivery.js'
async function notify(message){
  const status=add('p','Sending your reply…')
  async function attempt(){
    status.textContent='Sending your reply…'
    try{
      await deliver(message)
      status.textContent='Reply sent ♥'
    }catch{
      status.textContent='Couldn’t confirm delivery. '
      const retry=add('button','Try again',status)
      retry.onclick=attempt
    }
  }
  await attempt()
}
import { invitation, checks, questions } from './questions.js'
import { record } from './storage.js'
const view = document.querySelector('section')
function add(tag, text, parent=view) {
  const el=document.createElement(tag)
  el.textContent=text
  parent.append(el)
  return el
}
function page(title,step='') {
  view.replaceChildren()
  if(step) add('small',step)
  add('h1',title)
}
function button(label,action,parent=view,style='') {
  const b=add('button',label,parent)
  b.className=style
  b.onclick=()=>{record(label);action()}
  return b
}
function start(){
  page(invitation)
  const row=add('div','')
  row.className='actions'
  button('Yes! ♥',()=>ask(0),row,'primary big')
  const no=button('No',()=>confirmNo(0),row)
  let done=false, timer
  function stop(){
    done=true
    no.style.cssText=''
    row.style.paddingRight=''
  }
  no.onpointerenter=e=>{
    if(done || e.pointerType!=='mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches)return
    if(!timer) timer=setTimeout(stop,10000)
    const w=no.offsetWidth,h=no.offsetHeight
    row.style.paddingRight=(w+22)+'px'
    const x=e.clientX<innerWidth/2?innerWidth-w-18:18
    const y=18+Math.random()*Math.max(0,innerHeight-h-40)
    Object.assign(no.style,{position:'fixed',left:x+'px',top:y+'px'})
  }
  no.onfocus=stop
}
function confirmNo(i){
  if(i===checks.length){page('Thanks for being honest ♥');if(formId)notify('No to a second date.');return}
  page(checks[i])
  const row=add('div','')
  row.className='stack'
  button('I’d like a date after all',()=>ask(0),row,'primary')
  button(i===checks.length-1 ? (formId ? 'Send my no, thanks' : 'No, thanks') : 'Still no',()=>confirmNo(i+1),row)
}
const answers=[]
function ask(i,answer){
  if(i)answers.push(answer)
  const q=questions[i]
  if(!q){page('It’s a date! ♥');
    const message='Yes to a second date! ♥\n'+answers.map((a,j)=>questions[j].title+' '+a).join('\n')
    const summary=add('article',message)
    if(formId){notify(message);return}
    const label=navigator.share?'Share my answers':'Copy my answers'
    const share=button(label,async()=>{
      try{
        if(navigator.share)await navigator.share({text:message})
        else {await navigator.clipboard.writeText(message);share.textContent='Copied! Paste into our chat ♥'}
      }catch(err){if(err.name!=='AbortError')summary.after('Select the text above to copy it.')}
    },view,'primary')
    return}
  page(q.title,'QUESTION '+(i+1)+' / '+questions.length)
  if(q.note)add('p',q.note).className='note'
  if(q.image){
    const figure=add('figure','')
    figure.className='scrap'
    const photo=add('img','',figure)
    add('figcaption','this dude',figure)
    photo.className='bike'
    photo.alt=q.alt
    photo.src=q.image
  }
  const choices=add('div','')
  choices.className='stack'
  for(const option of q.options) button(formId && i===questions.length-1 ? option+' · Send reply' : option,()=>ask(i+1,option),choices,'primary')
  button(q.other,()=>{
    choices.lastChild.remove()
    const form=add('form','',choices)
    const field=add('input','',form)
    field.placeholder=q.placeholder
    field.setAttribute('aria-label',q.placeholder)
    field.required=true
    field.maxLength=500
    field.focus()
    add('button',i===questions.length-1?(formId ? 'Send reply ♥' : 'Finish ♥'):'Next ♥',form).className='primary'
    form.onsubmit=e=>{
      e.preventDefault()
      if(!field.value.trim())return
      record(q.title+' — '+field.value.trim())
      ask(i+1,field.value.trim())
    }
  },choices)
}
start()
