const main=document.querySelector('main'), dlg=document.querySelector('dialog'),mark=document.querySelector('#mark').innerHTML
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
let hi=navigator.language.startsWith('hi'),globalWing=false,route='',paused=reduced.matches,slide=0,timer,selected=0,focus=0,project=0,stage=0,rendered=false
try{if(sessionStorage.getItem('trimahi-hi')!==null)hi=sessionStorage.getItem('trimahi-hi')==='true'}catch{}
const india={area:1000,floors:2,rate:2400,scope:'build',zone:'unknown',budget:'',place:'',start:0}
const team={skills:[1,2],plan:'2500',local:4000,coord:300,overlap:2,model:'team',budget:'',start:0}
let D=india, step=0,slot,confirmed
const isHi=()=>hi&&!globalWing&&route!=='home',t=(a,b)=>isHi()?b:a
const money=n=>'₹'+Math.round(n).toLocaleString('en-IN'),usd=n=>'$'+Math.round(n).toLocaleString('en-US')
const $=s=>document.querySelector(s)
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const cta=(title,fn,cls='pill')=>`<button class="${cls}" onclick="${fn}">${title}<i aria-hidden="true">↗</i></button>`
const eye=s=>`<div class="eyebrow">${s}</div>`
const btn=(s,f,cl='')=>`<button class="${cl}" onclick="${f}">${s}</button>`
function pageLink(url){
 if(url==='home')return '/'
 const [wing,section]=url.split('/')
 if(!['india','global'].includes(wing))return '#'+url
 if(!section)return '/'+wing+'/'
 return (sectorNames.includes(section)||section==='projects'||section==='signature')?'/'+wing+'/'+section+'/':'/'+wing+'/#'+section
}
const link=(s,url,cls='')=>`<a href="${pageLink(url)}" class="${cls}">${s}</a>`
const logo=(wing=true)=>link(mark+`<span>Trimahi${wing?`<small>${globalWing?'Global':'Design & Build'}</small>`:''}</span>`,'home','logo')
const media=['0 west','2 north west','2 north east','Commercial','2 south east','1 north','1 south','0 east','Showroom']
const art=(i,cl='')=>`<div aria-hidden="true" class="art ${cl}"><b class="im${media[i]}"></b></div>`
const concept=()=>t('Design Study','डिज़ाइन अध्ययन')
const pic=(i,label=concept())=>`<div class="picture">${art(i)}<small>${label}</small></div>`
const menuBtn=()=>btn(`<span class="labelmenu">${t('Menu','मेन्यू')}</span><span class="burger"></span>`,'menu()','menubtn').replace('<button','<button aria-label="Menu"')
const pause=()=>btn(paused?t('▷ Play motion','▷ चलाएँ'):t('Ⅱ Pause motion','Ⅱ रोकें'),'toggleMotion()','sound')
function toggleMotion(){
 paused=!paused
 try{sessionStorage.setItem('trimahi-motion',paused?'off':'on')}catch{}
 document.body.classList.toggle('paused',paused)
 document.querySelectorAll('.sound').forEach(el=>el.outerHTML=pause())
 scheduleSlide(document.querySelectorAll('.dots button').length)
}
const wingNames=['india','global']
function gateway(){
return `<div class="gate"><header>${logo(false)}<small class="center">Choose your experience</small>${menuBtn()}</header>
${wingNames.map((w,i)=>`<a href="${pageLink(w)}" class="door ${i?'tech':''}" onclick="enter(event,this,'${w}')">${art(i?7:0)}<div class="copy">
${eye(i?'02　 /　 Trimahi Global · Worldwide':'01　 /　 Trimahi Design & Build · India')}
<h1>${i?'Design more.<br>Deliver more.<br>Grow.':'Architecture.<br>Construction.<br>Interiors.'}</h1>
<div class="detail"><p>${i?'Flexible CAD, BIM and visualisation support for studios with growing workloads.':'Architecture across India. Construction in Bihar, Jharkhand, West Bengal and Uttar Pradesh.'}</p></div>
<span class="pill">${i?'Explore studio support':'Start Your Project'}<i>↗</i></span></div></a>`).join('')}
<div class="bar"><a class="journalGate" href="/journal/">Trimahi Journal ↗</a>${pause()}</div></div>`}
function enter(e,el,w){if(paused||reduced.matches||e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();el.classList.add('chosen');$('.gate').classList.add('leaving');setTimeout(()=>{if(el.isConnected)location.assign(pageLink(w))},650)}
const sectorNames=['luxury-homes','hospitals','hotels','commercial','interiors','architecture']
function sectors(){return t([
['Luxury residences','Villas and family homes built around daily life.','Tell us how your family lives, what the site allows and where you want light and privacy.','Plot survey, room schedule and floor plans','Structure, façade and finish selections','Share a plot size and preferred finish for an initial estimate.'],
['Hospitals','Hospitals, clinics and nursing homes.','Separate patient, emergency and service routes early, then coordinate with your clinical and engineering specialists.','Bed count, departments and circulation','Equipment zones and phased execution','Specialist systems and clinical scope need a project-specific review.'],
['Hotels & resorts','Guest rooms, arrival spaces and resort planning.','Plan the guest journey from arrival to suite alongside the routes needed for housekeeping and service.','Room mix and sample suite','Public areas, services and phased procurement','Room count, amenities and finish standards shape the cost.'],
['Commercial','Offices, retail and showroom construction.','Coordinate structural spans, signage, storefronts and service access with the way your business operates.','Site access, floor area and planning','Envelope, services and fit-out','A shell and a fully fitted space need different allowances.'],
['Interiors','Complete fit-outs, kitchens and custom furniture.','Bring cabinetry, materials, lighting and finishes into a single room-by-room schedule.','Measured layout and furniture plan','Finish samples, installation and inspection','A room list and finish level help us scope the work.'],
['Architecture','Standalone planning, drawings and 3D views.','Commission a drawing package even if another contractor will execute the work.','Floor plans and working drawings','Structural coordination, elevations and walkthroughs','Design fees depend on the drawings and review rounds required.']
],[
['घर और विला','आपके परिवार के लिए घर और विला।','जमीन, रोशनी और परिवार की ज़रूरतों से शुरुआत करें।','प्लॉट और कमरों की योजना','ढाँचा, बाहरी रूप और फिनिश','क्षेत्रफल और फिनिश से शुरुआती अनुमान पाएँ।'],
['अस्पताल','अस्पताल, क्लिनिक और नर्सिंग होम।','चिकित्सा विशेषज्ञों के साथ मरीज़ों और सेवाओं के रास्ते तय करें।','बेड, विभाग और रास्ते','उपकरण और चरणबद्ध निर्माण','विशेष सुविधाओं के लिए अलग समीक्षा ज़रूरी है।'],
['होटल और रिसॉर्ट','कमरे, लॉबी और रिसॉर्ट की योजना।','अतिथियों की सुविधा और कर्मचारियों की आवाजाही को साथ लेकर चलें।','कमरों की संख्या और नमूना सुइट','साझा क्षेत्र और सेवाएँ','कमरों की संख्या और सुविधाओं पर खर्च निर्भर करता है।'],
['व्यावसायिक भवन','ऑफिस, दुकान और शोरूम।','अपने काम के अनुसार प्रवेश, डिस्प्ले और सेवाओं की योजना बनाएँ।','पहुँच, क्षेत्रफल और नक्शा','बाहरी ढाँचा और आंतरिक काम','ढाँचे और पूरे इंटीरियर का खर्च अलग होता है।'],
['इंटीरियर','घर, रसोई और फर्नीचर।','कमरे के अनुसार फर्नीचर, रोशनी और सामग्री तय करें।','माप और फर्नीचर प्लान','सैंपल, फिटिंग और जाँच','कमरों और फिनिश की सूची से शुरुआत करें।'],
['वास्तुकला','नक्शे, ड्रॉइंग और 3D दृश्य।','निर्माण किसी और से करवाने पर भी डिज़ाइन सेवाएँ लें।','नक्शे और कार्यकारी ड्रॉइंग','संरचना समन्वय और 3D दृश्य','शुल्क ड्रॉइंग और संशोधन पर निर्भर करता है।']
])}
const skills=['CAD drafting','3D modelling','Visualisation','Walkthroughs','Post-production','Design Studies']
const offerings=[
['Marked-up plans','Layered AutoCAD sheets','Check dimensions, layers and annotations against the source.'],
['Plans and elevations','SketchUp or Blender model','Review geometry, units, naming and editable components.'],
['Model and mood board','Interior and exterior stills','Approve the camera and material samples before final lighting.'],
['Model and camera brief','Architectural film','Approve a storyboard and draft camera path before rendering.'],
['Raw views or footage','Edited presentations','Compare colour, crop and output sizes with the delivery brief.'],
['Reference images','Labelled concept studies','Review consistency with the source. Concepts need technical validation.']]
function header(){
return `<header>${logo()}<div class="links">${globalWing?btn('Capabilities',"jump('services')",'navlink')+link('Signature Collection','global/signature','navlink'):link(t('Projects','प्रोजेक्ट'),'india/signature','navlink')+btn(t('Services','सेवाएँ'),"jump('services')",'navlink')}
${btn(globalWing?'Workflow':t('Process','प्रक्रिया'),"jump('process')",'navlink')}
${globalWing?'':btn(isHi()?'English':'हिन्दी','language()')}
${cta(`<span class="long">${bookLabel()}</span><span class="short">${t("Request a call","कॉल का अनुरोध करें")}</span>`,`document.querySelector('.courtStory')?courtBrief():book()`)}${menuBtn()}</div></header>`}
const bookLabel=()=>globalWing?'Request a Discovery Call':t('Request a Consultation','परामर्श का अनुरोध करें')
const estimateLabel=()=>globalWing?'Plan team capacity':t('Get a Personalised Estimate','अपना अनुमान पाएँ')
function language(){const y=scrollY;hi=!hi;try{sessionStorage.setItem('trimahi-hi',String(hi))}catch{};render();scrollTo({top:y,behavior:'instant'})}
function jump(id){if(dlg.open)dlg.close();const home=globalWing?'global':'india';if(route!==home||!document.getElementById(id)){location.assign(pageLink(home+'/'+id));return}$('#'+id)?.scrollIntoView({behavior:reduced.matches?'instant':'smooth'})}
function choose(i){if(selected!==i){india.priority=0;india.estimated=false;india.budget=''}selected=i;setScope(i===4?'inside':i===5?'design':'build')}
function hero(detail){
let g=globalWing,idx=detail?selected:g?6:5,group=detail?[idx]:g?[6,7]:[5,1,2,3,4]
slide=0
if(group.length>1)scheduleSlide(group.length)
return `<div class="hero">${group.map((n,i)=>art(n,i?'':'active')).join('')}
<article>${eye(g?'Flexible architectural production partner':t('Architecture　 /　 Construction　 /　 Interiors','वास्तुकला　 /　 निर्माण　 /　 इंटीरियर'))}
<h1>${detail?sectors()[selected][0]:g?'Your design.<br>Our production.<br>Your growth.':t('Built to Shelter.<br>Engineered to Last.','आपका आशियाना।<br>बरसों का भरोसा।')}</h1>
<p>${detail?sectors()[selected][2]:g?'Meet deadlines and take on more work without expanding your permanent team. Flexible CAD, BIM and visualisation support for architecture and interior design studios.':t('From architectural planning to construction and interiors, one team takes responsibility for your entire project.','नक्शे से लेकर निर्माण और इंटीरियर तक, आपके पूरे प्रोजेक्ट की ज़िम्मेदारी एक ही टीम की।')}</p>
<div class="flex">${g?cta('Request a paid pilot',"engagement('pilot');book()")+cta('Explore support options',"jump('pricing')",'text'):cta(estimateLabel(),'estimate()')+cta(bookLabel(),'book()','text')}</div></article>
<div class="bar"><small>${concept()}<span class="sceneSep">　 /　 </span><span id="scene">${sceneName(idx)}</span></small>${group.length>1?`<div class="dots">${group.map((n,i)=>`<button data-photo="${n}" aria-pressed="${i===0}" aria-label="${sceneName(n)}" class="${i?'':'on'}" onclick="changeSlide(${i})"></button>`).join('')}</div>`:''}${pause()}</div></div>`}
const sceneName=i=>i===6?'Scale model':i===7?'Hillside study':i===5?t('Courtyard','आँगन'):sectors()[i][0]
let warmup
function scheduleSlide(count){
 clearTimeout(timer)
 clearTimeout(warmup)
 if(!paused&&count>1)warmup=setTimeout(()=>{
  if(!dlg.open&&!document.hidden&&scrollY<innerHeight)
   document.querySelectorAll('.hero>.art')[(slide+1)%count]?.classList.add('prepared')
 },4600)
 if(!paused&&count>1)timer=setTimeout(()=>{
  if(!dlg.open&&!document.hidden&&scrollY<innerHeight)changeSlide((slide+1)%count)
  else scheduleSlide(count)
 },5900)
}
function changeSlide(i){let dots=[...document.querySelectorAll('.dots button')];if(!dots[i])return;slide=i;scheduleSlide(dots.length);dots.forEach((d,j)=>{d.classList.toggle('on',j===i);d.setAttribute('aria-pressed',String(j===i))});document.querySelectorAll('.hero>.art').forEach((a,j)=>{
 if(a.classList.contains('active'))a.classList.add('prepared')
 a.classList.toggle('active',i===j)
});$('#scene').textContent=sceneName(+dots[i].dataset.photo)}
function stats(){return `<div class="stats">${t([['Since 2014','Construction experience'],['Since 2019','Trimahi brand'],['Itemised BOQ','Before work begins'],['Weekly updates','Photos and videos']],[['2014 से','निर्माण अनुभव'],['2019 से','त्रिमाही ब्रांड'],['मदवार विवरण','काम से पहले'],['हर सप्ताह','फोटो और वीडियो']]).map(([a,b])=>`<div><b>${a}</b><small>${b}</small></div>`).join('')}</div>`}
function services(){return `<section class="alt" id="services">${eye(t('01　 /　 Project types','01　 /　 प्रोजेक्ट'))}<h2>${t('What are you planning to build?','आप क्या बनवाना चाहते हैं?')}</h2><div class="sectors">${sectors().slice(0,5).map(([s,d],i)=>`<a class="sector" href="/india/${sectorNames[i]}/">${art(i)}<div class="row"><small>0${i+1}</small><em>↗</em></div><div><h3>${s}</h3><p>${d}</p></div></a>`).join('')}</div>
<div class="row"><small>${t('Design Studies','डिज़ाइन अध्ययन')}</small>${link(t('Need drawings only? →','सिर्फ़ नक्शा चाहिए? →'),'india/architecture','text')}</div><div class="mobileNav flex">${arrows('shiftSector')}</div></section>`}
function shiftSector(n){$('.sectors').scrollBy({left:n*($('.sector').offsetWidth+3)})}
function arrows(fn){return `<button class="circle" aria-label="Previous" onclick="${fn}(-1)">←</button><button class="circle" aria-label="Next" onclick="${fn}(1)">→</button>`}
function answers(){return t([
['What am I paying for?','An itemised bill of quantities lists work, quantities and rates. Payments follow project milestones.','Bill of quantities','Floor tile • 240 sq ft × ₹110 = ₹26,400','Installation • 240 sq ft × ₹40 = ₹9,600'],
['Can my budget change?','We ask for written approval before spending more than agreed.','Change request','Walnut veneer upgrade • +₹12,000','Status • Awaiting written approval'],
['How do I check materials?','We list brands, grades and specifications so you can compare what arrives with what you approved.','Material schedule','Living room • matte porcelain 600 × 600 mm','Brand and shade • Client selection pending'],
['How will I see progress?','Your coordinator shares photos and videos every week, wherever you live.','Weekly update','Week 08 • Brickwork complete','Next • Check electrical routes before plaster'],
['Who is accountable?','A dedicated project coordinator handles site questions and progress updates.','Site coordination','Issue • Tile delivery delayed','Coordinator action • Confirm revised date'],
['What happens after handover?','Rectification depends on your agreement and the type of work. Product warranties are listed separately.','Support record','Area • Kitchen cabinetry','Issue • Hinge adjustment requested']
],[
['भुगतान किस काम के लिए है?','मदवार मात्रा और दरें पहले मिलती हैं। भुगतान काम के चरणों से जुड़ा है।','मात्रा विवरण','टाइल • 240 वर्ग फुट × ₹110 = ₹26,400','फिटिंग • 240 वर्ग फुट × ₹40 = ₹9,600'],
['क्या खर्च बढ़ सकता है?','अतिरिक्त खर्च से पहले लिखित अनुमति ली जाती है।','बदलाव','विनियर • +₹12,000','अनुमति का इंतज़ार'],
['सामग्री कैसे जाँचूँ?','ब्रांड और गुणवत्ता का विवरण मिलता है।','सामग्री','टाइल • 600 × 600 मिमी','रंग का चयन बाक़ी है'],
['दूर से काम कैसे देखूँ?','हर हफ्ते फोटो और वीडियो मिलते हैं।','रिपोर्ट','सप्ताह 08 • ईंट का काम पूरा','अगला चरण • बिजली के रास्तों की जाँच'],
['ज़िम्मेदार कौन है?','आपके प्रोजेक्ट का एक समर्पित समन्वयक है।','समन्वय','टाइल आने में देरी','नई तारीख की पुष्टि'],
['हैंडओवर के बाद क्या होगा?','समझौते के अनुसार सहायता मिलती है।','सहायता','रसोई','कब्ज़े ठीक करने का अनुरोध']
])}
function list(items,fn,active){return `<div class="list">${items.map((s,i)=>btn(s,`${fn}(${i})`,i===active?'on':'')).join('')}</div>`}
function proof(i=0){let a=answers()[i];return `<div>${list(answers().map(a=>a[0]),'ask',i)}</div><div class="box">${eye(t('Sample document','नमूना दस्तावेज़')+' / 0'+(i+1))}<h3>${a[2]}</h3><p>${a[1]}</p><hr><p>${a[3]}</p><p>${a[4]}</p><hr>${i===5?cta(t('View coverage','सेवा विवरण'),'support()','text'):cta(t('Download sample','नमूना डाउनलोड करें'),`download(answers()[${i}].join('\\n'))`,'text')}</div>`}
function ask(i){$('#evidence').innerHTML=proof(i);$('#evidence .on').focus({preventScroll:true})}
function download(s){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['TRIMAHI • SAMPLE ONLY\n',s],{type:'text/plain;charset=utf-8'}));a.download='Trimahi-sample.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
function trust(){return `<section>${eye(t('02　 /　 The Trimahi Promise','02　 /　 हमारा वादा'))}<h2>${t('Six Questions. Straight Answers.','छह सवाल। सीधे जवाब।')}</h2><div class="split" id="evidence">${proof()}</div></section>`}
const stages=()=>t(['Agreement & BOQ','Foundation','Plinth','Slab','Brickwork','Plaster & services','Flooring & tiling','Paint & fittings','Handover'],['समझौता और लागत','नींव','प्लिंथ','स्लैब','ईंट का काम','प्लास्टर और सेवाएँ','फर्श और टाइल','पेंट और फिटिंग','हैंडओवर'])
function phases(i=0){let desc=t(['Review drawings and confirm branded specifications.','Match excavation with the structural drawings.','Review levels and damp-proofing.','Check steel placement before the pour.','Inspect wall openings and frames.','Review service routing before closing walls.','Confirm tile layout, levels and joints.','Test fittings and review the finish.','Walk through the property and close listed defects.'],['नक्शे और ब्रांड की पुष्टि।','खुदाई और ड्रॉइंग का मिलान।','ऊँचाई और नमी की जाँच।','ढलाई से पहले स्टील की जाँच।','दीवार और फ्रेम की जाँच।','दीवार बंद करने से पहले पाइप और वायरिंग की जाँच।','टाइल और फर्श की जाँच।','फिटिंग और फिनिश की जाँच।','अंतिम निरीक्षण और सुधार।'])
return `<div class="split"><div>${eye(t('05　 /　 Process','05　 /　 प्रक्रिया'))}<h2>${t('Nine stages to handover.','हैंडओवर तक नौ चरण।')}</h2><div class="flex">${arrows('moveStage')}</div></div><div class="box"><small>${t('Illustrative schedule','उदाहरण')} / 0${i+1} — 09</small><h3>${stages()[i]}</h3><p>${desc[i]}</p><div class="progress"><b style="width:${(i+1)*100/9}%"></b></div>${[5,15,10,15,10,15,15,10,5][i]}%　${i===8?t('after corrections','सुधार के बाद'):t('at stage start','चरण की शुरुआत में')}</div></div>`}
function moveStage(d){stage=(stage+d+9)%9;$('#process').innerHTML=phases(stage)}
function gallery(){openBox(t('Concept gallery','अवधारणा गैलरी'),sectors().slice(0,5).map(([s],i)=>`<a href="/india/${sectorNames[i]}/" onclick="dlg.close()">${pic(i)}<p>${s} ↗</p></a>`).join(''))}
function support(){openBox(t('After handover','हैंडओवर के बाद'),'<p>'+t('Check your signed agreement for the scope and duration of support. For help, share the project reference and a description of the issue.','सहायता की शर्तों के लिए अपना अनुबंध देखें। संपर्क करते समय प्रोजेक्ट का विवरण बताएं।')+'</p>'+btn(t('Contact us','संपर्क करें'),"shared(\x27Contact\x27)",'text'))}
function details(data){return data.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
function pricing(){return `<section class="split" id="pricing"><div>${eye(t('04　 /　 Budget','04　 /　 बजट'))}<h2>${t('What could your project cost?','आपके प्रोजेक्ट का खर्च कितना होगा?')}</h2><p>${t('Try an indicative home construction estimate before sharing any details. Specialist facilities need a separate scope review.','बिना व्यक्तिगत जानकारी दिए घर के खर्च का अनुमान लें। विशेष भवनों की अलग समीक्षा होगी।')}</p>${cta(estimateLabel(),'estimate()')}</div><div class="box alt"><small>${t('Illustrative residential rates','घर के लिए नमूना दरें')}</small>${[1700,2400,3200].map((r,i)=>`<hr><div class="row"><h3>${t(['Basic','Standard','Premium'],['बेसिक','स्टैंडर्ड','प्रीमियम'])[i]}</h3><span>${money(r)} / ${t('sq ft','वर्ग फुट')}</span></div>`).join('')}</div></section>`}
function serviceGuide(){return ({"/india/signature/":"<section class=\"alt\" style=\"padding-block:32px\"><details><summary>Browse all 14 design studies</summary><ul style=\"columns:16rem;line-height:2.4;list-style:none;padding:0\"><li><a class=\"text\" href=\"/india/signature/the-courtyard-house/\">The Courtyard House ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-long-veranda/\">The Long Veranda ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-window-library/\">The Window Library ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-green-alcove/\">The Green Alcove ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-garden-clinic/\">The Garden Clinic ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-daylight-centre/\">The Daylight Centre ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-corner-house/\">The Corner House ↗</a></li><li><a class=\"text\" href=\"/india/signature/indigo-corner/\">Indigo Corner ↗</a></li><li><a class=\"text\" href=\"/india/signature/monsoon-lodge/\">Monsoon Lodge ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-arrival-court/\">The Arrival Court ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-linen-room/\">The Linen Room ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-sunday-room/\">The Sunday Room ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-lightwell/\">The Lightwell ↗</a></li><li><a class=\"text\" href=\"/india/signature/the-screen-house/\">The Screen House ↗</a></li></ul></details></section>","/global/signature/":"<section class=\"alt\" style=\"padding-block:32px\"><details><summary>Browse all 14 design studies</summary><ul style=\"columns:16rem;line-height:2.4;list-style:none;padding:0\"><li><a class=\"text\" href=\"/global/signature/the-courtyard-house/\">The Courtyard House ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-long-veranda/\">The Long Veranda ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-window-library/\">The Window Library ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-green-alcove/\">The Green Alcove ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-garden-clinic/\">The Garden Clinic ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-daylight-centre/\">The Daylight Centre ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-corner-house/\">The Corner House ↗</a></li><li><a class=\"text\" href=\"/global/signature/indigo-corner/\">Indigo Corner ↗</a></li><li><a class=\"text\" href=\"/global/signature/monsoon-lodge/\">Monsoon Lodge ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-arrival-court/\">The Arrival Court ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-linen-room/\">The Linen Room ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-sunday-room/\">The Sunday Room ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-lightwell/\">The Lightwell ↗</a></li><li><a class=\"text\" href=\"/global/signature/the-screen-house/\">The Screen House ↗</a></li></ul></details></section>"})[location.pathname]||otherGuide()}
function otherGuide(){return location.hash.startsWith("#home")||isHi()?"":({"/india/":"<section class=\"split alt\"><div><h2>Building a home in India?</h2><p>Our Bhagalpur team handles construction in Bihar, Jharkhand, West Bengal and Uttar Pradesh. For sites elsewhere in India, we can prepare drawings, estimates, 3D views and BIM models for your local contractor.</p></div><div><h3>Start with your site</h3><p>Tell us your city, the built-up area on each floor and the finish you have in mind. We can then discuss which items belong in your estimate.</p><p><a class=\"text\" href=\"/construction#rates\">Estimate construction costs ↗</a></p><p><a class=\"text\" href=\"/blog/house-construction-cost-india\">Compare 1,000 sq ft and G+1 budgets ↗</a></p><p><a class=\"text\" href=\"/interiors\">Explore interior services ↗</a></p><p><a class=\"text\" href=\"/india/bhagalpur/\">House construction in Bhagalpur ↗</a></p><p><a class=\"text\" href=\"/contact\">Contact the Bhagalpur office ↗</a></p></div></section>","/global/":"<section class=\"split alt\"><div><h2>Outsourcing architectural production</h2><p>For US and international architecture studios, a single sheet or view makes a useful pilot. Send your software version, output format, deadline and time zone. We’ll agree on the deliverable and revisions before work begins.</p></div><div><h3>Prepare a studio brief</h3><p><a class=\"text\" href=\"/journal/outsource-cad-drafting/\">CAD drafting and redline handoff ↗</a></p><p><a class=\"text\" href=\"/journal/revit-modelling-handoff/\">Revit and BIM model handoff ↗</a></p><p><a class=\"text\" href=\"/journal/architectural-rendering-costs/\">What affects 3D rendering costs ↗</a></p><p><a class=\"text\" href=\"/global/#journal-pilot\">Discuss a pilot project ↗</a></p></div></section>"})[location.pathname]||""}
function directoryLinks(){return ({"/india/":"<section class=\"split alt\" id=\"service-directory\"><div><h3>Design across India</h3><p><a class=\"text\" href=\"/india/architectural-drawings/\">Architectural drawings ↗</a></p><p><a class=\"text\" href=\"/india/estimates-boq/\">Estimates and BOQ ↗</a></p><p><a class=\"text\" href=\"/india/3d-visualisation/\">3D visualisation ↗</a></p><p><a class=\"text\" href=\"/india/bim-modelling/\">BIM modelling ↗</a></p></div><div><h3>Construction by state</h3><p><a class=\"text\" href=\"/india/bihar/\">Bihar ↗</a></p><p><a class=\"text\" href=\"/india/jharkhand/\">Jharkhand ↗</a></p><p><a class=\"text\" href=\"/india/west-bengal/\">West Bengal ↗</a></p><p><a class=\"text\" href=\"/india/uttar-pradesh/\">Uttar Pradesh ↗</a></p><p><a class=\"text\" href=\"/india/bhagalpur/\">Bhagalpur ↗</a></p></div></section>","/global/":"<section class=\"split alt\" id=\"service-directory\"><div><h3>Studio services</h3><p><a class=\"text\" href=\"/global/cad-drafting/\">CAD drafting ↗</a></p><p><a class=\"text\" href=\"/global/3d-modelling/\">3D modelling ↗</a></p><p><a class=\"text\" href=\"/global/architectural-rendering/\">Architectural rendering ↗</a></p><p><a class=\"text\" href=\"/global/walkthroughs/\">Walkthrough films ↗</a></p><p><a class=\"text\" href=\"/global/post-production/\">Post-production ↗</a></p><p><a class=\"text\" href=\"/global/monthly-support/\">Monthly studio support ↗</a></p></div><div><h3>US studio guides</h3><p><a class=\"text\" href=\"/global/new-york/\">New York ↗</a></p><p><a class=\"text\" href=\"/global/los-angeles/\">Los Angeles ↗</a></p></div></section>"})[location.pathname]||""}
function finish(){return serviceGuide()+directoryLinks()+`<section class="end dark"><h2>${globalWing?'Make room for your next project.':t('Let’s discuss your project.','अपने प्रोजेक्ट पर बात करें।')}</h2><div class="flex">${cta(bookLabel(),'book()')}${cta(estimateLabel(),'estimate()','text')}</div></section>
<footer>${logo()}<div class="flex"><a href="/about">${t('About','परिचय')}</a><a href="/journal/">Journal ↗</a>${link(globalWing?'Trimahi Design & Build':'Trimahi Global',globalWing?'india':'global')}<a href="${globalWing?'/global/contact/':'/contact'}">${t('Contact','संपर्क')}</a><a href="/privacy">${t('Privacy','गोपनीयता')}</a><a href="/terms">${t('Terms','शर्तें')}</a>${btn(t('Menu','मेन्यू'),'menu()')}</div><small>${t('Trimahi Developers & Interiors','त्रिमाही')}</small></footer>${btn(globalWing?'Request a call':t('Request a call','कॉल का अनुरोध करें'),'book()','quickBook')}`}
function indiaHome(){return hero(false)+stats()+collectionLead()+services()+specialtyNav()+projectIntro()+trust()+`<section id="work" class="dark">${study(project)}</section>`+pricing()+`<section id="process" class="alt">${phases(stage)}</section><section class="split"><h2>${t('After handover.','हैंडओवर के बाद।')}</h2><div><p>${t('Check what’s covered for structure, waterproofing, interiors and workmanship.','संरचना, वॉटरप्रूफिंग, इंटीरियर और कारीगरी के नियम देखें।')}</p>${cta(t('Explore support','सहायता देखें'),'support()','text')}</div></section>`}
function category(){const a=sectors()[selected]
return hero(true)+`<section class="split">${pic(selected===0?5:selected===3?8:selected)}<div>${eye(t('Scope of work','काम का दायरा'))}<h2>${a[1]}</h2><p>01　${a[3]}</p><p>02　${a[4]}</p><p>03　${t('Review, revisions and handover','समीक्षा, बदलाव और हैंडओवर')}</p>${link(t('All project types →','सभी श्रेणियाँ →'),'india/services','text')}</div></section>
<section class="alt split"><div><h2>${t('Plan the budget.','बजट तय करें।')}</h2><p>${a[5]}</p>${cta(estimateLabel(),'estimate()')}</div><div>${details([[t('Where do we start?','शुरुआत कैसे करें?'),a[3]],[t('What will I review?','मुझे क्या देखना होगा?'),a[4]],[t('Can I get drawings only?','क्या केवल नक्शे ले सकते हैं?'),sectors()[5][2]]])}</div></section>`+trust()}
function service(i){const o=offerings[i];openBox(skills[i],pic([7,6,5,2,4,0][i])+`<p><b>Input</b>　${o[0]}</p><p><b>Output</b>　${o[1]}</p><p>${o[2]}</p>`+cta('Include in team brief',`if(!team.skills.includes(${i}))team.skills.push(${i});estimate()`)+`<br>`+cta('Request a pilot',`team.skills=[${i}];engagement('pilot');book()`,'text'))}
function handoff(){openBox('Sample handoff',`<small>Hillside study　 /　 revision 02</small><p>Client note　 Reduce reflections on the west glazing. Keep the framing and camera fixed.</p><div class="result">01　 EXT-West-R02.jpg<br>02　 Changes-R02.txt<br>03　 Review checklist</div><p>Check camera alignment, material references, agreed dimensions, file naming and export size.</p>`+cta('Download sample checklist','download(dlg.innerText)'))}
function globalHome(){return hero(false)+`<section class="alt" id="outcomes"><h2>More room for the work that matters.</h2><div class="tiles"><div><h3>Save your team's time.</h3><p>Delegate agreed production tasks and keep senior designers focused on design and client decisions.</p></div><div><h3>Manage deadlines.</h3><p>Bring in flexible support when workloads peak, with defined deliverables and review milestones.</p></div><div><h3>Grow without permanent overhead.</h3><p>Match external production capacity to your pipeline rather than committing to a full-time hire.</p></div></div></section>`+collectionLead()+`<section class="split" id="services"><div>${eye('01　 /　 Capabilities')}<h2>Production that supports your deadlines.</h2><p>Choose the tasks your studio wants to delegate. Explore inputs, review steps and deliverables.</p></div>${list(skills,'service',-1)}</section>${specialtyNav()}<section class="dark" id="work">${study(focus)}</section>
<section id="process">${eye('03　 /　 Workflow')}<h2>Working with your studio.</h2><div class="tiles">${[['Define the brief','Your coordinator agrees on software versions, scope, file access and deadlines before assigning specialists.'],['Review a draft','We check the first pass against your brief. Your studio consolidates comments for the agreed revision round.'],['Deliver under your brand','Review named files against the checklist. Specify source-file rights and white-label terms in the engagement.']].map(([s,d],i)=>`<div><small>0${i+1}</small><h3>${s}</h3><p>${d}</p></div>`).join('')}</div></section>
<section id="pricing" class="alt"><div class="eyebrow">04　 /　 Engagements</div><h2>Start small. Scale when ready.</h2><p>Choose the support that fits your workload. All ranges are indicative in USD; final fees, capacity, deadlines and revisions are agreed before work begins.</p><div class="tiles"><div><small>Paid pilot · $150–$300</small><h3>Test the fit.</h3><p>One clearly scoped drawing, model task or visualisation. Review quality, workflow and file handoff before a larger commitment.</p><button class="pill" onclick="engagement('pilot');book()">Request a paid pilot<i aria-hidden="true">↗</i></button></div><div><small>Project support · $400–$800</small><h3>Clear a backlog.</h3><p>A defined batch of drawings, modelling tasks or presentation views to support an upcoming milestone.</p><button class="pill" onclick="engagement('project');book()">Discuss a project<i aria-hidden="true">↗</i></button></div><div><small>Recurring support · $1,000–$2,500 / month</small><h3>Grow your capacity.</h3><p>Reserve an agreed quantity of production support, with review rounds and coordination planned around your studio.</p><button class="pill" onclick="engagement('team');book()">Discuss monthly support<i aria-hidden="true">↗</i></button></div></div><p>Need a larger dedicated team? Indicative allocation: $2,000–$5,000 / month. <button class="text" onclick="estimate()">Plan team capacity<i aria-hidden="true">↗</i></button></p></section>
<section class="split"><h2>Before you book.</h2><div>${details([['Who does the work?','A coordinator manages a network of specialists. Agree on subcontractor access and confidentiality before sharing files.'],['How many revisions are included?','The brief specifies review rounds, output formats and any additional fees.'],['Can we work in our time zone?','Tell us the overlap you need. We confirm staffing and dates before committing.'],['Who owns the files?','Confirm ownership, source files and usage rights in writing before work begins.']])}</div></section>`}
function render(){
clearInterval(timer);clearTimeout(warmup);if(dlg.open)dlg.close()
const hash=location.hash.slice(1)
const parts=/^(india|global|home)(\/|$)/.test(hash)?hash.split('/'):location.pathname.split('/').filter(Boolean)
if(['work','services','process','pricing'].includes(hash)&&parts.length===1)parts.push(hash)
route=wingNames.includes(parts[0])?parts[0]:'home';globalWing=route==='global';D=globalWing?team:india
const i=sectorNames.indexOf(parts[1]);if(i>=0&&!globalWing&&i!==selected)choose(i)
document.body.className=(globalWing?'global ':'')+(paused?'paused':'')
document.documentElement.lang=isHi()?'hi':'en'
if(!document.querySelector('link[rel=canonical]')||/^(india|global|home)(\/|$)/.test(hash))document.title=(globalWing?'Trimahi Global':route==='home'?'Trimahi':'Trimahi Design & Build'+(i>=0?' | '+sectors()[i][0]:''))

const story=folio.findIndex((_,k)=>slug(k)===parts[2])
const body=route==='home'?gateway():parts[1]==='signature'?(story>=0?storyPage(story):collection()):parts[1]==='projects'&&!globalWing?registerPage():globalWing?globalHome():i>=0?category():indiaHome()
main.innerHTML=route==='home'?body:header()+body+finish()
connectStories()
if($('.courtStory'))courtProgress()
scrollTo({top:0,behavior:'instant'})
if(story>=0&&/^scene-[1-6]$/.test(hash))courtJump(+hash.at(-1)-1)
if(hash==='service-directory')document.getElementById(hash)?.scrollIntoView();if(['work','services','process','pricing'].includes(parts[1]))document.getElementById(parts[1])?.scrollIntoView({behavior:'instant'})
}
addEventListener('hashchange',render)
addEventListener('scroll',()=>{if($('.courtNav'))courtProgress();if(route!=='home')$('header')?.classList.toggle('solid',scrollY>65)},{passive:true})
function openBox(title,html){
dlg.innerHTML=`<div class="row"><small>${t('Trimahi','त्रिमाही')}</small><button aria-label="Close" class="circle" onclick="dlg.close()">×</button></div><h2 id="title" tabindex="-1">${title}</h2>${html}`
if(!dlg.open)dlg.showModal();dlg.scrollTop=0;$('#title').focus({preventScroll:true})}
function menu(){openBox(t('Explore Trimahi','त्रिमाही देखें'),[['Gateway','home'],['Trimahi Design & Build','india'],['Trimahi Global','global'],['Signature Collection',globalWing?'global/signature':'india/signature'],['Built by Trimahi','india/projects']].map(([name,url])=>`<a href="${pageLink(url)}" class="menuitem" onclick="dlg.close()">${name} ↗</a>`).join('')+
(globalWing?btn('Configure a team','estimate()','menuitem'):route==='india'?btn(estimateLabel(),'estimate()','menuitem'):'')+
btn(t('Request a call','कॉल का अनुरोध करें'),route==='home'?'pickWing()':$('.courtStory')?'courtBrief()':'book()','menuitem')+
(route==='home'?'':boardLink('menuitem'))+'<a href="/about" class="menuitem">About Trimahi ↗</a><a href="/journal/" class="menuitem">Trimahi Journal ↗</a>'+specialtyLinks('menuitem')+'<a class="menuitem" href="'+(globalWing?'/global/contact/':'/contact')+'">'+t('Contact','संपर्क')+' ↗</a>'+pause())}

function specialtyLinks(cls){
 const links=[['/vastu',t('Vastu','वास्तु')],['/home-theatre',t('Home theatre','होम थिएटर')],['/ai-studio',t('Visualisation studio','विज़ुअलाइज़ेशन स्टूडियो')],['/shop',t('Digital shop','डिजिटल स्टोर')]]
 return links.filter(([url])=>!globalWing||url!=='/home-theatre').map(([url,label])=>`<a class="${cls}" href="${url}">${label} ↗</a>`).join('')
}
function specialtyNav(){return `<nav class="specialNav" aria-label="Specialist services">${specialtyLinks('text')}</nav>`}
function pickWing(calc=false){openBox('Choose a service',btn('Trimahi Design & Build',`goTool(false,${calc})`,'menuitem')+btn('Trimahi Global',`goTool(true,${calc})`,'menuitem'))}
function goTool(g,calc){const dest=g?'global':'india';if(route!==dest){history.pushState({},'','#'+dest);render()}calc?estimate():book()}
function shared(k){
let s=''
if(k==='Calculators')return pickWing(true)

if(k==='Store')return storePage()
if(k==='Vastu')return location.assign('/vastu')

if(k==='Insights')s=details([['How to compare estimates','Compare the same built-up area, finish specifications, service scope and exclusions. Request written unit rates.'],['Preparing a render brief','Attach the latest plans, camera references, lighting direction and intended output size.'],['Remote construction','Agree a weekly reporting format and record scope changes before work proceeds.']])
if(k==='Contact')s=`<a href="${globalWing?'/global/contact/':'/contact'}" class="text">${t('Office and contact options','कार्यालय और संपर्क')} ↗</a><p><a class="text" href="mailto:trimahidigital@gmail.com">trimahidigital@gmail.com</a></p><p><small>${t('Primary · Calls and WhatsApp','मुख्य नंबर · कॉल और WhatsApp')}</small><br><a href="tel:+919102632666">+91 91026 32666</a> · <a href="https://wa.me/919102632666" rel="noopener noreferrer" target="_blank">WhatsApp ↗</a></p><p><small>${t('Secondary phone','वैकल्पिक फ़ोन')}</small><br><a href="tel:+918877684444">+91 88776 84444</a></p><p>${globalWing?'India':`GC Banerjee Road, Bhikhanpur, Bhagalpur, Bihar, India<br><a href="https://www.google.com/maps/search/?api=1&amp;query=Trimahi%20Developers%20%26%20Interiors%2C%20GC%20Banerjee%20Road%2C%20Bhikhanpur%2C%20Bhagalpur%2C%20Bihar%2C%20India" target="_blank" rel="noopener noreferrer">${t('Open in Google Maps','Google Maps पर देखें')} ↗</a>`}</p>`+cta(t('Plan a call','कॉल देखें'),route==='home'?'pickWing()':'book()')
openBox(k,s);if(k==='Vastu')direction()}
function direction(){let n=+$('#bearing').value;$('#dir').innerText=n+'° · '+['North','North East','East','South East','South','South West','West','North West'][Math.round(n/45)%8]}

function select(label,id,arr,v,change){return `<label for="${id}">${label}</label><select id="${id}" onchange="${change}">${arr.map(x=>`<option value="${x[0]}" ${x[0]==v?'selected':''}>${x[1]}</option>`).join('')}</select>`}
function number(label,key,fn='',min=1,max=1e10){return `<label for="${key}">${label}</label><input type="number" id="${key}" value="${D[key]}" min="${min}" max="${max}" step="${key==='budget'?1:'any'}" required oninput="D.${key}=this.value;${fn}">`}
const types=()=>sectors().map(([v],i)=>[i,v])
const scopes=()=>[['build',t('Construction','निर्माण')],['design',t('Design fees only','केवल डिज़ाइन शुल्क')],['inside',t('Interior execution','इंटीरियर का काम')]]
function estimate(){
if(globalWing)return builder()
let home=selected===0&&india.scope==='build'
openBox(t('Project estimate','प्रोजेक्ट का अनुमान'),select(t('Project type','प्रोजेक्ट'),'category',types(),selected,'choose(+this.value);estimate()')+
select(t('Service','सेवा'),'scope',scopes(),india.scope,'setScope(this.value);estimate()')+
(home?number(t('Built-up area per floor (sq ft)','प्रति मंज़िल क्षेत्रफल (वर्ग फुट)'),'area','calculate()',1,100000)+select(t('Floors','मंज़िलें'),'floors',[1,2,3,4].map(i=>[i,i]),india.floors,'india.floors=+this.value;calculate()')+select(t('Finish','फिनिश'),'rate',[1700,2400,3200].map((r,i)=>[r,t(['Basic','Standard','Premium'],['बेसिक','स्टैंडर्ड','प्रीमियम'])[i]+' · '+money(r)]),india.rate,'india.rate=+this.value;calculate()')+`<div id="total" class="result" aria-live="polite"></div><p class="small">${t('Illustrative built-up cost only. Land, approvals and site-specific work need separate review.','सिर्फ़ निर्माण का अनुमान। जमीन, अनुमति और साइट का खर्च अलग है।')}</p>`+cta(t('View detailed breakdown','विस्तार देखें'),'breakdown()','text'):`<div class="result">${sectors()[selected][5]}<p>${t('Request a scope review for a tailored quote.','व्यक्तिगत अनुमान के लिए काम की जानकारी दें।')}</p></div>`)+`<br>${home?estimateActions():cta(bookLabel(),'book()')}`);if(home)calculate()}
function breakdown(){if(!$('#area').reportValidity())return
let n=india.area*india.floors*india.rate
openBox(t('Illustrative breakdown','उदाहरण विवरण'),`<p>${t('Sample allocations only. A measured BOQ requires drawings and site review.','नमूना मात्र। वास्तविक मात्रा के लिए ड्रॉइंग और साइट समीक्षा ज़रूरी है।')}</p>`+t(['Structure','Finishes','Services','Other allowances'],['ढाँचा','फिनिश','सेवाएँ','अन्य']).map((s,i)=>`<div class="row"><p>${s}</p>${money(n*[.5,.25,.15,.1][i])}</div>`).join('')+`<div class="result">${money(n)}</div>`+cta(t('Edit estimate','बदलें'),'estimate()','text')+'<br>'+cta(t('Use estimate as my budget','अनुमान को बजट मानें'),'carryCost(true)'))}
function skillChecks(){return skills.map((s,i)=>`<label class="choice"><input type="checkbox" value="${i}" ${team.skills.includes(i)?'checked':''} onchange="team.skills=[...dlg.querySelectorAll('input:checked')].map(x=>+x.value);if($('#roi'))roi()">${s}</label>`).join('')}
function builder(){openBox('Plan dedicated team capacity',skillChecks()+select('Illustrative monthly allocation','plan',[2000,2500,3000,4000,5000].map(n=>[n,usd(n)]),team.plan,'team.plan=this.value;roi()')+number('Equivalent local monthly cost (USD)','local','roi()',0)+number('Your monthly coordination cost (USD)','coord','roi()',0)+select('Preferred daily overlap','overlap',[1,2,3,4].map(i=>[i,i+' hours']),team.overlap,'team.overlap=+this.value;roi()')+`<div class="result" id="roi" aria-live="polite"></div><p class="small">Only the allocation goes into the brief. Comparison costs stay in this tab. Scope, output volume and staffing require review. This comparison is not a quote.</p>`+cta('Use allocation as monthly budget',`if(validTeam()){engagement('team');team.budget=team.plan;book()}`)+`<br>`+cta('One-off project',`if(validTeam()){engagement('pilot');book()}`,'text'));roi()}
function validTeam(){if(!team.skills.length){$('#roi').innerText='Select at least one skill.';return false}return $('#local').reportValidity()&&$('#coord').reportValidity()}
