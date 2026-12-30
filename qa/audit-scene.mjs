// Watch the visible player at normal speed. Neither the app nor the audit
// requests stream URLs or saves the media. An HTML load event is not enough.
export async function inPlayer(page,player,f,start,end){
  const began=Date.now()
  let playClicks=0,playing,latest={},samples=0,completed=false
  const elapsed=()=>Date.now()-began
  do {
    const remaining=(end-(playing?.time||start))
    await page.waitForTimeout(remaining<3?128:playing?705:420)
    latest=await f.locator('body').evaluate(el=>{
      const v=el.querySelector('video')
      return {
        name:document.title,time:v?.currentTime,ready:v?.readyState,
        frames:v?.getVideoPlaybackQuality()?.totalVideoFrames,paused:v?.paused,
        message:el.querySelector('.ytp-error')?.textContent?.trim().slice(0,160),
        ad:!!el.querySelector('.ad-showing'),
        ended:!!el.querySelector('.ended-mode')||!!v?.ended
      }
    },undefined,{timeout:2020}).catch(()=>({}))
    if(latest.ad)continue
    if(latest.message&&elapsed()>3400)break
    if(!latest.paused&&latest.frames>5&&latest.time>start+.22){
      if(!playing||latest.time>playing.time){
        playing=latest
        samples++
      }
    }
    if(latest.ended&&playing?.time>=end-.85){completed=true;break}
    if(playing&&latest.time>=end-.24&&latest.paused){completed=true;break}
    if(playing&&playing.time>=end+.4)break
    if(!playing&&latest.paused&&elapsed()>2380+2590*playClicks&&playClicks<3){
      const play=f.locator('.ytp-large-play-button:visible,.ytp-play-button:visible,button[aria-label="Play video"]:visible,button[aria-label="Play"]:visible').first()
      await player.hover({timeout:650}).catch(()=>{})
      if(await play.isVisible())await play.click({timeout:1150}).then(()=>{playClicks++}).catch(()=>{})
      else if(latest.ready>=2)await f.locator('video').first().click({timeout:780}).then(()=>{playClicks++}).catch(()=>{})
    }
  }while(elapsed()<1000*(end-start)+26000)
  return {...(playing||latest),message:latest.message,playClicks,samples,completed,
    observedEnd:latest.time,endScreen:latest.ended,elapsed:elapsed()}
}
