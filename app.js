// Use the original if a small preview is missing or unsupported.
function recoverImage(img){
 if(img.tagName!=='IMG'||!img.dataset.original)return
 const url=img.dataset.original
 delete img.dataset.original
 img.src=url
}
document.addEventListener('error',e=>recoverImage(e.target),true)
document.querySelectorAll('img[data-original]').forEach(img=>{
 if(img.complete&&!img.naturalWidth)recoverImage(img)
})
const icons={
 mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.2"/><rect x="14" y="3" width="7" height="7" rx="1.2"/><rect x="3" y="14" width="7" height="7" rx="1.2"/><rect x="14" y="14" width="7" height="7" rx="1.2"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 close:'<path d="M5 5l14 14M5 19 19 5"/>',
 file:'<path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM13 2v7h7M8 13h8M8 17h6"/>',
 copy:'<rect x="8" y="8" width="13" height="14" rx="2"/><path d="M15 5V4a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2"/>',
 linkedin:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3.7 1.7h16.6a2 2 0 0 1 2 2v16.6a2 2 0 0 1-2 2H3.7a2 2 0 0 1-2-2V3.7a2 2 0 0 1 2-2ZM5 9.5h3V19H5zm1.5-4.8a1.75 1.75 0 1 0 0 3.5 1.75 1.75 0 0 0 0-3.5ZM10 9.5V19h3v-4.8c0-2.8 3.5-3 3.5-.1V19h3v-5.6c0-5.3-5-4.9-6.6-2.6V9.5z"/>',
 github:'<path fill="currentColor" stroke="none" d="M12 1a11 11 0 0 0-3.48 21.44c.55.1.75-.24.75-.53v-2.04c-3.06.67-3.7-1.3-3.7-1.3-.5-1.27-1.23-1.61-1.23-1.61-1-.69.08-.68.08-.68 1.1.08 1.68 1.14 1.68 1.14.98 1.68 2.58 1.2 3.21.92.1-.71.39-1.2.7-1.47-2.44-.28-5.01-1.22-5.01-5.44 0-1.2.43-2.19 1.14-2.96-.11-.28-.49-1.4.11-2.92 0 0 .93-.3 3.03 1.13a10.52 10.52 0 0 1 5.52 0c2.1-1.43 3.02-1.13 3.02-1.13.61 1.52.23 2.64.12 2.92.71.77 1.14 1.76 1.14 2.96 0 4.23-2.58 5.16-5.03 5.43.4.35.75 1.02.75 2.06v2.99c0 .29.2.64.76.53A11 11 0 0 0 12 1Z"/>'
}
const $=s=>document.querySelector(s)
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
function menu(show){$('#menu').classList.toggle('open',show);$('#menuBtn').setAttribute('aria-expanded',show);$('#menuBtn').innerHTML=icon(show?'close':'menu')}
$('#menuBtn').onclick=()=>menu(!$('#menu').classList.contains('open'))
$('#menu').onclick=()=>menu(false)
document.addEventListener('click',e=>{if(!e.composedPath().includes($('header'))&&$('#menu').classList.contains('open'))menu(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#menu').classList.contains('open')){menu(false);$('#menuBtn').focus()}})
if($('.copy'))$('.copy').onclick=async()=>{try{await navigator.clipboard.writeText('hoonamg@yahoo.com');$('#copied').textContent='Email copied'}catch{let range=document.createRange();range.selectNodeContents($('.end a'));getSelection().removeAllRanges();getSelection().addRange(range);$('#copied').textContent='Email selected for copying'}setTimeout(()=>$('#copied').textContent='',3000)}
if($('#featured') && typeof projects !== 'undefined' && typeof covers !== 'undefined'){
const dialog=$('dialog'),filters=['All','Web','Graphics','AI','Games','Systems']
let filter='All',expanded=false
const previews=Object.fromEntries(Array.from(document.querySelectorAll('#featured .card'), card=>[card.dataset.id,card.querySelector('img')?.getAttribute('src')]))
const cover=p=>{
 const [src,alt]=covers[p.id]||[]
 if(!src)return ''
 const preview=previews[p.id] === src ? null : previews[p.id]
 return '<div class="art '+p.id+'"><img decoding="async" src="'+(preview||src)+'"'+(preview?' data-original="'+src+'"':'')+' alt="'+alt+'"></div>'
}
const card=p=>'<button class="card" data-id="'+p.id+'">'+cover(p)+'<span class="caption"><strong>'+p.title+'</strong><span class="summary">'+p.summary+'</span><span class="stack">'+p.tools+'</span></span></button>'
const row=p=>'<button class="row" data-id="'+p.id+'">'+cover(p)+'<strong>'+p.title+'</strong><span>'+p.tools+'</span><span class="expand" aria-hidden="true">+</span></button>'
$('.filters').innerHTML=filters.map(f=>'<button aria-pressed="'+(f===filter)+'">'+f+'</button>').join('')
function render(){
 const matches=projects.filter(p=>filter==='All'||p.tags.includes(filter))
 const front=matches.filter(p=>covers[p.id]?.length).slice(0,3)
 const rest=matches.filter(p=>!front.includes(p))
 const featured=$('#featured')
 const same=featured.children.length===front.length && front.every((p,i)=>featured.children[i].dataset.id===p.id && featured.children[i].querySelector('.caption').textContent===p.title+p.summary+p.tools)
 if(!same)featured.innerHTML=front.map(card).join('')
 $('#archive').hidden=filter==='All'&&!expanded
 $('#archive').innerHTML=$('#archive').hidden?'':rest.map(row).join('')
 $('#more').hidden=filter!=='All'
 $('#more').textContent=expanded?'Show fewer projects':'View all '+projects.length+' projects'
 $('#more').setAttribute('aria-expanded',expanded)
 $('#status').textContent=($('#archive').hidden?front.length:matches.length)+' projects shown'
}
$('.filters').onclick=e=>{if(e.target.tagName!=='BUTTON')return;filter=e.target.textContent;expanded=filter!=='All';for(let b of $('.filters').children)b.setAttribute('aria-pressed',b===e.target);render()}
$('#more').onclick=()=>{expanded=!expanded;render();if(expanded){$('#archive button')?.focus({preventScroll:true});$('#archive').scrollIntoView({block:'start'})}else{$('#projects').scrollIntoView()}}
const screens = [
 ['dashboard','Dashboard','Choose between quiz, coding, and theoretical practice.'],
 ['session','Quiz session','A data structures question with immediate feedback on the selected answer.'],
 ['results','Session results','Code Style results for a palindrome challenge, including the overall score and question breakdown.'],
 ['feedback','AI feedback','The rubric flags a solution that drops digits and recommends using isalnum() instead of isalpha().'],
 ['history','History','Search past interviews and filter by practice mode, score, and date.'],
 ['analytics','Analytics','Completed sessions, Elo rating, and performance across the three practice modes.']
]
function galleryMarkup(){
 const thumbs=screens.map(([file,title],i)=>
  '<button type="button" data-screen="'+i+'" aria-pressed="false"><span class="thumb" aria-hidden="true" style="--offset:'+(i*20)+'%"></span><span>'+title+'</span></button>').join('')
 return '<figure class="gallery" aria-label="Interview Buddy screenshots"><a class="original" target="_blank" rel="noopener"><img class="screen" alt=""></a><figcaption><span aria-live="polite"></span><a class="fullSize" target="_blank" rel="noopener">Full size</a></figcaption><div class="screens" role="group" aria-label="Select a screenshot">'+thumbs+'</div></figure>'
}
function bindGallery(){
 const gallery=$('.gallery')
 const thumbs=Array.from(gallery.querySelectorAll('button'))
 function select(i){
  const [file,title,description]=screens[i]
  const path='interview/'+file+'.webp'
  gallery.querySelectorAll('a').forEach(a=>a.href=path)
  const screen=gallery.querySelector('.screen')
  screen.src=path
  screen.alt=title+'. '+description
  gallery.querySelector('figcaption span').textContent=description
  thumbs.forEach((b,n)=>b.setAttribute('aria-pressed',n===i))
 }
 thumbs.forEach((button,i)=>{
  button.onclick=()=>select(i)
  button.onkeydown=e=>{
   const dest={ArrowRight:(i+1)%thumbs.length,ArrowLeft:(i+thumbs.length-1)%thumbs.length,Home:0,End:thumbs.length-1}[e.key]
   if(dest===undefined)return
   e.preventDefault()
   select(dest)
   thumbs[dest].focus()
  }
 })
 select(0)
}
function results(caption, headings, rows) {
 const body=rows.map(([label,...cells])=>'<tr><th scope="row">'+label+'</th>'+cells.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')
 return '<table class="measure"><caption>'+caption+'</caption><thead><tr>'+headings.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+body+'</tbody></table>'
}
function projectEvidence(id) {
 switch (id) {
 case 'chess':
  return `<figure class="playback">
   <video controls playsinline preload="none" width="748" height="778" poster="media/chess.webp" src="media/chess.mp4" aria-label="Silent chess game, from opening to checkmate"></video>
   <img hidden width="748" height="778" alt="">
   <div class="choices" role="group" aria-label="Game footage and screenshots">
    <button aria-pressed="true">Video · 1:29</button><button aria-pressed="false">Legal moves</button><button aria-pressed="false">Checkmate</button>
   </div>
   <figcaption aria-live="polite">White plays against the engine and wins by checkmate.</figcaption>
   <a class="mediaLink" href="media/chess.mp4" target="_blank" rel="noopener">Open video</a>
  </figure>`
 case 'grid':
  return '<figure class="gridPlot"><a href="media/gridworld.webp" target="_blank" rel="noopener"><img src="media/gridworld.webp" alt="The route goes up three squares and right three to reach the bonus."></a><figcaption>Six steps to the bonus goal with no movement noise.</figcaption></figure>'+
   results('Expected return from the same start · discount 0.95',['Slip chance','Start value','Target'],[['0%','7.08','Bonus'],['20%','5.10','Near'],['50%','1.24','Near']])
 case 'vision':
  return '<figure><img src="media/digits.webp" width="1680" height="235" class="digits" alt="My handwritten 3, 4, 7 and 8 on unevenly lit paper"><figcaption>My four handwritten test images, in prediction order.</figcaption></figure>'+
   results('Digit recognition on held-out MNIST images',['Model','Correct','Accuracy'],[['Baseline','9,875','98.75%'],['Deeper CNN','9,947','99.47%']])
 case 'nlp':
  return results('AG News · 200 held-out articles',['Method','Correct','Accuracy'],[['TF-IDF + MLP','177','88.5%'],['Zero-shot LLM','171','85.5%']])
 case 'network':
  return results('Router settings in the simulation',['Event','Interval'],[['Retry a pending request','1.2 s'],['Primary heartbeat timeout','3 s'],['Stable recovery before switchback','4 s']])
 case 'bench':
  return results('Recorded CPU time · file I/O excluded',['Sort','100,000 items','1 million items'],[['Heap','0.024 s','0.264 s'],['Quick','0.034 s','0.395 s'],['Merge','0.040 s','0.510 s'],['Insertion','7.947 s','793.407 s'],['Bubble','28.062 s','2,948.814 s']])
 case 'voice':
  return results('Syllabus question checks',['Topic','Result'],[['Office hours','Included the appointment option'],['Grade weights','Missed one participation rule'],['Final exam','Correctly reported no exam']])
 default: return ''
 }
}
function bindChess() {
 const el=$('.playback'), video=el.querySelector('video'), image=el.querySelector('img'), link=el.querySelector('a')
 const shots=[
  ['chess.mp4','White plays against the engine and wins by checkmate.'],
  ['legal.webp','The cyan squares show legal moves for the white queen.'],
  ['mate.webp','White wins. The engine displays its search statistics above the board.']
 ]
 const buttons=Array.from(el.querySelectorAll('button'))
 buttons.forEach((button,i)=>button.onclick=()=>{
  const [file,caption]=shots[i]
  if(i){video.pause();image.src='media/'+file;image.alt=caption}
  video.hidden=i!==0
  image.hidden=i===0
  link.href='media/'+file
  link.textContent=i?'Open screenshot':'Open video'
  el.querySelector('figcaption').textContent=caption
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 })
}

function openProject(p){
 dialog.classList.toggle("wide",p.id==="buddy")
 let media=projectEvidence(p.id)||cover(p)
 if(p.id==='buddy')media=galleryMarkup()
 if(p.id==='editor')media='<video controls playsinline preload="none" poster="motion.jpg" src="animation.mp4" aria-label="Silent screen recording of the animated scene"></video>'
 if(p.id==='rays')media='<div class="compare"><img src="raytrace.png" width="850" height="750" alt="A lidded pot on a red base, with a skull visible in the mirror and shadows across the table"><img src="raycast.png" width="850" height="750" alt="The same pot under direct light, with a flat gray mirror and no cast shadows"><div class="divider"></div><input aria-label="Ray cast percentage" type="range" min="0" max="100" value="50"></div><div class="legend"><span>Ray cast</span><span>Drag to compare</span><span>Ray traced</span></div><section class="benchmark" aria-label="Ray tracing benchmark"><div>850 × 750 pixels · 88,664 triangles</div><dl><div><dt>Brute force</dt><dd>9,441.61 s</dd></div><div><dt>BVH</dt><dd>19.80 s</dd></div><div><dt>Speedup</dt><dd>476.85×</dd></div></dl></section>'
 $('#detail').innerHTML='<div class="meta">'+p.context+'</div><h2 id="projectName">'+p.title+'</h2><p>'+p.summary+'</p><div class="stack">'+p.tools+'</div>'+media+p.details.map(([h,t])=>'<h3>'+h+'</h3><p>'+t+'</p>').join('')+(p.repo?'<a href="https://github.com/superhoon10000/'+p.repo+'" class="btn dark">'+icon("github")+(p.id==='office'?'View pull request':'View repository')+'</a>':'')
 if(p.id==='buddy')bindGallery()
 if(p.id==='chess')bindChess()
 if($('.compare'))$('.compare input').oninput=e=>$('.compare').style.setProperty('--split',e.target.value+'%')
 dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden'
}
$('.projectSection').addEventListener('click',e=>{let id=e.target.closest('[data-id]')?.dataset.id;if(id)openProject(projects.find(p=>p.id===id))})
$('.close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
dialog.onclose=()=>{$('#detail video')?.pause();document.body.style.overflow='';$('#detail').replaceChildren()}
render()
}
