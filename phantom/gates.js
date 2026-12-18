(()=>{
 const dialogs=Array.from(document.querySelectorAll('dialog'))
 let returnHash=''
 function sync(){
  const target=dialogs.find(d=>'#'+d.id===location.hash)
  for(const d of dialogs)if(d.open&&d!==target)d.close()
  if(target&&!target.open){
   const source=document.querySelector('.portal[href="#'+target.id+'"] img')
   if(source&&!target.querySelector('img')){
    const image=source.cloneNode()
    image.loading='eager';image.sizes='(max-width:560px) 94vw, 540px'
    target.prepend(image)
   }
   target.showModal()
  }
 }
 for(const a of document.querySelectorAll('[data-gate]')){
  a.setAttribute('aria-haspopup','dialog')
  a.setAttribute('aria-controls',a.hash.slice(1))
  a.addEventListener('click',e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
   e.preventDefault()
   if(!document.querySelector('dialog[open]'))returnHash=location.hash
   history[document.querySelector('dialog[open]')?'replaceState':'pushState'](null,'',a.hash)
   sync()
  })
 }
 for(const d of dialogs){
  d.addEventListener('close',()=>{
   if(location.hash==='#'+d.id)history.replaceState(null,'',location.pathname+location.search+returnHash)
  })
  d.addEventListener('click',e=>{if(e.target===d)d.close()})
 }
 window.addEventListener('hashchange',sync)
 sync()
})()
