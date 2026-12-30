// Build depth maps and brushwork away from the input/rendering thread.
// Reserve the front of the queue for an actual trip. At most three unmounted
// models and one message in flight, even if a pointer sweeps over the index.
export class ModelQueue {
  constructor(){
    this.drafts=new Map()
    this.queue=[]
    this.pending=new Map()
    try{
      this.worker=new Worker(new URL('../art/worker.js',import.meta.url),{type:'module'})
      this.worker.onmessage=({data:{key,data}})=>{
        this.drafts.set(key,data)
        while(this.drafts.size>3)this.drafts.delete(this.drafts.keys().next().value)
        this.pending.get(key)?.resolve()
        this.pending.delete(key)
        this.active=null
        this.next()
      }
      this.worker.onerror=()=>this.stop()
      this.worker.onmessageerror=()=>this.stop()
    }catch{this.stop()}
  }
  stop(){
    this.worker?.terminate()
    this.worker=null
    this.queue=[]
    for(const v of this.pending.values())v.resolve()
    this.pending.clear()
  }
  next(){
    if(this.active||!this.worker||!this.queue.length)return
    this.active=this.queue.shift()
    this.worker.postMessage(this.active)
  }
  request(key,priority=false){
    if(!this.worker||!key||this.drafts.has(key))return
    if(!this.pending.has(key)){
      let resolve
      const wait=new Promise(r=>{resolve=r})
      this.pending.set(key,{wait,resolve})
      this.queue.push(key)
    }
    if(priority&&key!==this.active){
      this.queue=this.queue.filter(k=>k!==key)
      this.queue.unshift(key)
    }
    while(this.queue.length>3){
      const k=this.queue.pop()
      this.pending.get(k)?.resolve()
      this.pending.delete(k)
    }
    this.next()
    return this.pending.get(key)?.wait
  }
  take(key){
    const payload=this.drafts.get(key)
    this.drafts.delete(key)
    return payload
  }
}
