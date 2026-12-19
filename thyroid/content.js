/* Thyroid gland: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর thyroid gland অধ্যায়ের বিষয়ক্রম অনুযায়ী, নিজের ভাষায়;
   পৃষ্ঠা নম্বর নেই, বইয়ের সাথে মিলিয়ে নিতে হবে। নম্বর pipeline/thyroid.py-র সাথে মেলে: PARTS = gland-এর অংশ, CH.surf = lobe-এর পৃষ্ঠ, REG = muscle। medical term সবসময় English। */
{
const D=window.DATA,M=D.meas;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক পথ, আসল muscle, হাড় আর cartilage-এর জায়গা ধরে বসানো';
const GL='Gland স্ক্যানে নেই: trachea আর thyroid cartilage-এর চারপাশে, carotid, internal jugular আর oesophagus বাদ দিয়ে, strap muscle-এর নিচের ফাঁকা জায়গা ভরে বানানো; আকার আনুমানিক';
const DT='Datta, Head & Neck: thyroid gland';
const PARTS={
 1:{c:'#e76f51',t:'Right lobe',b:'Trachea আর larynx-এর পাশে',d:`প্রতিটা lobe নাশপাতির মতো: ওপরের মেরু (apex) সরু, thyroid cartilage-এর oblique line পর্যন্ত ওঠে; নিচের মেরু (base) চওড়া, পঞ্চম-ষষ্ঠ tracheal ring পর্যন্ত নামে। প্রায় ৫ সেমি লম্বা, ৩ সেমি চওড়া, ২ সেমি পুরু। তিন পৃষ্ঠ (lateral, medial, posterolateral), দুই কিনারা (anterior, posterior)। ${DT}`},
 2:{c:'#f4a261',t:'Left lobe',b:'',d:`ডান lobe-এর মতোই; ডান lobe সাধারণত একটু বড়। ${DT}`},
 3:{c:'#2a9d8f',t:'Isthmus',b:'দ্বিতীয় থেকে চতুর্থ tracheal ring-এর সামনে',d:`দুই lobe-এর নিচের অংশ জোড়ে, প্রায় ১.২৫ সেমি চওড়া আর লম্বা। সামনে: sternothyroid, sternohyoid, anterior jugular vein, fascia আর skin। ওপরের কিনারা ধরে superior thyroid artery-র দুই পাশের শাখা মেলে, নিচের কিনারা থেকে inferior thyroid vein নামে। Tracheostomy-তে একে সরাতে বা কাটতে হয়। ${DT}`},
 4:{c:'#9d4edd',t:'Pyramidal lobe',b:'সবসময় থাকে না',d:`প্রায় অর্ধেক মানুষের থাকে, সাধারণত isthmus থেকে বাঁ দিক ঘেঁষে hyoid-এর দিকে ওঠে। Thyroglossal duct-এর নিচের অংশের অবশেষ। এর মাথা থেকে hyoid পর্যন্ত fibrous বা muscle-এর একটা ফালি থাকতে পারে (levator glandulae thyroideae)। ${DT}`,l:['মডেলে দেখানো হয়েছে, আসলে না-ও থাকতে পারে']}
};
const CH={surf:{
 1:{c:'#e76f51',t:'Lateral (superficial) surface',d:`উত্তল, strap muscle-এ ঢাকা: sternothyroid, তার ওপরে sternohyoid আর omohyoid-এর superior belly, সবার ওপরে sternocleidomastoid-এর সামনের কিনারা। Sternothyroid thyroid cartilage-এর oblique line-এ লাগে বলে ওপরের মেরু তার ওপরে উঠতে পারে না, তাই বড় goitre নিচের দিকে (বুকে) বাড়ে। ${DT}`,l:[GL]},
 2:{c:'#2a9d8f',t:'Medial surface',d:`দুটো নালী (trachea, oesophagus), দুটো muscle (inferior constrictor, cricothyroid), দুটো nerve (external laryngeal, recurrent laryngeal) আর দুটো cartilage (thyroid, cricoid)-এর সাথে লাগানো। External laryngeal nerve ওপরের অংশে, recurrent laryngeal nerve নিচে tracheo-oesophageal খাঁজে। ${DT}`,l:[GL]},
 3:{c:'#457b9d',t:'Posterolateral surface',d:`Carotid sheath-এর সাথে সম্পর্ক: common carotid artery এর ওপর খাঁজ ফেলে। Posterior border-এর কাছে parathyroid gland, inferior thyroid artery আর superior ও inferior thyroid artery-র anastomosis। ${DT}`,l:[GL]},
 4:{c:'#e9c46a',t:'Isthmus আর pyramidal lobe',d:'',l:[GL]}
}};
const REG={
 1:{c:'#a68a64',k:'sthy',t:'Sternothyroid',b:'Lobe-এর ঠিক ওপরে',w:'Manubrium থেকে thyroid cartilage-এর oblique line',d:`Nerve: ansa cervicalis। Lobe-এর ওপরের মেরুকে oblique line-এর ওপরে উঠতে দেয় না। ${DT}`},
 2:{c:'#c9ada7',k:'shy',t:'Sternohyoid',b:'Sternothyroid-এর ওপরে, মাঝের দিকে',w:'Manubrium থেকে hyoid',d:`Nerve: ansa cervicalis। Thyroidectomy-তে strap muscle ওপরের অংশে কাটলে nerve বাঁচে, কারণ ansa নিচের দিক থেকে ঢোকে। ${DT}`},
 3:{c:'#e9c46a',k:'omo',t:'Omohyoid (superior belly)',b:'Lobe-এর ওপরে, বাইরের দিকে',w:'Hyoid থেকে intermediate tendon',d:`${DT}`},
 4:{c:'#7f5539',k:'thh',t:'Thyrohyoid',b:'ওপরের মেরুর ওপরে',w:'Thyroid cartilage থেকে hyoid',d:`${DT}`},
 5:{c:'#b5654a',k:'scm',t:'Sternocleidomastoid',b:'সবচেয়ে বাইরে, lobe-এর পাশ ঢাকে',w:'Sternum আর clavicle থেকে mastoid',d:`${DT}`},
 6:{c:'#d62828',k:'ctm',t:'Cricothyroid',b:'Medial surface-এর ওপরের অংশে',w:'Cricoid arch থেকে thyroid cartilage-এর নিচের কিনারা',d:`Vocal cord টানটান করে (pitch বাড়ায়)। একমাত্র intrinsic laryngeal muscle যার nerve external laryngeal; বাকিগুলো recurrent laryngeal। ${DT}`,l:['আকার স্কিম্যাটিক']}
};
const MUS_REG={};for(const k in REG)MUS_REG[REG[k].k]=+k;
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const STR={
 gland:{t:'Thyroid gland',b:'সবচেয়ে বড় endocrine gland, প্রায় ২৫ গ্রাম',d:`গলার সামনে, C5 থেকে T1-এর সমান উঁচুতে। দুই lobe আর মাঝে isthmus, অক্ষর H বা প্রজাপতির মতো। মহিলাদের একটু বড়, মাসিক আর গর্ভাবস্থায় আরও বাড়ে। Pretracheal fascia-র false capsule-এ মোড়া; তার ভেতরে নিজের true capsule। False capsule মোটা হয়ে cricoid cartilage-এ লাগে (suspensory ligament of Berry), তাই গেলার সময় gland larynx-এর সাথে ওপরে ওঠে। ${DT}`,l:[GL,'মডেলে আয়তন '+M.vol+' সিসি']},
 bones:{t:'হাড়: C5–C7, manubrium, clavicle, hyoid',b:'',d:'',l:[SCAN]},cart:{t:'Thyroid cartilage',b:'Oblique line পর্যন্ত lobe ওঠে',d:'',l:[SCAN]},
 cric:{t:'Cricoid cartilage',b:'C6-এর সমান উঁচুতে, সামনে সরু arch, পেছনে চওড়া lamina',d:`Larynx-এর একমাত্র পুরো আংটি। Isthmus এর ঠিক নিচে; Berry's ligament এর গায়ে লাগে। ${DT}`,l:['স্ক্যানে নেই: trachea-র ওপরের প্রান্তে আকার স্কিম্যাটিক']},
 trach:{t:'Trachea',b:'Isthmus দ্বিতীয়-চতুর্থ ring-এর সামনে',d:'',l:[SCAN]},oes:{t:'Oesophagus',b:'বাঁ দিকে একটু বেরিয়ে থাকে, তাই বাঁ lobe এর সাথে বেশি লাগানো',d:'',l:[SCAN]},
 ccaM:{t:'Common carotid artery',b:'',d:'',l:[SCAN]},sclA:{t:'Subclavian artery',b:'Thyrocervical trunk এখান থেকে',d:'',l:[SCAN]},ijvM:{t:'Internal jugular vein',b:'',d:'',l:[SCAN]},bcv:{t:'Brachiocephalic vein',b:'Inferior thyroid vein এখানে পড়ে',d:'',l:[SCAN]},
 cca:SN('Common carotid artery','Posterolateral surface-এ খাঁজ ফেলে','Carotid sheath-এ; thyroid cartilage-এর ওপরের কিনারায় দুই ভাগ।'),
 stA:SN('Superior thyroid artery','External carotid-এর প্রথম শাখা','ওপরের মেরুতে ঢোকে। External laryngeal nerve মেরু থেকে দূরে এর সাথে চলে, মেরুর কাছে এসে আলাদা হয়ে যায়; তাই thyroidectomy-তে artery মেরুর একেবারে কাছে বাঁধা হয়, nerve বাঁচাতে।'),
 stAa:SN('Superior thyroid artery: anterior শাখা','Isthmus-এর ওপরের কিনারা ধরে','উল্টো দিকের শাখার সাথে মেলে।'),
 stAp:SN('Superior thyroid artery: posterior শাখা','Posterior border ধরে নামে','Inferior thyroid artery-র ওপরে ওঠা শাখার সাথে মেলে।'),
 ita:SN('Inferior thyroid artery','Subclavian-এর thyrocervical trunk থেকে','Scalenus anterior-এর ভেতরের কিনারা ধরে C6 পর্যন্ত উঠে ভেতরে বাঁক নেয়, carotid sheath-এর পেছন দিয়ে lobe-এর posterior border-এর নিচের অংশে পৌঁছায়। এখানে recurrent laryngeal nerve এর শাখাগুলোর সামনে, পেছনে বা মাঝ দিয়ে যায়; তাই artery gland থেকে দূরে বাঁধা হয়, nerve বাঁচাতে। Parathyroid-এর প্রধান রক্ত এখান থেকে।'),
 ima:SN('Thyroidea ima artery','প্রায় ৩% মানুষের','Brachiocephalic trunk বা arch of aorta থেকে trachea-র সামনে দিয়ে উঠে isthmus-এ। Tracheostomy-তে রক্তপাতের কারণ হতে পারে।',['থাকলে এভাবে যায়; স্কিম্যাটিক']),
 stv:SN('Superior thyroid vein','ওপরের মেরু থেকে','Superior thyroid artery-র সাথে চলে internal jugular-এ (বা common facial-এ)।'),
 mtv:SN('Middle thyroid vein','Lobe-এর মাঝ থেকে, ছোট আর মোটা','কোনো artery-র সাথে চলে না; সরাসরি internal jugular-এ। Thyroidectomy-তে প্রথম বাঁধতে হয়, না হলে ছিঁড়ে রক্তপাত।'),
 itv:SN('Inferior thyroid vein','Isthmus আর নিচের মেরু থেকে','Trachea-র সামনে দিয়ে নেমে brachiocephalic vein-এ; প্রায়ই দুই পাশের vein মিলে plexus (plexus thyroideus impar)।'),
 cn10:SN('Vagus nerve','Carotid sheath-এ',''),
 rln:SN('Recurrent laryngeal nerve','Tracheo-oesophageal খাঁজে','ডান দিকে subclavian artery ঘুরে, বাঁ দিকে arch of aorta (ligamentum arteriosum) ঘুরে উঠে আসে। Lobe-এর medial surface-এর পেছনে, inferior thyroid artery-র কাছে। Cricothyroid joint-এর পেছন দিয়ে larynx-এ ঢুকে cricothyroid ছাড়া সব intrinsic muscle-এর motor আর vocal fold-এর নিচের mucosa-র sensory। এক পাশে কাটলে গলা ভেঙে যায় (hoarseness); দুই পাশে কাটলে vocal cord মাঝে আটকে শ্বাসকষ্ট।'),
 eln:SN('External laryngeal nerve','Superior thyroid artery-র কাছে','Superior laryngeal nerve-এর ছোট শাখা; inferior constrictor-এর ওপর দিয়ে নেমে cricothyroid-এ। কাটলে উঁচু সুরে কথা বলা বা গান গাওয়া যায় না, গলা তাড়াতাড়ি ক্লান্ত হয়।'),
 iln:SN('Internal laryngeal nerve','Thyrohyoid membrane ফুঁড়ে larynx-এ','Vocal fold-এর ওপরের mucosa-র sensory।'),
 ptS:{t:'Superior parathyroid gland',b:'Posterior border-এর মাঝামাঝি, cricoid-এর সমান উঁচুতে',d:`জায়গা মোটামুটি স্থির (fourth pharyngeal pouch থেকে)। হলুদ-বাদামি, মসুর ডালের মতো, প্রায় ৬×৪×২ মিমি। False capsule-এর ভেতরে, true capsule-এর বাইরে। Parathormone রক্তে calcium বাড়ায়। ${DT}`,l:['আকার বোঝার জন্য একটু বড় করে দেখানো']},
 ptI:{t:'Inferior parathyroid gland',b:'নিচের মেরুর কাছে, inferior thyroid artery-র নিচে',d:`জায়গা বদলায় (third pharyngeal pouch থেকে thymus-এর সাথে নামে): thymus-এর ভেতরে, বুকে বা carotid bifurcation পর্যন্তও পাওয়া যায়। Thyroidectomy-তে ভুল করে তুলে ফেললে tetany। ${DT}`,l:['আকার বোঝার জন্য একটু বড় করে দেখানো']},
 nPL:{t:'Prelaryngeal (Delphian) node',b:'Cricothyroid membrane-এর সামনে',d:`Isthmus আর ওপরের অংশের lymph নেয়। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 nPT:{t:'Pretracheal node',b:'Isthmus-এর নিচে trachea-র সামনে',d:`${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 nPA:{t:'Paratracheal node',b:'Recurrent laryngeal nerve-এর পাশে',d:`নিচের অংশের lymph; সব শেষে deep cervical node-এ। ${DT}`,l:['বিন্দু স্কিম্যাটিক']}
};
for(const r in REG){const o=REG[r];STR[o.k]={t:o.t,b:o.b,d:o.d,l:o.l||[o.w,SCAN]}}
const TUBE=/^(cca|stA|stAa|stAp|ita|ima|stv|mtv|itv|cn10|rln|eln|iln)$/;
for(const k of Object.keys(STR))if(TUBE.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
const SHOW={cca:'blood',stA:'blood',stAa:'blood',stAp:'blood',ita:'blood',ima:'blood',stv:'blood',mtv:'blood',itv:'blood',nPL:'blood',nPT:'blood',nPA:'blood',
 cn10:'nerve',rln:'nerve',eln:'nerve',iln:'nerve',ptS:'para',ptI:'para',cric:'rel',cart:'rel',trach:'rel'};
function lmInfo(id){
 let m=id.match(/^m~(.+)$/);if(m){const r=MUS_REG[m[1]],o=REG[r];return {inf:{t:o.t,b:o.b,d:o.d,l:[o.w]},lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'mus',quiz:true,quizName:o.t,show:'rel'}}
 m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t,kind:'lm',type:'part',quiz:true,quizName:o.t,show:'parts'}}
 m=id.match(/^surf~(\d+)$/);if(m){const o=CH.surf[m[1]];return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'part',quiz:false,show:'surf'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^(cca|stA|stAa|stAp|ita|ima)$/.test(base)?'art':/^(stv|mtv|itv)$/.test(base)?'ven':/^(cn10|rln|eln|iln)$/.test(base)?'nerve':/^pt/.test(base)?'para':/^n[A-Z]/.test(base)?'node':'part';
  const q=/^(stA|ita|mtv|itv|stv|rln|eln|ptS|ptI|cric|ima)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'parts'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={muscle:[null,.9],bones:['#ece4d4',1],cart:['#cfe0d8',1],cric:['#bcd4c8',1],trach:['#cfe0d8',1],oes:['#d99a8b',.9],
 ccaM:['#e0443e',1],sclA:['#e0443e',1],ijvM:['#4a78e0',1],bcv:['#4a78e0',1]};
const VIEWS={ant:[0,.06,1],lat:[-1,.06,.0001],latL:[1,.06,.0001],aobl:[-.6,.12,.8],post:[-.5,.1,-.85],inf:[-.2,-.9,.4]};
const R=k=>k+'R';
const NV='#f2c230',AR='#e0443e',VE='#4a78e0',ND='#90be6d',PT='#c9a227';
const L_BL=[[R('stA'),AR],[R('stAa'),AR],[R('stAp'),AR],[R('ita'),AR],[R('ima'),AR],[R('cca'),AR],[R('stv'),VE],[R('mtv'),VE],[R('itv'),VE],['nPL',ND],['nPT',ND],['nPA',ND]];
const L_NV=[[R('cn10'),NV],[R('rln'),NV],[R('eln'),NV],[R('iln'),NV],[R('ita'),AR],[R('stA'),AR]];
const B={id:'thyroid',startMode:'parts',PARTS,REG,CH,STR,MUS_REG,STYLE,views:VIEWS,target:[0,0,0],dist:190,minDist:30,maxDist:800,innerP:false,
 muscleReal:false,baseColor:'#c46b5c',boneRough:.6,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'অংশ',regLabel:'Muscle',
 MK:[['part','অংশ ও পৃষ্ঠ'],['mus','Muscle'],['art','Artery'],['ven','Vein'],['nerve','Nerve'],['para','Parathyroid'],['node','Lymph node']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। সব কিছু দুই পাশেই আছে; বিন্দু শুধু ডান পাশে।',quizDist:200,
 modes:{
  parts:{paint:'parts',layers:{cart:1},view:['ant',190],card:{t:'Thyroid gland-এর অংশ',b:'দুই lobe, isthmus, কখনো pyramidal lobe',d:STR.gland.d,l:[GL]}},
  surf:{paint:'ch',chan:'surf',chLabel:'পৃষ্ঠ',layers:{cart:1,ctx:1},view:['post',190],card:{t:'Lobe-এর পৃষ্ঠ আর সম্পর্ক',b:'Lateral, medial, posterolateral',d:`${CH.surf[1].d} ${CH.surf[2].d} ${CH.surf[3].d}`,l:[GL]}},
  rel:{paint:'reg',boneOp:.55,layers:{muscle:1,cart:1,ctx:1,bone:1},view:['aobl',200],card:{t:'ওপরের muscle আর capsule',b:'Strap muscle-এ ঢাকা',d:`${CH.surf[1].d} Capsule: true capsule gland-এর নিজের ঘন connective tissue; বাইরে pretracheal fascia-র false capsule। দুইয়ের মাঝে parathyroid আর রক্তনালীর জাল, তাই অপারেশনে false capsule-এর ভেতরে, true capsule-এর বাইরে কাজ করা হয়।`,l:[SCAN]}},
  blood:{boneOp:.5,layers:{artery:1,vein:1,node:1,cart:1},legend:L_BL,view:['aobl',190],card:{t:'রক্ত আর lymph',b:'দুই জোড়া artery, তিন জোড়া vein',d:`${STR.stA.d} ${STR.ita.d} Vein: ${STR.stv.d} ${STR.mtv.d} ${STR.itv.d} Lymph: prelaryngeal, pretracheal আর paratracheal node হয়ে deep cervical node-এ।`,l:[SCH]}},
  nerve:{boneOp:.45,layers:{nerve:1,artery:1,cart:1,ctx:1},legend:L_NV,view:['post',180],card:{t:'বিপদের nerve',b:'Recurrent আর external laryngeal',d:`${STR.rln.d} ${STR.eln.d} Gland-এর নিজের nerve: middle cervical sympathetic ganglion থেকে (vasomotor); hormone নিঃসরণ TSH দিয়ে নিয়ন্ত্রিত।`,l:[SCH]}},
  para:{boneOp:.4,layers:{para:1,artery:1,cart:1},legend:[['ptS',PT],['ptI',PT],[R('ita'),AR]],view:['post',170],card:{t:'Parathyroid gland',b:'সাধারণত চারটা, posterior border-এ',d:`${STR.ptS.d} ${STR.ptI.d}`,l:['স্ক্যানে নেই; জায়গা বইয়ের বর্ণনা ধরে']}},
  quiz:{paint:'parts',boneOp:.5,layers:{muscle:1,cart:1,artery:1,vein:1,nerve:1,para:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:1.5};
B.lmInfo=lmInfo;window.BONE=B;
}
