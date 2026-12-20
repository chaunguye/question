import login from './login.js'
async function matches(){
  const enc=new TextEncoder()
  const data=new FormData(form)
  const key=await crypto.subtle.importKey('raw',enc.encode(data.get('user')+'\n'+data.get('password')),'PBKDF2',false,['deriveBits'])
  const bytes=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:enc.encode(login.salt),iterations:150000},key,256)
  return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')===login.hash
}
const form=document.querySelector('form'),status=document.querySelector('p'),list=document.querySelector('section')
form.onsubmit=async e=>{
  e.preventDefault()
  list.replaceChildren()
  try{
    const valid=await matches()
    form.reset()
    if(!valid){status.textContent='Incorrect username or password.';return}
    const events=JSON.parse(localStorage.getItem('date-history')||'[]').reverse()
    status.textContent=events.length+' interactions · newest first'
    for(const item of events){
      const el=document.createElement('article')
      el.textContent=new Date(item.time).toLocaleString()+' · '+item.id.slice(0,8)+'\n'+item.action
      list.append(el)
    }
  }catch{status.textContent='Unable to load history.'}
}
