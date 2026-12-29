const $ = (q, parent=document) => parent.querySelector(q);
const $$ = (q, parent=document) => [...parent.querySelectorAll(q)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const el = (id) => document.getElementById(id);
const github = 'https://github.com/vijuu03/';
const demos = 'https://vijuu03.github.io/';
const projects = [
  { id:'fraud', group:'ml', name:'Fraud Detector', repo:'fraud-detector', live:'fraud-detector/demo/',
    text:'Spotting fraud among 284,807 credit card transactions.',
    tools:'Python · pandas · scikit-learn · Jupyter',
    focus:'Only 492 of the transactions in this dataset were fraudulent. I compared logistic regression and random forest models with a baseline that classified every transaction as legitimate.',
    result:'The random forest flagged 80 of 98 fraud cases in the held-out test set and raised five false alarms. With oversampling, logistic regression caught ten more cases but raised 1,461 false alarms. Those are very different workloads for a review team.',
    lesson:'I used precision, recall and F1 to choose a model. The random forest had the best F1 score in the experiment, at 0.8743.'},
  { id:'hire', group:'apps', name:'HireSense', repo:'hiresense', live:'hiresense/',
    text:'A résumé analyzer that shows which job skills match and which are missing.',
    tools:'JavaScript · FastAPI · Next.js',
    focus:'A single score doesn’t tell a job applicant what to change. I built a tool that compares the skills in a résumé with a job description and shows the matches alongside the gaps.',
    result:'The demo runs in your browser, so the file stays on your device. I made the matching logic readable in the source code, with a separate FastAPI and Next.js implementation for the full application.',
    lesson:'The scores describe the matching rules. They help you review a résumé without predicting a hiring decision.'},
  { id:'meet', group:'apps', name:'MeetScribe', repo:'meetscribe', live:'meetscribe/',
    text:'Meeting summaries, decisions and action items grounded in the transcript.',
    tools:'Python · FastAPI · Next.js',
    focus:'What did we decide, and who took the next step? I built MeetScribe so someone returning to a long meeting can answer those questions quickly.',
    result:'Start with a pasted transcript, upload audio or record in the browser. The assistant organizes notes and action items, supports questions about the meeting and exports to text, JSON or PDF.',
    lesson:'The transcript is the reference for answers. Audio transcription and AI features depend on the selected provider. You can also try the workflow with text.'},
  { id:'secure', group:'ml', name:'SecureNet-AI', repo:'SecureNet-AI',
    text:'Classifying network traffic with a CNN-LSTM model and a Flask interface.',
    tools:'TensorFlow · Python · Flask · scikit-learn',
    focus:'I trained a neural network on CIC-IDS2017 flow records, then built a Flask interface that accepts flow features and displays the predicted traffic class.',
    result:'The evaluation covered 113,229 test flows. Accuracy reached 97.41% and weighted F1 was 0.97. Macro F1 was just 0.59 because rare classes had few examples.',
    lesson:'Looking at scores for individual classes exposed gaps hidden by aggregate accuracy. This is a classification experiment on a benchmark dataset.'}
];
const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
function artwork(id) {
  // Original vector illustrations for the case studies. The product examples use sample data.
  const defs='<defs><linearGradient id="grad" x2=".9" y2="1"><stop stop-color="#292f46"/><stop offset="1" stop-color="#080a14"/></linearGradient><linearGradient id="chip"><stop stop-color="#9699b0"/><stop offset=".42" stop-color="#fffffa"/><stop offset="1" stop-color="#aaafc9"/></linearGradient><linearGradient id="metal" x2=".7" y2=".9"><stop stop-color="white"/><stop offset=".27" stop-color="#82f2fa"/><stop offset=".59" stop-color="#13799c"/><stop offset=".83" stop-color="#64e5fe"/><stop offset="1" stop-color="#f1ffff"/></linearGradient><linearGradient id="card" x2="1" y2=".7"><stop stop-color="#6e92ff"/><stop offset="1" stop-color="#1438d4"/></linearGradient><linearGradient id="talk" x2="1" y2=".5"><stop stop-color="#560c72"/><stop offset="1" stop-color="#201246"/></linearGradient><radialGradient id="night"><stop stop-color="#086b8d"/><stop offset=".93" stop-color="#061c36"/></radialGradient><filter id="soft" x="-40%" y="-40%" width="180%" height="200%"><feDropShadow dx="2" dy="25" stdDeviation="18" flood-opacity=".24"/></filter></defs>';
  let art='';
  if (id==='fraud') {
    art='<rect width="720" height="445" fill="url(#card)"/><g fill="none" stroke="white" opacity=".32">'+repeat(28,i=>'<path d="M-50 '+(350+i*9)+'Q110 '+(-210+i*11)+' 410 '+(195+i*7)+' T810 '+(54+i*10)+'"/>')+'</g>'+
    '<g filter="url(#soft)"><g transform="rotate(-13 360 222)"><rect x="157" y="92" width="406" height="260" rx="25" fill="url(#grad)" stroke="#566688" stroke-width="1.6"/><g fill="none" stroke="#768fcc" opacity=".23">'+repeat(24,i=>'<path d="M'+(182+i*8)+' 344Q'+(395+i*3)+' 182 548 '+(317-i*8)+'"/>')+'</g><rect x="191" y="183" width="58" height="44" rx="9" fill="url(#chip)"/><path d="M210 183v44m20-44v44m-39-30h19m-19 15h19m20 0h19m-19-15h19" stroke="#797580" fill="none"/><text x="191" y="145" font-size="22" fill="white" font-weight="640">Fraud Detector</text><text x="191" y="305" font-family="DM,monospace" letter-spacing="2" font-size="22" fill="#eef2ff">••••  ••••  ••••  0317</text><circle cx="495" cy="133" r="17" fill="#f5f7ff"/><circle cx="517" cy="133" r="17" fill="#a7befa" opacity=".82"/></g></g>'+
    '<g transform="translate(530 286)"><circle r="66" fill="#ff6443" opacity=".2" class="radar"/><circle r="49" fill="#fc663f" stroke="#ffb89d" stroke-width="2"/><path d="M0-21v24m0 15v1" stroke-width="9" stroke="white" stroke-linecap="round"/></g>';
  }else if(id==='hire'){
    art='<rect width="720" height="445" fill="#d7dcff"/><circle cx="620" cy="42" r="240" fill="#c7ceff"/><circle cx="134" cy="448" r="217" fill="#bdc6ff"/>'+
    '<g filter="url(#soft)"><g transform="rotate(-9 302 240)"><rect x="170" y="60" width="281" height="336" rx="13" fill="white"/><circle cx="221" cy="119" r="28" fill="#e0e6ff"/><circle cx="221" cy="111" r="10" fill="#637bfa"/><path d="M202 138q19-32 38 0q-17 16-38 0" fill="#637bfa"/><text x="264" y="117" font-size="22" font-weight="730" fill="#161b38">HireSense</text><text x="264" y="138" font-size="14" fill="#5b6681">Sample résumé</text>'+
    repeat(3,i=>'<g transform="translate(198 '+(181+i*66)+')"><rect width="84" height="8" rx="4" fill="#424d68"/><rect y="18" width="217" height="6" rx="3" fill="#ccd4e4"/><rect y="32" width="'+(175-i*22)+'" height="6" rx="3" fill="#dee3f3"/></g>')+'</g></g>'+
    '<g filter="url(#soft)"><g transform="rotate(9 480 210)"><rect x="376" y="119" width="198" height="214" fill="#254bfa" rx="23"/><g text-anchor="middle" fill="white"><text x="475" y="160" font-size="18" font-weight="560">Skill match</text><circle cx="475" cy="242" r="53" fill="none" stroke="#5775fa" stroke-width="12"/><circle cx="475" cy="242" r="53" fill="none" stroke="#c6fa7b" stroke-width="12" stroke-linecap="round" stroke-dasharray="286 333" transform="rotate(-90 475 242)"/><text x="475" y="252" font-size="29" font-weight="620">86%</text></g></g></g>';
  }else if(id==='meet'){
    art='<rect width="720" height="445" fill="url(#talk)"/><g fill="none" stroke="#bc8aff" opacity=".21">'+repeat(17,i=>'<ellipse cx="360" cy="229" rx="'+(240+i*15)+'" ry="'+(65+i*13)+'" transform="rotate(-19 360 220)"/>')+'</g><g fill="#fff" text-anchor="middle"><text x="360" y="113" font-size="37" font-weight="610" letter-spacing="-2">MeetScribe</text></g>'+
    repeat(63,i=>{let x=81+i*9,h=Math.round(15+Math.pow(Math.sin(i*.36),2)*Math.sin(i*.05)**.5*115+10*Math.cos(i*5));return '<rect x="'+x+'" y="'+(217-h/2)+'" width="5" height="'+h+'" rx="2.5" class="bar" style="animation-delay:-'+(i*.12).toFixed(2)+'s" fill="'+(i<26?'#e49eff':i<43?'#fff':'#a084ff')+'"/>'})+
    '<rect x="212" y="320" width="296" height="52" rx="26" fill="#f2edff"/><circle cx="246" cy="346" r="7" fill="#933bde"/><text x="267" y="353" font-weight="600" font-size="20" fill="#361057">Meeting summary</text>';
  }else{
    art='<rect width="720" height="445" fill="url(#night)"/>'+
    repeat(56,i=>{let x=6+(i*157)%712,y=12+(i*i*31)%427;return '<path d="M'+x+' '+y+' l'+((i%3+1)*32)+' '+(i%2?42:-52)+' '+(i%2?45:-10)+' 0" stroke="#78ecff" fill="none" opacity=".26"/><circle cx="'+x+'" cy="'+y+'" r="'+(i%4+1)+'" fill="#9affff" opacity=".7"/>'})+
    '<circle cx="360" cy="225" r="173" fill="none" stroke="#5cdbfc" opacity=".55" stroke-dasharray="2 10" stroke-width="3"/><g filter="url(#soft)"><path d="M360 75Q406 112 485 126C480 264 465 300 360 366C255 300 240 264 235 126Q314 112 360 75Z" fill="#172b52" fill-opacity=".95" stroke="url(#metal)" stroke-width="14"/><path d="M360 94Q406 130 467 141C450 254 444 284 360 344Z" fill="#244570" opacity=".7"/><path d="M303 216l42 41 74-81" fill="none" stroke="url(#metal)" stroke-width="25" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  return '<div class="visual" aria-hidden="true"><svg viewBox="0 0 720 445" preserveAspectRatio="xMidYMid slice">'+(id==='fraud'?defs:'')+art+'</svg></div>';
}
function links(p) {
  return '<div class="project-links">'+(p.live?'<a href="'+demos+p.live+'">Live demo <svg class="icon" aria-hidden="true"><use href="#out"/></svg></a>':'')+'<a href="'+github+p.repo+'"><svg class="icon"><use href="#gh"/></svg>Source code</a></div>';
}
const gallery=el('projects');
gallery.innerHTML=projects.map(p=>'<article class="project reveal" data-category="'+p.group+'">'+artwork(p.id)+'<div class="project-caption"><div><h3><button class="project-name" data-open="'+p.id+'" aria-label="Read the '+p.name+' case study">'+p.name+'</button></h3><p>'+p.text+'</p></div><span class="plus"><svg class="icon"><use href="#plus"/></svg></span></div>'+links(p)+'</article>').join('');
// Share vector paints between cards, including when a filter hides the first project.
$('.defs').append($('.visual defs'));
const modal=el('project-dialog');
$$('[data-open]').forEach(btn=>btn.addEventListener('click',()=>{
  const p=projects.find(v=>v.id===btn.dataset.open);
  const artworkClone=btn.closest('article').querySelector('.visual').cloneNode(true);
  const body=$('.project-body');
  body.innerHTML='<div class="project-text"><h2 id="project-title">'+p.name+'<span>.</span></h2><p class="tools">'+p.tools+'</p><p>'+p.focus+'</p><h3>'+(p.group==='ml'?'Test results':'How it works')+'</h3><p>'+p.result+'</p><p>'+p.lesson+'</p>'+links(p)+'</div>';
  body.prepend(artworkClone);modal.showModal();modal.scrollTop=0;
}));
$$('[data-filter]').forEach(btn=>btn.onclick=()=>{
  $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',b===btn));
  $$('.project').forEach((a,i)=>{
    a.hidden=btn.dataset.filter!=='all'&&btn.dataset.filter!==a.dataset.category;
    if(!a.hidden){a.classList.remove('ready');if(!reduce.matches)a.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:420,delay:i*38,fill:'backwards',easing:'ease-out'});}
  });
});
$$('dialog').forEach(d=>{
  $('.close',d).onclick=()=>d.close();
  d.onclick=e=>{if(e.target===d)d.close()};
});
el('write').onclick=()=>el('composer').showModal();
el('email-form').onsubmit=e=>{
  e.preventDefault();
  const v=new FormData(e.target);
  const message=v.get('message').trim()+'\n\n'+v.get('sender').trim()+'\n'+v.get('email').trim();
  const url='mailto:vijuaswin03@gmail.com?subject='+encodeURIComponent('Portfolio inquiry from '+v.get('sender').trim())+'&body='+encodeURIComponent(message);
  location.href=url;
};
$('.copy').onclick=async()=>{
  const feedback=$('.copy-result');
  try{await navigator.clipboard.writeText('vijuaswin03@gmail.com');feedback.textContent='Email copied.'}
  catch{const r=document.createRange();r.selectNodeContents($('.address a'));const s=getSelection();s.removeAllRanges();s.addRange(r);feedback.textContent='Email selected. Copy it to your clipboard.'}
  setTimeout(()=>feedback.textContent='',3500)
};
const mast=$('.mast'), hamburger=$('.hamburger');
function menu(open){
  mast.classList.toggle('expanded',open);hamburger.setAttribute('aria-expanded',open);hamburger.setAttribute('aria-label',open?'Close menu':'Open menu');
}
hamburger.onclick=()=>menu(!mast.classList.contains('expanded'));
document.addEventListener('click',e=>{if(!hamburger.contains(e.target))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&mast.classList.contains('expanded')){menu(false);hamburger.focus()}});
// Direct navigation and keyboard focus should never wait for a scroll reveal.
document.addEventListener('click',e=>{
  const link=e.target.closest('a[href^="#"]');
  if(link)el(link.hash.slice(1))?.querySelectorAll('.ready').forEach(n=>n.classList.remove('ready'));
});
document.addEventListener('focusin',e=>e.target.closest('.ready')?.classList.remove('ready'));
const sections=$$('main>section'),navLinks=$$('#menu a');
const scene=$('.scene'),home=$('.hero');
let pending=false;
function onFrame(){
  const y=scrollY;
  mast.classList.toggle('scrolled', y>22);
  let active=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.35).pop()||home;
  if(innerHeight+y>=document.documentElement.scrollHeight-8)active=el('contact');
  navLinks.forEach(link=>{if(link.hash==='#'+active.id)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current')});
  if(!reduce.matches&&y<=home.offsetHeight+150)scene.style.setProperty('--scroll',(y/home.offsetHeight).toFixed(4));
  pending=false;
}
function moved(){if(!pending){pending=true;requestAnimationFrame(onFrame)}}
addEventListener('scroll',moved,{passive:true});addEventListener('resize',moved);onFrame();
home.addEventListener('pointermove',e=>{
  if(reduce.matches||e.pointerType==='touch')return;
  scene.style.setProperty('--shiftx',(e.clientX/innerWidth-.5)*22+'px');
  scene.style.setProperty('--shifty',(e.clientY/innerHeight-.5)*21+'px');
});
const clock=new Intl.DateTimeFormat('en-US',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'2-digit',hour12:true});
const tick=()=>el('clock').textContent=clock.format(new Date());
tick();setInterval(tick,10000);
const observer=new IntersectionObserver(items=>items.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.remove('ready');observer.unobserve(entry.target)}
}),{rootMargin:"0px 0px 90px 0px"});
if(!reduce.matches)$$('.reveal').forEach(n=>{if(n.closest('section')?.id!==location.hash.slice(1)&&n.getBoundingClientRect().top>innerHeight){n.classList.add('ready');observer.observe(n)}});
let stats={public_repos:11,prs_merged:82,total_contributions:1068,longest:19,fetched_at:"2026-12-29T15:38:36Z"};
function drawStats(animate){
  const outputs=$$('[data-stat]');
  const nf=new Intl.NumberFormat('en-US');
  const start=performance.now();
  function frame(now){
    const k=animate&&!reduce.matches?1-Math.pow(1-Math.min((now-start)/950,1),3):1;
    outputs.forEach(e=>e.textContent=nf.format(Math.round(k*stats[e.dataset.stat])));
    if(k<1)requestAnimationFrame(frame)
  }
  frame(start);
  el('asof').textContent='Updated '+new Date(stats.fetched_at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'Asia/Kolkata'});
}
drawStats(false);
const io=new IntersectionObserver(entries=>{if(entries[0].isIntersecting){drawStats(true);io.disconnect()}},{threshold:.18});io.observe($('.stats'));
fetch("https://raw.githubusercontent.com/vijuu03/vijuu03/main/datastory_data.json",{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>r.ok?r.json():null).then(d=>{
  if(!d||d.username!=='vijuu03'||!d.streaks||!(Date.parse(d.fetched_at)>=Date.parse(stats.fetched_at)))return;
  const values={public_repos:d.public_repos,prs_merged:d.prs_merged,total_contributions:d.total_contributions,longest:d.streaks.longest};
  if(!Object.values(values).every(v=>Number.isInteger(v)&&v>=0))return;
  stats={...values,fetched_at:d.fetched_at};drawStats(false);
}).catch(()=>{});
