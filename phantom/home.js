// Keep the existing player and its storage and audio coordination intact.
document.addEventListener('DOMContentLoaded',()=>{
 const slot=document.querySelector('#radio-slot')
 const widget=document.querySelector('#neko-mini-player-widget')
 const audio=window._globalNekoMusicAudio
 if(!widget||!audio)return
 slot.append(widget)
 const button=widget.querySelector('button')
 const update=()=>{
  button.setAttribute('aria-label',audio.paused?'Play Neko FM':'Pause Neko FM')
  widget.classList.toggle('playing',!audio.paused)
 }
 audio.addEventListener('ended',()=>{
  if(localStorage.getItem('neko_radio_playing')==='true')button.click()
  update()
 })
 audio.addEventListener('playing',update)
 audio.addEventListener('pause',update)
 update()
})
