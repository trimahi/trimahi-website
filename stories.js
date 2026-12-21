'use strict'
const studyOrder=[0,1,4,2,3]
function study(i){
 const indiaStories=t([
 ['Room for family life','How much of the living room should be visible from the street? Start with the family’s daily routes, then place windows for daylight and privacy.'],
 ['A clear path to care','Walk the route from drop-off to reception. Where visitors meet service traffic, a separate corridor can keep the waiting area quieter.'],
 ['A place for everything','Start with what needs to be stored. A full-height cabinet can conceal appliances while keeping everyday objects within reach.'],
 ['The first five minutes','Trace a guest’s path from the car to the room. A covered arrival and a clear view of reception make the first decisions easy.'],
 ['The street corner','A glazed showroom opens onto the street. Above it, terracotta fins shade the office windows and carry the curve around the corner.']
 ],[
 ['परिवार की अपनी जगह','सड़क से बैठक का कितना हिस्सा दिखना चाहिए? परिवार की दिनचर्या समझकर खिड़कियों की जगह चुनें, ताकि रोशनी और निजता दोनों मिलें।'],
 ['मरीज़ों का रास्ता','गाड़ी से उतरने की जगह से रिसेप्शन तक का रास्ता देखें। सामान की आवाजाही के लिए अलग रास्ता हो तो प्रतीक्षालय शांत रहता है।'],
 ['हर चीज़ की जगह','पहले तय करें कि क्या रखना है। ऊँची अलमारियों में उपकरण छिप सकते हैं और रोज़ की चीज़ें हाथ के पास रह सकती हैं।'],
 ['शुरुआत के पाँच मिनट','गाड़ी से कमरे तक मेहमान का रास्ता सोचें। छत वाला प्रवेश और सामने दिखता रिसेप्शन मंज़िल तक पहुँचना आसान बनाते हैं।'],
 ['सड़क के मोड़ पर','काँच के पार शोरूम सड़क से दिखता है। ऊपर टेराकोटा की पट्टियाँ दफ़्तर को धूप से बचाती हैं और इमारत के घुमाव के साथ मुड़ती हैं।']
 ])
 const studio=[
 ['Model review','Before the first render','Check the roof projection, openings and circulation against the drawings. Mark geometry changes before choosing the camera angle.'],
 ['Lighting review','The dusk pass','Look through the west glazing. If reflections hide the room, mark the pane and keep the camera fixed for the next lighting pass.'],
 ['Finish review','A material decision','Compare the scale and spacing of timber screens against the elevation. Keep the lens and lighting unchanged when testing a second finish.']
 ]
 const cat=studyOrder[i],count=globalWing?3:5
 const [name,title,body]=globalWing?studio[i]:[sectors()[cat][0],...indiaStories[i]]
 const image=globalWing?[6,7,0][i]:cat
 return `<div class="frame">${art(image)}<small>${concept()}　 /　 ${name}</small>${globalWing?'':btn(t('View all studies','सभी देखें'),'gallery()')}</div>
 <div class="caption"><div class="row"><small>${globalWing?'Studio studies':t('Design studies','डिज़ाइन अध्ययन')}</small><small>0${i+1} / 0${count}</small></div>
 <div class="track"><span style="width:${100/count}%;transform:translateX(${100*i}%)"></span></div>
 <div aria-live="polite"><h2>${title}</h2><p>${body}</p></div>
 <div class="actions">${btn(t('Planning checklist','योजना की सूची'),'studyNotes()','text')}${globalWing?cta('Review sample handoff','handoff()','text'):link(t('Explore this project type ↗','इस श्रेणी को देखें ↗'),'india/'+sectorNames[cat],'text')}</div>
 <div class="row">${btn(globalWing?'Discuss a pilot ↗':t('Plan a similar project ↗','ऐसा प्रोजेक्ट शुरू करें ↗'),'studyBrief()','text')}<div class="pair">${arrows('turnStudy')}</div></div>
 </div>`
}
function studyBrief(){
 if(globalWing){engagement('pilot');const skill=focus===0?1:2;if(!team.skills.includes(skill))team.skills.push(skill)}
 else choose(studyOrder[project])
 book()
}
function turnStudy(d){
 const root=$('#work'),old=[...root.querySelectorAll('.circle')].indexOf(document.activeElement)
 if(globalWing)focus=(focus+d+3)%3
 else project=(project+d+5)%5
 root.innerHTML=study(globalWing?focus:project)
 if(old>=0)root.querySelectorAll('.circle')[old].focus({preventScroll:true})
}
function connectStories(){
 const root=$('#work')
 if(!root)return
 root.setAttribute('aria-label',t('Design studies','डिज़ाइन अध्ययन'))
 root.addEventListener('keydown',e=>{
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();turnStudy(e.key==='ArrowRight'?1:-1)}
 })
 let point
 root.addEventListener('touchstart',e=>{point=e.touches.length===1?e.touches[0]:null},{passive:true})
 root.addEventListener('touchend',e=>{
  if(!point)return
  const dx=e.changedTouches[0].clientX-point.clientX,dy=e.changedTouches[0].clientY-point.clientY
  point=null
  if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.6)turnStudy(dx<0?1:-1)
 },{passive:true})
}
