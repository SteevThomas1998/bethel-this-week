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
  box.innerHTML='<img alt=""><div><p></p><button data-s="-1" aria-label="Previous photo">←</button><button data-s="1" aria-label="Next photo">→</button><button data-close>Close</button></div>';
  document.body.append(box);
  const show=i=>{at=(i+list.length)%list.length;const[f,c]=list[at];const im=box.querySelector('img');im.src=`assets/${f}.webp`;im.alt=c;box.querySelector('p').textContent=c};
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
// Month calendar, from the regular weekly pattern. Add a line to `changes` to override a date.
const cal=$('#cal');
if(cal){
  const changes={/* '2026-12-25':'No meeting' */};
  const uk=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/London',year:'numeric',month:'numeric',day:'numeric'}).formatToParts(new Date()).map(x=>[x.type,+x.value]));
  let y=uk.year, mo=uk.month-1;
  const draw=()=>{
    const start=new Date(Date.UTC(y,mo,1)), days=new Date(Date.UTC(y,mo+1,0)).getUTCDate(), lead=(start.getUTCDay()+6)%7;
    $('#month').textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',month:'long',year:'numeric'}).format(start);
    let h=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(d=>`<div class="dow">${d}</div>`).join('')+'<div class="none"></div>'.repeat(lead);
    for(let d=1;d<=days;d++){
      const w=(lead+d-1)%7, id=`${y}-${String(mo+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`, today=y===uk.year&&mo===uk.month-1&&d===uk.day;
      const [c,t]=changes[id]?['chg',changes[id]]:w===6?['sun','Service 10 am']:w===4?['fri','Prayer 7:30 pm']:w===5&&d<=7?['sat','Youth 2 pm']:['',''];
      h+=`<div class="${c}${today?' today':''}"${today?' aria-current="date"':''}><b>${d}</b>${t?`<span>${t}</span>`:''}${today?'<i>Today</i>':''}</div>`}
    cal.innerHTML=h+'<div class="none"></div>'.repeat((7-(lead+days)%7)%7)};
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{mo+=+b.dataset.m;if(mo<0){mo=11;y--}if(mo>11){mo=0;y++}draw()});
  draw();
}
}
