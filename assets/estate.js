const viewer=document.querySelector('#viewer')
const docNames={corel:'Operating Systems — Corel Linux',resume:'Christy John · Résumé',analytics:'Data Analytics',web:'Web Development',flutter:'Android using Flutter',infotact:'Python Development Internship',ibm:'Generative AI for Software Developers'}
function showDoc(id){
 document.querySelector('#docTitle').textContent=docNames[id]
 const save=document.querySelector('#save')
 save.href='documents/'+id+'.pdf';save.download='Christy_John_'+id+'.pdf'
 const sheets=document.querySelector('#sheets')
 sheets.replaceChildren()
 for(let i=0;i<(['corel','resume'].includes(id)?2:1);i++){
 const im=new Image();im.alt=docNames[id]+' · page '+(i+1)
 im.src='previews/'+id+'-page'+i+'.jpg';sheets.append(im)}
 viewer.showModal();sheets.scrollTop=0
}
document.querySelector('#dismiss').onclick=()=>viewer.close()
viewer.onclick=e=>{if(e.target===viewer)viewer.close()}
document.querySelector('#openCorelPdf').dataset.doc='corel'
document.querySelectorAll('.cert-card').forEach((card,i)=>{
 const id=['analytics','web','flutter','infotact','ibm'][i]
 const b=document.createElement('button');b.className='proof';b.dataset.doc=id
 b.innerHTML='<img loading="lazy" width="430" height="265" alt="" src="previews/'+id+'-thumb0.jpg"><span>View certificate ↗</span>'
 b.setAttribute('aria-label','View certificate · '+docNames[id]);card.prepend(b)
})
document.addEventListener('click',e=>{const b=e.target.closest('[data-doc]');if(b)showDoc(b.dataset.doc)})
const orgs=['https://www.tzahu.com/','https://tedoraacademy.com/','https://infotact.in/','https://lead.ac.in/','https://www.uoc.ac.in/']
function external(url,title,cls=''){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=title+' ↗';a.className=cls;return a}
document.querySelectorAll('.tl-org').forEach((e,i)=>e.replaceChildren(external(orgs[i],e.textContent)))
document.querySelectorAll('.tl-proj-link').forEach(e=>{e.tabIndex=0;e.setAttribute('role','button');e.onkeydown=ev=>{if(ev.key==='Enter')e.click()}})
document.querySelectorAll('.project-card').forEach(card=>{
 const url=window.projectDemos[card.dataset.id];if(url&&/^(https:\/\/|\.\/)/.test(url))card.querySelector('.project-actions').append(external(url,'Live demo','btn btn-grad btn-sm'))
})
cmdkInput.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();cmdkList.querySelector('.cmdk-item')?.click()}})
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCmdk();mobileMenu.classList.remove('open');hamburger.classList.remove('open')}})
hamburger.addEventListener('click',()=>hamburger.setAttribute('aria-expanded',mobileMenu.classList.contains('open')))
mobileMenu.addEventListener('click',()=>hamburger.setAttribute('aria-expanded','false'))
document.querySelector('.logo').addEventListener('click',()=>{if(mobileMenu.classList.contains('open'))hamburger.click()})

document.querySelectorAll('.journey-rail svg').forEach(e=>e.setAttribute('aria-hidden','true'))
document.addEventListener('keydown',e=>{
 if(e.key!=='Tab')return
 const root=document.querySelector('.cmdk-overlay.open')||document.querySelector('.modal-overlay.open')
 if(!root)return
 const items=root.querySelectorAll('button,input,a[href]')
 if(!items.length)return
 const first=items[0],last=items[items.length-1]
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
})
