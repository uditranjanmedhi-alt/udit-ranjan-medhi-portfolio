'use strict';
const {details,orgLogos,findings}=portfolio;
const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
const make=(tag,text='',cls='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;return el};
const format=n=>n.toLocaleString('en-IN',{maximumFractionDigits:1});
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const nav=$('#nav'), menu=$('#menu');
function toggleMenu(open){menu.setAttribute('aria-expanded',open);nav.classList.toggle('open',open)}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggleMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}});
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))toggleMenu(false)});
const links=all('nav a'), targets=links.map(a=>$(a.hash));
function active(){
 let n=targets.reduce((value,el,i)=>el.getBoundingClientRect().top<145?i:value,0);
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)n=links.length-1;
 links.forEach((a,i)=>i===n?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',active,{passive:true});active();
function switcher(key,select){
 const group=all('[data-'+key+']');
 group.forEach((b,i)=>b.onclick=()=>{group.forEach(el=>el.setAttribute('aria-pressed',el===b));select(i)})
}
switcher('timeline',i=>all('.event').forEach(el=>el.hidden=!!i&&+el.dataset.category!==i));
const screenImage=$('#screen-image');
switcher('screenshot',i=>{
 screenImage.src=i?'assets/workforce.jpg':'assets/lab.jpg';
 screenImage.alt=i?'Workforce planning in HR Simulate':'HR Simulate home dashboard'
});
const examples=[
 ['How many staff do we need today?',[['Daily visitors',500,3000,50,1500],['Visitors per employee',10,100,5,50],['Employees available',5,90,1,25]],(v,c,a)=>{
  const need=Math.ceil(v/c),diff=need-a;return ['Required staff',format(need),a/need,diff>0?diff+' more needed':diff<0?-diff+' above requirement':'Fully covered','Visitors ÷ individual capacity, rounded up. Coverage is capped at 100% on the bar.']}],
 ['How many candidates might accept?',[['Offers made',5,150,5,50],['Acceptance rate (%)',0,100,1,74]],(n,p)=>['Expected acceptances',format(n*p/100),p/100,'Out of '+n+' offers','Offers × acceptance rate. The result is an expected average.']],
 ['How many people could leave?',[['Starting headcount',50,1500,25,500],['Annual exit rate (%)',0,60,1,12]],(n,p)=>['Expected exits',format(n*p/100),p/100,'Over the next 12 months','Starting headcount × annual exit rate. Assumes no additional hiring.']],
 ['Does training cover its cost?',[['Programme cost (₹)',10000,300000,5000,80000],['Estimated benefit (₹)',0,400000,5000,120000]],(c,b)=>['Training ROI',format(100*(b-c)/c)+'%',b/c,'₹'+format(b-c)+' net benefit','Net benefit ÷ programme cost. The bar shows cost recovery up to break-even.']],
 ['How many reviews are still due?',[['Reviews assigned',10,500,10,200],['Completed (%)',0,100,1,85]],(n,p)=>['Reviews due',format(n-Math.round(n*p/100)),p/100,p+'% completed','Assigned reviews minus estimated completions, rounded to whole reviews.']],
 ['What would a pay increase cost?',[['Annual payroll (₹ lakh)',10,500,5,120],['Increase (%)',0,25,1,8]],(n,p)=>['Added annual cost','₹'+format(n*p/100)+'L',p/100,'₹'+format(n*(1+p/100))+' lakh total','Annual payroll × uniform raise. The bar shows the increase relative to current payroll.']],
 ['Can the team close its open cases?',[['Open cases',1,150,1,40],['Weekly capacity',1,100,1,28]],(n,c)=>['Cases left',format(Math.max(0,n-c)),c/n,'After one week','Open cases minus capacity, assuming no new cases and equal effort per case.']]
];
function run(i){
 const [question,settings,compute]=examples[i],fields=$('#fields');
 $('#question').textContent=question;fields.replaceChildren();
 const inputs=settings.map(([name,min,max,step,value],j)=>{
  const label=make('label'),range=make('input'),count=make('span');
  range.type='range';Object.assign(range,{min,max,step,value,id:'input-'+j});range.setAttribute('aria-label',name);
  range.oninput=update;label.append(make('span',name),count,range);fields.append(label);return range
 });
 function update(){
  const vals=inputs.map(input=>{input.previousElementSibling.textContent=format(+input.value);return +input.value});
  const [label,value,ratio,desc,math]=compute(...vals);
  $('#answer-label').textContent=label;$('#answer').textContent=value;$('#explain').textContent=desc;$('#math').textContent=math;
  $('.meter div').style.width=Math.min(1,ratio)*100+'%';
  $('#answer').setAttribute('aria-label',label+' '+value+'. '+desc)
 }
 $('#reset').onclick=()=>{inputs.forEach((input,j)=>input.value=settings[j][4]);update()};update()
}
switcher('module',run);run(0);
const panel=$('#panel'),body=$('#panel-body'),back=$('#back'),closeBtn=$('#close');
let stack=[],opener;
function chart(key){
 const [title,caption,max,rows,source]=findings[key],box=make('section','','chart');
 box.append(make('h3',title),make('p',caption));
 for(const [name,n] of rows){
  const row=make('div','','chartrow'),bar=make('div','','meter'),fill=make('div');
  fill.style.width=n/max*100+'%';bar.append(fill);row.append(make('span',name),make('strong',n+(max===100?'%':' / 5')),bar);box.append(row)
 }
 box.append(make('small',source));return box
}
function showImage(url,alt){
 const zoom=make('button','Enlarge image','btn stroke'),view=make('div','','scan'),img=make('img');
 img.src=url;img.alt=alt;zoom.setAttribute('aria-pressed','false');view.tabIndex=0;
 zoom.onclick=()=>{const big=view.classList.toggle('zoom');zoom.textContent=big?'Fit to panel':'Enlarge image';zoom.setAttribute('aria-pressed',big);view.scrollLeft=0;view.scrollTop=0};
 img.onclick=zoom.onclick;view.append(img);body.append(zoom,view)
}
const related={retail:'pantaloons',pantaloons:'retail',bank:'leave',leave:'bank',letter1:'pantaloons',letter2:'rupam',letter3:'joint',letter4:'gold',analytics:'leave',tech:'sim',ops:'bank',ta:'rupam'};
function openPanel(key){
 if(!panel.open){opener=document.activeElement;stack=[]}
 stack.push(key);body.replaceChildren();back.hidden=stack.length<2;
 const item=details[key],heading=make('h2',key==='preview'?screenImage.alt:item.title);heading.id='panel-title';
 if(key==='preview'){body.append(heading);showImage(screenImage.src,screenImage.alt)}
 else{
  const logos=make('div','','rowlogo');
  for(const [name,alt] of orgLogos[key]||[]){const image=make('img','','logo');image.src='assets/logos/'+name;image.alt=alt;logos.append(image)}
  if(logos.childElementCount)body.append(logos);
  body.append(make('p',item.category,'kicker'),heading,make('p',item.sub,'sub'),make('p',item.intro,'synopsis'));
  if(item.metrics?.length){
   const values=make('div','','values');
   for(const [n,l] of item.metrics){const v=make('div');v.append(make('b',n),make('small',l));values.append(v)}
   body.append(values)
  }
  if(item.scan)showImage('assets/letters/'+item.scan+'.webp','Excerpt from '+item.sub);
  if(findings[key])body.append(chart(key));
  for(const [title,lines] of item.sections){
   const section=make('section','','detail');section.append(make('h3',title));
   lines.forEach(line=>section.append(make('p',line)));body.append(section)
  }
  if(item.skills){const tags=make('div','','tags');item.skills.forEach(v=>tags.append(make('span',v,'tag')));body.append(tags)}
  for(const [label,url] of item.links||[]){const a=make('a',label+' ↗','btn stroke');Object.assign(a,{href:url,target:'_blank',rel:'noopener noreferrer'});body.append(a)}
  const dest=item.related||related[key];
  if(dest&&!stack.includes(dest)){const b=make('button','Explore '+details[dest].title+' →','inline');b.onclick=()=>openPanel(dest);body.append(b)}
 }
 if(!panel.open)panel.showModal();panel.scrollTop=0;closeBtn.focus({preventScroll:true})
}
all('[data-open]').forEach(el=>{el.setAttribute('aria-haspopup','dialog');el.onclick=()=>openPanel(el.dataset.open)});
$('#open-screen').onclick=()=>openPanel('preview');
back.onclick=()=>{stack.pop();openPanel(stack.pop())};closeBtn.onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel&&e.clientX<panel.getBoundingClientRect().left)panel.close()};
panel.onclose=()=>opener?.focus({preventScroll:true});
const copy=$('#copy'),original=copy.innerHTML;let timer;
copy.onclick=async()=>{try{await navigator.clipboard.writeText($('.email').textContent);copy.textContent='Email copied'}catch{window.getSelection().selectAllChildren($('.email'));copy.textContent='Email selected for copying'}clearTimeout(timer);timer=setTimeout(()=>copy.innerHTML=original,3000)};
if(!motion.matches){
 const observer=new IntersectionObserver(entries=>{for(const {target,isIntersecting} of entries)if(isIntersecting){
  observer.unobserve(target);const start=performance.now(),num=+target.dataset.count;
  const tick=now=>{const f=Math.min(1,(now-start)/680);target.textContent=format(Math.round(num*(1-(1-f)**3)));if(f<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)
 }});
 all('[data-count]').forEach(el=>observer.observe(el));
 if(matchMedia('(hover:hover) and (pointer:fine)').matches)all('.tilt').forEach(el=>{
  let bounds;el.onpointerenter=()=>bounds=el.getBoundingClientRect();
  el.onpointermove=e=>{if(!bounds||e.pointerType==='touch'||motion.matches)return;let depth=el.matches('.photo')?11:5;
   el.style.setProperty('--rx',((bounds.top-e.clientY)/bounds.height+.5)*depth+'deg');el.style.setProperty('--ry',((e.clientX-bounds.left)/bounds.width-.5)*depth+'deg')};
  el.onpointerleave=el.onpointercancel=()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry')}
 })
}
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('ready')));
