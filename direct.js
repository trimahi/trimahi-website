'use strict'
let draft={}
function book(){
 draft={}
 wizard()
}
function wizard(){
 if(route==='home')return pickWing()
 const global=route==='global'
 const kind=global?(team.model==='pilot'?'a paid pilot':team.model==='project'?'a project acceleration package':'a monthly partnership'):'a '+['home','healthcare','hospitality','commercial','residential interiors','design'][selected]+' project'
 const service=global?team.skills.map(i=>skills[i]).join(', '):scopes().find(([k])=>k===india.scope)?.[1]
 const wing=global?'Trimahi Global':'Trimahi Design & Build'
 const duration=global?(team.model==='pilot'?15:30):india.scope==='build'?45:30
 const hours=global?'Monday–Friday, 6 PM–11 PM IST':t('Monday–Saturday, 10 AM–7 PM IST','सोमवार–शनिवार, सुबह 10 से शाम 7 बजे तक')
 const ref=draft.references?.map(([n,i])=>folio[n][0]+' · '+(i+1)).slice(0,6).join(', ')||($('.courtStory')?folio[currentProject][0]:'')
 const budget=D.budget?(global?usd(D.budget):money(D.budget)):''
 const message=[t('Hello '+wing+', I’d like to discuss '+kind+'.','नमस्ते, मैं अपने प्रोजेक्ट के बारे में बात करना चाहता हूँ।'),service,ref&&'Inspiration: '+ref,budget&&'Approximate budget: '+budget,t('Could we arrange a call?','कृपया कॉल के लिए समय बताएं।')].filter(Boolean).join('\n')
 const wa='https://wa.me/919102632666?text='+encodeURIComponent(message)
 const mail='mailto:trimahidigital@gmail.com?subject='+encodeURIComponent(wing+' | Consultation request')+'&body='+encodeURIComponent(message)
 const whatsapp='<a class="pill" target="_blank" rel="noopener noreferrer" href="'+wa+'">'+t('Message on WhatsApp','WhatsApp पर संपर्क करें')+' ↗</a>'
 const email='<a class="pill" href="'+mail+'">'+(global?'Email your brief':t('Send an email','ईमेल करें'))+' ↗</a>'
 openBox(global?'Discuss your brief':t('Request a call','कॉल का अनुरोध करें'),
 '<small>'+wing+' · '+duration+' '+t('min','मिनट')+'</small><p>'+esc(service||wing)+'</p>'+
 (ref?'<p>'+esc(ref)+'</p>':'')+
 '<p>'+(global?'Include your scope, required file formats, time zone and deadline.':t('Include your city and a convenient time. We build in Bihar, Jharkhand, West Bengal and Uttar Pradesh. Design services are available across India.','अपना शहर और सुविधाजनक समय बताएं। निर्माण बिहार, झारखंड, पश्चिम बंगाल और उत्तर प्रदेश में उपलब्ध है। डिज़ाइन सेवाएँ पूरे भारत में उपलब्ध हैं।'))+'</p>'+
 '<div class="flex">'+(global?email+whatsapp:whatsapp+email)+'</div><p><a class="text" href="tel:+919102632666">'+t('Call','कॉल करें')+' +91 91026 32666</a></p><p>'+hours+'</p><p>'+t('Send the draft in your app. Our team will confirm a time with you.','अपने ऐप से संदेश भेजें। हमारी टीम समय की पुष्टि करेगी।')+'</p><a class="text" href="'+(global?'/global/contact/':'/contact')+'">'+t('All contact details','संपर्क विवरण')+' ↗</a>')
}
function guide(){book()}
function storePage(){location.assign('/shop')}
render()
function journalEntry(){
 if(!location.hash.startsWith('#journal-')||route==='home')return
 const [choice,query]=location.hash.slice(9).split('?')
 history.replaceState(null,'',location.pathname+location.search)
 if(choice==='estimate')return estimate()
 if(globalWing&&['team','pilot','project'].includes(choice)){
  engagement(choice)
  const skill=new URLSearchParams(query).get('skill')
  if(skill&&/^[0-5]$/.test(skill))team.skills=[+skill]
 }else if(!globalWing&&['build','inside','design'].includes(choice))choose({build:0,inside:4,design:5}[choice])
 else return
 book()
}
journalEntry()
