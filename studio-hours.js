'use strict'
;(()=>{
 const box=document.querySelector('[data-zone]')
 if(!box)return
 const now=Date.now()
 const day=Math.floor((now+330*60000)/86400000)*86400000
 const dates=[]
 const format=(d,options)=>new Intl.DateTimeFormat('en-US',{...options,timeZone:box.dataset.zone}).format(d)
 const time=d=>format(d,{hour:'numeric',minute:'2-digit'})
 for(let i=0;dates.length<5;i++){
   const start=new Date(day+i*86400000+12.5*3600000)
   const end=new Date(+start+5*3600000)
   if(start.getUTCDay()%6===0||+end<=now)continue
   dates.push(format(start,{weekday:'short',month:'short',day:'numeric'})+' · '+time(start)+' – '+time(end))
 }
 box.textContent='Consultation hours in your studio’s time zone. Tell us which morning works for you and we’ll confirm availability.'
 const list=document.createElement('ul')
 for(const v of dates){
   const item=document.createElement('li')
   item.textContent=v
   list.append(item)
 }
 box.after(list)
})()
