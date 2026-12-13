let videoKey=''
function fullPage(url){
 const u=new URL(url)
 if(!['https:','http:'].includes(u.protocol))return
 if(window.top===window.self)return location.assign(u.href)
 const link=document.createElement('a')
 link.href=u.href;link.target='_blank';link.rel='noopener noreferrer';document.body.append(link);link.click();link.remove()
}
function videoSettings(){
 modal('YouTube search','<p>Search opens YouTube directly by default. To see live results here, enter a YouTube Data API v3 key restricted to this site. It stays in memory until you reload or leave Veil and is sent only to Google for searches.</p><input type="password" autocomplete="off" id="apikey" aria-label="YouTube Data API key" placeholder="YouTube Data API key"><div class="row" id="keybuttons"></div>')
 btn($('keybuttons'),'Use YouTube directly',()=>{videoKey='';panel.close();refreshVideo()})
 btn($('keybuttons'),'Use key',()=>{if(!$('apikey').value.trim())return $('apikey').focus();videoKey=$('apikey').value.trim();panel.close();refreshVideo()}).className='primary'
}
function refreshVideo(){const p=pages.at(-1);if(p)openDestination(p.value,p.search,false)}
function searchURL(q){return 'https://www.youtube.com/results?search_query='+encodeURIComponent(q)}
function videoView(box,u,yt){
 const q=u.searchParams.get('search_query')||''
 box.innerHTML='<h1>'+logos[0]+' YouTube</h1><form id="videoSearch"><input required type="search" placeholder="Search YouTube or paste a link" aria-label="Search YouTube"><button>Search</button></form><div class="videoMode"><span></span><button id="videoSettings">Search settings</button></div>'
 const input=box.querySelector('input')
 input.value=q
 box.querySelector('span').textContent=videoKey?'Search results in Veil':'Search opens YouTube. Video links play here.'
 $('videoSettings').onclick=videoSettings
 $('videoSearch').onsubmit=e=>{
   e.preventDefault()
   const text=input.value.trim()
   if(!text)return
   const link=parse(text)
   if(link&&youtube(link))return visit(link.href)
   if(videoKey)return visit(searchURL(text))
   fullPage(searchURL(text))
 }
 if(yt.src)frame(box,yt.src,true)
 if(q){
   if(videoKey)return videoResults(box,q)
   btn(box,'Search on YouTube',()=>fullPage(searchURL(q)))
   return
 }
 box.insertAdjacentHTML('beforeend','<h3>Watch in Veil</h3><div class="clips"></div>')
 for(const [id,name] of [['aqz-KE-bpKQ','Big Buck Bunny'],['eRsGyueVLvQ','Sintel'],['R6MlUcmOul8','Tears of Steel']])videoCard(box.lastChild,id,name)
}
function videoCard(parent,id,title){
 if(!/^[\w-]{11}$/.test(id))return
 const b=btn(parent,'<img alt="" src="https://i.ytimg.com/vi/'+id+'/hqdefault.jpg"><span></span>',()=>visit('https://youtu.be/'+id))
 b.lastChild.textContent=title.replace(/&amp;/g,'&').replace(/&#39;/g,"'").replace(/&quot;/g,'"')
}
async function videoResults(box,q,token=''){
 const status=document.createElement('p');box.append(status);status.textContent='Searching YouTube…'
 const params=new URLSearchParams({part:'snippet',type:'video',videoEmbeddable:'true',maxResults:12,q})
 if(token)params.set('pageToken',token)
 try{
  const response=await fetch('https://www.googleapis.com/youtube/v3/search?'+params,{headers:{'X-Goog-Api-Key':videoKey},signal:AbortSignal.timeout(12000),redirect:'error'})
  if(!response.ok)throw Error()
  const data=await response.json()
  status.textContent=data.items.length?'Videos for “'+q+'”':'No embeddable videos found.'
  const grid=document.createElement('div');grid.className='clips';box.append(grid)
  for(const item of data.items)videoCard(grid,item.id.videoId,item.snippet.title)
  if(data.nextPageToken){const more=btn(box,'More videos',()=>{more.remove();videoResults(box,q,data.nextPageToken)});more.style.marginTop='20px'}
 }catch{
  status.textContent='Could not get YouTube results. Check your API key, quota and connection.'
  btn(box,'Search directly on YouTube',()=>fullPage(searchURL(q)))
 }
}
