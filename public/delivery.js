import { formId } from './config.js'
import { activity } from './storage.js'

export async function deliver(summary, id=formId) {
  if(!/^[a-zA-Z0-9_-]+$/.test(id)) throw Error('Missing form ID')
  const response=await fetch('https://formspree.io/f/'+id,{
    method:'POST',
    headers:{Accept:'application/json','Content-Type':'application/json'},
    body:JSON.stringify({message:summary,history:activity.join('\n')}),
    keepalive:true
  })
  if(!response.ok) throw Error('Submission failed')
}
