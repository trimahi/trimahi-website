'use strict'
// Each pair describes one concept from a resident's and a studio's perspective.
const folio=[
 ['The Courtyard House','entry','The first view is a tree.','A stone seat waits beside the door. Sit down to slip off your sandals and the frangipani fills the opening ahead. From the street, the tree was invisible.','One tree, three cameras','Keep the tree in sight from the entrance, the kitchen and the living room. Check the scale of the doors against the canopy before agreeing the three camera positions.'],
 ['The Long Veranda','4nw','Home before the rain.','A school bag hits the ground before the car door closes. The upper floor reaches over the driveway so the children can unpack, shake out an umbrella and run inside under cover.','The depth of an overhang','Compare the upper slab edge with the elevation. A low street camera shows the shade under the canopy while keeping the front door visible.'],
 ['The Window Library','3nw','A chapter before breakfast.','There is room for two readers on the window seat. The lowest shelf belongs to the youngest, who can reach a picture book without asking anyone to lift her.','A joinery elevation','Draw the seat, shelf divisions and opening sash on one elevation. Flag the point where a raised cushion could catch the window.'],
 ['The Green Alcove','3ne','An extra place at dinner.','On weekdays the curved bench is a quiet spot for two. When cousins come over, everyone slides along a little. The table has one central leg, leaving space for feet.','The curve of a bench','Plot the radius of the upholstered seat against the table edge. In section, check knee space at the pedestal and mark where the tile meets the cushion.'],
 ['The Garden Clinic','3sw','A quieter wait.','Someone waiting for their turn can sit beside the tree and still see the doorway. Benches line the walls so the centre of the court stays open.','Testing a waiting court','Explore a courtyard brief with two seating arrangements. Compare the reception sightline in each and mark circulation for review with the clinical team.'],
 ['The Daylight Centre',1,'A landmark for the return visit.','For a family making repeat visits, the hardest moment can be finding the right door. A single entrance canopy gives them a meeting place they can describe over the phone.','A legible arrival','Build a concept view from the drop-off. Test whether a visitor can identify the entry at street level before adding signs or surface detail.'],
 ['The Corner House',3,'When the street turns.','A pedestrian sees the display twice, first along the pavement and then around the bend. Curved fins carry the rhythm of the upper floors across both faces.','A continuous façade','Model one fin and array it along the curve. Compare the spacing at the tangent with the straight run, then check shadow gaps in a close view.'],
 ['Indigo Corner','4ne','The last light on the street.','At closing time, the shop window is still awake. A warm pool of light lands on the stone display while the dark blue wall recedes into the evening.','A dusk exposure','Hold the camera at pavement height. Balance the bright brass frame with the dark return wall, then inspect glass reflections before the final grade.'],
 ['Monsoon Lodge','3se','A room for the rain.','The chairs sit just inside the roof line. During a shower, the edge of the roof draws a curtain of water between the guest and the trees.','From bed to balcony','Begin beside the bed, pass the curtain and pause under the eaves. Time the change in exposure so the trees stay visible as the camera moves outside.'],
 ['The Arrival Court',2,'The first five minutes.','One guest checks in while another takes a seat with the bags. Both can see the entrance, so nobody needs to stand in the driveway waiting for the next car.','The arrival sequence','Storyboard three beats from the drive to the threshold and on to reception. Test the walking pace with a rough camera path before detailing the lobby.'],
 ['The Linen Room','4sw','A gentler start.','One person wakes before the other. The wardrobe doors slide along the wall, leaving a clear path past the bed to the window bench.','Morning light on linen','Preserve the weave of the sheets and the grain of the wardrobe in the brightest part of the frame. Review a fabric crop alongside the full room.'],
 ['The Sunday Room',4,'After the plates are cleared.','The last part of Sunday lunch happens away from the table. Seats turn toward one another and a low surface keeps a second round of tea within reach.','A seated eye line','Use a second camera at seated height. Check that the table feels within reach and that upholstery textures still read in the shadow areas.'],
 ['The Lightwell','4se','A clock on the stair.','By lunch, the shadow of the roof bars reaches the stair landing. By evening it has climbed the brick wall. The changing pattern gives a narrow house a sense of time.','A stair in section','Build the stair, roof opening and landing in one model. A cut through the lightwell reveals the relationship between the flight and the skylight.'],
 ['The Screen House',0,'A room behind the screen.','The family wants the windows open to the street without putting the sofa on display. A perforated screen lets someone inside see the changing light across the wall.','The pattern at street scale','Compare two screen densities with a fixed camera. Inspect the fine pattern at delivery size for shimmer and check the depth of the openings in shadow.']
]
const indiaPairs=[[0,1],[2,3],[4,5],[6,7],[8,9],[10,11],[12,13]]
const studioPairs=[[0,1],[10,11],[6,12],[8,9],[2,3],[7,13],[4,5]]
const groups=()=>globalWing?['Exterior visualisation','Interior rendering','3D modelling','Walkthroughs','CAD drafting','Post-production','Design Studies']:t(['Homes','Apartments','Healthcare','Commercial','Hotels','Interiors','Architecture'],['घर','अपार्टमेंट','अस्पताल','व्यावसायिक','होटल','इंटीरियर','वास्तुकला'])
const pairs=()=>globalWing?studioPairs:indiaPairs
const slug=i=>folio[i][0].toLowerCase().replaceAll(' ','-')
const storyURL=i=>'/'+route+'/signature/'+slug(i)+'/'
function portfolioImage(id){
 if(typeof id==='number')return art(id)
 if(['entry','kitchen','evening'].includes(id))return `<img class="fullScene" loading="lazy" decoding="async" srcset="/signature${['entry','kitchen','evening'].indexOf(id)}-960.webp 960w, /signature${['entry','kitchen','evening'].indexOf(id)}.webp 1672w" sizes="100vw" src="/signature${['entry','kitchen','evening'].indexOf(id)}.webp" alt="${{entry:'A teak entrance frames the courtyard tree',kitchen:'A granite island beside the opening to the courtyard',evening:'Living room facing the courtyard at dusk'}[id]}">`
 return `<div class="art"><b class="quad q${id[0]} ${id.slice(1)}"></b></div>`
}
function storyCards(i){
 return pairs()[i].map(n=>`<a class="storyCard" href="${storyURL(n)}"><div>${n?projectTile(n,0):portfolioImage(folio[n][1])}</div><small>${String(n+1).padStart(2,"0")}　/　${concept()}</small><h3>${folio[n][0]} ↗</h3><p>${n?journeys[n].scenes[0][globalWing?4:isHi()?6:2]:folio[n][globalWing?4:2]}</p></a>`).join('')
}
function collection(){
 const activeGroup=/^#group-[0-6]$/.test(location.hash)?Number(location.hash.at(-1)):0
 return `<section class="dark collection"><div>${eye('Trimahi　 /　 '+concept())}<h1>Signature Collection</h1>
 <p>${globalWing?'Explore a production brief through the decisions behind each view. These studies illustrate a proposed workflow.':t('Step inside a design, one space at a time. Each story imagines a day in a place we could create.','हर जगह की अपनी कहानी। इन कल्पित डिज़ाइनों में एक दिन बिताकर देखिए।')}</p>
 ${globalWing?'':`<a class="text" href="/india/projects/">Built by Trimahi ↗</a>`}</div>
 <nav class="places">${groups().map((g,i)=>`<button aria-pressed="${i===activeGroup}" onclick="collectionGroup(${i})">${g}</button>`).join('')}</nav>${boardLink()}
 <div class="storyCards" aria-live="polite">${storyCards(activeGroup)}</div></section>`
}
function collectionGroup(i){
 if(location.pathname.endsWith('/signature/'))history.replaceState({},'','#group-'+i)
 document.querySelectorAll('.collection .places button').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
 $('.storyCards').innerHTML=storyCards(i)
}
function collectionLead(){
 return `<a class="collectionLead" href="/${route}/signature/">${portfolioImage('entry')}<div>${eye(concept()+'　/　01 — 14')}<h2>Signature Collection</h2><span class="text">${globalWing?'Read the studio stories':t('Explore the stories','कहानियाँ पढ़ें')} ↗</span></div></a>`
}
function startStoryBrief(n){
 const group=pairs().findIndex(p=>p.includes(n))
 if(globalWing){team.skills=[[2,2,1,3,0,4,5][group]];engagement('pilot')}
 else choose([0,4,1,3,2,4,5][group])
 book()
 draft.notes=folio[n][0]+' · '+groups()[group]
}
function storyPage(n){return courtyard(n)}
