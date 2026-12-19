/* cervical vertebra-র সব লেখা ও কনফিগারেশন। চারটা স্পেসিমেন: typical (C4), atlas (C1), axis (C2), seventh (C7)।
   লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর osteology-র বিষয়ক্রম অনুযায়ী; এই খণ্ডের PDF কাজের সময় ছিল না,
   তাই পৃষ্ঠা নম্বর নেই, শিক্ষককে দিয়ে বইয়ের সাথে মিলিয়ে নিতে হবে।
   REG-এর নম্বর pipeline/cervical.py-এর MUSCLES-এর সাথে মেলে; 8 = জোড়ার তল, 14 = disc-এর তল। PARTS-এর নম্বরও সেখানে। */
{
const SCAN='স্ক্যান থেকে মাপা',EST='অংশের সীমানা জ্যামিতি দিয়ে আনুমানিক',SCH='স্কিম্যাটিক (বইয়ের বর্ণনা অনুযায়ী, মাপা ছিদ্রে বসানো)',
 ZN='muscle-এর মেশ যেখানে হাড়ের ২.৫ মিমির মধ্যে, শুধু বইয়ে বলা muscle';
const SPEC=window.SPEC||'typical';
const ALL_PARTS={
 1:{c:'#f2c96b',t:'Body',b:'body',d:'ছোট, আড়াআড়ি চওড়া। মডেলে disc যে জায়গা ঢাকে সেটাই body।',l:[EST]},
 2:{c:'#e7a8c9',t:'Pedicle',b:'pedicle',d:'Body থেকে পেছনে-বাইরে। উপরের আর নিচের vertebral notch প্রায় সমান গভীর।',l:[EST]},
 3:{c:'#c9b6e8',t:'Lamina',b:'lamina',d:'লম্বা আর সরু; vertebral foramen-এর পেছনের দেয়াল।',l:[EST]},
 4:{c:'#8cc0b0',t:'Transverse process',b:'transverse process',d:'ভেতরে foramen transversarium। Anterior root (costal element) আর posterior root (আসল transverse process) মিলে তৈরি।',l:[EST]},
 5:{c:'#9fb8e8',t:'Spinous process',b:'spinous process',d:'দুই lamina-র মিলনস্থল থেকে পেছনে।',l:[EST]},
 6:{c:'#f0a868',t:'Articular process',b:'articular pillar',d:'উপরের আর নিচের articular process মিলে খাড়া একটা স্তম্ভ (articular pillar)। মডেলে পাশের আসল vertebra যেখানে ছোঁয় তার আশপাশ।',l:[EST]},
 7:{c:'#e76f51',t:'Dens',b:'odontoid process',d:'Body থেকে উপরে উঠে আসা দাঁতের মতো process। Development-এ এটাই atlas-এর body।',l:[EST]},
 8:{c:'#f2c96b',t:'Anterior arch',b:'anterior arch',d:'ছোট, সামনে উত্তল। সামনে anterior tubercle, পেছনে dens-এর facet।',l:[EST]},
 9:{c:'#9fb8e8',t:'Posterior arch',b:'posterior arch',d:'লম্বা, বাঁকা। পেছনে posterior tubercle; উপরে vertebral artery-র খাঁজ।',l:[EST]},
 10:{c:'#f0a868',t:'Lateral mass',b:'lateral mass',d:'দুই পাশের মোটা অংশ, ভার বহন করে। উপরে superior facet (occipital condyle), নিচে inferior facet (axis)।',l:[EST]}
};
const PART_IDS={typical:[1,2,3,4,5,6],seventh:[1,2,3,4,5,6],axis:[1,7,2,3,4,5,6],atlas:[8,9,10,4]};
const PARTS={};for(const k of PART_IDS[SPEC])PARTS[k]=ALL_PARTS[k];
if(SPEC==='atlas')PARTS[4]={...ALL_PARTS[4],d:'লম্বা, সব cervical vertebra-র মধ্যে সবচেয়ে চওড়া; ডগা mastoid process আর mandible-এর angle-এর মাঝে ছোঁয়া যায়। ভেতরে বড় foramen transversarium।'};
if(SPEC==='axis')PARTS[4]={...ALL_PARTS[4],d:'ছোট, একটাই tubercle (অন্যদের posterior tubercle-এর সমান)। Foramen transversarium বাঁকা: উপরে উঠে বাইরে বের হয়।'};
if(SPEC==='axis')PARTS[1]={...ALL_PARTS[1],d:'নিচের সামনের কিনারা নিচে ঝুলে C3-এর সামনে পড়ে; সামনে মধ্যরেখার দুই পাশে longus colli লাগে।'};
if(SPEC==='seventh')PARTS[5]={...ALL_PARTS[5],d:'লম্বা, bifid নয়, ডগায় একটা tubercle। ঘাড়ের পেছনে চামড়ার নিচে উঁচু হয়ে থাকে।'};
if(SPEC==='typical')PARTS[5]={...ALL_PARTS[5],d:'ছোট আর bifid (ডগা দুই ভাগ)।'};
const REG={
 1:{c:'#7aa6d6',k:'trap',t:'Trapezius',b:'trapezius',w:'C7-এর spinous process (উপরে ligamentum nuchae)',d:'Nerve: spinal accessory nerve।'},
 2:{c:'#d1495b',k:'rhomb',t:'Rhomboid minor',b:'rhomboid minor',w:'C7 আর T1-এর spinous process (origin)',d:'Nerve: dorsal scapular nerve।'},
 3:{c:'#edae49',k:'sps',t:'Serratus posterior superior',b:'serratus posterior superior',w:'C7–T3-এর spinous process (origin)',d:''},
 4:{c:'#5f7f9e',k:'levscap',t:'Levator scapulae',b:'levator scapulae',w:'C1–C4-এর transverse process-এর posterior tubercle (origin)',d:'Scapula তোলে। Nerve: C3, C4 আর dorsal scapular nerve।'},
 5:{c:'#3fa7a0',k:'splcerv',t:'Splenius cervicis',b:'splenius cervicis',w:'C1–C3-এর transverse process-এর posterior tubercle (insertion)',d:''},
 6:{c:'#5fae7f',k:'splcap',t:'Splenius capitis',b:'splenius capitis',w:'Ligamentum nuchae আর C7–T3-এর spinous process (origin)',d:''},
 7:{c:'#8e6cc0',k:'semicerv',t:'Semispinalis cervicis',b:'semispinalis cervicis',w:'C2–C5-এর spinous process (insertion; সবচেয়ে বেশি axis-এ)',d:''},
 9:{c:'#c77dce',k:'multif',t:'Multifidus',b:'multifidus',w:'Articular process থেকে উপরের spinous process',d:''},
 10:{c:'#a87bd1',k:'semicap',t:'Semispinalis capitis',b:'semispinalis capitis',w:'C4–C6-এর articular process আর C7–T6-এর transverse process (origin)',d:''},
 11:{c:'#f28482',k:'intersp',t:'Interspinales',b:'interspinales',w:'পাশাপাশি spinous process-এর মাঝে, bifid spine-এর দুই ভাগে জোড়ায়',d:''},
 12:{c:'#1c8fa0',k:'intertr',t:'Intertransversarii',b:'intertransversarii',w:'পাশাপাশি transverse process-এর মাঝে, সামনে আর পেছনে দুই সারি',d:''},
 13:{c:'#2a9d8f',k:'longis',t:'Longissimus cervicis ও capitis',b:'longissimus',w:'C2–C6-এর transverse process (cervicis-এর insertion); C4–C7-এর articular process (capitis-এর origin)',d:'Erector spinae-র অংশ।'},
 15:{c:'#b5838d',k:'iliocost',t:'Iliocostalis cervicis',b:'iliocostalis cervicis',w:'C4–C6-এর posterior tubercle (insertion)',d:'Erector spinae-র অংশ।'},
 16:{c:'#c2a35a',k:'longcolli',t:'Longus colli',b:'longus colli',w:'Body-র সামনে, anterior tubercle আর atlas-এর anterior tubercle',d:'ঘাড় সামনে বাঁকায়। Nerve: C2–C6-এর ventral ramus।'},
 17:{c:'#e9c46a',k:'longcap',t:'Longus capitis',b:'longus capitis',w:'C3–C6-এর anterior tubercle (origin)',d:'মাথা সামনে বাঁকায়; occipital-এর basilar part-এ লাগে।'},
 18:{c:'#e76f51',k:'scalant',t:'Scalenus anterior',b:'scalenus anterior',w:'C3–C6-এর anterior tubercle (origin)',d:'নিচে 1st rib-এর scalene tubercle-এ। সামনে দিয়ে phrenic nerve নামে; পেছনে subclavian artery আর brachial plexus।'},
 19:{c:'#f4a261',k:'scalmed',t:'Scalenus medius',b:'scalenus medius',w:'C2–C7-এর posterior tubercle (origin)',d:'নিচে 1st rib-এ।'},
 20:{c:'#e0a03c',k:'scalpost',t:'Scalenus posterior',b:'scalenus posterior',w:'C4–C6-এর posterior tubercle (origin)',d:'নিচে 2nd rib-এ।'},
 21:{c:'#e85d75',k:'rca',t:'Rectus capitis anterior',b:'rectus capitis anterior',w:'Atlas-এর lateral mass-এর সামনে (origin)',d:'Occipital-এর basilar part-এ যায়।'},
 22:{c:'#ff9f1c',k:'rcl',t:'Rectus capitis lateralis',b:'rectus capitis lateralis',w:'Atlas-এর transverse process-এর উপরের পৃষ্ঠ (origin)',d:'Occipital-এর jugular process-এ যায়।'},
 23:{c:'#4361ee',k:'rcpmaj',t:'Rectus capitis posterior major',b:'rectus capitis posterior major',w:'Axis-এর spinous process (origin)',d:'Suboccipital muscle। Nerve: suboccipital nerve (C1 dorsal ramus)।'},
 24:{c:'#4cc9f0',k:'rcpmin',t:'Rectus capitis posterior minor',b:'rectus capitis posterior minor',w:'Atlas-এর posterior tubercle (origin)',d:'Suboccipital muscle।'},
 25:{c:'#7b2cbf',k:'oblsup',t:'Obliquus capitis superior',b:'obliquus capitis superior',w:'Atlas-এর transverse process-এর উপরের পৃষ্ঠ (origin)',d:'Suboccipital muscle; occipital-এ যায়।'},
 26:{c:'#3a0ca3',k:'obliinf',t:'Obliquus capitis inferior',b:'obliquus capitis inferior',w:'Axis-এর spinous process (origin) থেকে atlas-এর transverse process (insertion)',d:'Suboccipital muscle; মাথা ঘোরায় (atlanto-axial joint)।'},
 14:{c:'#bfe3ee',lm:1,k:null,t:'Intervertebral disc-এর তল',b:'disc-এর তল',w:'Body-র উপরের ও নিচের পৃষ্ঠ',d:'আসল disc যেখানে ছোঁয় সেখানে রং। Atlas আর axis-এর মাঝে disc নেই।'},
 8:{c:'#8fd3d6',lm:1,k:null,t:'Articular surface',b:'জোড়ার তল',w:'Articular facet আর dens-এর facet',d:'পাশের আসল হাড় যেখানে ছোঁয় সেখানে রং।'}
};
const ALLOW={atlas:['longcolli','rca','rcl','levscap','splcerv','oblsup','obliinf','rcpmin','intertr'],
 axis:['semicerv','rcpmaj','obliinf','multif','intersp','longcolli','levscap','splcerv','longis','scalmed','intertr'],
 typical:['levscap','semicerv','multif','semicap','intersp','intertr','longis','iliocost','longcolli','longcap','scalant','scalmed','scalpost'],
 seventh:['trap','rhomb','sps','splcap','multif','semicap','intersp','intertr','longis','longcolli','scalmed']}[SPEC];
for(const r in REG)if(REG[r].k&&!ALLOW.includes(REG[r].k))delete REG[r];
if(SPEC==='axis')REG[7].d='বইয়ে axis-এর spine-এ সবচেয়ে বড় attachment; এই স্ক্যানে muscle-টা হাড় পর্যন্ত পৌঁছায়নি, তাই হাড়ে রং নেই।';
if(SPEC==='typical')REG[20].d+=' এই স্ক্যানে C4-এ পৌঁছায়নি, তাই হাড়ে রং নেই।';
const MUS_REG={};for(const [r,o] of Object.entries(REG))if(o.k)MUS_REG[o.k]=+r;
const STR={
 occipital:{t:'Occipital bone',b:'occipital condyle',d:'Condyle দুটো atlas-এর superior facet-এ বসে: atlanto-occipital joint। বিস্তারিত skull পেজে।',l:[SCAN]},
 C1:{t:'Atlas (C1)',b:'১ম cervical vertebra',d:'পাশের vertebra।',l:[SCAN]},C2:{t:'Axis (C2)',b:'২য় cervical vertebra',d:'পাশের vertebra।',l:[SCAN]},
 C3:{t:'C3',b:'৩য় cervical vertebra',d:'পাশের vertebra।',l:[SCAN]},C5:{t:'C5',b:'৫ম cervical vertebra',d:'পাশের vertebra।',l:[SCAN]},
 C6:{t:'C6',b:'৬ষ্ঠ cervical vertebra',d:'পাশের vertebra। এর anterior tubercle বড় = carotid tubercle।',l:[SCAN]},
 T1:{t:'T1',b:'১ম thoracic vertebra',d:'পাশের vertebra; বিস্তারিত thoracic vertebrae পেজে।',l:[SCAN]},
 rib1:{t:'1st rib',b:'প্রথম rib',d:'C7-এর ঠিক নিচে। C7-এর costal element বড় হলে cervical rib হয়।',l:[SCAN]},
 disc:{t:'Intervertebral disc',b:'disc',d:'Cervical-এ disc সামনে মোটা, তাই ঘাড় সামনে উত্তল (cervical lordosis)। Atlas-axis-এর মাঝে disc নেই।',l:[SCAN]},
 cord:{t:'Spinal cord',b:'cervical enlargement',d:'Vertebral foramen-এর ভেতরে। এই অঞ্চলে cord মোটা (cervical enlargement, upper limb-এর nerve), তাই foramen বড় আর ত্রিভুজাকার।',l:[SCH]},
 spn:{t:'Spinal nerve',b:'ventral ramus',d:'Cervical-এ nerve নিজের নম্বরের vertebra-র উপর দিয়ে বের হয় (C1–C7); C8 বের হয় C7 আর T1-এর মাঝে। Ventral ramus transverse process-এর উপরের খাঁজে vertebral artery-র পেছন দিয়ে যায়।',l:[SCH]},
 va:{t:'Vertebral artery',b:'subclavian artery-র শাখা',d:'C6 থেকে C1 পর্যন্ত foramen transversarium দিয়ে ওঠে। Atlas-এর foramen থেকে বেরিয়ে lateral mass-এর পেছনে posterior arch-এর খাঁজে শুয়ে ভেতরে যায়, তারপর foramen magnum দিয়ে খুলিতে।',l:[SCH]},
 vv:{t:'Accessory vertebral vein',b:'C7-এর foramen-এ',d:'C7-এর foramen transversarium দিয়ে artery যায় না, শুধু vein যায়। Artery C7-এর transverse process-এর সামনে দিয়ে উঠে C6-এ ঢোকে।',l:[SCH]}
};
for(const r of Object.values(REG))if(r.k)STR[r.k]={t:r.t,b:r.b,d:r.w+'।'+(r.d?' '+r.d:''),l:['Muscle '+SCAN+'; vertebra-র কাছের অংশ']};
const VIEWS={ant:[0,0,1],post:[0,0,-1],lat:[-1,0,.0001],sup:[0,1,.05],inf:[0,-1,.05],obl:[-.6,.45,.65]};
const T=(t,b,lab,type,d,l,show)=>({t,b,lab,type,d,l,show:show||['lm']});
const J=['lm','joint'];
const LM={
 foramen:T('Vertebral foramen','vertebral foramen','Vertebral foramen','groove','বড়, ত্রিভুজাকার: spinal cord-এর cervical enlargement এখানে।',['মডেলে উপর থেকে তাকিয়ে হাড়ে ঘেরা সবচেয়ে বড় ফাঁকা জায়গার কেন্দ্র']),
 ftrans:T('Foramen transversarium','foramen transversarium','Foramen transversarium','open','Transverse process-এর ভেতরে ছিদ্র: vertebral artery (C6–C1), vertebral vein আর sympathetic plexus যায়। এটা দেখেই cervical vertebra চেনা যায়।',['মডেলে উপর থেকে তাকিয়ে transverse process-এ হাড়ে ঘেরা ফাঁকা জায়গা']),
 antTub:T('Anterior tubercle','anterior tubercle of transverse process','Anterior tubercle','elev','Transverse process-এর সামনের ডগা (costal element-এর অংশ)। Scalenus anterior, longus capitis আর longus colli লাগে।'),
 postTub:T('Posterior tubercle','posterior tubercle of transverse process','Posterior tubercle','elev','Transverse process-এর পেছনের ডগা (আসল transverse process)। Scalenus medius ও posterior, levator scapulae, splenius cervicis, longissimus আর iliocostalis cervicis লাগে।'),
 sulcus:T('Groove for spinal nerve','ventral ramus-এর খাঁজ','Spinal nerve groove','groove','দুই tubercle-এর মাঝে intertubercular lamella-র উপরের পৃষ্ঠে খাঁজ; spinal nerve-এর ventral ramus এখানে শুয়ে বাইরে যায়।'),
 bodyAnt:T('Body','body','Body','part','ছোট, আড়াআড়ি চওড়া। নিচের পৃষ্ঠের সামনের কিনারা নিচে ঝুলে নিচের vertebra-র সামনে পড়ে।'),
 uncus:T('Uncus (uncinate process)','posterolateral lip','Uncus','elev','Body-র উপরের পৃষ্ঠের দুই পাশের কিনারা উঁচু হয়ে ঠোঁটের মতো; উপরের vertebra-র body-র নিচের কোণে ছোট uncovertebral (Luschka) joint। বয়সে এখানে osteophyte হয়ে nerve root চাপে।',['মডেলে body-র উপরের পৃষ্ঠের সবচেয়ে উঁচু পাশের বিন্দু']),
 spine:T('Spinous process','spinous process','Spinous process','elev','ছোট, bifid। Ligamentum nuchae, interspinales, multifidus আর semispinalis লাগে।'),
 supArt:T('Superior articular facet','superior articular facet','Superior articular facet','joint','চ্যাপ্টা, ডিম্বাকার, উপরে-পেছনে মুখ করা। উপরের vertebra-র সাথে zygapophyseal joint।',['মডেলে উপরের আসল vertebra যেখানে ছোঁয় সেখানে মার্ক'],J),
 infArt:T('Inferior articular facet','inferior articular facet','Inferior articular facet','joint','নিচে-সামনে মুখ করা। Cervical-এ facet প্রায় আড়াআড়ি, তাই flexion-extension আর পাশে হেলানো সহজ।',['মডেলে নিচের আসল vertebra যেখানে ছোঁয় সেখানে মার্ক'],J),
 lamina:T('Lamina','lamina','Lamina','part','লম্বা, সরু; উপরের কিনারা পাতলা। পাশাপাশি lamina ligamenta flava দিয়ে যুক্ত।'),
 pedicle:T('Pedicle','pedicle','Pedicle','part','Body থেকে পেছনে-বাইরে। উপরের আর নিচের notch প্রায় সমান গভীর; দুটো মিলে intervertebral foramen।'),
 tpTip:T('Transverse process','transverse process','Transverse process','elev','')
};
const mk=(ids,over)=>{const o={};for(const k of ids)o[k]={...LM[k],...(over[k]||{})};return o};
const SPECS={
 typical:{dist:200,T:'C4',lms:mk(['bodyAnt','uncus','foramen','pedicle','lamina','supArt','infArt','ftrans','antTub','postTub','sulcus','spine'],{}),
  joint:'উপরে-নিচে body-র মাঝে intervertebral disc (secondary cartilaginous) আর দুই পাশে uncovertebral joint; পেছনে দুই পাশে zygapophyseal joint (synovial plane)।'},
 atlas:{dist:220,T:'C1',lms:mk(['antTub','dentFacet','postTub','vaGroove','latMass','supArt','infArt','tubTL','ftrans','tpTip','foramen'],{
   antTub:{t:'Anterior tubercle',b:'anterior arch-এর tubercle',lab:'Anterior tubercle',d:'Anterior arch-এর সামনে মধ্যরেখায়। Longus colli (superior oblique part) আর anterior longitudinal ligament লাগে।'},
   postTub:{t:'Posterior tubercle',b:'posterior arch-এর tubercle',lab:'Posterior tubercle',d:'ছোট spine-এর মতো; rectus capitis posterior minor আর ligamentum nuchae লাগে।'},
   supArt:{d:'লম্বা, ডিম্বাকার, অবতল, উপরে-ভেতরে মুখ করা; মাঝখানে প্রায়ই সরু হয়। Occipital condyle-এর সাথে atlanto-occipital joint: মাথা সামনে-পেছনে নাড়া (হ্যাঁ বলা)।',l:['মডেলে আসল occipital condyle যেখানে ছোঁয় সেখানে মার্ক']},
   infArt:{d:'গোল, প্রায় চ্যাপ্টা, নিচে-ভেতরে মুখ করা। Axis-এর superior facet-এর সাথে lateral atlanto-axial joint।',l:['মডেলে আসল axis যেখানে ছোঁয় সেখানে মার্ক']},
   foramen:{d:'খুব বড়। সামনের ছোট অংশে dens (transverse ligament দিয়ে আলাদা করা), পেছনের বড় অংশে spinal cord আর তার আবরণ।'},
   ftrans:{d:'বড়। Vertebral artery এখান দিয়ে উঠে lateral mass-এর পেছনে বাঁক নেয়।'},
   tpTip:{d:'লম্বা, সবচেয়ে চওড়া cervical transverse process; anterior আর posterior tubercle আলাদা নয়। Mastoid আর mandible-এর angle-এর মাঝে ছোঁয়া যায়। Rectus capitis lateralis, obliquus capitis superior ও inferior, levator scapulae, splenius cervicis লাগে।'}}),
  joint:'উপরে দুই পাশে atlanto-occipital joint; নিচে দুই পাশে lateral atlanto-axial joint আর মাঝে median atlanto-axial joint (dens)। Atlas আর axis-এর মাঝে disc নেই।'},
 axis:{dist:220,T:'C2',lms:mk(['densApex','densFacet','bodyAnt','supArt','infArt','pedicle','lamina','ftrans','tpTip','spine','foramen'],{
   bodyAnt:{d:'সামনে মধ্যরেখার দুই পাশে longus colli লাগে; নিচের কিনারা নিচে ঝুলে C3-এর সামনে।'},
   supArt:{d:'বড়, চ্যাপ্টা, ডিম্বাকার; body আর pedicle-এর উপর বসা, উপরে-বাইরে মুখ করা। Atlas-এর inferior facet-এর সাথে lateral atlanto-axial joint।',l:['মডেলে আসল atlas যেখানে ছোঁয় সেখানে মার্ক']},
   infArt:{d:'Pedicle আর lamina-র জোড়ায়, নিচে-সামনে মুখ করা; C3-এর সাথে zygapophyseal joint। Superior facet-এর চেয়ে পেছনে, তাই এর সামনে দিয়ে C2 nerve না, C3 nerve বের হয়।',l:['মডেলে আসল C3 যেখানে ছোঁয় সেখানে মার্ক']},
   tpTip:{d:'ছোট, একটাই tubercle। Levator scapulae, splenius cervicis, scalenus medius আর intertransversarii লাগে।'},
   ftrans:{d:'বাঁকা: নিচে খুলে উপরে উঠে বাইরের দিকে বের হয়, কারণ vertebral artery atlas-এর চওড়া transverse process-এর দিকে বাইরে যায়।',l:['মডেলে উপর-বাইরে থেকে তাকিয়ে খোঁজা']},
   spine:{d:'বড়, মোটা, bifid; নিচের পৃষ্ঠে অবতল। Semispinalis cervicis, rectus capitis posterior major, obliquus capitis inferior, multifidus, interspinales আর ligamentum nuchae লাগে। ঘাড়ের পেছনে occipital-এর ঠিক নিচে প্রথম যে spine ছোঁয়া যায়।'},
   lamina:{d:'মোটা, শক্ত। Pedicle আর lamina-র মাঝের অংশ (pars interarticularis) ফাঁসিতে ভাঙে: hangman\'s fracture।'}}),
  joint:'উপরে atlas-এর সাথে: মাঝে median atlanto-axial (dens) আর দুই পাশে lateral atlanto-axial joint। নিচে C3-এর সাথে disc আর দুই zygapophyseal joint।'},
 seventh:{dist:220,T:'C7',lms:mk(['bodyAnt','foramen','pedicle','lamina','supArt','infArt','ftrans','tpTip','spine'],{
   bodyAnt:{d:'বড়; নিচের পৃষ্ঠ thoracic-এর মতো চওড়া। নিচে C7–T1 disc।'},
   spine:{d:'লম্বা, bifid নয়, ডগায় tubercle; ঘাড়ের পেছনে চামড়ার নিচে উঁচু (vertebra prominens)। Ligamentum nuchae, trapezius, rhomboid minor, serratus posterior superior, splenius capitis, interspinales লাগে।',l:['অনেকের T1-এর spine আরও বেশি উঁচু থাকে; গুনতে গেলে সতর্ক থাকুন']},
   tpTip:{d:'বড়; posterior root মোটা, anterior tubercle ছোট বা নেই। Anterior border-এ suprapleural membrane (Sibson\'s fascia) লাগে। Costal element বড় হলে cervical rib হয়।'},
   ftrans:{d:'ছোট; vertebral artery যায় না, শুধু accessory vertebral vein যায়। Artery C7-এর transverse process-এর সামনে দিয়ে উঠে C6-এর foramen-এ ঢোকে।'}}),
  joint:'উপরে C6-এর সাথে, নিচে T1-এর সাথে disc আর দুই zygapophyseal joint। পাশে 1st rib-এর সাথে কোনো জোড়া নেই।'}
};
Object.assign(LM,{
 densApex:T('Apex of dens','dens-এর ডগা','Dens apex','elev','সূচালো ডগায় apical ligament (foramen magnum-এর সামনের কিনারায়); দুই পাশে চ্যাপ্টা জায়গায় alar ligament (occipital condyle-এর ভেতরে)।'),
 densFacet:T('Anterior facet of dens','dens-এর সামনের facet','Dens facet','joint','Atlas-এর anterior arch-এর পেছনের facet-এর সাথে median atlanto-axial joint (pivot)। পেছনে খাঁজে transverse ligament of atlas।',['মডেলে আসল atlas যেখানে ছোঁয় সেখানে মার্ক'],J),
 dentFacet:T('Facet for dens','anterior arch-এর পেছনে','Facet for dens','joint','ডিম্বাকার facet; dens-এর সাথে median atlanto-axial joint।',['মডেলে আসল dens যেখানে ছোঁয় সেখানে মার্ক'],J),
 vaGroove:T('Groove for vertebral artery','posterior arch-এর উপরে','Vertebral artery groove','groove','Lateral mass-এর ঠিক পেছনে posterior arch-এর উপরের পৃষ্ঠে চওড়া খাঁজ; vertebral artery আর suboccipital nerve (C1-এর dorsal ramus) শুয়ে থাকে। কখনো খাঁজের উপর হাড়ের সেতু হয়ে ছিদ্র (ponticulus posticus)।',['মডেলে lateral mass-এর পেছনে posterior arch-এর উপরের পৃষ্ঠ; খাঁজটা স্ক্যানে হালকা']),
 latMass:T('Lateral mass','lateral mass','Lateral mass','part','মোটা ভারবাহী অংশ; মাথার ভার occipital condyle থেকে এখান দিয়ে axis-এ যায়।'),
 tubTL:T('Tubercle for transverse ligament','lateral mass-এর ভেতরের tubercle','Transverse lig. tubercle','elev','Lateral mass-এর ভেতরের পৃষ্ঠে ছোট tubercle। দুই পাশের মাঝে transverse ligament of atlas টানা থাকে, যা dens-কে anterior arch-এর সাথে চেপে রাখে। এটা ছিঁড়লে dens পেছনে গিয়ে cord চাপে।',['মডেলে lateral mass-এর মাঝ-উচ্চতায় মধ্যরেখার সবচেয়ে কাছের বিন্দু'])
});
for(const s of Object.values(SPECS))for(const id in s.lms){const b=LM[id];s.lms[id]={...b,...s.lms[id]};if(!s.lms[id].d)s.lms[id].d=b.d}
const S=SPECS[SPEC];
const MODES={
 parts:{paint:'parts',layers:{},view:['obl',S.dist],card:{t:'অংশগুলো',b:Object.values(PARTS).map(p=>p.t).join(' · '),d:'অংশের সীমানা জ্যামিতি দিয়ে আনুমানিক; body ঠিক করা হয়েছে আসল disc-এর ছাপ দিয়ে।'}},
 lm:{paint:'parts',layers:{},view:['sup',S.dist],card:{t:'মার্কে ট্যাপ করুন',b:'anatomical পয়েন্ট',d:'উপর থেকে দেখলে foramen transversarium আর ত্রিভুজাকার vertebral foramen, পাশ থেকে দেখলে tubercle আর articular pillar। জোড়া জিনিসের মার্ক শুধু ডান পাশে।'}},
 att:{paint:'reg',layers:{muscle:1},view:[SPEC==='atlas'||SPEC==='axis'?'post':'obl',280],card:{t:'কোন muscle কোথায় লাগে',b:'আসল muscle + হাড়ে তার ছাপ',d:'সামনে: longus colli, longus capitis, scalenus anterior। Posterior tubercle-এ: scalenus medius ও posterior, levator scapulae, splenius cervicis। পেছনে: deep extensor; উপরের দুটোতে suboccipital muscle।'}},
 rel:{paint:'parts',layers:{artery:1,vein:1,nerve:1},view:['obl',260],card:{t:'vertebra-র চারপাশে',b:'Spinal cord, nerve, vertebral artery',d:'লাল নল: foramen transversarium দিয়ে vertebral artery; হলুদ: spinal cord আর বেরিয়ে যাওয়া spinal nerve। সব স্কিম্যাটিক, তবে মাপা ছিদ্রের ভেতর দিয়ে বসানো।'}},
 joint:{paint:'parts',layers:{vert:1},view:['lat',300],card:{t:'জোড়াগুলো',b:'পাশের হাড়ের সাথে',d:S.joint}},
 which:{layers:{}},quiz:{layers:{}}
};
const WHICH_NAMES={C1:'C1 (atlas)',C2:'C2 (axis)',C3:'C3',C4:'C4',C5:'C5',C6:'C6',C7:'C7'};
const WHICH_RULES={
 C1:['Body নেই, spine নেই: শুধু দুই arch আর দুই lateral mass','Anterior arch-এর পেছনে dens-এর facet','Transverse process সবচেয়ে চওড়া'],
 C2:['Body থেকে উপরে দাঁতের মতো dens','Spine সবচেয়ে বড় আর মোটা, bifid','Transverse process ছোট, foramen বাঁকা'],
 C3:['Typical: ছোট চওড়া body, uncus, foramen transversarium, bifid spine','C3, C4, C5 প্রায় একরকম; আলাদা করে চেনা কঠিন, নম্বর দিয়ে নয় ধরন দিয়ে বলুন'],
 C4:['Typical: ছোট চওড়া body, uncus, foramen transversarium, bifid spine','C3, C4, C5 প্রায় একরকম'],
 C5:['Typical: ছোট চওড়া body, uncus, foramen transversarium, bifid spine','C3, C4, C5 প্রায় একরকম'],
 C6:['Typical-এর মতো, তবে anterior tubercle বড় (carotid tubercle)','Common carotid artery এর সামনে চেপে বন্ধ করা যায়'],
 C7:['Spine লম্বা, bifid নয় (vertebra prominens)','Foramen transversarium ছোট; anterior tubercle ছোট বা নেই','Body বড়, thoracic-এর দিকে']
};
const B={
 id:'cv-'+SPEC,startMode:'parts',PARTS,REG,MUS_REG,STR,views:VIEWS,target:[0,0,0],dist:S.dist,minDist:40,maxDist:900,
 lms:S.lms,modes:MODES,
 MK:[['part','অংশ'],['elev','উঁচু অংশ: process, tubercle'],['joint','জোড়া বা জোড়ার তল'],['groove','খাঁজ বা গর্ত'],['open','ছিদ্র']],
 relLegend:[['cord','#f2e2a0'],['spn','#f2c230'],['va','#e0443e'],['vv','#4a78e0']],
 relLabels:[['cord','Spinal cord'],['spn','Spinal nerve'],['va','Vertebral artery'],['vv','Vertebral vein']],
 muscleLabels:[['longcolli','Longus colli'],['scalant','Scalenus ant.'],['scalmed','Scalenus med.'],['levscap','Levator scapulae'],['rcpmaj','RCP major'],['obliinf','Obliquus inf.'],['trap','Trapezius']],
 muscleView:r=>[[16,17,18,21].includes(r)?'ant':[19,20,4,5,12,22,25,15,13].includes(r)?'lat':'post',280],
 whichSrc:'data/which.js',whichNames:WHICH_NAMES,whichRules:WHICH_RULES,whichQ:'এটা কোন cervical vertebra?',whichHint:'আগে খুঁজুন: body আছে কি না, dens আছে কি না, spine কতটা লম্বা আর bifid কি না।',whichView:[-.6,.5,.6],whichDist:180,
 holdView:[[0,.9,.4],220],partLabel:'অংশ',regLabel:'Muscle'
};
B.lmInfo=id=>{const o=B.lms[id];return {inf:o,lab:o.lab,kind:'lm',type:o.type,quiz:true,quizName:o.t,show:o.show}};
B.layersSrc='data/'+SPEC+'-layers.js';
B.render=(D,$)=>{
 const t=$('#tbl-att');if(t)t.innerHTML=Object.values(B.REG).filter(r=>r.k).map(r=>`<tr><td><span class="sw" style="display:inline-block;vertical-align:-3px;margin-right:8px;background:${r.c}"></span>${r.t}</td><td>${r.w}</td></tr>`).join('');
 document.querySelectorAll('[data-spec-link]').forEach(a=>a.setAttribute('aria-pressed',a.dataset.specLink===SPEC));
};
B.JOINTS={
 ivd:{t:'Intervertebral disc joint',ty:'Secondary cartilaginous',d:'পাশাপাশি দুই body disc দিয়ে জোড়া। Cervical-এ disc সামনে মোটা, তাই lordosis। Body-র পাশের uncus আর উপরের body-র মাঝে ছোট uncovertebral (Luschka) joint। C1 আর C2-এর মাঝে disc নেই।'},
 zyg:{t:'Zygapophyseal (facet) joints',ty:'Synovial · plane',d:'উপরের vertebra-র inferior facet আর নিচেরটার superior facet। Cervical-এ facet প্রায় আড়াআড়ি (উপরে-পেছনে মুখ), তাই flexion-extension আর পাশে হেলানো বেশি।'},
 ao:{t:'Atlanto-occipital joint',ty:'Synovial · ellipsoid',d:'Occipital condyle আর atlas-এর superior facet। মাথা সামনে-পেছনে নাড়া (হ্যাঁ বলা) আর সামান্য পাশে হেলানো। সামনে-পেছনে atlanto-occipital membrane।'},
 laa:{t:'Lateral atlanto-axial joint',ty:'Synovial · plane',d:'Atlas-এর inferior facet আর axis-এর superior facet, দুই পাশে। Median joint-এর সাথে মিলে মাথা ঘোরানো (না বলা)।'},
 maa:{t:'Median atlanto-axial joint',ty:'Synovial · pivot',d:'Dens একটা রিং-এর ভেতরে ঘোরে: সামনে atlas-এর anterior arch, পেছনে transverse ligament of atlas। মাথা ঘোরানো (না বলা)। Transverse ligament ছিঁড়লে dens পেছনে গিয়ে cord চাপে।'}
};
window.BONE=B;
}
