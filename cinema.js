'use strict'
;(()=>{
 const root=document.body
 const preference=matchMedia('(prefers-reduced-motion: reduce)')
 const journal=root.classList.contains('journalPage')
 let observer
 function animate(){
  observer?.disconnect()
  if(root.classList.contains('paused')||preference.matches||!('IntersectionObserver' in window))return
  observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue
    observer.unobserve(target)
    target.classList.add('arriving')
    target.addEventListener('animationend',()=>target.classList.remove('arriving'),{once:true})
   }
  },{threshold:.06})
  document.querySelectorAll('.courtCopy,.courtPlan>div,.storyCard,.split>div,.caption,.storyEnd>div,.journalPage .card,.journalPage .heading,.journalPage .copy h2,.journalPage .intro,.journalPage .invite').forEach(el=>observer.observe(el))
 }
 function updateMotion(){
  let stop=preference.matches
  try{stop=stop||sessionStorage.getItem('trimahi-motion')==='off'}catch{}
  root.classList.toggle('paused',stop)
  if(!journal){
   paused=stop
   document.querySelectorAll('.sound').forEach(el=>el.outerHTML=pause())
   scheduleSlide(document.querySelectorAll('.dots button').length)
  }
  animate()
 }
 if(journal){
  const links=[...document.querySelectorAll('aside a')]
  if(links.length){
   const headings=links.map(a=>document.querySelector(a.hash))
   let pending=false
   const highlight=()=>{
    pending=false
    const index=headings.findLastIndex(el=>el.getBoundingClientRect().top<innerHeight*.35)
    links.forEach((a,i)=>{if(i===index)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
   }
   addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(highlight)}},{passive:true})
   highlight()
  }
 }else{
  new MutationObserver(animate).observe(document.querySelector('main'),{childList:true})
  addEventListener('pageshow',event=>{
   if(!event.persisted)return
   document.querySelector('.gate')?.classList.remove('leaving')
   document.querySelector('.chosen')?.classList.remove('chosen')
   updateMotion()
  })
 }
 preference.addEventListener('change',updateMotion)
 updateMotion()
})()
