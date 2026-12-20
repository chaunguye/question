export const activity=[]
const id=Date.now().toString(36)
export function record(action){
  activity.push(new Date().toISOString()+" "+action)
  try{
    const events=JSON.parse(localStorage.getItem('date-history')||'[]')
    events.push({id,action,time:Date.now()})
    localStorage.setItem('date-history',JSON.stringify(events))
  }catch{console.warn('Local history unavailable')}
}
