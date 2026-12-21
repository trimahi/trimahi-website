'use strict'
function registerEntries(){
 const b=t('Bhagalpur','भागलपुर'),k=t('Kolkata','कोलकाता')
 return [
 ['Pradeep Plaza',b,3000,'3BHK','01.2024 — 02.2025',t('The team planned the rooms, coordinated ceiling and lighting layouts, and fitted a modular kitchen, wardrobes and custom furniture.','कमरों की योजना से लेकर छत, रोशनी, मॉड्यूलर किचन, अलमारियाँ और फर्नीचर तक का काम।')],
 ['Pradeep Plaza',b,2400,'4BHK','04.2023 — 08.2024',t('A second home in the same tower called for a different interior layout within the building’s existing structure.','इसी टावर के दूसरे घर में मौजूदा ढाँचे के भीतर अलग इंटीरियर योजना बनाई गई।')],
 ['Sharda Rajbir Tower',b,1600,'3BHK','01.2025 — 04.2025',t('A fixed handover date shaped the sequence of layout planning, custom woodwork and lighting installation.','तय तारीख के अनुसार नक्शे, लकड़ी और रोशनी का काम क्रम से किया गया।')],
 ['Sharda Rajbir Tower',b,1600,'3BHK','02.2025 — 08.2025',t('A separate apartment of the same size progressed from design sign-off to interior execution and final styling over six months.','उसी क्षेत्रफल के एक अन्य फ्लैट में डिज़ाइन की मंज़ूरी से लेकर अंतिम सजावट तक छह महीने लगे।')],
 ['Happy Nook',k,1500,'3BHK','09.2022 — 04.2023',t('In Ruby, Kolkata, the team completed the full interior fit-out of this three-bedroom apartment.','कोलकाता के रूबी इलाके में इस तीन बेडरूम वाले फ्लैट का पूरा इंटीरियर तैयार किया गया।')],
 ['Sunrise',k,3200,t('Interiors','इंटीरियर'),'10.2021 — 09.2022',t('The team took this Newtown apartment from interior design through installation and handover.','न्यूटाउन के इस फ्लैट में डिज़ाइन से लेकर इंटीरियर लगाने और घर सौंपने तक का काम किया गया।')],
 ]
}
function registerRows(city=0){
 const list=registerEntries()
 return list.map(([name,place,area,scope,dates,copy],i)=>{
  if(city===1&&place!==list[0][1]||city===2&&place!==list[4][1])return ''
  return `<details class="entry"><summary><small>0${i+1}</small><span>${name}<small>${place}　 /　 ${scope}</small></span><span>${area.toLocaleString('en-IN')} ${t('sq ft','वर्ग फुट')}<small>${t('Completed','पूर्ण')}</small></span></summary>
  <div><small>${dates}</small><p>${copy}</p>${cta(t('Plan my interiors','इंटीरियर पर बात करें'),`choose(4);book()`,'text')}</div></details>`
 }).join('')
}
function filterRegister(city){
 document.querySelectorAll('.places button').forEach((button,i)=>button.setAttribute('aria-pressed',String(city===i)))
 $('#entries').innerHTML=registerRows(city)
}
function nationalWork(){
 return `<h2 class="nationalArea">${t('Over 1 lakh sq ft delivered across India.','देशभर में 1 लाख वर्ग फुट से अधिक काम पूरा किया।')}</h2>
 <p>${t('Our projects span Mumbai, Pune, Bengaluru, Bhubaneswar, Kolkata, Ranchi, Patna, Varanasi, Bhagalpur and other cities across India.','हमने मुंबई, पुणे, बेंगलुरु, भुवनेश्वर, कोलकाता, रांची, पटना, वाराणसी, भागलपुर और देश के कई अन्य शहरों में प्रोजेक्ट पूरे किए हैं।')}</p>`
}
function projectIntro(){
 return `<section class="dark registerIntro">${eye(t('Built by Trimahi　 /　 Pan-India','त्रिमाही के प्रोजेक्ट　 /　 भारत भर में'))}${nationalWork()}
 ${link(t('Explore selected projects ↗','चुनिंदा प्रोजेक्ट देखें ↗'),'india/projects','text')}</section>`
}
function registerPage(){
 return `<section class="dark registerHead">${eye(t('Construction & interiors　 /　 India','निर्माण और इंटीरियर　 /　 भारत'))}<h1>${t('Built by Trimahi','त्रिमाही के प्रोजेक्ट')}</h1>
 ${nationalWork()}</section>
 <section class="register">${eye(t('Selected work　 /　 2026 portfolio','चुनिंदा काम　 /　 पोर्टफोलियो 2026'))}
 <h2>${t('Featured home interiors','चुनिंदा घरों के इंटीरियर')}</h2>
 <p>${t('Explore six homes from our wider portfolio. Select a home to see its scope and timeline.','हमारे काम की एक झलक इन छह घरों में देखें। काम और समय का विवरण देखने के लिए घर चुनें।')}</p>
 <div class="places" role="group" aria-label="${t('Filter featured homes by city','शहर के अनुसार चुनिंदा घर देखें')}">${t(['All featured homes','Bhagalpur','Kolkata'],['सभी चुनिंदा घर','भागलपुर','कोलकाता']).map((city,i)=>`<button aria-pressed="${!i}" onclick="filterRegister(${i})">${city}</button>`).join('')}</div>
 <div id="entries" aria-live="polite">${registerRows()}</div><p class="small">${t('Featured homes from the Trimahi Infra 2026 project register.','चुनिंदा घरों का स्रोत · त्रिमाही इन्फ्रा की 2026 की प्रोजेक्ट सूची।')}</p></section>`
}
