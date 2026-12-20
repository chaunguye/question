import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
class Element {
  children=[]
  style={}
  append(el){this.children.push(el)}
  replaceChildren(){this.children=[]}
  get lastChild(){return this.children.at(-1)}
  remove(){}
  focus(){}
  reset(){}
  setAttribute(){}
}
const nodes={p:new Element(),section:new Element()}
globalThis.document={createElement:()=>new Element(),querySelector:s=>nodes[s]??=new Element()}
const data=new Map()
globalThis.localStorage={getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)}
globalThis.fetch=async()=>({ok:true})
await import('./public/invite.js')
const last=()=>nodes.section.lastChild
last().lastChild.onclick()
for(let i=0;i<3;i++)last().lastChild.onclick()
assert.match(nodes.section.children[0].textContent,/honest/)
await import('./public/invite.js?reload')
last().children[0].onclick()
last().lastChild.onclick()
const custom=last().lastChild
custom.children[0].value='Friday'
custom.onsubmit({preventDefault(){}})
last().children[0].onclick()
assert.equal(nodes.section.children[1].textContent,"Can I come pick you up?")
assert.equal(nodes.section.children[2].className,"note")
assert.equal(nodes.section.children[3].children[0].src,"/honda-airblade-2011.jpg")
last().children[1].onclick()
assert.match(nodes.section.children[1].textContent,/Friday/)
nodes.p=new Element()
await import("./public/admin.js")
const [user,password]=readFileSync('.admin-login','utf8').split('\n')
for(const candidate of ['wrong',password]){
  globalThis.FormData=class {get(k){return k==='user'?user:candidate}}
  await nodes.form.onsubmit({preventDefault(){}})
  assert.equal(nodes.section.children.length,candidate===password?9:0)
}
console.log('Passed')
const {deliver}=await import('./public/delivery.js')
globalThis.fetch=async(url,options)=>{
  assert.equal(url,'https://formspree.io/f/example')
  assert.match(JSON.parse(options.body).history,/Friday/)
  return {ok:true}
}
await deliver('Yes','example')
globalThis.fetch=async()=>({ok:false})
await assert.rejects(deliver('No','example'),/Submission failed/)
