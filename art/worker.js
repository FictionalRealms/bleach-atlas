import {draftModel} from './build.js'

self.onmessage=({data:key})=>{
  const data=draftModel(key)
  const {faces,pen,heights}=data
  self.postMessage({key,data},[faces.p.buffer,faces.c.buffer,pen.p.buffer,pen.c.buffer,heights.depths.buffer])
}
