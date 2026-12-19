/* Parotid gland: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর parotid region অধ্যায়ের বিষয়ক্রম অনুযায়ী;
   এই খণ্ডের PDF কাজের সময় ছিল না, তাই পৃষ্ঠা নম্বর নেই, শিক্ষককে দিয়ে বইয়ের সাথে মিলিয়ে নিতে হবে।
   নম্বর pipeline/parotid.py-র সাথে মেলে: PARTS = gland-এর পৃষ্ঠ, CH.lobe, REG = পাশের muscle। medical term সবসময় English। */
{
const D=window.DATA,M=D.meas;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক পথ, আসল muscle আর হাড়ের জায়গা ধরে বসানো';
const GL='Gland নিজে স্ক্যানে নেই: চারপাশের আসল muscle, হাড় আর skin-এর মাঝের ফাঁকা জায়গা ভরে বানানো, আকার আনুমানিক';
const DT='Datta, Head & Neck: parotid region';
const PARTS={
 1:{c:'#f4a261',t:'Superficial (lateral) surface',b:'সবচেয়ে বড় পৃষ্ঠ, skin-এর দিকে',d:`ওপরে: skin, superficial fascia (great auricular nerve-এর সামনের শাখা, superficial parotid lymph node, platysma-র পেছনের আঁশ), তারপর parotid fascia (capsule-এর শক্ত বাইরের স্তর)। ${DT}`},
 2:{c:'#e76f51',t:'Anteromedial surface',b:'Ramus-এর খাঁজে বসা',d:`Ramus of mandible দিয়ে খাঁজ কাটা; সামনে-বাইরে masseter, পেছনে TMJ-এর বাইরের দিক, ভেতরে medial pterygoid। এই পৃষ্ঠের সামনের কিনারা দিয়ে facial nerve-এর শাখাগুলো বের হয়। ${DT}`},
 3:{c:'#2a9d8f',t:'Posteromedial surface',b:'Mastoid আর styloid-এর দিকে',d:`Mastoid process (তাতে লাগা sternocleidomastoid আর digastric-এর posterior belly), styloid process আর তার muscle (stylohyoid ইত্যাদি)। Styloid-এর গভীরে internal carotid artery, internal jugular vein আর শেষ চার cranial nerve (IX–XII), styloid এদের gland থেকে আলাদা রাখে। Facial nerve-এর trunk আর external carotid artery এই পৃষ্ঠ দিয়ে gland-এ ঢোকে। ${DT}`},
 4:{c:'#e9c46a',t:'Superior surface (base)',b:'অবতল, কানের নিচে',d:`External acoustic meatus-এর cartilage অংশ আর TMJ-এর পেছন দিকের সাথে লাগানো। এখান দিয়ে বের হয়: superficial temporal artery ও vein, auriculotemporal nerve, facial nerve-এর temporal শাখা। ${DT}`},
 5:{c:'#9d4edd',t:'Apex (নিচের প্রান্ত)',b:'Angle of mandible-এর পেছনে-নিচে',d:`Digastric-এর posterior belly আর carotid triangle-এর ওপর ঝুলে থাকে। বের হয়: facial nerve-এর cervical শাখা, retromandibular vein-এর সামনের ও পেছনের ভাগ। ${DT}`}
};
const CH={lobe:{
 1:{c:'#f4a261',t:'Superficial lobe',d:`Facial nerve-এর তল-এর বাইরের অংশ। বইয়ে বলা আছে এটা বড় অংশ (মোটামুটি চার-পঞ্চমাংশ)। Superficial parotidectomy মানে nerve-এর বাইরের এই অংশটা তোলা, nerve রেখে। ${DT}`,l:['Facial nerve-এর পথ ধরে ভাগ করা, স্কিম্যাটিক','মডেলে দুই lobe-এর মাপের অনুপাত আনুমানিক']},
 2:{c:'#6d597a',t:'Deep lobe',d:`Facial nerve-এর তল-এর ভেতরের অংশ: retromandibular fossa-র গভীরে, ramus-এর পেছনের কিনারা ঘুরে stylomandibular tunnel দিয়ে parapharyngeal space-এর দিকে যেতে পারে (এখানের tumour গলার ভেতর দিকে tonsil ঠেলে দেয়)। ${DT}`,l:['Facial nerve-এর পথ ধরে ভাগ করা, স্কিম্যাটিক']}
}};
const MW=t=>t;
/* REG = পাশের muscle। k = মেশের key */
const REG={
 1:{c:'#c8553d',k:'mass',t:'Masseter',b:'Anteromedial surface-এর সামনের অংশের নিচে',w:'Gland-এর সামনের অংশ এর ওপর ছড়িয়ে থাকে; duct এর ওপর দিয়ে সামনে গিয়ে সামনের কিনারায় ভেতরে বাঁক নেয়',d:`${DT}`},
 2:{c:'#e07a5f',k:'medPt',t:'Medial pterygoid',b:'Anteromedial surface-এর ভেতরের অংশ',w:'Ramus-এর ভেতরের পৃষ্ঠে; deep lobe এর পেছনের কিনারা ছোঁয়',d:`${DT}`},
 3:{c:'#f2cc8f',k:'latPt',t:'Lateral pterygoid',b:'প্রসঙ্গ: deep lobe-এর ওপরে-সামনে',w:'Maxillary artery এর কাছ দিয়ে infratemporal fossa-য় যায়',d:`${DT}`},
 4:{c:'#81b29a',k:'digP',t:'Digastric: posterior belly',b:'Posteromedial surface আর apex',w:'Mastoid notch থেকে; apex এর ওপর ঝুলে থাকে',d:`${DT}`},
 5:{c:'#3d405b',k:'styloH',t:'Stylohyoid',b:'Posteromedial surface',w:'Styloid process থেকে hyoid-এ',d:`Styloid-এর muscle gland-কে internal carotid আর internal jugular থেকে আলাদা রাখে। ${DT}`},
 6:{c:'#5b8e7d',k:'scm',t:'Sternocleidomastoid',b:'Posterior border আর posteromedial surface',w:'Gland-এর পেছনের কিনারা এর সামনের অংশের ওপর এসে পড়ে',d:`${DT}`},
 7:{c:'#bc6c25',k:'buc',t:'Buccinator',b:'Duct এটা ফুঁড়ে মুখে ঢোকে',w:'Masseter-এর সামনের কিনারায় duct ভেতরে বাঁক নিয়ে buccal pad of fat, buccopharyngeal fascia আর buccinator ফুঁড়ে যায়',d:`Buccinator duct-এর ওপর একটা চাপ দেয়, তাই মুখ ফোলালে বাতাস duct দিয়ে gland-এ ঢোকে না। ${DT}`}
};
const MUS_REG={};for(const k in REG)MUS_REG[REG[k].k]=+k;
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const FNT='Stylomastoid foramen থেকে বের হয়ে posteromedial surface দিয়ে gland-এ ঢোকে। Gland-এর ভেতরের সবচেয়ে বাইরের (superficial) জিনিস: retromandibular vein-এর বাইরে, তারও বাইরে external carotid। Gland-এর মাঝে দুই ভাগ (temporofacial আর cervicofacial), তারপর পাঁচ শাখা (pes anserinus) হয়ে anteromedial surface-এর সামনের কিনারা দিয়ে বের হয়। এই nerve-এর তল gland-কে superficial আর deep lobe-এ ভাগ করে।';
const STR={
 gland:{t:'Parotid gland',b:'সবচেয়ে বড় salivary gland, শুধু serous',d:`ওজন প্রায় ১৫ গ্রাম। কানের নিচে আর সামনে, ramus of mandible আর sternocleidomastoid-এর মাঝে, masseter-এর ওপর ছড়িয়ে থাকে। আকার উল্টো তিন-পাশওয়ালা pyramid-এর মতো: চার পৃষ্ঠ (superior, superficial, anteromedial, posteromedial), তিন কিনারা আর apex। ${DT}`,l:[GL]},
 skull:{t:'খুলি ও mandible',b:'',d:'',l:[SCAN]},tooth:{t:'উপরের molar দাঁত',b:'Duct দ্বিতীয় molar-এর উল্টো দিকে খোলে',d:'',l:[SCAN]},skinc:{t:'Skin',b:'',d:'',l:[SCAN]},
 acc:{t:'Accessory parotid gland',b:'Duct-এর ওপরে, masseter-এর ওপর',d:`মূল gland থেকে আলাদা একটা ছোট টুকরো, duct আর zygomatic arch-এর মাঝে; এর নালী সরাসরি parotid duct-এ খোলে। ${DT}`,l:['আকার স্কিম্যাটিক']},
 fnT:SN('Facial nerve: trunk (gland-এর ভেতরে)','Stylomastoid foramen থেকে',FNT),
 fnTe:SN('Facial nerve: temporal শাখা','Superior surface দিয়ে বের হয়','Zygomatic arch পার হয়ে frontalis আর orbicularis oculi-র উপরের অংশে।'),
 fnZ:SN('Facial nerve: zygomatic শাখা','Anterior border দিয়ে','Orbicularis oculi (চোখ বন্ধ)।'),
 fnB:SN('Facial nerve: buccal শাখা (উপরের)','Anterior border দিয়ে, duct-এর ওপরে','Zygomaticus, levator labii।'),
 fnB2:SN('Facial nerve: buccal শাখা (নিচের)','Anterior border দিয়ে, duct-এর নিচে','Buccinator, orbicularis oris।'),
 fnM:SN('Facial nerve: marginal mandibular শাখা','Anterior border-এর নিচের অংশ দিয়ে','Mandible-এর নিচের কিনারা ধরে ঠোঁটের নিচের muscle-এ।'),
 fnC:SN('Facial nerve: cervical শাখা','Apex দিয়ে বের হয়','Platysma।'),
 fnPA:SN('Facial nerve: posterior auricular শাখা','Gland-এ ঢোকার আগেই বের হয়','Mastoid-এর পেছন দিয়ে occipitalis আর auricular muscle-এ।'),
 nGA:SN('Great auricular nerve (C2, C3)','Superficial surface-এর ওপর দিয়ে','Gland-এর ওপরের skin আর parotid fascia (capsule)-র sensory। Mumps-এ capsule টানটান হয়ে ব্যথা এই nerve দিয়েই আসে।'),
 eca:SN('External carotid artery','Posteromedial surface দিয়ে ঢোকে','Gland-এর ভেতরে সবচেয়ে গভীরে থাকে। Neck of mandible-এর পেছনে gland-এর ভেতরেই দুই শেষ শাখায় ভাগ হয়: superficial temporal আর maxillary। ভেতরে posterior auricular শাখাও দেয়।'),
 sta:SN('Superficial temporal artery','External carotid-এর শেষ শাখা, gland-এর ভেতরে শুরু','Superior surface দিয়ে বের হয়ে tragus-এর সামনে zygomatic arch পার হয়ে উঠে যায় (এখানে নাড়ি দেখা যায়)।'),
 maxA:SN('Maxillary artery','External carotid-এর বড় শেষ শাখা','Anteromedial surface দিয়ে বের হয়ে neck of mandible-এর ভেতর দিয়ে infratemporal fossa-য় যায়।'),
 paA:SN('Posterior auricular artery','External carotid থেকে, gland-এর ভেতরে বা ঠিক নিচে','Posterior border দিয়ে বের হয়ে কানের পেছনে।'),
 tfA:SN('Transverse facial artery','Superficial temporal থেকে, gland-এর ভেতরে','Anterior border দিয়ে বের হয়ে zygomatic arch আর duct-এর মাঝ দিয়ে সামনে।'),
 stv:SN('Superficial temporal vein','Scalp থেকে নেমে','Superior surface দিয়ে gland-এ ঢুকে maxillary vein-এর সাথে মিলে retromandibular vein বানায়।'),
 mxv:SN('Maxillary vein','Pterygoid plexus থেকে','Neck of mandible-এর ভেতর দিয়ে এসে superficial temporal vein-এর সাথে মেলে।'),
 rmv:SN('Retromandibular vein','Superficial temporal + maxillary vein মিলে, gland-এর ভেতরে','Facial nerve-এর ভেতরে আর external carotid-এর বাইরে, মাঝের স্তরে। Apex-এর কাছে দুই ভাগে ভাগ হয়। Surgeon-রা এই vein ধরে facial nerve খুঁজে পান (nerve এর ঠিক বাইরে থাকে)।'),
 rmvA:SN('Retromandibular vein: সামনের ভাগ','Apex দিয়ে বের হয়','Facial vein-এর সাথে মিলে common facial vein, তারপর internal jugular-এ।'),
 rmvP:SN('Retromandibular vein: পেছনের ভাগ','Apex দিয়ে বের হয়','Posterior auricular vein-এর সাথে মিলে external jugular vein, sternocleidomastoid-এর ওপর দিয়ে নামে।'),
 vFac:SN('Facial vein','','Retromandibular-এর সামনের ভাগের সাথে মেলে।'),
 atn:SN('Auriculotemporal nerve (V3)','Superior surface দিয়ে বের হয়','Gland-এর ওপরের অংশের ভেতর দিয়ে উঠে superficial temporal vessel-এর পেছনে temple-এ যায়। Otic ganglion থেকে postganglionic secretomotor আঁশ বয়ে gland-এ দেয়; gland-এর sensory-ও।'),
 duct:SN('Parotid duct (Stensen\'s duct)','প্রায় ৫ সেমি, anterior border থেকে','Anterior border থেকে বের হয়ে masseter-এর ওপর দিয়ে সামনে যায় (ওপরে accessory parotid আর transverse facial artery, ওপরে-নিচে facial nerve-এর দুই buccal শাখা)। Masseter-এর সামনের কিনারায় প্রায় সমকোণে ভেতরে বাঁক নিয়ে buccal pad of fat, buccopharyngeal fascia আর buccinator ফুঁড়ে, mucosa-র নিচে কিছুটা তেরছা গিয়ে উপরের দ্বিতীয় molar-এর মুকুটের উল্টো দিকে একটা papilla-য় খোলে। তেরছা পথ একটা valve-এর কাজ করে।'),
 ductOpen:{t:'Parotid papilla: duct-এর মুখ',b:'উপরের দ্বিতীয় molar-এর উল্টো দিকে',d:`গালের ভেতরের mucosa-য় একটা ছোট উঁচু বিন্দু। Mumps-এ এটা লাল হয়ে ফোলে। Sialography-তে এখান দিয়ে contrast দেওয়া হয়। ${DT}`,l:[SCH]},
 smLig:SN('Stylomandibular ligament','Styloid process থেকে angle of mandible','Deep cervical fascia-র investing স্তরের ভেতরের পাতা মোটা হয়ে তৈরি। Parotid-কে submandibular gland থেকে আলাদা রাখে।'),
 nodeS:{t:'Superficial parotid lymph node',b:'Capsule-এর বাইরে, superficial fascia-য়',d:`Scalp-এর পাশ, কপাল আর চোখের পাতার lymph নেয়। সব parotid node শেষে upper deep cervical node-এ যায়। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 nodeD:{t:'Deep parotid lymph node',b:'Gland-এর ভেতরে, retromandibular vein-এর পাশে',d:`Gland নিজে, external acoustic meatus, মধ্যকর্ণ, নাক আর তালুর পেছনের অংশের lymph। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 cn9s:SN('Glossopharyngeal nerve (IX)','Inferior salivatory nucleus থেকে preganglionic আঁশ','Jugular foramen দিয়ে বের হয়। এর নিচের (inferior) ganglion-এর কাছ থেকে tympanic branch বের হয়।',['স্কিম্যাটিক পথ, বাস্তবের চেয়ে মোটা করে দেখানো']),
 tymN:SN('Tympanic nerve (Jacobson\'s nerve)','IX-এর শাখা','Tympanic canaliculus দিয়ে মধ্যকর্ণে ঢুকে promontory-র ওপর tympanic plexus বানায়।',['স্কিম্যাটিক পথ']),
 lpn:SN('Lesser petrosal nerve','Tympanic plexus থেকে','মধ্যকর্ণ ছেড়ে middle cranial fossa-য় একটু এসে foramen ovale (বা আলাদা canaliculus innominatus) দিয়ে নিচে otic ganglion-এ।',['স্কিম্যাটিক পথ']),
 ogA:SN('Otic ganglion থেকে auriculotemporal-এ যোগ','Postganglionic secretomotor আঁশ','Otic ganglion-এ relay হয়ে postganglionic আঁশ auriculotemporal nerve-এর সাথে চলে gland-এ ঢোকে।',['স্কিম্যাটিক পথ']),
 atG0:SN('Auriculotemporal থেকে gland-এ secretomotor শাখা','','',['স্কিম্যাটিক পথ']),
 otic:{t:'Otic ganglion',b:'Foramen ovale-এর ঠিক নিচে, mandibular nerve-এর ভেতরের দিকে',d:`Parasympathetic ganglion: lesser petrosal nerve-এর preganglionic আঁশ এখানে relay হয়। Mandibular nerve-এর motor আঁশ এর ভেতর দিয়ে relay ছাড়াই পার হয়। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 isn:{t:'Inferior salivatory nucleus (medulla)',b:'Secretomotor পথের শুরু',d:`এখান থেকে preganglionic parasympathetic আঁশ glossopharyngeal nerve-এ যায়। ${DT}`,l:['মস্তিষ্কের ভেতরে, এখানে IX-এর শুরুর বিন্দুতে প্রতীক হিসেবে দেখানো']}
};
STR.atG1=STR.atG0;
for(const r in REG){const o=REG[r];STR[o.k]={t:o.t,b:o.b,d:o.d,l:[o.w,SCAN]}}
for(const k of Object.keys(STR))if(/^(fn|n[A-Z]|eca|sta|maxA|paA|tfA|stv|mxv|rmv|vFac|atn|duct$|smLig|cn9s|tymN|lpn|ogA|atG)/.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
const SHOW={fnT:'inside',fnTe:'border',fnZ:'border',fnB:'border',fnB2:'border',fnM:'border',fnC:'border',fnPA:'inside',nGA:'border',eca:'inside',sta:'border',maxA:'border',paA:'border',tfA:'border',
 stv:'border',mxv:'inside',rmv:'inside',rmvA:'border',rmvP:'border',atn:'border',duct:'duct',ductOpen:'duct',acc:'duct',smLig:'rel',nodeS:'inside',nodeD:'inside',cn9s:'sec',tymN:'sec',lpn:'sec',otic:'sec',isn:'sec'};
function lmInfo(id){
 let m=id.match(/^m~(.+)$/);if(m){const r=MUS_REG[m[1]],o=REG[r];return {inf:{t:o.t,b:o.b,d:o.d,l:[o.w]},lab:o.t,kind:'lm',type:'mus',quiz:true,quizName:o.t,show:'rel'}}
 m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'part',quiz:true,quizName:o.t.replace(/ \(.*\)$/,''),show:'parts'}}
 m=id.match(/^lobe~(\d+)$/);if(m){const o=CH.lobe[m[1]];return {inf:o,lab:o.t,kind:'lm',type:'part',quiz:false,show:'lobe'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^fn/.test(base)?'motor':/^(eca|sta|maxA|paA|tfA)$/.test(base)?'art':/^(stv|mxv|rmv|rmvA|rmvP|vFac)$/.test(base)?'ven':/^(nGA|atn)$/.test(base)?'sens':/^(cn9s|tymN|lpn|otic|isn)$/.test(base)?'sec':/^node/.test(base)?'node':'part';
  const q=/^(fnT|eca|rmv|sta|maxA|atn|duct|nGA|otic|smLig|nodeD)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'inside'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={muscle:[null,.9],skull:['#ece4d4',1],tooth:['#f6f1e4',1],skinc:['#e8b89a',.16],acc:['#f4a261',1]};
const VIEWS={lat:[-1,.05,.0001],latL:[1,.05,.0001],ant:[0,.05,1],aobl:[-.65,.18,.75],pobl:[-.7,.1,-.7],inf:[-.35,-1,.15],med:[1,.02,.0001]};
const R=k=>k+'R';
const NV='#f2c230',AR='#e0443e',VE='#4a78e0';
const L_IN=[[R('fnT'),NV],[R('rmv'),VE],[R('eca'),AR],['nodeD','#90be6d'],['nodeS','#90be6d']];
const L_BO=[[R('fnTe'),NV],[R('fnZ'),NV],[R('fnB'),NV],[R('fnB2'),NV],[R('fnM'),NV],[R('fnC'),NV],[R('sta'),AR],[R('stv'),VE],[R(  'atn'),'#ffd166'],[R('tfA'),AR],[R('maxA'),AR],[R('paA'),AR],[R('rmvA'),VE],[R('rmvP'),VE],[R('nGA'),'#ffd166'],['acc','#f4a261'],[R('duct'),'#f1faee']];
const L_SEC=[['isn','#2ec4b6'],[R('cn9s'),'#2ec4b6'],[R('tymN'),'#2ec4b6'],[R('lpn'),'#2ec4b6'],['otic','#2ec4b6'],[R('ogA'),'#2ec4b6'],[R('atn'),'#ffd166']];
const B={id:'parotid',startMode:'parts',PARTS,REG,CH,STR,MUS_REG,STYLE,views:VIEWS,target:M.target,dist:230,minDist:30,maxDist:900,innerP:false,
 muscleReal:false,baseColor:'#f4c6a0',boneRough:.6,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'পৃষ্ঠ',regLabel:'পাশের muscle',
 MK:[['part','পৃষ্ঠ ও lobe'],['mus','Muscle'],['motor','Facial nerve'],['sens','Sensory nerve'],['art','Artery'],['ven','Vein'],['sec','Secretomotor পথ'],['node','Lymph node']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। Gland দুই পাশেই আছে; বিন্দু শুধু ডান পাশে।',quizDist:240,
 modes:{
  parts:{paint:'parts',layers:{bone:1,muscle:1,ctx:1},view:['lat',230],card:{t:'Parotid gland: পৃষ্ঠ আর কিনারা',b:'উল্টো pyramid: চার পৃষ্ঠ, তিন কিনারা, apex',d:`${STR.gland.d} কিনারা: anterior (superficial আর anteromedial-এর মাঝে; duct, accessory parotid, transverse facial artery আর facial nerve-এর সামনের শাখা বের হয়), posterior (superficial আর posteromedial-এর মাঝে, sternocleidomastoid-এর ওপর), medial (anteromedial আর posteromedial-এর মাঝে, pharynx-এর পাশের দেয়ালের দিকে)।`,l:[GL]}},
  lobe:{paint:'ch',chan:'lobe',chLabel:'Lobe',boneOp:.55,layers:{nerve:1,bone:1},legend:[[R('fnT'),NV],[R('fnTe'),NV],[R('fnZ'),NV],[R('fnB'),NV],[R('fnB2'),NV],[R('fnM'),NV],[R('fnC'),NV]],view:['pobl',230],card:{t:'Superficial আর deep lobe',b:'Facial nerve-এর তল দিয়ে ভাগ',d:`${CH.lobe[1].d} ${CH.lobe[2].d} আসলে nerve gland-এর ভেতরে এক তলে ছড়িয়ে থাকে, দুই lobe-এর মাঝে isthmus দিয়ে যোগ; তাই কেউ কেউ বলেন এটা আসলে এক lobe, nerve শুধু মাঝ দিয়ে যায়।`,l:['ভাগ স্কিম্যাটিক']}},
  rel:{paint:'reg',boneOp:.4,layers:{muscle:1,bone:1,lig:1,ctx:1},legend:[[R('smLig'),'#d8d2c0']],view:['pobl',260],card:{t:'চারপাশের সম্পর্ক',b:'Gland স্বচ্ছ, পাশের muscle রঙিন',d:`${PARTS[2].d} ${PARTS[3].d} Capsule: deep cervical fascia-র investing স্তর দুই পাতায় ভাগ হয়ে gland ঘিরে রাখে; বাইরের পাতা মোটা, zygomatic arch-এ লাগে (parotid fascia), ভেতরের পাতা পাতলা, styloid, mandible আর tympanic plate-এ লাগে। ভেতরের পাতার একটা অংশ মোটা হয়ে stylomandibular ligament।`,l:[GL,'Muscle '+SCAN]}},
  inside:{boneOp:.28,layers:{nerve:1,artery:1,vein:1,node:1,bone:1},legend:L_IN,view:['lat',210],card:{t:'Gland-এর ভেতরের জিনিস',b:'বাইরে থেকে ভেতরে: facial nerve, retromandibular vein, external carotid',d:`${FNT} Retromandibular vein মাঝের স্তরে, external carotid সবচেয়ে গভীরে। এছাড়া parotid lymph node, আর auriculotemporal nerve-এর শাখা। মনে রাখার উপায়: বাইরে থেকে ভেতরে "N-V-A" (Nerve, Vein, Artery)।`,l:[SCH,GL]}},
  border:{boneOp:.75,layers:{nerve:1,artery:1,vein:1,duct:1,bone:1,muscle:1},legend:L_BO,view:['aobl',240],card:{t:'কোন কিনারা দিয়ে কী বের হয়',b:'উপরে, সামনে, নিচে',d:'Superior surface: superficial temporal artery ও vein, auriculotemporal nerve, facial nerve-এর temporal শাখা। Anterior border (ওপর থেকে নিচে): zygomatic শাখা, transverse facial artery, উপরের buccal শাখা, parotid duct, নিচের buccal শাখা, marginal mandibular শাখা। Apex: cervical শাখা, retromandibular vein-এর সামনের আর পেছনের ভাগ। Posterior border: posterior auricular artery ও vein। Anteromedial surface: maxillary artery ও vein। Superficial surface-এ great auricular nerve।',l:[SCH]}},
  duct:{boneOp:.6,layers:{duct:1,muscle:1,bone:1,ctx:1,nerve:1},legend:[[R('duct'),'#f1faee'],['acc','#f4a261'],[R('fnB'),NV],[R('fnB2'),NV]],view:['aobl',220],card:{t:'Parotid duct',b:'প্রায় ৫ সেমি, '+M.duct+' মিমি মডেলে',d:`${STR.duct.d} Surface marking: tragus-এর নিচের কিনারা থেকে নাকের ala আর উপরের ঠোঁটের লাল কিনারার মাঝখান পর্যন্ত টানা রেখার মাঝের এক-তৃতীয়াংশ। দাঁত চেপে masseter শক্ত করলে এর সামনের কিনারায় duct আঙুলে গড়িয়ে অনুভব করা যায়।`,l:[SCH]}},
  sec:{boneOp:.35,layers:{sec:1,nerve:1,bone:1},legend:L_SEC,view:['med',200],card:{t:'Secretomotor nerve supply',b:'IX → tympanic → lesser petrosal → otic ganglion → auriculotemporal',d:`Parasympathetic: inferior salivatory nucleus → glossopharyngeal nerve → tympanic nerve (Jacobson's) → tympanic plexus → lesser petrosal nerve → foramen ovale → otic ganglion (relay) → postganglionic আঁশ auriculotemporal nerve দিয়ে gland-এ। Sympathetic: superior cervical ganglion থেকে external carotid-এর গায়ের plexus দিয়ে (vasomotor)। Sensory: auriculotemporal; capsule great auricular। ${DT}`,l:['পথ স্কিম্যাটিক, খুলির ভেতরের অংশ আন্দাজে বসানো']}},
  quiz:{paint:'parts',boneOp:.5,layers:{bone:1,muscle:1,nerve:1,artery:1,vein:1,duct:1,lig:1,sec:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:1.5};
B.lmInfo=lmInfo;window.BONE=B;
}
