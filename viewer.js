const pages=[]
function youtube(u){
 const host=u.hostname.replace(/^(www|m|music)\./,'')
 if(!['youtu.be','youtube.com','youtube-nocookie.com'].includes(host))return null
 const path=u.pathname.split('/'),q=u.searchParams
 let id=host==='youtu.be'?path[1]:['shorts','embed','live','v'].includes(path[1])?path[2]:q.get('v')
 if(!/^[\w-]{11}$/.test(id||''))id=''
 const list=/^[\w-]{10,}$/.test(q.get('list')||'')?q.get('list'):''
 if(!id&&!list)return {}
 const dest=new URL('https://www.youtube-nocookie.com/embed/'+(id||'videoseries'))
 if(list)dest.searchParams.set('list',list)
 const t=q.get('t')||q.get('start')||''
 const match=t.match(/^(?:(\d+)h)?(?:(\d+)m)?(\d*)s?$/)
 if(match&&t)dest.searchParams.set('start',String((+match[1]||0)*3600+(+match[2]||0)*60+Number(match[3])))
 dest.searchParams.set('playsinline','1')
 return {src:dest.href}
}
function frame(parent,url,video=false){
 const f=document.createElement('iframe')
 f.title=video?'YouTube player':'Website viewer'
 f.sandbox='allow-scripts allow-same-origin allow-presentation allow-forms'
 f.allow='fullscreen; encrypted-media; picture-in-picture; autoplay'
 f.referrerPolicy='strict-origin-when-cross-origin'
 if(video)f.className='video'
 f.src=url;parent.append(f)
}
function external(parent,url,label){
 const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=label;parent.append(a)
}
function openDestination(value,search=false,remember=true){
 if(remember)pages.push({value,search})
 $('viewer').hidden=false
 for(const e of document.querySelectorAll('header,main,footer'))e.inert=true
 $('previous').disabled=pages.length<2
 $('address').value=value
 const surface=$('surface')
 surface.replaceChildren();surface.scrollTop=0
 const box=document.createElement('div');box.className='inner';surface.append(box)
 const target=search?providers[state.engine][1]+encodeURIComponent(value):value
 $('fullsite').onclick=()=>fullPage(target)
 $('options').onclick=()=>{
   modal('Page options','<p>Some sites block embedded pages. If the viewer is blank or blocked, you can open the original page separately.</p>')
   external(panel,target,'Open original in a new tab')
   btn(panel,'Reload in Veil',()=>{panel.close();openDestination(value,search,false)}).style.marginTop='14px'
 }
 if(search)return results(box,value,target)
 const u=new URL(value),yt=youtube(u)
 if(yt)return videoView(box,u,yt)
 if(u.hostname==='open.spotify.com'&&/^\/(track|album|playlist|episode|show|artist)\/[a-z0-9]+$/i.test(u.pathname))u.pathname='/embed'+u.pathname
 if(['mail.google.com','accounts.google.com','github.com','reddit.com','www.reddit.com'].includes(u.hostname)||u.hostname==='open.spotify.com'&&u.pathname==='/'||u.origin===location.origin){
   box.innerHTML='<h1></h1><p>This page may block embedded viewing. You can try loading it here or choose another address above.</p>'
   box.firstChild.textContent=u.hostname
   if(u.hostname==='open.spotify.com')box.querySelector('p').textContent='Paste a Spotify track, playlist or album URL above to play it in Veil.'
   if(u.origin!==location.origin)btn(box,'Try in Veil',()=>{surface.replaceChildren();frame(surface,u.href)}).style.marginBottom='16px'
   btn(box,'Open full site in browser',()=>fullPage(value)).className='primary'
   return
 }
 surface.replaceChildren();frame(surface,u.href)
}
async function results(box,q,target){
 box.innerHTML='<h1></h1><p>Wikipedia results in Veil</p><div>Searching…</div>'
 box.firstChild.textContent=q
 const list=box.lastChild
 btn(box,'Search the web with '+state.engine,()=>fullPage(target)).style.marginTop='16px'
 try{
   const response=await fetch('https://en.wikipedia.org/w/api.php?action=query&list=search&format=json&origin=*&srlimit=8&srsearch='+encodeURIComponent(q),{signal:AbortSignal.timeout(8000)})
   const items=(await response.json()).query.search
   list.textContent=items.length?'':'No articles found. Try another search.'
   for(const item of items){
     const b=btn(list,'<b></b><small></small>',()=>visit('https://en.wikipedia.org/?curid='+item.pageid))
     b.firstChild.textContent=item.title
     b.lastChild.textContent=item.snippet.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').replace(/&quot;/g,'"')+'…'
   }
 }catch{list.textContent='Wikipedia is unavailable. Try again or try the search engine below.'}
}
document.getElementById('home').onclick=()=>{
 pages.length=0;$('surface').replaceChildren();$('viewer').hidden=true
 for(const e of document.querySelectorAll('header,main,footer'))e.inert=false
 $('query').value='';$('query').focus()
}
document.getElementById('previous').onclick=()=>{if(pages.length>1){pages.pop();const p=pages.at(-1);openDestination(p.value,p.search,false)}}
document.getElementById('navigate').onsubmit=e=>{e.preventDefault();if($('address').value.trim())visit($('address').value.trim())}
