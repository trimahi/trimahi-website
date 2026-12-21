'use strict'
function topics(wing){
 return wing==='global'?['General introduction','Pilot deliverables','Monthly capacity and cost','File formats and quality checks','Time zones and deadlines']:
 t(['General introduction','Cost and exclusions','Timeline and phasing','Design and materials','Site supervision and reporting'],
 ['सामान्य चर्चा','लागत और अलग खर्च','समय और चरण','डिज़ाइन और सामग्री','साइट की निगरानी और रिपोर्ट'])
}
function engagement(model){
 if(team.model!==model){
  team[team.model+'Budget']=team.budget
  team.model=model
  team.budget=team[model+'Budget']??''
 }
}
function setScope(scope){
 if(india.scope!==scope){india.scope=scope;india.budget='';india.estimated=false}
}
function plannedHome(){
 return selected===0&&india.scope==='build'&&india.estimated&&+india.area>=1&&+india.area<=100000
}
const homeCost=()=>Math.round(india.area*india.floors*india.rate)
function calculate(){
 india.estimated=false
 const area=india.area*india.floors
 const valid=$('#area').checkValidity()
 if(!valid){$('#total').textContent=t('Check the floor area','क्षेत्रफल जाँचें');return}
 const finishes=t(['Basic','Standard','Premium'],['बेसिक','स्टैंडर्ड','प्रीमियम'])
 $('#total').innerHTML=`<small>${area.toLocaleString('en-IN')} ${t('sq ft','वर्ग फुट')} × ${money(india.rate)}</small>
 <strong>${money(homeCost())}</strong><div class="compare">${[1700,2400,3200].map((rate,i)=>`<button aria-pressed="${india.rate===rate}" onclick="india.rate=${rate};$('#rate').value=${rate};calculate();$('#total button[aria-pressed=true]').focus({preventScroll:true})">
 <span>${finishes[i]}</span><span>${money(rate*area)}</span><i style="width:${rate/32}%"></i></button>`).join('')}</div>`
}
function carryCost(useTotal){
 if($('#area')&&!$('#area').reportValidity())return
 india.estimated=true
 india.budget=useTotal?String(homeCost()):''
 book()
}
function estimateActions(){
 return cta(t('Use estimate as my budget','अनुमान को बजट मानें'),'carryCost(true)')+'<br>'+cta(t('Enter my own budget','अपना बजट भरें'),'carryCost(false)','text')
}
function roi(){
 let diff=team.local-team.plan-team.coord
 const cost=+team.plan + +team.coord
 const ok=$('#local').checkValidity()&&$('#coord').checkValidity()
 $('#roi').innerHTML=!team.skills.length?'Select one or more skills.':!ok?'Check your costs.':`<small>Monthly total including coordination</small><strong>${usd(cost)}</strong>
 <p>${usd(team.plan)} allocation + ${usd(team.coord)} coordination</p>
 ${+team.local===0?'Enter a local cost to compare.':`<p>${diff===0?'Matches your local cost':usd(Math.abs(diff))+(diff>0?' below':' above')+' your local cost per month · '+Math.abs(diff*100/team.local).toFixed(1)+'%'}</p>`}
 <small>Review checklist · ${team.overlap} h daily overlap</small>
 ${team.skills.map(i=>`<p><b>${skills[i]}</b><br>${offerings[i][0]} → ${offerings[i][1]}</p>`).join('')}`
}
function studyNotes(){
 const index=globalWing?focus:project
 const notes=globalWing?[
  ['Model geometry','Send a marked plan and the latest elevations.','Check one known dimension and the roof edge in a draft view.','A model file, software version and a list of unresolved dimensions.'],
  ['Exterior lighting','Choose a camera angle and a reference for dusk lighting.','Compare the glazing and interior visibility at the same exposure.','A marked draft, revised still and revision log.'],
  ['Finish options','Share two finish references and the intended panel sizes.','Review the joint spacing at full resolution.','Two labelled views using the same lens and lighting.']
 ]:t([
  ['Family home','Sketch how people move between the kitchen, living room and garden.','Mark which windows face neighbours.','A site plan with key views and privacy screens marked.'],
  ['Clinical circulation','List the departments and the busiest arrival times.','Trace patient and supply routes with the clinical team.','A circulation diagram for specialist review.'],
  ['Room fit-out','List appliances and storage needs by room.','Check door clearances against furniture dimensions.','A measured furniture plan and finish schedule.'],
  ['Hotel arrival','List luggage, reception and accessible arrival needs.','Walk the guest and housekeeping routes separately.','An arrival layout and a typical room plan.'],
  ['Retail frontage','Bring site dimensions and a list of shopfront requirements.','Locate delivery access away from customer entrances.','A frontage study showing glazing, shade and access.']
 ],[
  ['घर','रसोई, बैठक और बगीचे का रास्ता दिखाएँ।','पड़ोसी की ओर खुलने वाली खिड़कियाँ चिन्हित करें।','निजता और नज़ारों वाला साइट प्लान।'],
  ['अस्पताल','विभाग और भीड़ के समय लिखें।','टीम के साथ मरीज़ों और सामान का रास्ता देखें।','विशेषज्ञ समीक्षा के लिए रास्तों का नक्शा।'],
  ['इंटीरियर','कमरे के हिसाब से उपकरण और भंडारण लिखें।','फर्नीचर के पास दरवाज़े खुलने की जगह जाँचें।','माप सहित फर्नीचर और फिनिश की सूची।'],
  ['होटल','सामान, रिसेप्शन और सुगम प्रवेश की ज़रूरतें लिखें।','मेहमानों और कर्मचारियों के रास्ते अलग जाँचें।','प्रवेश और कमरे की योजना।'],
  ['शोरूम','साइट का माप और सामने के हिस्से की ज़रूरतें लाएँ।','सामान का रास्ता ग्राहकों से अलग रखें।','काँच, छाया और प्रवेश का नक्शा।']
 ])
 const [title,...items]=notes[index]
 const labels=t(['Bring to the call','Review together','Example deliverable'],['कॉल के लिए','साथ में जाँचें','नमूना परिणाम'])
 openBox(title,`<small>${t('Sample planning checklist','योजना का नमूना')}</small>`+items.map((v,i)=>`<p><b>0${i+1}　${labels[i]}</b><br>${v}</p>`).join('')+
 cta(t('Download checklist','सूची डाउनलोड करें'),`download(document.querySelector('#studyText').textContent)`,'text')+`<span hidden id="studyText">${esc([title,...items.map((v,i)=>labels[i]+' — '+v)].join('\n\n'))}</span><br>`+
 cta(globalWing?'Discuss a pilot':t('Plan a similar project','ऐसा प्रोजेक्ट शुरू करें'),'studyBrief()'))
}
