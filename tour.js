// A short tour of the real page: dims everything but one part, explains it, and moves on. Works with keys, touch and a mouse.
import{t}from'./i18n.js?v=14';
import{$,E,ic,still,street}from'./core.js?v=14';
const vis=s=>[...document.querySelectorAll(s)].find(e=>{const r=e.getBoundingClientRect();return r.width&&r.height&&getComputedStyle(e).visibility!=='hidden'});
export function run({name,can}){const S=[
 {i:'spark',h:t('أهلًا يا {0}',name),p:t('في دقيقة واحدة هتعرف تلاقي شقتك من هنا. تقدر تتخطى الجولة وترجع لها من القائمة في أي وقت.'),big:1},
 {s:'.fbar',i:'sliders',h:t('ابدأ بفلاترك'),p:t('حدد أقصى إيجار والأحياء والغرف. الفلاتر بتتحفظ لوحدها، والشقق بتترتب عليها حالًا.')},
 {s:'.card .pics',i:'pin',h:t('الكارت في نظرة'),p:t('الحي والمصدر على الصورة، والقلب بيحفظها في المفضلة.')},
 can('analysis')&&{s:'.card .fit',i:'spark',h:t('رأينا فيها قبل ما تفتحها'),p:t('كام شرط من شروطك متحقق، وأهم ميزة، وإيه اللي لازم تاخد بالك منه.')},
 {s:'.card .cact',i:'out',h:t('كل خطوة من مكانها'),p:t('افتح الإعلان الأصلي، غيّر حالتها، قيّمها، أو استبعدها من غير ما تسيب الصفحة.')},
 {s:'.pgb',i:'list',h:t('الصفحات قدامك دايمًا'),p:t('هنا عدد النتايج والصفحات، وتقدر تتنقل بينها من أي مكان.')},
 {s:'[data-act=get]',i:'run',h:t('هات الجديد'),p:t('شغّل بحث جديد، أو أضف إعلان شفته بنفسك برابطه.')},
 {s:innerWidth>=1000?'#side .s-nav':'[data-sh=menu]',i:'menu',h:t('كل حاجة في القائمة'),p:t('قوائمك وبحثك وحسابك مقسمين هنا. تقدر تصغّرها أو تخفيها.')},
 {s:'.t-me',i:'user',h:t('حسابك'),p:t('أيقونتك ولغتك وأماكنك وإشعاراتك، وكل اللي عملته.')}].filter(x=>x&&(x.big||vis(x.s)));
 return new Promise(done=>{const d=document.createElement('dialog');d.id='tour';d.setAttribute('aria-labelledby','tt');d.innerHTML='<div class="hole none"></div><div class="tcard"></div>';document.body.append(d);d.showModal();const hole=d.firstChild,card=d.lastChild;let n=0,busy=0;const y0=scrollY;
  const end=()=>{removeEventListener('resize',place);d.close();d.remove();scrollTo({top:y0,behavior:still?'auto':'smooth'});done()};
  const place=()=>{const s=S[n],W=innerWidth,Hh=innerHeight,cw=card.offsetWidth,ch=card.offsetHeight,e=s.s&&vis(s.s);if(!e){hole.className='hole none';Object.assign(hole.style,{left:W/2+'px',top:Hh/2+'px',width:0,height:0});Object.assign(card.style,{left:(W-cw)/2+'px',top:Math.max(12,(Hh-ch)/2)+'px'});return}
   const r=e.getBoundingClientRect(),p=7,x=Math.max(6,r.left-p),y=Math.max(6,r.top-p),w=Math.min(W-6,r.right+p)-x,h=Math.min(Hh-6,r.bottom+p)-y;hole.className='hole';Object.assign(hole.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'});
   let cx,cy;if(h>Hh*.6){cx=x>W/2?x-cw-18:x+w+18;cy=Math.max(12,(Hh-ch)/2);if(cx<12||cx+cw>W-12)cx=(W-cw)/2}else{cx=x+w/2-cw/2;cy=y+h+16+ch<Hh-8?y+h+16:y-ch-16>8?y-ch-16:Hh-ch-12}Object.assign(card.style,{left:Math.min(W-cw-12,Math.max(12,cx))+'px',top:Math.min(Hh-ch-8,Math.max(8,cy))+'px'})};
  const show=async()=>{const s=S[n],last=n===S.length-1,e=s.s&&vis(s.s);if(e&&!e.closest('#side,#top,#nav')){const r=e.getBoundingClientRect(),room=innerWidth<1000?320:280;if(r.top<70||r.bottom>innerHeight-room)scrollTo({top:Math.max(0,r.top+scrollY-(innerHeight<760?80:110)),behavior:'auto'})}
   card.innerHTML=`<div class="tprog"><i></i></div>${s.big?'<div class="big"><div></div></div>':''}<div class="in tin"><h2 id="tt">${s.big?'':ic(s.i)}<span>${E(s.h)}</span></h2><p>${E(s.p)}</p></div><footer>${last?'':`<button class="sk" data-t="x">${t('تخطّي')}</button>`}${n?`<button class="btn" data-t="b">${t('السابق')}</button>`:''}<button class="btn pri" data-t="n">${s.big?t('ابدأ الجولة'):last?t('يلا نبدأ'):t('التالي ({0} من {1})',n,S.length-1)}</button></footer>`;if(s.big)street(card.querySelector('.big>div'));place();requestAnimationFrame(()=>card.querySelector('.tprog i').style.width=n/(S.length-1)*100+'%');card.querySelector('.pri').focus({preventScroll:true})};
  const go=k=>{if(k<0)return;if(k>=S.length)return end();n=k;show()};d.onclick=e=>{const b=e.target.closest('[data-t]')?.dataset.t;if(b)b==='x'?end():go(n+(b==='n'?1:-1))};d.addEventListener('cancel',e=>{e.preventDefault();end()});
  d.onkeydown=e=>{const f=document.dir==='ltr'?1:-1;if(e.key==='ArrowRight')go(n+f);if(e.key==='ArrowLeft')go(n-f)};addEventListener('resize',place);show()})}
