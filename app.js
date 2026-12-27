(()=>{
if('scrollRestoration' in history)history.scrollRestoration='manual';if(!location.hash)window.scrollTo(0,0);
const D=document,H=D.documentElement,page=D.body.dataset.page||'home';
const LG=(H.lang||'nl').slice(0,2),RT=LG=='nl'?'':'../';
const I={nl:{over:'Over Blackoak',home:'Home',view:'BEKIJK',thanks:'Bedankt. We nemen snel contact met je op.',tag:'Vastgoed. Voor generaties.',aidn:'Digitaal geregeld door',aidna:'Digitaal geregeld door aidn (opent in een nieuw tabblad)',
 wait:'Even geduld: neem rustig de tijd om het formulier in te vullen.',sent:'Je bericht is al verstuurd. Dank je.',req:'Vul je naam, een geldig e-mailadres en een bericht (minstens 10 tekens) in.',links:'Je bericht bevat te veel links.',busy:'Bezig met versturen…',fail:'Versturen lukte niet. Mail ons gerust rechtstreeks: info@black-oak.be',
 pasent:'Uw aanvraag is al verstuurd. Dank u.',pareq:'Vul uw naam, een geldig e-mailadres, uw profiel en een korte motivatie (minstens 10 tekens) in, en aanvaard de voorwaarden.',palinks:'Uw motivatie bevat te veel links.',pafail:'Versturen lukte niet. Mail ons gerust: info@black-oak.be',pasubj:'Private Access aanvraag — ',home_aria:'Blackoak Capital home'},
fr:{over:'À propos',home:'Accueil',view:'VOIR',thanks:'Merci. Nous vous recontacterons rapidement.',tag:'L’immobilier. Pour des générations.',aidn:'Le digital, géré par',aidna:'Le digital, géré par aidn (s’ouvre dans un nouvel onglet)',
 wait:'Un instant : prenez le temps de compléter le formulaire.',sent:'Votre message a déjà été envoyé. Merci.',req:'Veuillez indiquer votre nom, une adresse e-mail valide et un message (au moins 10 caractères).',links:'Votre message contient trop de liens.',busy:'Envoi en cours…',fail:'L’envoi a échoué. Écrivez-nous directement : info@black-oak.be',
 pasent:'Votre demande a déjà été envoyée. Merci.',pareq:'Veuillez indiquer votre nom, une adresse e-mail valide, votre profil et une courte motivation (au moins 10 caractères), et accepter les conditions.',palinks:'Votre motivation contient trop de liens.',pafail:'L’envoi a échoué. Écrivez-nous : info@black-oak.be',pasubj:'Demande Private Access (FR) — ',home_aria:'Blackoak Capital accueil'},
en:{over:'About',home:'Home',view:'VIEW',thanks:'Thank you. We will be in touch shortly.',tag:'Real estate. For generations.',aidn:'Digital, handled by',aidna:'Digital, handled by aidn (opens in a new tab)',
 wait:'One moment: please take your time to complete the form.',sent:'Your message has already been sent. Thank you.',req:'Please enter your name, a valid email address and a message (at least 10 characters).',links:'Your message contains too many links.',busy:'Sending…',fail:'Sending failed. Please email us directly: info@black-oak.be',
 pasent:'Your request has already been sent. Thank you.',pareq:'Please enter your name, a valid email address, your profile and a short motivation (at least 10 characters), and accept the terms.',palinks:'Your motivation contains too many links.',pafail:'Sending failed. Please email us: info@black-oak.be',pasubj:'Private Access request (EN) — ',home_aria:'Blackoak Capital home'}}[LG]||{};
const PG=(location.pathname.split('/').pop()||'index.html');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const NAV=[['residential.html','Residential','residential'],['commercial.html','Commercial','commercial'],['over.html',I.over,'over'],['heritage.html','Heritage','heritage'],['contact.html','Contact','contact']];
const logo='<span>Blackoak</span><span>Capital</span>';const sub={residential:'Residential',commercial:'Commercial'}[page];const hlogo=logo+(sub?`<small>${sub}</small>`:'');
D.getElementById('hdr').innerHTML=`<header class="nav ${D.body.dataset.dark?'dark':''}"><a href="index.html" class="logo mag" aria-label="${I.home_aria}">${hlogo}</a>
<nav class="links">${NAV.map(n=>`<a class="ul ${n[2]==page?'on':''}" href="${n[0]}">${n[1]}</a>`).join('')}</nav>
<a class="pa ul" href="contact.html">Private access →</a><div class="lang">${['nl','fr','en'].map(l=>`<a class="${l==LG?'on':''}" hreflang="${l}" lang="${l}" href="${RT}${l=='nl'?'':l+'/'}${PG}">${l.toUpperCase()}</a>`).join('')}</div>
<button class="burger" aria-label="Menu"><i></i><i></i></button></header>
<div class="overlay"><a class="big" href="index.html">${I.home}</a>${NAV.map(n=>`<a class="big" href="${n[0]}">${n[1]}</a>`).join('')}<p class="lbl">Private access → &nbsp; · &nbsp; ${['nl','fr','en'].map(l=>`<a href="${RT}${l=='nl'?'':l+'/'}${PG}" style="${l==LG?'opacity:1':'opacity:.6'}">${l.toUpperCase()}</a>`).join(' / ')}</p></div>
<div class="curtain"></div><div class="cur"></div><div class="ring"><b>${I.view}</b></div><div class="toast">${I.thanks}</div>`;
D.getElementById('ftr').outerHTML=`<footer><div class="top"><a href="index.html" class="logo caps">${logo}</a><div class="fl">${NAV.map(n=>`<a class="ul" href="${n[0]}">${n[1]}</a>`).join('')}<a class="ul" href="contact.html">Private access</a></div><p class="lbl meta">Real estate.<br>Long term value.</p><p class="lbl meta">Sparrendreef 120 bus 21<br>8300 Knokke-Heist<br><a class="ul" href="mailto:info@black-oak.be">info@black-oak.be</a></p></div><div class="big">Blackoak</div><div class="bot"><span>© 2026 Black Oak Capital BV · BTW BE 0730.923.011 · Est. 2019</span><span>${I.tag}</span></div><div style="margin-top:14px;font-size:12px;opacity:.7"><a href="https://aidn.be" target="_blank" rel="nofollow noopener" aria-label="${I.aidna}" style="display:inline-flex;align-items:center;gap:8px;min-height:32px;color:inherit;text-decoration:none">${I.aidn}<svg viewBox="0 0 78.5 24" width="64" height="20" aria-hidden="true" focusable="false" style="display:block;flex:none"><rect x="1" y="9" width="20" height="11" rx="5.5" transform="rotate(-38 11 14.5)" fill="#6b6bff"/><rect x="12" y="6" width="20" height="11" rx="5.5" transform="rotate(-38 22 11.5)" fill="#a9a9ff" opacity=".85"/><path transform="translate(35.9 20)" d="M5.1 0.2Q3.8 0.2 2.9 -0.2Q2.0 -0.6 1.5 -1.4Q1.1 -2.1 1.1 -3.1Q1.1 -4.1 1.6 -4.9Q2.2 -5.7 3.2 -6.1Q4.3 -6.5 5.8 -6.5H8.6Q8.6 -7.4 8.4 -8.0Q8.1 -8.6 7.6 -8.9Q7.1 -9.1 6.3 -9.1Q5.4 -9.1 4.8 -8.7Q4.1 -8.3 4.0 -7.5H1.4Q1.5 -8.7 2.2 -9.5Q2.8 -10.4 3.9 -10.8Q5.0 -11.3 6.3 -11.3Q7.9 -11.3 9.0 -10.8Q10.1 -10.2 10.7 -9.2Q11.2 -8.2 11.2 -6.8V0.0H9.0L8.7 -1.7Q8.5 -1.3 8.2 -0.9Q7.8 -0.5 7.4 -0.3Q6.9 -0.0 6.4 0.1Q5.8 0.2 5.1 0.2ZM5.7 -1.8Q6.3 -1.8 6.8 -2.0Q7.3 -2.2 7.7 -2.7Q8.1 -3.1 8.3 -3.6Q8.5 -4.2 8.5 -4.8V-4.8H6.1Q5.3 -4.8 4.8 -4.6Q4.3 -4.4 4.1 -4.1Q3.9 -3.7 3.9 -3.3Q3.9 -2.8 4.1 -2.5Q4.3 -2.1 4.7 -2.0Q5.2 -1.8 5.7 -1.8ZM13.2 0.0V-11.0H15.8V0.0ZM14.5 -12.8Q13.7 -12.8 13.3 -13.3Q12.8 -13.7 12.8 -14.4Q12.8 -15.0 13.3 -15.5Q13.7 -15.9 14.5 -15.9Q15.2 -15.9 15.7 -15.5Q16.2 -15.0 16.2 -14.4Q16.2 -13.7 15.7 -13.3Q15.2 -12.8 14.5 -12.8ZM22.8 0.2Q21.2 0.2 20.0 -0.4Q18.8 -1.2 18.2 -2.5Q17.5 -3.8 17.5 -5.5Q17.5 -7.2 18.2 -8.5Q18.8 -9.8 20.1 -10.6Q21.3 -11.3 22.8 -11.3Q24.1 -11.3 25.0 -10.8Q25.9 -10.4 26.5 -9.5V-15.8H29.1V0.0H26.8L26.5 -1.6Q26.2 -1.1 25.7 -0.6Q25.1 -0.2 24.4 0.0Q23.7 0.2 22.8 0.2ZM23.4 -2.0Q24.3 -2.0 25.0 -2.4Q25.7 -2.9 26.1 -3.7Q26.5 -4.5 26.5 -5.5Q26.5 -6.5 26.1 -7.3Q25.7 -8.1 25.0 -8.6Q24.3 -9.0 23.3 -9.0Q22.4 -9.0 21.7 -8.6Q21.0 -8.1 20.6 -7.3Q20.2 -6.5 20.2 -5.5Q20.2 -4.5 20.6 -3.7Q21.0 -2.9 21.7 -2.4Q22.4 -2.0 23.4 -2.0ZM31.1 0.0V-11.0H33.4L33.6 -9.2Q34.1 -10.2 35.1 -10.7Q36.0 -11.3 37.3 -11.3Q38.7 -11.3 39.6 -10.7Q40.6 -10.2 41.1 -9.1Q41.6 -8.0 41.6 -6.4V0.0H38.9V-6.2Q38.9 -7.6 38.3 -8.3Q37.7 -9.1 36.5 -9.1Q35.7 -9.1 35.1 -8.7Q34.5 -8.3 34.1 -7.6Q33.7 -6.9 33.7 -5.9V0.0Z" fill="currentColor"/></svg></a></div></footer>`;
const nav=D.querySelector('.nav');
D.querySelector('.burger').onclick=()=>D.body.classList.toggle('menu-open');
const onS=()=>nav.classList.toggle('scrolled',scrollY>60);addEventListener('scroll',onS,{passive:true});onS();
// form
const f=D.getElementById('cf');if(f){const T0=Date.now(),msg=D.getElementById('cf-msg');let sent=0;D.getElementById('ts').value=T0;f.onsubmit=async e=>{e.preventDefault();const say=x=>{msg.textContent=x};const d=new FormData(f);
 if(d.get('_honey')){f.reset();return}
 if(Date.now()-T0<4000){say(I.wait);return}
 if(sent>=2){say(I.sent);return}
 const n=(d.get('Naam')||'').trim(),em=(d.get('E-mail')||'').trim(),m=(d.get('Bericht')||'').trim();
 if(n.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)||m.length<10){say(I.req);return}
 if((m.match(/https?:\/\//g)||[]).length>2){say(I.links);return}
 d.delete('_ts');d.delete('_honey');const b=f.querySelector('button');b.disabled=true;say(I.busy);
 try{const r=await fetch('https://formsubmit.co/ajax/info@black-oak.be',{method:'POST',headers:{Accept:'application/json'},body:d});const j=await r.json().catch(()=>({}));
  if(r.ok&&String(j.success)!=='false'){sent++;f.reset();say('');const t=D.querySelector('.toast');t.classList.add('on');setTimeout(()=>t.classList.remove('on'),3800)}else say(I.fail)}
 catch(_){say(I.fail)}b.disabled=false}};

// ontwikkelingen carousel + private access
D.querySelectorAll('.projc').forEach(sc=>{const tr=sc.querySelector('.pj-track'),cs=[...tr.querySelectorAll('.pc')],cnt=sc.querySelector('.pj-cnt b'),pv=sc.querySelector('.prev'),nx=sc.querySelector('.next');
 const idx=()=>{let b=0,bd=1e9;cs.forEach((c,i)=>{const d=Math.abs(c.offsetLeft-tr.offsetLeft-tr.scrollLeft-parseFloat(getComputedStyle(tr).paddingLeft));if(d<bd){bd=d;b=i}});return b};
 const upd=()=>{const i=idx();cnt.textContent=String(i+1).padStart(2,'0');pv.disabled=tr.scrollLeft<4;nx.disabled=tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-4};
 const go=d=>{const i=Math.max(0,Math.min(cs.length-1,idx()+d));tr.scrollTo({left:cs[i].offsetLeft-cs[0].offsetLeft,behavior:'smooth'})};
 pv.onclick=()=>go(-1);nx.onclick=()=>go(1);tr.addEventListener('scroll',upd,{passive:true});upd();
 tr.addEventListener('keydown',e=>{if(e.key=='ArrowRight')go(1);if(e.key=='ArrowLeft')go(-1)});
 let down=false,sx=0,sl=0,moved=0;tr.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;moved=0;sx=e.clientX;sl=tr.scrollLeft});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>4){moved=1;tr.classList.add('drag')}tr.scrollLeft=sl-dx});
 addEventListener('pointerup',()=>{if(!down)return;down=false;if(tr.classList.contains('drag')){tr.classList.remove('drag');go(0)}});
 tr.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY))e.stopPropagation()},{passive:true});tr.setAttribute('data-lenis-prevent-horizontal','');
 const m=D.querySelector('.pa-m'),f=D.getElementById('paf'),msg=m.querySelector('.pa-msg'),done=m.querySelector('.pa-done');let T1=0,sentPA=0,last=null;
 const open=p=>{last=D.activeElement;m.hidden=false;m.querySelector('.pa-proj').textContent='Private Access · '+p;f.elements['Project'].value=p;f.style.display="";m.querySelector(".pa-int").style.display="";done.hidden=true;msg.textContent='';T1=Date.now();try{lenis&&lenis.stop()}catch(_){};D.body.style.overflow='hidden';setTimeout(()=>f.elements['Naam'].focus(),60)};
 const close=()=>{m.hidden=true;D.body.style.overflow='';try{lenis&&lenis.start()}catch(_){};last&&last.focus()};
 cs.forEach(c=>c.addEventListener('click',e=>{if(moved){e.preventDefault();moved=0;return}open(c.dataset.p)}));
 m.querySelector('.pa-x').onclick=close;m.querySelector('.pa-bg').onclick=close;addEventListener('keydown',e=>{if(e.key=='Escape'&&!m.hidden)close()});
 f.onsubmit=async e=>{e.preventDefault();const d=new FormData(f);const say=t=>msg.textContent=t;
  if((d.get('_honey')||'').length){say('');return}
  if(Date.now()-T1<4000){say(I.wait);return}
  if(sentPA>=2){say(I.pasent);return}
  const n=(d.get('Naam')||'').trim(),em=(d.get('E-mail')||'').trim(),mo=(d.get('Motivatie')||'').trim();
  if(n.length<2||!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)||!d.get('Profiel')||mo.length<10||d.get('Voorwaarden')!=='Ja'){say(I.pareq);return}
  if((mo.match(/https?:\/\//g)||[]).length>2){say(I.palinks);return}
  d.delete('_honey');d.delete('Voorwaarden');d.set('Voorwaarden aanvaard','Ja — versie 1.0');d.set('Taal',LG.toUpperCase());d.set('Tijdstempel aanvaarding',new Date().toISOString());d.set('_subject',I.pasubj+n);d.set('_replyto',em);const b=f.querySelector('button');b.disabled=true;say(I.busy);
  try{const r=await fetch('https://formsubmit.co/ajax/info@black-oak.be',{method:'POST',headers:{Accept:'application/json'},body:d});const j=await r.json().catch(()=>({}));
   if(r.ok&&String(j.success)!=='false'){sentPA++;f.reset();f.style.display="none";m.querySelector(".pa-int").style.display="none";done.hidden=false}else say(I.pafail)}
  catch(_){say(I.pafail)}b.disabled=false}});
// signature finish
D.querySelectorAll('.sf').forEach(sf=>{const z=sf.querySelector('.sf-zoom'),nm=sf.querySelector('.sf-name'),lp=sf.querySelector('.sf-loupe');const set=(m,n)=>{z.style.backgroundImage=`url(${RT}img/new/stalen/${m}-hd.webp)`;nm.textContent=n;sf.querySelectorAll('[data-m]').forEach(e=>e.classList.toggle('on',e.dataset.m==m))};
 sf.querySelectorAll('[data-m]').forEach(e=>{e.addEventListener('mouseenter',()=>set(e.dataset.m,e.dataset.n));e.addEventListener('click',()=>set(e.dataset.m,e.dataset.n))});
 const mv=e=>{const R=lp.getBoundingClientRect(),p=e.touches?e.touches[0]:e;z.style.backgroundPosition=`${(p.clientX-R.left)/R.width*100}% ${(p.clientY-R.top)/R.height*100}%`};lp.addEventListener('mousemove',mv);lp.addEventListener('touchmove',mv,{passive:true});lp.addEventListener('click',()=>z.style.backgroundSize=z.style.backgroundSize=='320%'?'':'320%')});
// archive: show only with photos
D.querySelectorAll('.arch-sec').forEach(s=>{if(s.querySelector('.g-it'))s.hidden=false});
// heritage compare + sticky timeline
D.querySelectorAll('.cmp').forEach(c=>{const r=c.querySelector('.cmp-r');const u=()=>c.style.setProperty('--x',r.value+'%');r.addEventListener('input',u);u()});
addEventListener('mousemove',()=>H.classList.add('moved'),{once:true});
D.querySelectorAll('.htl').forEach(t=>{const imgs=t.querySelectorAll('.htl-st img'),cap=t.querySelector('.htl-cap'),st=t.querySelectorAll('.st');const act=i=>{st.forEach(s=>s.classList.toggle('on',s.dataset.i==i));imgs.forEach(m=>m.classList.toggle('on',m.dataset.i==i));const m=imgs[i];if(m)cap.textContent=m.dataset.cap};act(0);
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)act(+e.target.dataset.i)}),{rootMargin:'-45% 0px -45% 0px'});st.forEach(s=>io.observe(s));
 const ln=t.querySelector('.line i');if(ln&&window.gsap&&window.ScrollTrigger){gsap.registerPlugin(ScrollTrigger);gsap.to(ln,{scaleY:1,ease:'none',scrollTrigger:{trigger:t.querySelector('.htl-steps'),start:'top 60%',end:'bottom 50%',scrub:true}})}});
// lightbox
const lb=D.querySelector('.lb');if(lb){const li=lb.querySelector('img'),lc=lb.querySelector('p');D.querySelectorAll('.g-it').forEach(g=>g.onclick=()=>{li.src=g.dataset.src;li.alt=g.dataset.cap;lc.textContent=g.dataset.cap;lb.classList.add('on')});const cl=()=>lb.classList.remove('on');lb.onclick=e=>{if(e.target!==li)cl()};addEventListener('keydown',e=>{if(e.key=='Escape')cl()})}
// sepia -> colour
const sio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('clr'),500);sio.unobserve(e.target)}}),{threshold:.45});D.querySelectorAll('[data-sepia]').forEach(i=>sio.observe(i));
if(!window.gsap||RM){H.classList.remove('js');D.querySelector('.pre')?.remove();return}
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.clearScrollMemory&&ScrollTrigger.clearScrollMemory('manual');
// lenis
let lenis;if(window.Lenis){lenis=new Lenis({lerp:.09});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
const top0=()=>{if(location.hash)return;if(lenis)lenis.scrollTo(0,{immediate:true,force:true});window.scrollTo(0,0);onS()};top0();addEventListener('load',()=>{top0();setTimeout(top0,50)});addEventListener('beforeunload',()=>window.scrollTo(0,0));
// split headings into masked lines (per word)
D.querySelectorAll('[data-split]').forEach(el=>{el.innerHTML=el.innerHTML.split('<br>').map(l=>`<span class="line-m">${l.trim().split(' ').map(w=>`<span>${w}</span>`).join(' ')}</span>`).join('')});
const intro=()=>{
 gsap.utils.toArray('[data-split]').forEach(el=>{const w=el.querySelectorAll('.line-m>span');gsap.from(w,{yPercent:110,duration:1.2,ease:'expo.out',stagger:.06,scrollTrigger:{trigger:el,start:'top 88%'}})});
 gsap.utils.toArray('.rv').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:1.1,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 90%'}}));
 gsap.utils.toArray('.par').forEach(el=>gsap.fromTo(el,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:el.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
 const hb=D.querySelector('.hero .bg');if(hb){gsap.from(hb,{scale:1.18,duration:2.4,ease:'expo.out'});gsap.to(hb,{yPercent:14,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});gsap.to('.hero .inner',{yPercent:-40,opacity:0,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}})}
 D.querySelectorAll('.split .media img').forEach(i=>gsap.from(i,{scale:1.2,duration:2,ease:'expo.out'}));
 // sticky frame shrink
 D.querySelectorAll('.sticky-wrap').forEach(w=>{const fr=w.querySelector('.frame');gsap.fromTo(fr,{clipPath:'inset(0% 0% 0% 0% round 0px)'},{clipPath:'inset(12% 18% 12% 18% round 6px)',ease:'none',scrollTrigger:{trigger:w,start:'top top',end:'bottom bottom',scrub:true}});gsap.fromTo(w.querySelector('.cap'),{opacity:0,y:40},{opacity:1,y:0,scrollTrigger:{trigger:w,start:'30% top',end:'60% top',scrub:true}})});
 // statement word reveal
 D.querySelectorAll('.statement').forEach(s=>{s.innerHTML=s.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');gsap.to(s.querySelectorAll('.w'),{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:s,start:'top 80%',end:'bottom 45%',scrub:true}})});
 // counters
 D.querySelectorAll('[data-count]').forEach(el=>{const o={v:+el.dataset.from||0};gsap.to(o,{v:+el.dataset.count,duration:2,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 90%'},onUpdate:()=>el.textContent=Math.round(o.v)})});
 D.querySelectorAll('.sf-bg').forEach(b=>gsap.fromTo(b,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:b.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
 // timeline line
 D.querySelectorAll('.timeline').forEach(T=>{const tl=T.querySelector('.line i');if(tl)gsap.to(tl,{scaleY:1,ease:'none',scrollTrigger:{trigger:T,start:'top 70%',end:'bottom 60%',scrub:true}})});
};
// preloader (once per session)
const pre=D.querySelector('.pre');
if(pre&&!sessionStorage.bo){sessionStorage.bo=1;const c={v:0},cnt=pre.querySelector('.cnt');
 gsap.timeline({onComplete:()=>{pre.remove();top0();intro();ScrollTrigger.refresh()}})
 .to(pre.querySelectorAll('.logo span'),{y:0,duration:1,ease:'expo.out',stagger:.1})
 .to(c,{v:100,duration:1.2,ease:'power2.inOut',onUpdate:()=>{cnt.textContent=String(Math.round(c.v)).padStart(3,'0');pre.querySelector('.bar').style.width=c.v+'%'}},0)
 .to(pre,{yPercent:-100,duration:.9,ease:'expo.inOut'},'+=.15');
}else{pre?.remove();const cu=D.querySelector('.curtain');gsap.set(cu,{yPercent:0,visibility:'visible'});gsap.to(cu,{yPercent:-100,duration:.9,ease:'expo.inOut',onStart:()=>{top0();intro()},onComplete:()=>gsap.set(cu,{yPercent:100,visibility:'hidden'})})}
H.classList.remove('js');D.querySelectorAll('.rv').forEach(e=>gsap.set(e,{opacity:0,y:40}));
// page transitions
D.querySelectorAll('a[href$=".html"]').forEach(a=>a.addEventListener('click',e=>{if(e.metaKey||e.ctrlKey)return;e.preventDefault();D.body.classList.remove('menu-open');const cu=D.querySelector('.curtain');gsap.fromTo(cu,{yPercent:100,visibility:'visible'},{yPercent:0,duration:.7,ease:'expo.inOut',onComplete:()=>location.href=a.getAttribute('href')})}));
addEventListener('pageshow',e=>{if(e.persisted)gsap.set('.curtain',{yPercent:100,visibility:'hidden'})});
// cursor
if(matchMedia('(hover:hover) and (min-width:901px)').matches){const c=D.querySelector('.cur'),r=D.querySelector('.ring');const xc=gsap.quickTo(c,'x',{duration:.08}),yc=gsap.quickTo(c,'y',{duration:.08}),xr=gsap.quickTo(r,'x',{duration:.45,ease:'power3'}),yr=gsap.quickTo(r,'y',{duration:.45,ease:'power3'});
 addEventListener('mousemove',e=>{xc(e.clientX);yc(e.clientY);xr(e.clientX);yr(e.clientY)});
 D.querySelectorAll('.card').forEach(k=>{k.onmouseenter=()=>r.classList.add('big');k.onmouseleave=()=>r.classList.remove('big')});
 // magnetic
 D.querySelectorAll('.btn,.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const R=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-R.left-R.width/2)*.3,y:(e.clientY-R.top-R.height/2)*.4,duration:.6,ease:'power3'})});b.addEventListener('mouseleave',()=>gsap.to(b,{x:0,y:0,duration:.8,ease:'elastic.out(1,.4)'}))});
}
})();
