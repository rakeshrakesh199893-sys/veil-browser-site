const $=id=>document.getElementById(id),icon=(path,color='currentColor')=>`<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="${path}"/></svg>`,art=s=>'<svg viewBox="0 0 24 24">'+s+'</svg>'
const google=art('<path fill="#4285f4" d="M22.6 12.2q0-1.2-.2-2H12v4.1h6q-.4 2-2.2 3.1l3.6 2.8q3.2-3 3.2-8"/><path fill="#34a853" d="M12 23q4.5 0 7.4-2.8l-3.6-2.8Q10 21 5.8 14L2 17q3 6 10 6"/><path fill="#fbbc05" d="M5.8 14q-.7-2 0-4L2 7q-2.2 5 0 10Z"/><path fill="#ea4335" d="M2 7Q8-4 20 4L17 7Q10 2 5.8 10Z"/>')
const providers={Google:[google,'https://www.google.com/search?q='],DuckDuckGo:['🦆','https://duckduckgo.com/?q='],Brave:['🦁','https://search.brave.com/search?q=']}
const logos=[art('<rect x="1" y="4" width="22" height="16" rx="5" fill="#ff0033"/><path fill="white" d="M10 8v8l7-4Z"/>'),art('<path fill="#eee" d="M4 5h16v14H4Z"/><path stroke="#ea4335" fill="none" stroke-width="4" d="M3 6l9 7 9-7"/><path stroke="#4285f4" stroke-width="4" d="M3 6v13"/><path stroke="#34a853" stroke-width="4" d="M21 6v13"/><path stroke="#fbbc04" stroke-width="4" d="M21 5v5"/><path stroke="#c5221f" stroke-width="4" d="M3 5v5"/>'),art('<circle cx="12" cy="12" r="11" fill="white"/><path stroke="#17162b" fill="#17162b" d="M6 9 5 5 9 7Q12 6 15 7L19 5 18 9Q21 16 14 17L15 23H9L10 17Q3 16 6 9"/>'),art('<circle cx="12" cy="12" r="11" fill="#1ed760"/><path fill="none" stroke="#121326" stroke-width="1.8" stroke-linecap="round" d="M5 9q7-2.5 14 1M6 12q6-2 12 1M7 15q5-1.5 10 1"/>'),art('<circle cx="12" cy="12" r="11" fill="#ff4500"/><g fill="white"><ellipse cx="12" cy="14" rx="8" ry="5.6"/><circle cx="5" cy="12" r="2.3"/><circle cx="19" cy="12" r="2.3"/><circle cx="18" cy="6" r="1.6"/></g><path stroke="white" fill="none" d="M12 9l1-4 5 1"/><g fill="#ff4500"><circle cx="9" cy="13" r="1.4"/><circle cx="15" cy="13" r="1.4"/></g><path stroke="#ff4500" fill="none" d="M9 16q3 2 6 0"/>')]
const defaults=['YouTube','Gmail','GitHub','Spotify','Reddit'].map((n,i)=>[n,['youtube.com','mail.google.com','github.com','open.spotify.com','reddit.com'][i],i])
let state={links:defaults,engine:'Google',block:true,clean:true,...readSettings()}
function readSettings(){try{return JSON.parse(localStorage.veil||'{}')}catch{return {}}}
function save(){try{localStorage.veil=JSON.stringify(state)}catch{} render()}
function tick(){let now=new Date();$('clock').textContent=now.toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit',hour12:!state.full}).split(' ')[0];$('date').textContent=now.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})}
setInterval(tick,1000)
const panel=$('panel')
function modal(title,html){panel.innerHTML='<button style="float:right" aria-label="Close" class=round id=close>'+icon('M6 6l12 12M18 6 6 18')+'</button><h2>'+title+'</h2>'+html;$('close').onclick=()=>panel.close();panel.showModal()}
function btn(parent,html,fn){let b=document.createElement('button');b.type='button';b.innerHTML=html;b.onclick=fn;parent.append(b);return b}
function render(){
$('query').placeholder=state.direct?'Search '+state.engine+' or enter URL':'Search Wikipedia or enter a URL'
tick();$('wall').style.filter='hue-rotate('+(state.hue||0)+'deg)';document.querySelector('footer .row').lastChild.textContent=({'285':'Moonlight Lake','55':'Amber Lake'})[state.hue]||'Sunset Lake'
$('protect').innerHTML=icon('M12 2 3.5 5v6q0 7 8.5 11 8.5-4 8.5-11V5ZM8 12l3 3 5-6',state.block?'#76f4c9':'#bbb')+(state.block?'Link protection on':'Link protection off')
$('engine').innerHTML=icon('M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20')+icon('M7 10l5 5 5-5')
$('links').replaceChildren()
state.links.forEach(([name,url,i],j)=>{let b=btn($('links'),'<span></span><small></small>',()=>visit(url));b.lastChild.textContent=name;if(logos[i])b.firstChild.innerHTML=logos[i];else b.firstChild.textContent=name[0].toUpperCase();b.oncontextmenu=e=>{e.preventDefault();edit(j)}})
btn($('links'),'<span>'+icon('M12 4v16M4 12h16')+'</span><small>Add site</small>',()=>edit(state.links.length))
}
$('engine').onclick=()=>$('engines').toggleAttribute('hidden')
$('engines').innerHTML='<div style="padding:10px;font-size:14px;white-space:nowrap">Web search engine</div>';for(let n in providers)btn($('engines'),providers[n][0]+n,()=>{state.engine=n;save();$('query').focus()})
document.onclick=e=>{if(!$('engine').contains(e.target))$('engines').hidden=true}
document.onkeydown=e=>{if(e.key==='Escape')$('engines').hidden=true}
const domains=["doubleclick.net", "googlesyndication.com", "googleadservices.com", "adservice.google.com", "googletagservices.com", "google-analytics.com", "adsystem.amazon.com", "amazon-adsystem.com", "ads.yahoo.com", "ads.twitter.com", "ads.linkedin.com", "ads.reddit.com", "ads.pinterest.com", "adroll.com", "adnxs.com", "adsrvr.org", "taboola.com", "outbrain.com", "criteo.com", "criteo.net", "pubmatic.com", "openx.net", "rubiconproject.com", "scorecardresearch.com", "quantserve.com", "casalemedia.com", "demdex.net", "smartadserver.com", "sharethrough.com", "media.net", "adform.net", "adtech.de", "advertising.com", "moatads.com", "bidswitch.net", "yieldmo.com", "3lift.com", "indexww.com", "teads.tv", "hotjar.com", "clarity.ms", "pixel.wp.com", "bat.bing.com", "pagead2.googlesyndication.com", "ad.doubleclick.net", "adsafeprotected.com", "serving-sys.com", "chartbeat.net", "analytics.tiktok.com", "adzerk.net"]
function parse(s){try{let u=new URL(/^https?:\/\//i.test(s)?s:'https://'+s);if(u.hostname.includes('.')&&!u.username&&!u.password&&!/\s/.test(s))return u}catch{}}
function visit(s){
let u=parse(s);if(!u)return state.direct?fullPage(providers[state.engine][1]+encodeURIComponent(s)):openDestination(s,true)
let host=u.hostname.replace(/\.$/,'')
if(state.block&&domains.some(d=>host===d||host.endsWith('.'+d)))return modal('Link blocked','<p>Veil stopped a link to a known advertising or tracking domain.</p><p id=host></p>'),$('host').textContent=host
if(state.clean)for(let k of [...u.searchParams.keys()])if(/^(utm_.*|gclid|fbclid|msclkid|dclid|mc_cid|mc_eid)$/i.test(k))u.searchParams.delete(k)
if(state.direct)return fullPage(u.href)
openDestination(u.href)}
$('search').onsubmit=e=>{e.preventDefault();if($('query').value.trim())visit($('query').value.trim())}
$('go').innerHTML=icon('M17 10.5a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM16 16l5 5')
$('settings').innerHTML=icon('M10 2h4l.7 2.4 2 .9L19 4l2 3.5-1.7 2 .2 2.5 2 1.5-1.6 4-2.6-.2-1.8 1.4L15 22h-6l-.5-3.3-1.8-1.4-2.6.2-1.6-4 2-1.5.2-2.5L3 7.5 5 4l2.3 1.3 2-.9ZM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0')
$('custom').insertAdjacentHTML('afterbegin',icon('M3 21l5-1 13-13-4-4L4 16ZM14 6l4 4'))
function toggle(k,title){let l=document.createElement('label');l.textContent=title;let c=document.createElement('input');c.type='checkbox';c.checked=state[k];c.onchange=()=>{state[k]=c.checked;save()};l.append(c);panel.append(l)}
$('protect').onclick=()=>{
modal('Link protection','<p>These filters apply to addresses and shortcuts opened from Veil.</p>')
toggle('block','Block known ad and tracker domains');toggle('clean','Remove tracking parameters')
panel.insertAdjacentHTML('beforeend','<h3>Block ads on other sites</h3><p>For desktop Chrome, install the optional Veil extension. It blocks requests to '+domains.length+' known ad and tracking domains. Some ads, including video ads, may still appear.</p><a href="Veil.zip" download>Download extension (.zip)</a><p>Unzip the download. Open your browser’s Extensions page, enable Developer mode, choose Load unpacked and select the extracted folder. Click the extension icon to open the Veil sidebar.</p>')}
$('settings').onclick=()=>{
modal('Settings','<label>Web search engine<select id=provider>'+Object.keys(providers).map(n=>'<option>'+n+'</option>').join('')+'</select></label>')
$('provider').value=state.engine;$('provider').onchange=e=>{state.engine=e.target.value;save()}
toggle('full','24-hour clock');toggle('direct','Open full sites in browser');btn(panel,'Link protection & extension',$('protect').onclick);btn(panel,'Customize start page',$('custom').onclick).style.marginTop='12px'}
$('custom').onclick=()=>{
modal('Customize','<label>Wallpaper<select id=hue><option value=0>Sunset Lake</option><option value=285>Moonlight Lake</option><option value=55>Amber Lake</option></select></label><h3>Shortcuts</h3>')
$('hue').value=state.hue||0;$('hue').onchange=e=>{state.hue=e.target.value;save()}
state.links.forEach(([name],j)=>{let row=document.createElement('div');row.className='row';row.textContent=name;btn(row,'Edit',()=>edit(j));panel.append(row)});btn(panel,'Add site',()=>edit(state.links.length))}
function edit(j){
let item=state.links[j];modal(item?'Edit site':'Add site','<label for=name>Name</label><input id=name maxlength=22 placeholder="Site name"><label for=url>Website address</label><input id=url placeholder="example.com"><div id=actions class=row></div>')
if(item){$('name').value=item[0];$('url').value=item[1];btn($('actions'),'Remove',()=>{state.links.splice(j,1);save();panel.close()})}
let submit=()=>{let u=parse($('url').value.trim());if(!u){$('url').setCustomValidity('Enter a valid website address');return $('url').reportValidity()}state.links[j]=[$('name').value.trim()||u.hostname,u.href,item&&parse(item[1]).hostname===u.hostname?item[2]:null];save();panel.close()}
$('url').oninput=()=>$('url').setCustomValidity('');btn($('actions'),'Save',submit).className='primary';$('url').onkeydown=e=>{if(e.key==='Enter')submit()};$('name').focus()}
render()

function showApps(){
 modal('Web apps','<p>Open a full app in this tab. Use your browser’s Back button to return to Veil.</p><div id="appGrid"></div>')
 for(const [name,url] of Object.entries(apps)){
   if(name==='Veil')continue
   const button=btn($('appGrid'),'',()=>{panel.close();fullPage(url)})
   button.textContent=name
 }
 toggle('direct','Always open full sites and web searches')
 panel.insertAdjacentHTML('beforeend','<p>Full sites use your browser. In an embedded preview, they open in a separate tab. Leave this switch off to use the Veil viewer and video player.</p><h3>Keep Veil beside your apps</h3><p>For desktop Chrome, unzip the extension, open Extensions, turn on Developer mode and select Load unpacked. Choose the extracted folder, then click Veil in your Extensions menu to open its sidebar.</p><a href="Veil.zip" download>Download Veil sidebar & ad blocker</a>')
}
$('apps').onclick=showApps
