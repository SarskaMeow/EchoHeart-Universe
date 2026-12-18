// All instants are UTC milliseconds. Offsets and durations in content are seconds.
const day=86400000, formats=new Map()
function localParts(epoch,zone){
  if(!formats.has(zone))formats.set(zone,new Intl.DateTimeFormat('en-CA',{
    timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',
    hour:'2-digit',minute:'2-digit',hourCycle:'h23'
  }))
  const p=Object.fromEntries(formats.get(zone).formatToParts(epoch).map(v=>[v.type,v.value]))
  return Date.UTC(+p.year,+p.month-1,+p.day,+p.hour,+p.minute)
}
// Sample offsets either side of the date. Skip missing local minutes and use
// only the first occurrence of a repeated minute at a daylight-saving boundary.
export function instant(local,zone){
  const candidates=[-day,0,day].map(delta=>local+(local+delta-localParts(local+delta,zone)))
  return candidates.filter(t=>localParts(t,zone)===local).sort((a,b)=>a-b)[0]
}
export class WorldClock {
  constructor(offset=0){this.offset=offset}
  now(){return Date.now()+this.offset}
  simulate(instant){this.offset=instant-Date.now()}
  reset(){this.offset=0}
}
export function phase(event,time){
  const t=(time-event.start)/1000
  if(t< -event.doors)return 'idle'
  if(t< -event.countdown)return 'doors'
  if(t<0)return 'countdown'
  if(t<event.duration)return 'show'
  if(t<event.duration+event.closing)return 'closing'
  if(t<event.duration+event.closing+event.after)return 'after'
  return 'complete'
}
export class Calendar {
  constructor(config,programs={}){
    this.config=config
    this.programs=programs
  }
  at(time,venue){
    const {zone,historyDays=7,upcomingDays=8,events}=this.config
    const today=Math.floor(localParts(time,zone)/day)*day
    if(this.today!==today){
      this.today=today
      this.list=[]
      for(const spec of events){
        const e={doors:0,countdown:0,closing:0,after:0,...spec}
        const duration=this.programs[e.timeline]?.duration??e.duration
        const [h,m]=e.at.split(':').map(Number)
        if(!(duration>0&&e.countdown>=0&&e.doors>=e.countdown&&e.closing>=0&&e.after>=0&&h>=0&&h<24&&m>=0&&m<60&&['daily','weekly'].includes(e.repeat)))throw Error('Invalid schedule '+e.id)
        const span=Math.ceil((duration+e.after+e.closing)/86400)
        for(let i=-historyDays-span;i<=upcomingDays;i++){
          const date=today+i*day
          if(e.repeat==='weekly'&&!e.weekdays.includes(new Date(date).getUTCDay()))continue
          const start=instant(date+(h*60+m)*60000,zone)
          if(start===undefined)continue
          this.list.push({...e,duration,start,id:e.id+'@'+start,end:start+1000*(duration+e.closing+e.after)})
        }
      }
      this.list.sort((a,b)=>a.start-b.start)
    }
    const all=this.list.filter(e=>!venue||e.venue===venue)
    return {
      current:all.filter(e=>e.start-e.doors*1000<=time&&time<e.end),
      upcoming:all.filter(e=>e.start>time),
      history:all.filter(e=>e.end<=time&&e.end>time-historyDays*day).reverse()
    }
  }
}
export function shot(program,seconds){
  if(seconds<0||seconds>=program.duration)return program.ambient
  const cues=program.cues
  const i=cues.findLastIndex(c=>seconds>=c.at)
  if(i<0)return program.ambient
  return {...cues[i],duration:(cues[i+1]?.at??program.duration)-cues[i].at}
}
