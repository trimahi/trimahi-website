'use strict'
// Concept diagrams, in 400 x 360 drawing coordinates. Each hotspot opens one scene.
function projectSketch(n){
 const rect=(x,y,w,h,fill='none',r=0)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`
 const ring=(x,y,r,c='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`
 const line=d=>`<path d="${d}"/>`
 const row=(count,fn)=>Array.from({length:count},(_,j)=>fn(j)).join('')
 const wood='#c89e713d',leaf='#79936640',glass='#81abb743'
 const tree=(x,y)=>ring(x,y,32,leaf)+ring(x-10,y+8,18,leaf)+ring(x+9,y-9,17,leaf)
 const seat=(x,y,w)=>rect(x,y,w,33,wood,5)+rect(x+5,y+4,w-10,6)
 const bed=(x,y)=>rect(x,y,116,102,wood,3)+rect(x+9,y+5,43,19,'none',4)+rect(x+64,y+5,43,19,'none',4)+rect(x,y+68,116,22)
 const glassWall=(x,y,w)=>rect(x,y,w,6,glass)+row(5,j=>rect(x+w*j/5,y,2,6))
 const outline=rect(18,22,364,290)
 const stairs=row(11,j=>rect(132,82+15*j,126,15,wood))
 const charts=[null,
 [outline+rect(34,44,205,127)+rect(254,44,108,127,wood)+row(11,j=>rect(255+j*10,45,2,124))+seat(48,205,100)+seat(173,205,62)+tree(328,244)+line('M20 265H240V171M18 332H382M18 343H382'),[[73,284],[85,212],[147,146],[211,146],[311,92],[237,329]]],
 [outline+glassWall(94,44,212)+seat(88,65,225)+row(10,j=>rect(32,52+j*23,37,23,wood)+rect(333,52+j*23,35,23,wood))+rect(105,231,161,50,wood)+ring(193,209,20)+ring(107,240,13),[[115,44],[286,94],[163,99],[231,99],[189,258],[95,199]]],
 [outline+rect(65,38,270,173,leaf,76)+rect(95,69,210,148,'#f3eadc',64)+ring(200,153,66,wood)+ring(200,153,18)+rect(42,262,316,35,wood)+rect(64,269,48,20,glass),[[55,126],[129,64],[165,149],[232,149],[289,49],[244,277]]],
 [outline+rect(37,43,189,182,leaf)+tree(108,105)+seat(74,170,120)+rect(245,40,119,115)+rect(261,100,85,30,wood)+rect(246,204,115,39,wood)+line('M18 279H172M230 279H380M173 312V334H230V312'),[[67,67],[294,222],[97,178],[178,178],[306,70],[200,318]]],
 [outline+rect(36,43,111,123)+seat(46,62,91)+glassWall(36,38,111)+rect(168,56,196,98,wood)+row(6,j=>rect(170+32*j,56,5,98))+rect(155,193,100,31)+rect(90,269,224,47,glass)+line('M18 338H382'),[[87,301],[206,211],[218,112],[304,112],[88,92],[290,298]]],
 [line('M29 285V37H243Q354 37 354 148V285ZM52 267V61H235Q331 61 331 152V267Z')+line('M15 305H378V144Q378 15 245 15H29M50 196H332M152 61V196')+seat(77,218,109)+ring(267,145,27,wood)+row(12,j=>line(`M${68+j*14} 37v24`)),[[321,62],[102,279],[201,237],[276,237],[235,116],[345,310]]],
 [outline+rect(35,42,106,110,wood)+ring(88,89,23)+rect(172,46,187,25)+rect(167,198,128,57,wood)+glassWall(112,277,252)+rect(52,264,55,22)+line('M18 335H382M111 286V235A51 51 0 0 0 60 286'),[[321,286],[72,268],[191,221],[264,221],[88,76],[199,334]]],
 [rect(70,54,259,252)+rect(70,54,259,89,wood)+row(10,j=>line(`M70 ${59+j*8}h259`))+bed(88,170)+rect(232,163,80,125,glass,10)+tree(33,156)+tree(360,198)+line('M161 306L103 350M217 306L168 350'),[[132,323],[146,215],[158,98],[237,98],[270,217],[298,306]]],
 [outline+rect(116,67,170,118,glass)+row(6,j=>ring(100+j*39,49,4)+ring(100+j*39,202,4))+seat(66,233,117)+rect(250,226,104,36,wood)+line('M68 22V312M319 22V184M18 338H382'),[[162,310],[295,243],[162,131],[234,131],[49,145],[346,99]]],
 [outline+bed(142,71)+rect(88,70,38,39,wood)+rect(274,70,38,39,wood)+rect(69,240,256,49,wood)+line('M69 280H325M196 241V289')+glassWall(61,31,269)+seat(286,163,82),[[193,140],[106,91],[142,262],[262,262],[328,182],[264,64]]],
 [outline+rect(42,236,126,49,wood)+rect(48,66,90,101,wood,12)+row(3,j=>ring(38,86+30*j,9)+ring(148,86+30*j,9))+seat(201,192,144)+ring(273,145,30,wood)+ring(238,86,19)+ring(311,86,19)+glassWall(193,35,162),[[94,258],[92,118],[232,84],[310,84],[275,145],[267,32]]],
 [outline+stairs+rect(131,43,128,39,glass)+line('M194 252V98l-8 14m8-14 8 14M80 44v233h240V44')+row(9,j=>line(`M${86+j*27} 44l-23 48`)),[[192,297],[145,235],[128,141],[259,141],[196,49],[275,257]]],
 [outline+row(19,j=>rect(38+j*17,248,11,22,wood))+rect(31,190,342,48)+seat(65,57,185)+ring(159,139,32,wood)+rect(277,40,86,113,leaf)+line('M27 327H374M27 342H374'),[[72,281],[194,255],[119,147],[205,147],[319,91],[299,327]]]
 ]
 const [geometry,points]=charts[n]
 return `<section class="courtPlan alt" id="ch6" tabindex="-1"><div>${eye(t('Concept diagram　 /　 Not to scale','सांकेतिक चित्र　 /　 पैमाने पर नहीं'))}
 <h2>${globalWing?'Shot index':t('Return to a moment.','फिर से देखें।')}</h2>
 <p>${t('Choose a number to revisit a scene. The sketch shows how the views relate.','दृश्य दोबारा देखने के लिए चित्र में नंबर चुनें।')}</p>
 <div class="planList">${courtRooms().map((r,i)=>btn('0'+(i+1)+'　'+r,`courtJump(${i})`)).join('')}</div></div>
 <div class="drawing"><svg viewBox="0 0 400 360" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.35">${geometry}</svg>
 ${points.map(([x,y],i)=>`<button style="left:${x/4}%;top:${y/3.6}%" aria-label="${courtRooms()[i]}" onclick="courtJump(${i})">0${i+1}</button>`).join('')}</div></section>`
}
