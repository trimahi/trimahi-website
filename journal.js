'use strict'
const search=document.querySelector('input'),topics=[...document.querySelectorAll('.topics button')],cards=[...document.querySelectorAll('.card')]
let current=-1
function filterJournal(){
 const q=search.value.trim().toLowerCase()
 let count=0
 for(const card of cards){
  card.hidden=(current>=0&&+card.dataset.topic!==current)||!card.textContent.toLowerCase().includes(q)
  if(!card.hidden)count++
 }
 topics.forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.id===current)))
 document.querySelector('#count').textContent=count?count+(count===1?' article':' articles'):'No matches. Clear the search or choose another topic.'
}
topics.forEach(b=>b.onclick=()=>{current=+b.dataset.id;filterJournal()})
search.oninput=filterJournal
filterJournal()
