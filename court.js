'use strict'
let currentProject=0
function projectTile(n,i){
 const row=journeys[n].scenes[i]
 const cuts=n===6?[0,472,880,1254]:n===8?[0,437,859,1254]:[0,418,836,1254]
 const r=Math.floor(i/2),height=cuts[r+1]-cuts[r]
 const alt=folio[n][0]+' · '+row[isHi()?8:1]+' · '+row[0]
 return `<div role="img" aria-label="${alt}" class="photoTile" style="--asset:url('/views-${n}.webp');--col:${i%2?-75:-25}%;--row:${-100*(cuts[r]+height/2)/1254}%;--scale:${128500/height}cqh;--ratio:${627/height}"></div>`
}
const pickKey=(n=currentProject)=> 'trimahi-picks-'+route+'-'+slug(n)
const courtPhotos=['signature0','court-bed','signature1','court-rain','signature2','court-street']
const courtTimes=['08:00','10:30','12:00','16:00','18:00','19:15']
const courtAlt=['A teak door, a stone bench and a frangipani tree framed by the entrance','Cane chair and reading lamp beside a bedroom window facing the court','Steel tumblers on a granite island beside a wide serving window','Monsoon rain on the courtyard paving with the entrance sheltered','An open book between the cane chair and sofa in evening light','A terracotta screen glows above the teak door at dusk']
const courtRooms=()=>currentProject?journeys[currentProject].scenes.map(s=>s[isHi()?8:1]):t(['Entrance','Bedroom','Kitchen','Courtyard','Living room','Street'],['प्रवेश','शयनकक्ष','रसोई','आँगन','बैठक','गली'])
function projectChapters(){
 const idx=globalWing?4:isHi()?6:2
 return journeys[currentProject].scenes.map(s=>[s[idx],s[idx+1],s[isHi()?8:1]+' · '+s[idx]])
}
const courtChapters=()=>currentProject?projectChapters():globalWing?[
 ['The first sightline.','Start at the height of someone sitting on the stone bench. The door, the fork of the tree and the opening opposite give the frame three distinct depths. Check that the trunk leaves part of the far room visible.','Entrance framing'],
 ['A scale check at the bedside.','The glasses, newspaper and lamp establish the size of the bedside table. Before adding texture, line up the bed, chair and window sill in a section. The chair needs room to turn towards the court.','Furniture scale'],
 ['A line across the kitchen.','Hold the lens just above the island. Look for three separate edges in the draft image — granite, timber sill and the far side of the courtyard. If two merge, adjust the camera height before changing materials.','Kitchen sightline'],
 ['One camera, two skies.','Slide across the entrance to compare a sunny morning with a monsoon afternoon. Check the roof edge and tree against the first frame. In a modelled sequence, lock the lens and geometry before testing wet stone and sky light.','Weather comparison'],
 ['Where daylight ends.','Expose for the leaves outside, then bring up the reading lamp. The weave of the cane chair should remain legible against the brightest part of the opening. Check a crop of that edge before the final grade.','Mixed lighting'],
 ['A screen after dark.','At street scale, the perforations read as a band of light. Inspect the pattern at delivery size, then compare the colour of the door with the opening frame. Those two frames bookend the proposed sequence.','Façade at dusk']
]:t([
 ['The first view is a tree.','There’s a stone seat just inside the teak door. It’s where the morning walk ends, where sandals come off and where someone always stops to count the champa flowers that fell overnight.','Stone seat at the entrance'],
 ['The second cup of tea.','The newspaper has found its way to the bedside table. The second cup goes by the window. With the parents’ room on the ground floor, the walk from the cane chair to the tree takes only a few steps.','Ground-floor bedroom facing the court'],
 ['Two glasses of nimbu pani.','A lime rolls across the granite. Someone in the courtyard calls for more ice. The wide kitchen opening doubles as a serving ledge, just deep enough to pass two steel tumblers across.','Kitchen serving ledge'],
 ['The smell of wet stone.','The first drops darken the paving around the tree. Soon the square of sky above it disappears into rain. From the same dry seat where the morning began, you can watch the whole shower.','Covered seat beside an open courtyard'],
 ['The book stays open.','A thumb holds the page until the conversation gets interesting. Then the book lands on the table. The cane chair angles towards the sofa, close enough for a quiet voice to carry across.','Conversation seating by the courtyard'],
 ['A little light left on.','From the street, the rooms have slipped out of sight. Through the terracotta jaali, squares of warm light mark the way back to the teak door. Above them, you can just see the crown of the champa.','Terracotta privacy screen']
],[
 ['पहली नज़र चंपा पर।','सागौन के दरवाज़े के पास पत्थर की एक बेंच है। सुबह की सैर यहीं खत्म होती है। चप्पल उतारते हुए कोई ज़रूर गिनता है कि रात भर में चंपा के कितने फूल गिरे।','प्रवेश पर पत्थर की बेंच'],
 ['चाय का दूसरा प्याला।','अख़बार सिरहाने रख दिया गया है। दूसरी चाय खिड़की के पास मिलेगी। माता-पिता का कमरा नीचे है, इसलिए बेंत की कुर्सी से आँगन के पेड़ तक बस कुछ कदम चलना है।','आँगन की ओर खुलता कमरा'],
 ['दो गिलास नींबू पानी।','ग्रेनाइट पर एक नींबू लुढ़कता है। आँगन से आवाज़ आती है, थोड़ी बर्फ़ और डालना। रसोई की चौड़ी खिड़की से स्टील के दोनों गिलास सीधे बाहर पहुँच जाते हैं।','रसोई की चौड़ी खिड़की'],
 ['भीगे पत्थर की खुशबू।','पहली बूँदों से पेड़ के पास का पत्थर गहरा होने लगता है। फिर बारिश में ऊपर का आसमान ओझल हो जाता है। सुबह वाली बेंच पर बैठे-बैठे पूरी बारिश देख सकते हैं।','खुले आँगन के पास छत वाली बैठक'],
 ['किताब खुली रह गई।','बातों में मन लगा तो किताब मेज़ पर रख दी गई। बेंत की कुर्सी सोफ़े की ओर मुड़ी है। धीमी आवाज़ में भी बात साफ़ सुनाई देती है।','आँगन के किनारे बैठक'],
 ['लौटने की रोशनी।','गली से कमरे नज़र नहीं आते। मिट्टी की जाली से छनती रोशनी सागौन के दरवाज़े तक रास्ता दिखाती है। ऊपर चंपा की कुछ डालियाँ अब भी दिखती हैं।','मिट्टी की जाली']
])
function courtPhoto(i,eager=false){
 if(currentProject)return projectTile(currentProject,i)
 return `<img src="/${courtPhotos[i]}.webp" srcset="/${courtPhotos[i]}-960.webp 960w, /${courtPhotos[i]}.webp 1672w" sizes="${eager||i===3?'100vw':'(max-width: 970px) 100vw, 59vw'}" width="1672" height="941" alt="${courtAlt[i]}" ${eager?'fetchpriority="high"':'loading="lazy"'} decoding="async">`
}
function courtSaved(){return readPicks(currentProject)}
let courtPicks=[]
function pickCourt(i){
 courtPicks=courtPicks.includes(i)?courtPicks.filter(n=>n!==i):[...courtPicks,i].sort()
 writePicks(currentProject,courtPicks)
 refreshCounts()
 syncCourt()
}
function syncCourt(){
 document.querySelectorAll('.keepIdea').forEach((b,j)=>{
  const on=courtPicks.includes(j)
  b.setAttribute('aria-pressed',String(on))
  b.textContent=on?t('✓ Saved','✓ चुना गया'):t('＋ Save detail','＋ चुनें')
 })
 $('#courtSummary').textContent=courtSummary()
}
function courtSummary(){
 return courtPicks.length?courtPicks.map(i=>courtChapters()[i][2]).join('  ·  '):t('Save the details you like to include them in your brief.','पसंदीदा बातें चुनें। वे आपके प्रोजेक्ट के विवरण में जुड़ जाएँगी।')
}
function courtBrief(monthly=false){
 startStoryBrief(currentProject)
 if(monthly){engagement("team");team.priority=2;wizard()}
 if(courtPicks.length)draft.notes+='\n'+courtSummary()
}
function courtJump(i){
 const node=$('#ch'+i)
 if(!node)return
 node.focus({preventScroll:true})
 node.scrollIntoView({behavior:reduced.matches||paused?'instant':'smooth',block:'start'})
}
function rainView(){
 const labels=currentProject?journeys[currentProject].info.slice(isHi()?5:3):[t('Morning','सुबह'),t('Monsoon','बारिश')]
 return `<div class="rainView" style="--split:45%">${courtPhoto(3)}${courtPhoto(currentProject?2:0)}
 <span>${labels[0]}</span><span>${labels[1]}</span><i aria-hidden="true">↔</i>
 <input type="range" min="0" max="100" value="45" aria-label="${labels[0]} / ${labels[1]}" oninput="this.parentElement.style.setProperty('--split',this.value+'%');this.parentElement.classList.toggle('atLeft',this.value<24);this.parentElement.classList.toggle('atRight',this.value>76)"></div>`
}
function courtPlan(){
 if(currentProject)return projectSketch(currentProject)
 const pts=[[50,79],[82,45],[18,45],[50,45],[50,14],[50,95]]
 return `<section class="courtPlan alt" id="ch6" tabindex="-1"><div>${eye(t('Spatial sketch　 /　 Not to scale','सांकेतिक नक्शा　 /　 पैमाने पर नहीं'))}
 <h2>${globalWing?'Six camera positions.':t('One tree, six views.','एक पेड़, छह नज़रिए।')}</h2>
 <p>${t('Choose a number on the sketch to return to that part of the house.','घर के किसी हिस्से में लौटने के लिए नक्शे पर उसका नंबर चुनें।')}</p>
 <div class="planList">${courtRooms().map((r,i)=>btn('0'+(i+1)+'　'+r,`courtJump(${i})`)).join('')}</div></div>
 <div class="drawing"><svg viewBox="0 0 400 360" aria-hidden="true" fill="none" stroke="currentColor">
 <defs><pattern id="tiles" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 16V0H16" opacity=".22"/></pattern></defs>
 <path fill="url(#tiles)" d="M123 92h154v145H123z"/>
 <path stroke-width="4" d="M180 316H18V12H382V316H220M18 92H155M245 92H382M122 92v43m0 60v42H18m104 0h40m76 0h40v-42m0-60V92m0 145h104M122 237v79m156-79v79"/>
 <path d="M155 92h90m-90-4h90m-123 47v60m-4-60v60m160-60v60m4-60v60M180 316v-40a40 40 0 0 1 40 40M18 332h364M18 350h364"/>
 <path d="M26 101h79v13H39v110H26zM56 135h32v61H56zM302 110h72v76h-72zM356 114v68M359 119h12v26h-12zM359 151h12v26h-12zM131 21h139v28H131zM134 29h133m-88 0v20m43-20v20M230 262h36v41h-36z"/>
 <ellipse cx="200" cy="69" rx="29" ry="10"/><circle cx="310" cy="211" r="13"/>
 <g stroke="#586149" fill="#83916c" fill-opacity=".2"><circle cx="200" cy="162" r="41"/><circle cx="185" cy="150" r="27"/><circle cx="213" cy="172" r="32"/><circle cx="190" cy="176" r="20"/></g>
 <path stroke-dasharray="4 5" d="M73 162h254M200 52v289"/></svg>
 ${pts.map(([x,y],i)=>`<button style="left:${x}%;top:${y}%" aria-label="${courtRooms()[i]}" onclick="courtJump(${i})">0${i+1}</button>`).join('')}</div></section>`
}
function fullCourt(i){
 const rooms=courtRooms()
 openBox('0'+(i+1)+'　 /　 '+rooms[i],`<div class="courtViewer">${courtPhoto(i,true)}
 <div class="row"><button aria-label="${t('Previous view','पिछला दृश्य')}" class="circle" onclick="fullCourt(${(i+5)%6})">←</button>
 <small>${(currentProject?journeys[currentProject].scenes[i][0]:courtTimes[i])}　 /　 ${concept()}</small>
 <button aria-label="${t('Next view','अगला दृश्य')}" class="circle" onclick="fullCourt(${(i+1)%6})">→</button></div></div>`)
}
function courtyard(n=0){
 currentProject=n
 const group=pairs().findIndex(p=>p.includes(n))
 const other=pairs()[group].find(k=>k!==n)
 const intro=n?(globalWing?groups()[group]+' · '+journeys[n].scenes[0][4]:journeys[n].info[isHi()?2:1]):''
 courtPicks=courtSaved()
 const rooms=courtRooms()
 return `<article class="courtStory" data-project="${n}"><div class="courtCover">${courtPhoto(0,true)}
 <div>${eye(t('Signature Collection　 /　 Design Study','सिग्नेचर संग्रह　 /　 डिज़ाइन अध्ययन'))}
 <h1>${n?folio[n][0]:t('The Courtyard<br>House','आँगन वाला<br>घर')}</h1>
 <p>${n?intro:globalWing?'An architectural visualisation study in six frames.':t('A day around a champa tree in Bhagalpur.','भागलपुर में चंपा के पेड़ के इर्द-गिर्द एक दिन।')}</p>
 ${btn((globalWing?'Explore the sequence':t('Step inside','अंदर चलें'))+'　↓','courtJump(0)','text')}</div></div>
 <nav class="courtNav" aria-label="${t('Chapters','अध्याय')}">${rooms.map((r,i)=>`<button aria-label="${r}" onclick="courtJump(${i})"><small>0${i+1}</small><span>${r}</span></button>`).join('')}${btn(t('Plan ↘','नक्शा ↘'),'courtJump(6)')}</nav>
 ${courtChapters().map(([title,body],i)=>`<div class="chapter" id="ch${i}" tabindex="-1">
 <div class="courtFrame">${i===3?rainView():courtPhoto(i)}<button class="seeFull" onclick="fullCourt(${i})" aria-label="${t('Full view','पूरा दृश्य')} · ${rooms[i]}"><svg width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" fill="none" stroke-width="1.7" aria-hidden="true"><path d="M3 8V3H8M12 3H17V8M17 12V17H12M8 17H3V12"/></svg></button></div>
 <div class="courtCopy">${eye((currentProject?journeys[currentProject].scenes[i][0]:courtTimes[i])+'　 /　 '+rooms[i])}<h2>${title}</h2><p>${body}</p>
 ${i===3?`<small>${t('Drag the divider to compare the views.','दोनों दृश्य देखने के लिए रेखा खिसकाएँ।')}</small>`:''}
 <button class="keepIdea" aria-pressed="${courtPicks.includes(i)}" onclick="pickCourt(${i})">${courtPicks.includes(i)?t('✓ Saved','✓ चुना गया'):t('＋ Save detail','＋ चुनें')}</button> ${boardLink()}</div></div>`).join('')}
 ${courtPlan()}
 <section class="storyEnd dark"><div>${eye(groups()[group])}<h2>${globalWing?'Which view should we test first?':t('Which details would you keep?','कौन सी बातें अपनाना चाहेंगे?')}</h2>
 <p id="courtSummary" aria-live="polite">${courtSummary()}</p><p class="callPlan">${globalWing?'For one assignment, start with a pilot brief. For recurring work, explore a monthly team from $2,000 and check discovery call availability.':t('Bring your site location and a rough budget if you have them. We’ll use your saved details to discuss priorities, materials and scope.','स्थान और अनुमानित बजट पता हो तो साथ रखें। आपकी पसंद के आधार पर काम, सामग्री और प्राथमिकताओं पर चर्चा होगी।')}</p>${cta(globalWing?'Discuss a pilot':t('Plan a similar project','ऐसे प्रोजेक्ट पर बात करें'),'courtBrief()')}${globalWing?'<br><button class="text monthlyCall" onclick="courtBrief(true)">Plan a monthly team ↗</button>':''}</div>
 <div class="related"><a class="text" href="${storyURL(other)}">${t('Next','अगला')}　/　${folio[other][0]} ↗</a><br><a class="text" href="/${route}/signature/#group-${group}">← Signature Collection</a></div></section></article>`
}
function courtProgress(){
 const nav=$('.courtNav')
 if(!nav)return
 const current=[...document.querySelectorAll('.courtStory .chapter,.courtPlan')].filter(x=>x.getBoundingClientRect().top<=innerHeight*.45).length-1
 const index=Math.max(0,current)
 if(nav.dataset.current===String(index))return
 nav.dataset.current=index
 nav.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-current',i===index?'step':'false'))
}
