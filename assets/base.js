{
// file, caption, group, width/height
const photos=[
["family","Anniversary service, 2025","church",1.78],["service","A service in the hall","church",1.33],["preach3","Preaching at the anniversary, 2025","church",.563],
["out9522","Praying in a circle by the fountain, March 2024","outreach",1.78],["ladies","Women and girls of the church","church",2.02],["out9517","Holding the Matthew 11:28 banner, March 2024","outreach",1.78],
["preach1","Preaching at the anniversary, 2025","church",1.78],["out9515","Talking with a passer-by, March 2024","outreach",.563],["out9520","Holding the John 3:36 banner, March 2024","outreach",1.78],
["hall","Group photo in the hall, 2025","church",1.93],["out9512","“Jesus gives eternal life”, town centre, March 2024","outreach",.563],["out9513","Holding the Romans 6:23 banner, March 2024","outreach",1.015],
["group2023","Group photo, December 2023","church",1.19],["out9518","Beside the shops with the “eternal life” banner, March 2024","outreach",1.78],["preach2","Preaching at the anniversary, 2025","church",1.78],
["early2","A Sunday service, 2021","church",1.33],["out9514","“Jesus gives peace”, March 2024","outreach",.563],["out9519","Placards in the town centre, March 2024","outreach",1.318],
["early3","Group photo, 2021","church",1.565],["out9521","Handing out leaflets in the rain, March 2024","outreach",.563],["out9516","Speaking with shoppers, March 2024","outreach",1.518],
["early1","Group photo, 2021","church",1.33],["early4","Group photo, 2021","church",1.73]];
const $=s=>document.querySelector(s), g=$('#photos');
if(g){
  const first=+g.dataset.first||9; let group='all', all=false, list=[], at=0;
  const box=document.createElement('dialog'); box.className='viewer'; box.setAttribute('aria-label','Photo viewer');
  box.innerHTML='<img alt=""><div><button data-s="-1" aria-label="Previous photo">←</button><button data-s="1" aria-label="Next photo">→</button><button data-close>Close</button></div>';
  document.body.append(box);
  const show=i=>{at=(i+list.length)%list.length;const[f,c]=list[at];const im=box.querySelector('img');im.src=`assets/${f}.webp`;im.alt=c};
  const draw=()=>{list=photos.filter(p=>group==='all'||p[2]===group);
    const n=all?list.length:Math.min(first,list.length);
    g.innerHTML=list.slice(0,n).map(([f,c,,r],i)=>`<button class="shot" style="--r:${r}" data-i="${i}" aria-label="Enlarge: ${c}"><img src="assets/${f}.webp" alt=""></button>`).join('');
    $('#more').hidden=n>=list.length; $('#more').textContent=`Show all ${list.length} photos`};
  g.addEventListener('click',e=>{const b=e.target.closest('.shot');if(b){show(+b.dataset.i);box.showModal()}});
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;b.dataset.s?show(at+ +b.dataset.s):box.close()});
  box.addEventListener('keydown',e=>{if(e.key==='ArrowRight')show(at+1);if(e.key==='ArrowLeft')show(at-1)});
  $('#more').onclick=()=>{all=true;draw()};
  document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{group=b.dataset.g;all=false;
    document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()});
  draw();
}
const m=$('.menu'),n=$('#nav');
if(m){m.onclick=()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'};
  n.addEventListener('click',e=>{if(e.target.closest('a')&&n.classList.contains('open'))m.click()})}
const f=$('form');
if(f){
  const say={name:'Enter your name so we know who is writing.',email:'Enter an email address we can reply to, such as name@example.com.',message:'Write a short message before sending.'};
  const check=k=>{const e=$('#'+k),bad=!e.value.trim()||!e.checkValidity();e.setAttribute('aria-invalid',bad);$('#'+k+'-err').textContent=bad?say[k]:'';return bad};
  f.addEventListener('submit',e=>{e.preventDefault();const bad=Object.keys(say).filter(check);
    $('.sent').textContent=bad.length?'':'This is a design preview, so nothing was sent. To reach the church today, ring +44 7718 822229.';
    if(bad.length)$('#'+bad[0]).focus()});
  Object.keys(say).forEach(k=>$('#'+k).addEventListener('input',()=>{if($('#'+k).getAttribute('aria-invalid')==='true')check(k)}));
}
// Regular weekly pattern, shared by the calendar and the next meeting bar.
// Add a line to `changes` to override one date, such as '2027-03-26':'Good Friday, 10 am'.
const changes={}, everyYear={'12-25':'Ring to check','01-01':'Ring to check'};
const pad=n=>String(n).padStart(2,'0');
const overridden=d=>{const md=`${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`;return changes[`${d.getUTCFullYear()}-${md}`]||everyYear[md]};
const meeting=d=>{const w=d.getUTCDay();
  if(w===0)return{c:'sun',i:'book',s:'Service',t:'10 am',name:'Sunday Service',from:600,to:750,time:'10 am to 12:30 pm',where:'Larwood School, SG1\u00a05BZ. Sunday School is at 9:15 am.',map:true,verse:'“Let the word of Christ dwell in you richly; in all wisdom teaching and admonishing one another with psalms, hymns, and spiritual songs, singing with grace in your heart to the Lord.”',ref:'Colossians 3:16'};
  if(w===5)return{c:'fri',i:'house',s:'Prayer',t:'7:30 pm',name:'Evening Meeting and Fasting Prayer',from:1170,to:1230,time:'7:30 to 8:30 pm',where:'House cottage meeting. Ring us for the address.',verse:'“For where two or three are gathered together in my name, there I am in the middle of them.”',ref:'Matthew 18:20'};
  if(w===6&&d.getUTCDate()<=7)return{c:'sat',i:'flame',s:'Youth',t:'2 pm',name:'ECHO Youth Meeting',from:840,to:1020,time:'2 to 5 pm',where:'Ring us to ask where we are meeting.',verse:'“Let no man despise your youth; but be an example to those who believe, in word, in your way of life, in love, in spirit, in faith, and in purity.”',ref:'1 Timothy 4:12'}};
const ukNow=()=>Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',hourCycle:'h23'}).formatToParts(new Date()).map(x=>[x.type,+x.value]));
const nextMeeting=u=>{const mins=u.hour*60+u.minute;
  for(let k=0;k<30;k++){const d=new Date(Date.UTC(u.year,u.month-1,u.day+k)),m=meeting(d);if(m&&!overridden(d)&&(k||mins<m.to))return{...m,d,on:!k&&mins>=m.from}}};
const longDate=d=>new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long'}).format(d);
const nb=t=>t.replace(/ (am|pm)/g,'\u00a0$1');
const RING='tel:+447718822229', MAPS='https://www.google.com/maps/dir/?api=1&destination=Larwood+School+Larwood+Dr+Stevenage+SG1+5BZ';
const setAction=(a,map)=>{a.href=map?MAPS:RING;a.textContent=map?'Get directions':'Ring +44 7718 822229'};
const nx=$('#next');
if(nx){const u=ukNow(),m=nextMeeting(u),days=Math.round((m.d-Date.UTC(u.year,u.month-1,u.day))/864e5);
  nx.querySelector('.lab').textContent=m.on?'On now':'Next meeting: '+(days===0?'today':days===1?'tomorrow':`in ${days} days`);
  nx.querySelector('h2').textContent=m.name;nx.querySelector('.day').textContent=longDate(m.d)+', '+nb(m.time);
  nx.querySelector('.where').textContent=m.where;setAction(nx.querySelector('.btn'),m.map)}

// Lighthouse: plan your Sunday
const plan=$('#plan');
if(plan){
  const u=ukNow(),d=new Date(Date.UTC(u.year,u.month-1,u.day));
  if(d.getUTCDay()===0&&u.hour*60+u.minute>=600)d.setUTCDate(d.getUTCDate()+7);else d.setUTCDate(d.getUTCDate()+(7-d.getUTCDay())%7);
  const pick={who:'me',lang:'en'};
  const lang={ml:'The service is mainly in Malayalam.',en:'The service is mainly in Malayalam and is translated into English for you.',hi:'We sing in Hindi and Tamil as well as Malayalam, and the service is translated into English.'};
  const draw=()=>{
    const kids=pick.who==='family';
    $('#planout h3').textContent='Your plan for '+longDate(d);
    $('#planout ol').innerHTML=(kids?[['9:15 am','Bring your children to Sunday School. It runs until 10 am.']]:[])
      .concat([['10 am','The Sunday Service begins. '+lang[pick.lang]],['12:30 pm','The service ends.']]).map(([t,x])=>`<li><b>${nb(t)}</b><span>${x}</span></li>`).join('');
    plan.querySelectorAll('[data-k]').forEach(b=>b.setAttribute('aria-pressed',pick[b.dataset.k]===b.dataset.v))};
  plan.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){pick[b.dataset.k]=b.dataset.v;draw()}});
  draw();
}

// Welcome: choose a verse
const vs=$('#verses');
if(vs){
  const V={rest:['“Come to me, all you who labor and are heavily burdened, and I will give you rest.”','Matthew 11:28','A bench beside a tree at sunset'],
    peace:['“Peace I leave with you. My peace I give to you; not as the world gives, give I to you. Don’t let your heart be troubled, neither let it be fearful.”','John 14:27','A still lake at sunrise'],
    hope:['“Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope, in the power of the Holy Spirit.”','Romans 15:13','Sunlight over green hills'],
    strength:['“Don’t you be afraid, for I am with you. Don’t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.”','Isaiah 41:10','A tall rock face against a blue sky']};
  const im=vs.querySelector('img');let loaded=false;
  const choose=k=>{const[t,r,alt]=V[k];im.src=`assets/${k}.webp`;im.alt=alt;vs.querySelector('blockquote').textContent=t;vs.querySelector('.ref').textContent=r;
    vs.querySelector('[data-pray]').dataset.pray=`Please pray for me. I need ${k}.`;
    vs.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===k))};
  vs.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b)choose(b.dataset.v)});
  new IntersectionObserver((e,o)=>{if(e[0].isIntersecting&&!loaded){loaded=true;o.disconnect();Object.keys(V).forEach(k=>{new Image().src=`assets/${k}.webp`})}},{rootMargin:'600px'}).observe(vs);
}

// "Ask us to pray" links open the form with the message started
document.querySelectorAll('[data-pray]').forEach(a=>a.addEventListener('click',e=>{const m=$('#message');if(!m)return;e.preventDefault();
  if(!m.value.trim()||m.dataset.auto===m.value){m.value=a.dataset.pray+' ';m.dataset.auto=m.value}
  if(!$('#subject').value)$('#subject').value='Prayer request';
  $('form').scrollIntoView({block:'center'});$('#name').focus({preventScroll:true})}));
document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{const was=b.textContent;
  try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Address copied'}catch{b.textContent='Could not copy. Press and hold the address instead.'}
  setTimeout(()=>b.textContent=was,2500)});

const cal=$('#cal');
if(cal){
  const uk=ukNow();
  let y=uk.year, mo=uk.month-1, sel=nextMeeting(uk).d;
  const key=d=>d.toISOString().slice(0,10), pane=$('#day');
  const detail=()=>{const o=overridden(sel),m=meeting(sel)||{};
    pane.className=o?'chg':m.c;pane.querySelector('h3').textContent=o?longDate(sel):m.name;
    pane.querySelector('.day').textContent=o?'We may not meet at the usual time on this day.':longDate(sel)+', '+nb(m.time);
    pane.querySelector('.where').textContent=o?'Ring us before you travel.':m.where;
    setAction(pane.querySelector('.btn'),!o&&m.map);
    pane.querySelector('blockquote').textContent=o?'':m.verse;pane.querySelector('.ref').textContent=o?'':m.ref};
  const draw=()=>{
    const start=new Date(Date.UTC(y,mo,1)), days=new Date(Date.UTC(y,mo+1,0)).getUTCDate(), lead=(start.getUTCDay()+6)%7;
    $('#month').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',month:'long',year:'numeric'}).format(start);
    let h=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="dow">${d}</div>`).join('')+'<div class="none"></div>'.repeat(lead);
    for(let d=1;d<=days;d++){
      const day=new Date(Date.UTC(y,mo,d)),o=overridden(day),m=o?null:meeting(day),today=y===uk.year&&mo===uk.month-1&&d===uk.day;
      const c=`${o?'chg':m?m.c:''}${today?' today':''}`,cur=today?' aria-current="date"':'';
      const label=`<b>${d}</b>${o?`<span>${o}</span>`:m?`<svg class="ico" aria-hidden="true"><use href="#i-${m.i}"/></svg><span>${m.s} ${nb(m.t)}</span>`:''}${today?'<i>Today</i>':''}`;
      h+=o||m?`<button class="${c}" data-d="${key(day)}" aria-pressed="${key(day)===key(sel)}"${cur}>${label}</button>`:`<div class="${c}"${cur}>${label}</div>`}
    cal.innerHTML=h+'<div class="none"></div>'.repeat((7-(lead+days)%7)%7)};
  cal.addEventListener('click',e=>{const b=e.target.closest('[data-d]');if(!b)return;sel=new Date(b.dataset.d+'T00:00:00Z');
    cal.querySelectorAll('[data-d]').forEach(x=>x.setAttribute('aria-pressed',x===b));detail()});
  detail();
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mo+=+b.dataset.m;if(mo<0){mo=11;y--}if(mo>11){mo=0;y++}draw()});
  draw();
}
}
