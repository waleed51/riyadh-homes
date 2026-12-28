import{t,pl,num,val,en}from'./i18n.js?v=13';
// Facts, distances, filters, warnings and score. No page code here, so it can be tested alone.
export const NEW='لم أتواصل',OUT='مستبعدة',STATES=[NEW,'تواصلت','لا يرد','حددت معاينة','عاينتها','أتفاوض عليها',OUT];
export const SRC={aqar:'عقار',bayut:'بيوت',wasalt:'وصلت'},CORE=['العليا','المربع','المعذر','الوزارات','السليمانية','الملز'];
// Who will live there: decides whether "families" or "singles" in an ad is good news.
export const WHO=[['family','عائلة'],['single','عزّاب'],['any','مش فارقة']];let who='family';export const setWho=w=>{who=w||'family'};
const fam=c=>/عوائل|عائل/.test(c||''),sng=c=>/عز/.test(c||'');
export const suits=(c,w)=>w==='any'||!c||(w==='single'?sng(c)||!fam(c):fam(c)||!sng(c));
export const CONS=['تشطيب قديم','تكييف شباك','مكيفات قديمة','تقسيم سيئ','مساحة صغيرة','صالة صغيرة','غرف صغيرة','مطبخ صغير','مطبخ مفتوح','حمّام قديم','إضاءة ضعيفة','دور عالي بدون مصعد','بدروم أو أرضي','مفيش موقف','شارع مزعج','الموقع لا يناسبني','السعر عالي','رسوم زيادة','المكتب لا يرد','الصور غير الحقيقة'];
export const PROS=['تشطيب جديد','تكييف سبليت','تقسيم ممتاز','مساحة واسعة','صالة واسعة','مطبخ كويس','إضاءة كويسة','هادية','موقع ممتاز','موقف متاح','سعرها كويس','المعلن متعاون'];
export const FLOOR={lift:'دور علوي بمصعد',first:'الدور الأول',second:'الدور الثاني بدون مصعد',third:'الثالث فأعلى بدون مصعد',ground:'أرضي',basement:'بدروم'},AC={split:'سبليت',window:'شباك',central:'مركزي'};
export const TOG=[['families','نوع السكن مؤكد في الإعلان'],['living','فيها صالة'],['noGround','بدون أرضي أو بدروم'],['noThird','بدون دور ثالث فأعلى من غير مصعد'],['lift','مصعد مؤكد'],['split','تكييف سبليت مؤكد'],['kitchen','مطبخ مستقل مؤكد'],['parking','موقف خاص مؤكد'],['outdoor','سطح أو بلكونة أو حوش'],['photos','ليها صور'],['strict','إخفاء الناقصة بياناتها']];
export const DEF={who:'family',districts:[],sources:Object.keys(SRC),maxPrice:40000,minPrice:0,beds:2,baths:0,maxAge:0,minArea:0,families:false,living:true,noGround:true,noThird:true,lift:false,split:false,kitchen:false,parking:false,outdoor:false,photos:false,strict:false,rated:false,minStars:0,seen:'',want:[],avoid:[],sort:'fit',pins:[]};
export const PARTS=[['price','السعر',25],['prox','القرب',25],['lay','التقسيم',15],['floor','الدور',10],['out','السطح',8],['park','الموقف',7],['trust','الثقة',10]];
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

const near=(p,q)=>Math.abs(p.lat-q.lat)<2e-4&&Math.abs(p.lng-q.lng)<2e-4;
export const place=(l,geo)=>{const d=l.d;if(known(d.lat)&&known(d.lng))return{lat:+d.lat,lng:+d.lng,how:d.geo==='exact'?'exact':'approx'};const g=geo[d.district];return g?{lat:g[0],lng:g[1],how:'district'}:null};
export function dist(l,p,geo){const x=!known(l.mark?.fix?.lat)&&l.trips?.find(q=>near(p,q));if(x)return{km:+x.km,min:x.min,rough:x.rough};
  const g=place(l,geo);if(!g)return null;const r=Math.PI/180,a=Math.sin((g.lat-p.lat)*r/2)**2+Math.cos(g.lat*r)*Math.cos(p.lat*r)*Math.sin((g.lng-p.lng)*r/2)**2;return{km:+(12742*Math.asin(Math.sqrt(a))*1.35).toFixed(1),rough:true,area:g.how==='district'}}
export const kmTxt=x=>!x?t('غير محسوبة'):(y=>x.rough?t('حوالي {0}',y):y)(x.km<.95?t('{0} متر',Math.max(100,Math.round(x.km*10)*100)):t('{0} كم',Math.max(1,x.km)))+(x.min?(en()?', ':'، ')+pl(x.min,'min'):'');

export function market(l,m){const a=m?.[l.d.district]?.[l.d.beds];if(!a||!l.price)return null;return{avg:a.avg,at:a.at,pct:Math.round((l.price/a.avg-1)*100)}}

// What we know, what is bad, and what still has to be asked.
export function facts(l){const d=l.d,o=[],add=(k,n,st,v,q)=>o.push({k,t:t(n),st,v,q:t(q)}),no=t('غير مذكور');
  add('fam','السكن',!d.category?'ask':suits(d.category,who)?'ok':'bad',fam(d.category)&&sng(d.category)?t('عوائل وعزاب'):fam(d.category)?t('للعوائل'):sng(d.category)?t('للعزاب'):no,who==='single'?'هل الشقة متاحة للعزاب؟':'هل الشقة للعوائل؟');
  add('living','الصالة',d.living==null?'ask':d.living>0?'ok':'bad',d.living==null?no:d.living>0?t(d.majlis?'صالة ومجلس':'موجودة'):t('بدون صالة'),'هل فيها صالة؟ ومساحتها كام؟');
  add('baths','الحمّامات',d.baths==null?'ask':d.baths>1?'ok':'mid',d.baths==null?no:pl(d.baths,'bath'),'فيها كم حمّام؟');
  const noFloor=/الدور غير مذكور/.test(d.floorText||''),F={lift:'ok',first:'ok',second:'mid',third:'bad',ground:'bad',basement:'bad'}[d.floorClass]||'ask';
  add('floor','الدور والمصعد',F,F==='ask'?no:val(d.floorText,t(FLOOR[d.floorClass]))||t(FLOOR[d.floorClass]),noFloor?'الشقة في أي دور؟':d.floorClass==='second'?'هل يوجد مصعد؟':'أي دور؟ وهل يوجد مصعد؟');
  add('kitchen','المطبخ',d.kitchenSeparate?'ok':d.kitchenText?'mid':'ask',d.kitchenSeparate?t('مستقل'):val(d.kitchenText,t('موجود'))||t('موجود، مش مذكور إنه مستقل'),'هل المطبخ غرفة مستقلة؟');
  add('ac','التكييف',d.ac==='window'?'bad':d.ac?'ok':'ask',d.ac?t(AC[d.ac]):t('النوع غير مذكور'),'المكيفات سبليت ولا شباك؟ وهل هي راكبة؟');
  add('park','الموقف',{private:'ok',entry:'mid',none:'bad'}[d.parking]||'ask',d.parking?val(d.parkingText,t({private:'موقف خاص',entry:'مدخل سيارة',none:'مفيش موقف'}[d.parking]||'موجود'))||t('موجود'):no,'هل يوجد موقف للشقة؟');
  const pay=d.payments&&!/غير مذكور/.test(d.payments);add('pay','الدفع',pay?/^دفعة واحدة/.test(d.payments)?'mid':'ok':'ask',pay?val(d.payments):no,'الدفع على كم دفعة؟');
  const n=l.adPhotos||0;add('pics','صور الإعلان',n>4?'ok':n?'mid':'ask',n?pl(n,'pic'):t('الإعلان من غير صور'),'ممكن صور الشقة من جوه؟');
  const e=d.licence?.exp,dead=e&&new Date(e)<new Date;add('lic','ترخيص الإعلان',dead?'bad':d.licence?.active?'ok':l.licence_no||e?'mid':'ask',dead?t('منتهي'):d.licence?.active?t('نشط في موقع الهيئة'):l.licence_no||e?t('مسجل'):t('رقمه مش عندنا'),'ممكن رقم ترخيص الإعلان؟');
  return o}
export function questions(l){const f=facts(l),q=f.filter(x=>x.st==='ask'||(x.k==='floor'&&/غير مذكور/.test(l.d.floorText||''))).map(x=>x.q),cov=/دور|مصعد|عوائل|صالة|موقف|مستقل|صور|مكيف|تكييف|الدفع|حمّام/;
  for(const a of l.d.ask||[])if(!cov.test(a))q.push(a);if(l.d.area>250&&!l.mark?.fix?.area)q.push(t('مساحة الشقة نفسها كام متر؟'));if(l.d.fees==null&&!/رسوم|سعي|تأمين/.test((l.d.adv||[]).join(' ')+(l.d.notes||[]).join(' ')))q.push(t('فيه رسوم أو سعي أو تأمين فوق الإيجار؟'));return[...new Set(q)]}

export function warnings(l,mk){const d=l.d,w=[],p=(s,...a)=>w.push(t(s,...a)),m=market(l,mk),e=d.licence?.exp,months=d.added?Math.round(Math.floor((Date.now()-new Date(d.added+'T00:00+03:00'))/864e5)/30):0;
  if(!suits(d.category,who))p(who==='single'?'مكتوب إنها للعوائل.':'مكتوب إنها للعزاب.');if(e&&new Date(e)<new Date)p('ترخيص الإعلان منتهي.');
  if(d.floorClass==='third')p('دور عالي من غير مصعد مؤكد.');if(d.floorClass==='ground')p('دور أرضي.');if(d.floorClass==='basement')p('بدروم.');if(d.living===0)p('من غير صالة.');
  if(!l.adPhotos)p('الإعلان نفسه من غير صور.');else if(l.adPhotos===1)p('الإعلان فيه صورة واحدة بس، وغالبًا مش كفاية تحكم.');
  if(d.ac==='window')p('التكييف شباك.');if(m&&m.pct<=-35)p('أرخص من متوسط الحي بـ{0}%. اسأل عن السبب قبل ما تتحرك.',-m.pct);
  for(const x of d.flags||[])if(!/صورة واحدة|بدون صور|للعوائل/.test(x))w.push(x.replace(/\.?$/,'.'));
  if(d.area>250&&!l.mark?.fix?.area)p('المساحة المكتوبة {0} متر غالبًا للأرض مش للشقة.',num(d.area));if(d.years>10)p('العمارة أقدم من 10 سنين.');if(months>=4)p('الإعلان منشور من {0}.',pl(months,'month'));return w}

export const live=l=>!l.gone&&l.stage!=='excluded'&&l.mark.v!==OUT;
export const srcs=l=>[l.source,...(l.also||[]).map(a=>a.source)];
export function pass(l,F,geo){const d=l.d,u=v=>v==null&&!F.strict;
  return(!F.districts.length||F.districts.includes(d.district)||!d.district)&&srcs(l).some(s=>F.sources.includes(s))&&(u(l.price)||(l.price<=F.maxPrice&&l.price>=F.minPrice))
  &&(u(d.beds)||d.beds>=F.beds)&&(!F.baths||u(d.baths)||d.baths>=F.baths)&&(!F.maxAge||u(d.years)||d.years<=F.maxAge)&&(!F.minArea||u(d.realArea)||d.realArea>=F.minArea)
  &&suits(d.category,F.who)&&(!F.families||!!d.category)&&(!F.living||u(d.living)||d.living>0)&&(!F.noGround||!['ground','basement'].includes(d.floorClass))&&(!F.noThird||d.floorClass!=='third')&&(!F.strict||d.floorClass!=='unknown')
  &&(!F.lift||d.floorClass==='lift')&&(!F.split||d.ac==='split'||d.ac==='central')&&(!F.kitchen||d.kitchenSeparate)&&(!F.outdoor||d.outdoor)&&(!F.parking||d.parking==='private')&&(!F.photos||l.adPhotos>0)&&(!F.rated||l.op!=null)&&(!F.minStars||(l.mark.stars||0)>=F.minStars)&&(!F.want?.length||F.want.every(t=>l.mark.tags?.includes(t)))&&(!F.avoid?.length||!F.avoid.some(t=>l.mark.tags?.includes(t)))&&(!F.seen||{new:!l.seen,seen:!!l.seen,unopened:!l.opened,opened:!!l.opened}[F.seen])
  &&F.pins.every(p=>{if(!p.on||!p.maxKm)return true;const x=dist(l,p,geo);return x?x.km<=p.maxKm:!F.strict})}
export function score(l,F,geo){const d=l.d,on=F.pins.filter(p=>p.on),k=on.map(p=>dist(l,p,geo)?.km).filter(x=>x!=null),M=F.maxPrice,r=+d.rating||0,p={},price=l.price==null?null:l.price+(d.fees||0);
  p.price=price==null?8:clamp(25-15*(price-.75*M)/(.25*M)+({both:4,water:1}[d.utilities]||0),25);p.prox=k.length?clamp(25*(1-(k.reduce((a,b)=>a+b)/k.length-.5)/7.5),25):on.length?8:null;
  p.lay=(d.beds==null?4:d.living===0?3:9)+(d.kitchenSeparate?2:0)+(d.baths>1?3:0)+(d.majlis||d.beds>2?1:0);p.floor={lift:10,first:10,second:5,third:2,ground:0,basement:0}[d.floorClass]??4;
  p.out=d.outdoor?8:0;p.park={private:7,entry:4,none:0}[d.parking]??2;p.trust=clamp((d.licence?.active?5:l.licence_no||d.licence?.exp?3:0)+(r>=4?3:r>=3.5?2.5:r>=3?1.5:0)+(l.adPhotos>=5?2:0)-(d.flags||[]).length,10);
  const max=PARTS.reduce((a,x)=>a+(p[x[0]]==null?0:x[2]),0),base=Object.values(p).reduce((a,b)=>a+(b||0),0)/max*100,t=l.mark.tags||[];
  const mine=(l.mark.fav?5:0)+(l.mark.stars?(l.mark.stars-3)*4:0)+Math.min(8,2*t.filter(x=>PROS.includes(x)).length)-Math.min(20,4*t.filter(x=>CONS.includes(x)).length)-(d.ac==='window'&&!t.includes('تكييف شباك')?3:0);
  return{total:Math.round(clamp(base+mine,100)),base:Math.round(base),mine,parts:p}}

// The person's own verdict from stars, good and bad points and the heart. null until there is something to go on.
export function opinion(m){const t=m.tags||[],p=t.filter(x=>PROS.includes(x)).length,c=t.filter(x=>CONS.includes(x)).length;if(!m.stars&&!t.length&&!m.fav)return null;return Math.round(clamp(50+(m.stars?(m.stars-3)*13:0)+p*7-c*7+(m.fav?8:0)-(m.v===OUT?15:0),100))}

// Reasons to like the flat, from confirmed facts only.
export function strengths(l,mk,F,geo){const d=l.d,o=[],p=(s,...a)=>o.push(t(s,...a)),m=market(l,mk);if(m&&m.pct<=-5&&m.pct>-35)p('أرخص من متوسط الحي بـ{0}%.',-m.pct);
  if(d.floorClass==='lift')p('فيها مصعد.');if(d.floorClass==='first')p('دور أول، من غير سلم كتير.');if(d.kitchenSeparate)p('مطبخ مستقل.');if(d.majlis)p('مجلس منفصل عن الصالة.');if(d.baths>1)o.push(pl(d.baths,'bath')+'.');if(d.beds>2)o.push(pl(d.beds,'bed')+'.');
  if(d.ac==='split')p('تكييف سبليت.');if(d.parking==='private')p('موقف خاص.');if(d.outdoor)p('فيها {0}.',val(typeof d.outdoor==='string'?d.outdoor:'مساحة خارجية',t('مساحة خارجية')));if(d.utilities==='both')p('الماء والكهرباء داخلين في الإيجار.');else if(d.utilities==='water')p('الماء داخل في الإيجار.');
  if(d.years!=null&&d.years<=3)p('عمارة جديدة.');if(d.role==='owner')p('من المالك مباشرة.');for(const x of F.pins.filter(p=>p.on)){const k=dist(l,x,geo);if(k&&!k.area&&k.km<=3)p('قريبة من {0}، {1}.',x.name.replace(/\s*\(.*\)/,''),kmTxt({...k,min:0}))}
  return o}
export function verdict(l,good,bad,ask){return t(l.gone?'مش متاحة دلوقتي.':bad.length>=3&&bad.length>good.length?'عيوبها أكتر من مميزاتها. ما تستعجلش عليها.':ask.length>=6?'بياناتها ناقصة كتير. اسأل المعلن قبل ما تحكم.':good.length>=4&&bad.length<=1?'من الاختيارات القوية. تستاهل معاينة.':good.length>=bad.length?'كويسة مبدئيًا، بس اتأكد من النقط الناقصة.':'محتاجة تفكير، راجع نقط الضعف الأول.')}

// Arabic-tolerant search over everything saved about a flat.
export const norm=s=>String(s??'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[٠-٩]/g,x=>x.charCodeAt(0)-1632).replace(/[^\u0600-\u06FFa-z0-9]+/g,' ').trim();
export const index=l=>{const d=l.d,m=l.mark;return' '+norm(['#'+l.code,'كود '+l.code,l.id.replace(/\D/g,''),SRC[l.source],l.source,val(d.district),d.adTitle,d.title,d.district,d.street,l.price,d.broker,d.contact,d.phone,l.licence_no,l.fal_no,d.floorText,AC[d.ac],d.category,...(d.adv||[]),...(d.features||[]),...(d.notes||[]),...(d.flags||[]),m.note,m.adv_text,m.v,...(m.tags||[])].join(' '))};
export function find(all,q){const n=norm(q);if(!n)return[];const w=n.split(' '),only=/^\d{1,3}$/.test(n)?+n:null;return all.map(l=>{let s=0;for(const x of w){const ix=l.idx??=index(l);if(!ix.includes(x))return null;s+=ix.includes(' '+x)?2:1}if(only===l.code)s+=50;if(norm(l.d.adTitle).includes(n))s+=6;return[l,s]}).filter(Boolean).sort((a,b)=>b[1]-a[1]||b[0].s.total-a[0].s.total).map(x=>x[0])}

// The first impression on a card: how many of the person's own conditions are met, the best points, and what to watch.
export function fit(l,mk,F,geo){const d=l.d,c=[],q=(want,ok,name)=>want&&c.push([ok==null?null:!!ok,name]),kn=v=>v==null?null:v;
  q(1,l.price==null?null:l.price<=F.maxPrice&&l.price>=F.minPrice,'الإيجار');q(F.beds>0,d.beds==null?null:d.beds>=F.beds,'غرف النوم');q(F.districts.length,d.district?F.districts.includes(d.district):null,'الحي');q(F.living,d.living==null?null:d.living>0,'الصالة');q(F.baths>0,d.baths==null?null:d.baths>=F.baths,'الحمّامات');
  const u=d.floorClass==='unknown';q(F.noGround||F.noThird||F.lift,u?null:!(F.noGround&&['ground','basement'].includes(d.floorClass))&&!(F.noThird&&d.floorClass==='third')&&!(F.lift&&d.floorClass!=='lift'),'الدور والمصعد');
  q(F.families||!suits(d.category,F.who),d.category?suits(d.category,F.who):null,'السكن');q(F.split,d.ac?d.ac!=='window':null,'التكييف');q(F.kitchen,d.kitchenSeparate?true:d.kitchenText?false:null,'المطبخ');q(F.parking,d.parking?d.parking==='private':null,'الموقف');q(F.outdoor,d.outdoor?true:null,'السطح');q(F.maxAge,d.years==null?null:d.years<=F.maxAge,'عمر العقار');q(F.minArea,d.realArea==null?null:d.realArea>=F.minArea,'المساحة');
  const pins=F.pins.filter(p=>p.on),far=pins.map(p=>[p,dist(l,p,geo)]).filter(x=>x[1]&&!x[1].area).sort((a,b)=>a[1].km-b[1].km);for(const p of pins)if(p.maxKm){const x=dist(l,p,geo);q(1,x?x.km<=p.maxKm:null,'المسافة')}
  const met=c.filter(x=>x[0]===true).length,miss=c.filter(x=>x[0]===false).length,ask=c.filter(x=>x[0]===null).map(x=>t(x[1])),m=market(l,mk),pro=[],con=[],P=(s,...a)=>pro.push(t(s,...a)),N=(s,...a)=>con.push(t(s,...a));
  const save=l.price?F.maxPrice-l.price:0;if(save>=1000)P('أقل من ميزانيتك بـ{0}',num(save));if(m&&m.pct<=-5&&m.pct>-35)P('أرخص من الحي بـ{0}%',-m.pct);if(far[0]&&far[0][1].km<=3)P('{0} من {1}',kmTxt({...far[0][1],min:0}),far[0][0].name.replace(/\s*\(.*\)/,''));
  if(d.floorClass==='lift')P('فيها مصعد');if(d.kitchenSeparate)P('مطبخ مستقل');if(d.ac==='split')P('تكييف سبليت');if(d.parking==='private')P('موقف خاص');if(d.majlis)P('مجلس منفصل');if(d.years!=null&&d.years<=3)P('عمارة جديدة');
  if(!suits(d.category,F.who))N(F.who==='single'?'للعوائل':'للعزاب');if(m&&m.pct<=-35)N('سعرها أقل من المعتاد، اسأل ليه');if(d.floorClass==='third')N('دور عالي من غير مصعد');if(d.floorClass==='ground')N('دور أرضي');if(d.floorClass==='basement')N('بدروم');if(d.living===0)N('من غير صالة');if(d.ac==='window')N('تكييف شباك');if(!l.adPhotos)N('الإعلان من غير صور');if((d.flags||[]).length)N('بيانات الإعلان فيها اختلاف');if(d.years>10)N('عمارة قديمة');if(ask.length&&con.length<2)N('مش مذكور: {0}',ask.slice(0,2).join(en()?', ':'، '));
  return{met,all:c.length,miss,ask:ask.length,pro:pro.slice(0,3),con:con.slice(0,2),lead:t(miss>1?'بعيدة عن طلبك':l.s.total>=62&&!miss&&ask.length<2?'مناسبة جدًا لطلبك':l.s.total>=48&&!miss?'مناسبة لطلبك':'مناسبة جزئيًا'),tone:miss>1?'lo':l.s.total>=62&&!miss&&ask.length<2?'hi':'md'}}
