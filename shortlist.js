'use strict'
const pickMemory=new Map()
function readPicks(n){
 const key=pickKey(n)
 if(pickMemory.has(key))return pickMemory.get(key)
 try{
  const a=JSON.parse(sessionStorage.getItem(key)||'[]')
  return Array.isArray(a)?courtPhotos.map((_,i)=>i).filter(i=>a.includes(i)):[]
 }catch{return []}
}
function writePicks(n,items){
 const key=pickKey(n)
 pickMemory.set(key,items)
 try{if(items.length)sessionStorage.setItem(key,JSON.stringify(items));else sessionStorage.removeItem(key)}catch{}
}
const allPicks=()=>folio.flatMap((_,n)=>readPicks(n).map(i=>[n,i]))
const shortlistTitle=()=>t('My shortlist','मेरी पसंद')
function boardLink(cls='text'){
 return `<button class="${cls} boardLink" onclick="showBoard()">${shortlistTitle()} · <span class="pickCount">${allPicks().length}</span></button>`
}
function refreshCounts(){
 const count=allPicks().length
 document.querySelectorAll('.pickCount').forEach(el=>el.textContent=count)
}
function inspirationTitle(n,i,wing=route){
 if(n===0)return wing==='global'?['Entrance framing','Furniture scale','Kitchen sightline','Weather comparison','Mixed lighting','Façade at dusk'][i]:t(['Entrance seat','Bedroom','Kitchen ledge','Covered courtyard seating','Living room','Privacy screen'],['प्रवेश की बेंच','शयनकक्ष','रसोई की खिड़की','आँगन की बैठक','बैठक','जाली'])[i]
 return journeys[n].scenes[i][wing==='global'?4:isHi()?6:2]
}
function miniPhoto(n,i){
 return `<div class="miniPhoto">${n?projectTile(n,i):`<img alt="${courtAlt[i]}" src="/${courtPhotos[i]}-960.webp">`}</div>`
}
function referencePanel(refs,wing){
 if(!refs?.length)return ''
 return `<details class="inspiration"><summary>${t('Saved design details','चुनी हुई डिज़ाइन')} · ${refs.length}</summary>`+refs.map(([n,i])=>`<div class="idea">${miniPhoto(n,i)}<div><small>${folio[n][0]}　/　0${i+1}</small><p>${inspirationTitle(n,i,wing)}</p></div></div>`).join('')+'</details>'
}
function showBoard(lead,offset=0){
 const refs=allPicks(),projects=[...new Set(refs.map(r=>r[0]))]
 if(!projects.includes(lead))lead=projects.includes(currentProject)?currentProject:projects[0]
 const browse=`<a class="text" href="/${route}/signature/">${t('Explore the collection','संग्रह देखें')} ↗</a>`
 if(!refs.length)return openBox(shortlistTitle(),`<p>${t('Choose “Save detail” in any Signature story. Your picks will appear here for this tab.','किसी भी कहानी में “चुनें” दबाएँ। आपकी पसंद इसी टैब में यहाँ दिखेगी।')}</p>${browse}`)
 const list=projects.map(n=>`<section class="pickGroup"><h3>${folio[n][0]}</h3>`+readPicks(n).map(i=>`<div class="idea">
 <button aria-label="${t('Revisit','देखें')} ${folio[n][0]} ${i+1}" onclick="revisitPick(${n},${i})">${miniPhoto(n,i)}</button>
 <div><small>${concept()}　/　0${i+1}</small><p>${inspirationTitle(n,i)}</p>
 ${btn(t('Revisit','देखें'),`revisitPick(${n},${i})`,'text')} ${btn(t('Remove','हटाएँ'),`removePick(${n},${i})`,'text')}</div></div>`).join('')+'</section>').join('')
 openBox(shortlistTitle(),`<div id="board"><small>${globalWing?'Global':'India'}　 /　${refs.length} ${t('saved','चुने गए')}</small>
 <p>${t('Saved in this tab. Choose a starting project for your brief. All the details below will be included when you save it.','इस टैब में सुरक्षित। शुरुआत के लिए प्रोजेक्ट चुनें। विवरण सेव करने पर नीचे की सभी पसंद जुड़ेंगी।')}</p>
 ${select(t('Starting project','मुख्य प्रोजेक्ट'),'leadPick',projects.map(n=>[n,folio[n][0]]),lead,'')}
 ${cta(t('Create one brief','एक विवरण बनाएँ'),'briefFromBoard()')}
 ${list}<div class="boardActions">${browse}${btn(t('Clear shortlist','सूची खाली करें'),'confirmClear()','text')}</div></div>`)
 dlg.scrollTop=offset
}
function reviseBoard(refs){
 const lead=+$('#leadPick')?.value,offset=dlg.scrollTop
 for(const [n,i] of refs)writePicks(n,readPicks(n).filter(k=>k!==i))
 if($('.courtStory')){
  courtPicks=readPicks(currentProject)
  syncCourt()
 }
 refreshCounts()
 showBoard(lead,offset)
}
function removePick(n,i){reviseBoard([[n,i]])}
function confirmClear(){
 openBox(t('Clear this shortlist?','सूची खाली करें?'),`<p>${t('Saved enquiries and the other wing’s shortlist will stay unchanged.','सेव की गई पूछताछ और दूसरे भाग की सूची सुरक्षित रहेगी।')}</p>`+cta(t('Clear all','सभी हटाएँ'),'reviseBoard(allPicks())')+'<br>'+btn(t('Go back','वापस'),'showBoard()','text'))
}
function revisitPick(n,i){
 dlg.close()
 if($('.courtStory')&&n===currentProject)return courtJump(i)
 location.assign(storyURL(n)+'#scene-'+(i+1))
}
function briefFromBoard(){
 const n=+$('#leadPick').value,refs=allPicks()
 startStoryBrief(n)
 if(globalWing)team.skills=[...new Set([n,...refs.map(r=>r[0])].map(id=>[2,2,1,3,0,4,5][studioPairs.findIndex(pair=>pair.includes(id))]))]
 draft.references=refs
 wizard()
}
