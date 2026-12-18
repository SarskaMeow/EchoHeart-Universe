'use strict';
(async () => {
  const status = document.querySelector('#status');
  const button = document.querySelector('#backup');
  const entries = [];
  const index = [];
  const urls = [];
  const add = (name, blob, label) => {
    entries.push({name,blob});
    const li=document.createElement('li');
    li.textContent=label;
    const link=document.createElement('a');
    link.href=URL.createObjectURL(blob);
    urls.push(link.href);
    link.download=name;
    link.textContent='Download '+name;
    li.append(link);
    document.querySelector('#files').append(li);
  };
  addEventListener('pagehide',e=>{if(!e.persisted) urls.forEach(u=>URL.revokeObjectURL(u));});
  let raw, tracks=[], malformed=false, unavailable=false;
  try {
    raw=localStorage.getItem('neko_studio_library_meta');
    if(raw!==null){
      add('metadata.json',new Blob([raw],{type:'application/json'}),'Original playlist metadata');
      const data=JSON.parse(raw);
      if(!Array.isArray(data)) throw Error();
      tracks=data;
    }
  } catch { malformed=true; }
  try {
    const db=await new Promise((resolve,reject)=>{
      const r=indexedDB.open('NekoFmMusicStudioDB');
      let absent=false;
      r.onupgradeneeded=()=>{absent=true;r.transaction.abort();};
      r.onerror=()=>absent?resolve(null):reject(r.error);
      r.onblocked=()=>reject(Error());
      r.onsuccess=()=>resolve(r.result);
    });
    if(db){
      try {
        await new Promise((resolve,reject)=>{
          const tx=db.transaction('audio_blobs','readonly');
          tx.oncomplete=resolve;
          tx.onabort=()=>reject(tx.error);
          const request=tx.objectStore('audio_blobs').openCursor();
          request.onsuccess=()=>{
            const c=request.result;
            if(!c)return;
            const blob=c.value;
            if(blob instanceof Blob){
              const ext=({'audio/wav':'wav','audio/x-wav':'wav','audio/mpeg':'mp3','audio/ogg':'ogg','audio/webm':'webm','audio/mp4':'m4a','audio/flac':'flac'})[blob.type.split(';')[0]] || 'bin';
              const name='track-'+String(index.length+1).padStart(4,'0')+'.'+ext;
              const track=tracks.find(t=>t?.id===c.key);
              add(name,blob,track?.title || 'Audio without a saved title');
              index.push({file:name,key:c.key,bytes:blob.size,type:blob.type});
            } else unavailable=true;
            c.continue();
          };
        });
      } finally {db.close();}
    }
  } catch { unavailable=true; }
  const missing=tracks.filter(t=>!index.some(a=>a.key===t?.id)).map(t=>t?.id);
  const message=index.length+' audio files found. '+missing.length+' playlist entries lack audio.'+
    (malformed?' Metadata could not be read or parsed.':'')+
    (unavailable?' Some audio could not be read. Check browser storage permissions.':'');
  status.textContent=message;
  if(!entries.length)return;
  add('index.json',new Blob([JSON.stringify({audio:index,missing,malformed,unavailable},null,2)],{type:'application/json'}),'File names and storage keys');
  button.disabled=false;
  button.onclick=async()=>{
    button.disabled=true;
    try {
      status.textContent='Preparing your archive…';
      const link=document.createElement('a');
      link.href=URL.createObjectURL(await zip(entries));
      link.download='neko-fm-library.zip';
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),60000);
      status.textContent=message+' Download requested. Check your saved files.';
    } catch {status.textContent='Could not build this ZIP. Download the individual files instead.';}
    finally {button.disabled=false;}
  };
})();

// ZIP STORE, fixed ASCII file names. Keep original blobs unchanged.
async function zip(entries){
  const table=Uint32Array.from({length:256},(_,v)=>{
    for(let i=0;i<8;i++)v=(v>>>1)^((v&1)?0xedb88320:0);
    return v;
  });
  const parts=[], directory=[];
  let offset=0, size=0;
  if(entries.length>=65535)throw Error();
  for(const {name,blob} of entries){
    if(offset+blob.size+name.length+30>=0xffffffff)throw Error();
    let crc=-1;
    const reader=blob.stream().getReader();
    for(;;){
      const {done,value}=await reader.read();
      if(done)break;
      for(const byte of value)crc=(crc>>>8)^table[(crc^byte)&255];
    }
    const local=new DataView(new ArrayBuffer(30));
    local.setUint32(0,0x04034b50,true);
    local.setUint16(4,20,true);
    local.setUint16(12,33,true);
    local.setUint32(14,~crc,true);
    local.setUint32(18,blob.size,true);
    local.setUint32(22,blob.size,true);
    local.setUint16(26,name.length,true);
    const central=new DataView(new ArrayBuffer(46));
    central.setUint32(0,0x02014b50,true);
    central.setUint16(4,20,true);
    new Uint8Array(central.buffer).set(new Uint8Array(local.buffer,4),6);
    central.setUint32(42,offset,true);
    parts.push(local,name,blob);
    directory.push(central,name);
    offset+=30+name.length+blob.size;
    size+=46+name.length;
  }
  if(offset+size+22>=0xffffffff)throw Error();
  const end=new DataView(new ArrayBuffer(22));
  end.setUint32(0,0x06054b50,true);
  for(const pos of [8,10])end.setUint16(pos,entries.length,true);
  end.setUint32(12,size,true);
  end.setUint32(16,offset,true);
  return new Blob([...parts,...directory,end],{type:'application/zip'});
}
