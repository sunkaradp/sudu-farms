const menu=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');menu?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu?.setAttribute('aria-expanded','false');if(menu)menu.textContent='☰'}));document.getElementById('year').textContent=new Date().getFullYear();
const translations={en:{hero:'Good food begins<br>with <em>good soil.</em>',lead:'A closer connection between the people who grow your vegetables and the families who bring them home.',join:'Register your interest',how:'How it works',produce:'Our produce',journal:'Farm journal',visits:'Farm visits'},te:{hero:'మంచి ఆహారం మొదలయ్యేది<br><em>మంచి నేలతో.</em>',lead:'మీ కూరగాయలను పండించే రైతులకు, వాటిని ఇంటికి తీసుకెళ్లే కుటుంబాలకు మధ్య మరింత దగ్గరి అనుబంధం.',join:'మీ ఆసక్తిని నమోదు చేయండి',how:'ఇది ఎలా పనిచేస్తుంది',produce:'మా కూరగాయలు',journal:'పొలం విశేషాలు',visits:'పొలం సందర్శన'}};
let language='en';document.getElementById('langToggle').addEventListener('click',()=>{language=language==='en'?'te':'en';document.documentElement.lang=language;document.querySelector('.hero h1').innerHTML=translations[language].hero;document.querySelector('.hero-lead').textContent=translations[language].lead;document.querySelector('.hero-actions .button').innerHTML=translations[language].join+' <span>↗</span>';const links=document.querySelectorAll('.nav>a');[translations[language].how,translations[language].produce,translations[language].journal,translations[language].visits].forEach((v,i)=>links[i].textContent=v);document.getElementById('langToggle').textContent=language==='en'?'తెలుగు':'English';});
const form=document.getElementById('interestForm');form.addEventListener('submit',async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(form).entries());const message=['Hello SUDU FARMS! I would like to register interest in your Tirupati pilot.','Name: '+d.name,'Area / apartment: '+d.area,'Household: '+d.household,'Interested in: '+d.interest,'Preferred frequency: '+d.frequency].join('\n');const result=document.getElementById('formResult');try{await navigator.clipboard.writeText(message);result.textContent='Your message has been copied. You can now paste it into WhatsApp and send it to the SUDU FARMS team once the official contact number is announced.';}catch{result.textContent=message+' — Please copy this message and send it to the SUDU FARMS team when contact details are published.';}});


// Motion system: gentle scroll reveals and a basket-shaped desktop pointer.
if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('.section,.produce-card,.journal-card,.visit-copy,.pilot-layout,.closing').forEach(el=>el.classList.add('reveal-ready'));
  const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target);}
  }),{threshold:.12});
  document.querySelectorAll('.reveal-ready').forEach(el=>revealObserver.observe(el));
}
if(window.matchMedia('(hover:hover) and (pointer:fine)').matches){
  const pointer=document.createElement('div');
  pointer.className='basket-cursor';
  pointer.setAttribute('aria-hidden','true');
  pointer.innerHTML='<svg viewBox="0 0 48 48" fill="none"><path d="M8 19h32l-4 23H12L8 19Z" fill="#A96D3D" stroke="#542A20" stroke-width="2.5"/><path d="M5 18h38v5H5z" fill="#D6A45E" stroke="#542A20" stroke-width="2"/><path d="M15 18c1-10 17-10 18 0" stroke="#542A20" stroke-width="3" stroke-linecap="round"/><circle cx="18" cy="14" r="5" fill="#D64D36"/><path d="m18 8 2 3-4 0" fill="#527347"/><path d="M27 14c-1-8 9-9 10-1-1 7-8 8-10 1Z" fill="#6F7F45"/></svg>';
  document.body.appendChild(pointer);
  document.body.classList.add('basket-pointer');
  window.addEventListener('pointermove',e=>{pointer.style.left=e.clientX+'px';pointer.style.top=e.clientY+'px';pointer.classList.add('active');},{passive:true});
  document.addEventListener('pointerleave',()=>pointer.classList.remove('active'));
  document.addEventListener('pointerenter',()=>pointer.classList.add('active'));
}
