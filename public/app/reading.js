// Keep the whole entry in view where the window allows. Adjust white
// space first. Compact screens retain a scrollable reading column.
export function placeColumn(column){
  const short=matchMedia('(max-width: 799px), (max-height: 640px)')
  function markEdges(){
    const left=column.scrollHeight-column.clientHeight-column.scrollTop
    column.classList.toggle('more-above',column.scrollTop>3)
    column.classList.toggle('more-below',left>3)
  }
  function fit(){
    if(!column.firstElementChild)return
    if(!column.querySelector('iframe')){
      delete column.dataset.spacing
      if(!short.matches){
        if(column.scrollHeight>column.clientHeight+1)column.dataset.spacing='close'
        if(column.scrollHeight>column.clientHeight+1)column.dataset.spacing='tight'
      }
    }
    markEdges()
  }
  column.addEventListener('scroll',markEdges,{passive:true})
  // The fit changes padding inside this column. Watching that content
  // box would ask WebKit to run the same fit again during resize.
  new ResizeObserver(fit).observe(column,{box:'border-box'})
  document.fonts.ready.then(fit)
  document.fonts.addEventListener('loadingdone',fit)
  return fit
}
