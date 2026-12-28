// Arabic is written in the code and is its own key. English lives in en.js and is loaded only when it is used.
export let lang='ar';let EN={},DEV;
export async function setLang(l){if(l==='en'&&!Object.keys(EN).length)EN=(await import('./en.js?v=12')).default;lang=l==='en'?'en':'ar';const h=document.documentElement;h.lang=lang;h.dir=lang==='en'?'ltr':'rtl'}
export const en=()=>lang==='en';
export const t=(s,...a)=>{let x=s;if(en())x=EN[s]??s;return a.length?x.replace(/\{(\d)\}/g,(_,i)=>a[i]??''):x};
// A value that came from an ad: translated when known, otherwise a fallback, otherwise left in the ad's own words.
export const val=(s,fb)=>en()&&s!=null?EN[s]??fb??s:s;
const W={flat:['شقة','شقتين','شقق','شقة واحدة','flat','flats'],bed:['غرفة نوم','غرفتين نوم','غرف نوم','غرفة نوم','bedroom','bedrooms'],bath:['حمّام','حمّامين','حمّامات','حمّام','bathroom','bathrooms'],pic:['صورة','صورتين','صور','صورة واحدة','photo','photos'],day:['يوم','يومين','أيام','يوم','day','days'],month:['شهر','شهرين','شهور','شهر','month','months'],min:['دقيقة','دقيقتين','دقايق','دقيقة','minute','minutes'],alert:['تنبيه','تنبيهين','تنبيهات','تنبيه','warning','warnings'],note:['ملاحظة','ملاحظتين','ملاحظات','ملاحظة','point','points'],dist:['حي','حيين','أحياء','حي واحد','district','districts'],user:['مستخدم','مستخدمين','مستخدمين','مستخدم واحد','user','users'],feat:['ميزة','ميزتين','مميزات','ميزة واحدة','feature','features'],run:['مرة','مرتين','مرات','مرة واحدة','time','times']};
export const pl=(k,w)=>{const x=W[w];return en()?`${k} ${k===1?x[4]:x[5]}`:k===1?x[3]:k===2?x[1]:k>10||k===0?`${k} ${x[0]}`:`${k} ${x[2]}`};
export const num=x=>Number(x).toLocaleString('en-US'),sar=n=>t('{0} ريال',num(n)),sep=()=>en()?', ':'، ',and=a=>a.join(en()?' and ':' و');
const TZ={timeZone:'Asia/Riyadh'},loc=()=>en()?'en-GB':'ar-EG-u-nu-latn';
export const day=(s,y)=>s?new Date(s.length===10?s+'T12:00':s).toLocaleDateString(loc(),{day:'numeric',month:'long',...(y&&{year:'numeric'}),...TZ}):t('غير مذكور');
export const when=s=>new Date(s).toLocaleString(loc(),{day:'numeric',month:'long',hour:'numeric',minute:'2-digit',...TZ}),clock=d=>new Date(d).toLocaleTimeString(loc(),{hour:'numeric',minute:'2-digit',...TZ});
export const ago=s=>{const n=Math.floor((Date.now()-new Date(s.length===10?s+'T00:00+03:00':s))/864e5);return n<1?t('النهارده'):n<2?t('امبارح'):t('من {0}',n<30?pl(n,'day'):pl(Math.round(n/30),'month'))};
