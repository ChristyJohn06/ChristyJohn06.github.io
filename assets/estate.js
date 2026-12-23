const viewer=document.querySelector('#viewer')
const sheets=document.querySelector('#sheets')
const zoom=document.querySelector('#zoom')
const library={
  corel:{name:'Corel Linux · Operating Systems',pages:2},
  resume:{name:'Christy John · Résumé',pages:2},
  publication:{name:'InvestGuru · Publication Certificate',file:'investguru-publication.pdf'},

}
DATA.certifications.concat(DATA.supporting).forEach(c=>library[c.id]=c)
let returnFocus
function showDoc(id){
  const doc=library[id]
  if(!doc)return
  returnFocus=document.querySelector('.cmdk-overlay.open')?
    document.querySelector(innerWidth<760?'#cmdkBtnMobile':'#cmdkBtnDesktop'):document.activeElement
  const save=document.querySelector('#save')
  document.querySelector('#docTitle').textContent=doc.name
  save.textContent=id==='internship'?'Download redacted copy':'Download Original'
  save.href='documents/'+(doc.file||id+'.pdf')
  save.download=doc.download||'Christy_John_'+(doc.file||id+'.pdf').replaceAll('-','_')
  document.querySelector('#original').href=save.href
  sheets.replaceChildren()
  sheets.classList.remove('large')
  zoom.textContent='Zoom in'
  zoom.onclick=()=>{zoom.textContent=sheets.classList.toggle('large')?'Fit page':'Zoom in'}
  for(let i=0;i<(doc.pages||1);i++){
    const status=document.createElement('p')
    status.setAttribute('role','status')
    status.textContent='Loading page '+(i+1)+'…'
    const im=new Image()
    im.alt=doc.name+' · page '+(i+1)
    im.onload=()=>status.remove()
    im.onerror=()=>{
      im.remove()
      status.textContent='Preview unavailable. Use Open in New Tab or Download Original.'
    }
    sheets.append(status,im)
    im.src=/\.(png|jpe?g|webp)$/i.test(save.href)?save.href:doc.pages?'previews/'+(id==='internship'?'infotact':id)+'-page'+i+'.jpg':
      'previews/'+id+(id==='cyber-first-responder'?'-page0':'-full')+'.webp'
  }
  viewer.showModal()
  sheets.scrollTo(0,0)
}
const expand=document.querySelector('#expandPreview')
expand.hidden=!document.fullscreenEnabled
expand.onclick=async()=>{
  try{
    if(document.fullscreenElement)await document.exitFullscreen()
    else await document.querySelector('#previewFrame').requestFullscreen()
  }catch{expand.hidden=true}
}
document.addEventListener('fullscreenchange',()=>{
  expand.textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen'
})
viewer.onclose=()=>{
  if(document.fullscreenElement)document.exitFullscreen()
  sheets.replaceChildren()
  returnFocus?.focus({preventScroll:true})
}
document.querySelector('#dismiss').onclick=()=>viewer.close()
viewer.onclick=e=>{
  const r=viewer.getBoundingClientRect()
  if(e.target===viewer&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))viewer.close()
}
document.querySelector('#openCorelPdf').dataset.doc='corel'
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-doc]')
  if(b){b.focus({preventScroll:true});showDoc(b.dataset.doc)}
})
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
 if(viewer.open||e.key!=='Tab')return
 const root=document.querySelector('.cmdk-overlay.open')||document.querySelector('.modal-overlay.open')
 if(!root)return
 const items=root.querySelectorAll('button,input,a[href]')
 if(!items.length)return
 const first=items[0],last=items[items.length-1]
 if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
 if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
})
