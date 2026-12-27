// Facts, distances, filters, warnings and score. No page code here, so it can be tested alone.
export const NEW='لم أتواصل',OUT='مستبعدة',STATES=[NEW,'تواصلت','لا يرد','حددت معاينة','عاينتها','أتفاوض عليها',OUT];
export const SRC={aqar:'عقار',bayut:'بيوت',wasalt:'وصلت'},CORE=['العليا','المربع','المعذر','الوزارات','السليمانية','الملز'];
export const PIN_A=[24.68325,46.7109704],PIN_B=[24.6821978,46.6992374];
export const CONS=['تشطيب قديم','تكييف شباك','مكيفات قديمة','تقسيم سيئ','مساحة صغيرة','صالة صغيرة','غرف صغيرة','مطبخ صغير','مطبخ مفتوح','حمّام قديم','إضاءة ضعيفة','دور عالي بدون مصعد','بدروم أو أرضي','مفيش موقف','شارع مزعج','الموقع لا يناسبني','السعر عالي','رسوم زيادة','المكتب لا يرد','الصور غير الحقيقة'];
export const PROS=['تشطيب جديد','تكييف سبليت','تقسيم ممتاز','مساحة واسعة','صالة واسعة','مطبخ كويس','إضاءة كويسة','هادية','موقع ممتاز','موقف متاح','سعرها كويس','المعلن متعاون'];
export const FLOOR={lift:'دور علوي بمصعد',first:'الدور الأول',second:'الدور الثاني بدون مصعد',third:'الثالث فأعلى بدون مصعد',ground:'أرضي',basement:'بدروم'},AC={split:'سبليت',window:'شباك',central:'مركزي'};
export const TOG=[['families','للعوائل مؤكد'],['living','فيها صالة'],['noGround','بدون أرضي أو بدروم'],['noThird','بدون دور ثالث فأعلى من غير مصعد'],['lift','مصعد مؤكد'],['split','تكييف سبليت مؤكد'],['kitchen','مطبخ مستقل مؤكد'],['parking','موقف خاص مؤكد'],['outdoor','سطح أو بلكونة أو حوش'],['photos','ليها صور'],['strict','إخفاء الناقصة بياناتها']];
export const DEF={districts:CORE,sources:Object.keys(SRC),maxPrice:40000,minPrice:0,beds:2,baths:0,maxAge:0,minArea:0,families:false,living:true,noGround:true,noThird:true,lift:false,split:false,kitchen:false,parking:false,outdoor:false,photos:false,strict:false,sort:'fit',pins:[{name:'وزارة الطاقة',lat:PIN_A[0],lng:PIN_A[1],maxKm:null,on:true},{name:'مدارس الألسن (العليا)',lat:PIN_B[0],lng:PIN_B[1],maxKm:null,on:true}]};
export const PARTS=[['price','السعر',25],['prox','القرب',25],['lay','التقسيم',15],['floor','الدور',10],['out','السطح',8],['park','الموقف',7],['trust','الثقة',10]];
export const cnt=(k,a,b,c)=>k==1?a:k==2?b:k>10?k+' '+a:k+' '+c;
export const num=x=>Number(x).toLocaleString('en-US');
const known=v=>v!=null&&v!=='',clamp=(x,m)=>Math.max(0,Math.min(m,x));

// The ad's data with the person's own corrections on top.
export function effective(l){const f=l.mark?.fix||{},d={...l.data};
  for(const k of['beds','living','baths','ac','category','lat','lng','phone','contact'])if(known(f[k]))d[k]=f[k];
  if(f.floorClass){d.floorClass=f.floorClass;d.floorText=FLOOR[f.floorClass]}
  if(f.kitchen){d.kitchenSeparate=f.kitchen==='yes';d.kitchenText=f.kitchen==='open'?'مفتوح على الصالة':null}
  if(f.parking){d.parking=f.parking;d.parkingText={private:'موقف خاص',entry:'مدخل سيارة',none:'مفيش موقف'}[f.parking]}
  if(known(f.lat))d.geo='exact';
  d.realArea=f.area||(d.area&&d.area<=250?d.area:null);d.years=known(f.ageYears)?f.ageYears:years(d.age);d.fees=f.fees;
  if(!d.ac){const t=(d.adv||[]).join(' ');d.ac=/سبليت|اسبلي?ت/.test(t)?'split':/شباك/.test(t)?'window':null}
  if(!d.floorClass)d.floorClass='unknown';return d}
export function years(t){if(!known(t))return null;t=String(t);if(/جديد|أقل من سنة/.test(t))return 0;const n=t.match(/\d+/);if(n)return +n[0]+(/أكثر/.test(t)?1:0);return/سنتان|سنتين/.test(t)?2:/سنة/.test(t)?1:null}

const near=(p,q)=>Math.abs(p.lat-q[0])<2e-4&&Math.abs(p.lng-q[1])<2e-4;
export const place=(l,geo)=>{const d=l.d;if(known(d.lat)&&known(d.lng))return{lat:+d.lat,lng:+d.lng,how:d.geo==='exact'?'exact':'approx'};const g=geo[d.district];return g?{lat:g[0],lng:g[1],how:'district'}:null};
export function dist(l,p,geo){const d=l.d,own=known(l.mark?.fix?.lat);if(!own&&near(p,PIN_A)&&d.kmA!=null)return{km:d.kmA,min:d.minA,rough:!!d.approx};if(!own&&near(p,PIN_B)&&d.kmB!=null)return{km:d.kmB,min:d.minB,rough:!!d.approx};
  const g=place(l,geo);if(!g)return null;const r=Math.PI/180,a=Math.sin((g.lat-p.lat)*r/2)**2+Math.cos(g.lat*r)*Math.cos(p.lat*r)*Math.sin((g.lng-p.lng)*r/2)**2;return{km:+(12742*Math.asin(Math.sqrt(a))*1.35).toFixed(1),rough:true,area:g.how==='district'}}
export const kmTxt=x=>!x?'غير محسوبة':`${x.rough?'حوالي ':''}${x.km<1?Math.max(100,Math.round(x.km*10)*100)+' متر':x.km+' كم'}${x.min?'، '+cnt(x.min,'دقيقة','دقيقتين','دقايق'):''}`;

export function market(l,m){const a=m?.[l.d.district]?.[l.d.beds];if(!a||!l.price)return null;return{avg:a.avg,at:a.at,pct:Math.round((l.price/a.avg-1)*100)}}

// What we know, what is bad, and what still has to be asked.
export function facts(l){const d=l.d,o=[],add=(k,t,st,v,q)=>o.push({k,t,st,v,q});
  add('fam','السكن',d.category==='عوائل'?'ok':/عز/.test(d.category||'')?'bad':'ask',d.category==='عوائل'?'للعوائل':/عز/.test(d.category||'')?'للعزاب':'غير مذكور','هل الشقة للعوائل؟');
  add('living','الصالة',d.living==null?'ask':d.living>0?'ok':'bad',d.living==null?'غير مذكورة':d.living>0?(d.majlis?'صالة ومجلس':'موجودة'):'بدون صالة','هل فيها صالة؟ ومساحتها كام؟');
  add('baths','الحمّامات',d.baths==null?'ask':d.baths>1?'ok':'mid',d.baths==null?'غير مذكورة':cnt(d.baths,'حمّام واحد','حمّامين','حمّامات'),'فيها كم حمّام؟');
  const noFloor=/الدور غير مذكور/.test(d.floorText||''),F={lift:'ok',first:'ok',second:'mid',third:'bad',ground:'bad',basement:'bad'}[d.floorClass]||'ask';
  add('floor','الدور والمصعد',F,F==='ask'?'غير مذكورين':d.floorText||FLOOR[d.floorClass],noFloor?'الشقة في أي دور؟':d.floorClass==='second'?'هل يوجد مصعد؟':'أي دور؟ وهل يوجد مصعد؟');
  add('kitchen','المطبخ',d.kitchenSeparate?'ok':d.kitchenText?'mid':'ask',d.kitchenSeparate?'مستقل':d.kitchenText||'موجود، مش مذكور إنه مستقل','هل المطبخ غرفة مستقلة؟');
  add('ac','التكييف',d.ac==='window'?'bad':d.ac?'ok':'ask',d.ac?AC[d.ac]:'النوع غير مذكور','المكيفات سبليت ولا شباك؟ وهل هي راكبة؟');
  add('park','الموقف',{private:'ok',entry:'mid',none:'bad'}[d.parking]||'ask',d.parking?d.parkingText||'موجود':'غير مذكور','هل يوجد موقف للشقة؟');
  const pay=d.payments&&!/غير مذكور/.test(d.payments);add('pay','الدفع',pay?/^دفعة واحدة/.test(d.payments)?'mid':'ok':'ask',pay?d.payments:'غير مذكور','الدفع على كم دفعة؟');
  const n=l.photos.length;add('pics','الصور',n>4?'ok':n?'mid':'ask',n?cnt(n,'صورة واحدة','صورتين','صور'):l.adPhotos?'لسه ما نزلتش':'الإعلان من غير صور','ممكن صور الشقة من جوه؟');
  const e=d.licence?.exp,dead=e&&new Date(e)<new Date;add('lic','ترخيص الإعلان',dead?'bad':d.licence?.active?'ok':l.licence_no||e?'mid':'ask',dead?'منتهي':d.licence?.active?'نشط في موقع الهيئة':l.licence_no||e?`مسجل${d.licence?.via?' حسب '+d.licence.via:''}`:'رقمه مش عندنا','ممكن رقم ترخيص الإعلان؟');
  return o}
export function questions(l){const f=facts(l),q=f.filter(x=>x.st==='ask'||(x.k==='floor'&&(x.v||'').includes('غير مذكور'))).map(x=>x.q),cov=/دور|مصعد|عوائل|صالة|موقف|مستقل|صور|مكيف|تكييف|الدفع|حمّام/;
  for(const a of l.d.ask||[])if(!cov.test(a))q.push(a);if(l.d.area>250&&!l.mark?.fix?.area)q.push('مساحة الشقة نفسها كام متر؟');if(l.d.fees==null&&!/رسوم|سعي|تأمين/.test((l.d.adv||[]).join(' ')+(l.d.notes||[]).join(' ')))q.push('فيه رسوم أو سعي أو تأمين فوق الإيجار؟');return[...new Set(q)]}

export function warnings(l,mk){const d=l.d,w=[],m=market(l,mk),e=d.licence?.exp,months=d.added?Math.round(Math.floor((Date.now()-new Date(d.added+'T00:00+03:00'))/864e5)/30):0;
  if(/عز/.test(d.category||''))w.push('مكتوب إنها للعزاب.');if(e&&new Date(e)<new Date)w.push('ترخيص الإعلان منتهي.');
  if(d.floorClass==='third')w.push('دور عالي من غير مصعد مؤكد.');if(d.floorClass==='ground')w.push('دور أرضي.');if(d.floorClass==='basement')w.push('بدروم.');if(d.living===0)w.push('من غير صالة.');
  if(!l.photos.length)w.push(l.adPhotos?'الصور لسه ما نزلتش.':'الإعلان نفسه من غير صور.');else if(l.photos.length===1)w.push('صورة واحدة بس، وغالبًا مش كفاية تحكم.');
  if(d.ac==='window')w.push('التكييف شباك.');if(m&&m.pct<=-35)w.push(`أرخص من متوسط الحي بـ${-m.pct}%. اسأل عن السبب قبل ما تتحرك.`);
  for(const x of d.flags||[])if(!/صورة واحدة|بدون صور|للعوائل/.test(x))w.push(x.replace(/\.?$/,'.'));
  if(d.area>250&&!l.mark?.fix?.area)w.push(`المساحة المكتوبة ${num(d.area)} متر غالبًا للأرض مش للشقة.`);if(d.years>10)w.push('العمارة أقدم من 10 سنين.');if(months>=4)w.push(`الإعلان منشور من ${cnt(months,'شهر','شهرين','شهور')}.`);return w}

export const live=l=>!l.gone&&l.stage!=='excluded'&&l.mark.v!==OUT;
export const srcs=l=>[l.source,...(l.also||[]).map(a=>a.source)];
export function pass(l,F,geo){const d=l.d,u=v=>v==null&&!F.strict;
  return(!F.districts.length||F.districts.includes(d.district)||!d.district)&&srcs(l).some(s=>F.sources.includes(s))&&(u(l.price)||(l.price<=F.maxPrice&&l.price>=F.minPrice))
  &&(u(d.beds)||d.beds>=F.beds)&&(!F.baths||u(d.baths)||d.baths>=F.baths)&&(!F.maxAge||u(d.years)||d.years<=F.maxAge)&&(!F.minArea||u(d.realArea)||d.realArea>=F.minArea)
  &&(!F.families||d.category==='عوائل')&&(!F.living||u(d.living)||d.living>0)&&(!F.noGround||!['ground','basement'].includes(d.floorClass))&&(!F.noThird||d.floorClass!=='third')&&(!F.strict||d.floorClass!=='unknown')
  &&(!F.lift||d.floorClass==='lift')&&(!F.split||d.ac==='split'||d.ac==='central')&&(!F.kitchen||d.kitchenSeparate)&&(!F.outdoor||d.outdoor)&&(!F.parking||d.parking==='private')&&(!F.photos||l.photos.length>0)
  &&F.pins.every(p=>{if(!p.on||!p.maxKm)return true;const x=dist(l,p,geo);return x?x.km<=p.maxKm:!F.strict})}
export function score(l,F,geo){const d=l.d,on=F.pins.filter(p=>p.on),k=on.map(p=>dist(l,p,geo)?.km).filter(x=>x!=null),M=F.maxPrice,r=+d.rating||0,p={},price=l.price==null?null:l.price+(d.fees||0);
  p.price=price==null?8:clamp(25-15*(price-.75*M)/(.25*M)+({both:4,water:1}[d.utilities]||0),25);p.prox=k.length?clamp(25*(1-(k.reduce((a,b)=>a+b)/k.length-.5)/7.5),25):on.length?8:null;
  p.lay=(d.beds==null?4:d.living===0?3:9)+(d.kitchenSeparate?2:0)+(d.baths>1?3:0)+(d.majlis||d.beds>2?1:0);p.floor={lift:10,first:10,second:5,third:2,ground:0,basement:0}[d.floorClass]??4;
  p.out=d.outdoor?8:0;p.park={private:7,entry:4,none:0}[d.parking]??2;p.trust=clamp((d.licence?.active?5:l.licence_no||d.licence?.exp?3:0)+(r>=4?3:r>=3.5?2.5:r>=3?1.5:0)+(l.photos.length>=5?2:0)-(d.flags||[]).length,10);
  const max=PARTS.reduce((a,x)=>a+(p[x[0]]==null?0:x[2]),0),base=Object.values(p).reduce((a,b)=>a+(b||0),0)/max*100,t=l.mark.tags||[];
  const mine=(l.mark.fav?5:0)+(l.mark.stars?(l.mark.stars-3)*4:0)+Math.min(8,2*t.filter(x=>PROS.includes(x)).length)-Math.min(20,4*t.filter(x=>CONS.includes(x)).length)-(d.ac==='window'&&!t.includes('تكييف شباك')?3:0);
  return{total:Math.round(clamp(base+mine,100)),base:Math.round(base),mine,parts:p}}
