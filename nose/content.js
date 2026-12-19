/* Nose ও paranasal sinus: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর nose, nasal cavity আর paranasal sinus অধ্যায়ের বিষয়ক্রম অনুযায়ী, নিজের ভাষায়;
   পৃষ্ঠা নম্বর নেই, বইয়ের সাথে মিলিয়ে নিতে হবে। নম্বর pipeline/nose.py-র সাথে মেলে: PARTS = sinus। medical term সবসময় English। */
{
const D=window.DATA,M=D.meas;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক পথ, আসল হাড়ের জায়গা ধরে বসানো';
const SIN='স্ক্যানের হাড় ভরাট, sinus নেই: হাড়ের ভেতরে পাতলা দেয়াল রেখে বইয়ে বলা জায়গায় ফাঁকা অংশ বানানো, আকার আনুমানিক';
const DT='Datta, Head & Neck: nose ও paranasal sinus';
const PARTS={
 1:{c:'#e76f51',t:'Frontal sinus',b:'Frontal হাড়ে, glabella-র পেছনে; দুটো, প্রায়ই অসমান',d:`জন্মের সময় থাকে না, ৭-৮ বছরে দেখা দেয়, বয়ঃসন্ধির পরে বাড়ে। মাঝে একটা পাতলা septum (প্রায়ই এক দিকে বাঁকা)। Frontonasal duct দিয়ে middle meatus-এ hiatus semilunaris-এর সামনের অংশে (infundibulum) খোলে। ওপরে-পেছনে anterior cranial fossa, নিচে orbit। Nerve: supraorbital (V1)। ${DT}`,l:[SIN]},
 2:{c:'#a7c957',t:'Ethmoidal air cell: anterior',b:'Labyrinth-এর সামনের অংশে',d:`Ethmoid-এর দুই labyrinth-এ ৩ থেকে ১৮টা ছোট ঘর, তিন দলে। Anterior দল hiatus semilunaris-এ (infundibulum) খোলে। Nerve: anterior ethmoidal (V1)। ${DT}`,l:[SIN]},
 3:{c:'#6a994e',t:'Ethmoidal air cell: middle',b:'Ethmoidal bulla-র ভেতরে',d:`Bulla-র ওপরে বা গায়ে middle meatus-এ খোলে। বাইরের দেয়াল lamina papyracea, কাগজের মতো পাতলা: ethmoid-এর infection সহজে orbit-এ যায় (orbital cellulitis)। ${DT}`,l:[SIN]},
 4:{c:'#386641',t:'Ethmoidal air cell: posterior',b:'Labyrinth-এর পেছনে, optic canal-এর কাছে',d:`Superior meatus-এ খোলে। Nerve: posterior ethmoidal আর V2-এর orbital শাখা। Optic nerve-এর খুব কাছে, তাই এখানের infection-এ দৃষ্টি কমতে পারে। ${DT}`,l:[SIN]},
 5:{c:'#4ea8de',t:'Maxillary sinus (antrum of Highmore)',b:'সবচেয়ে বড়, maxilla-র body-তে, প্রায় ১৫ সিসি',d:`Pyramid-এর মতো: ভিত্তি nasal cavity-র বাইরের দেয়াল, apex zygomatic process-এ। ছাদ orbit-এর মেঝে (infraorbital nerve এর ভেতর দিয়ে যায়), মেঝে alveolar process (উপরের দ্বিতীয় premolar আর প্রথম molar-এর root মেঝেতে উঁচু হয়ে থাকে)। মুখ (ostium) দেয়ালের ওপরের দিকে, hiatus semilunaris-এর পেছনের অংশে: তাই সোজা দাঁড়িয়ে থাকলে নিজে থেকে খালি হতে পারে না, sinusitis বেশি হয়। জন্মের সময়ই থাকে। Nerve: superior alveolar আর infraorbital (V2)। ${DT}`,l:[SIN,'মডেলে দুই পাশ মিলিয়ে '+((M.vol||{})[5]||'')+' সিসি']},
 6:{c:'#9d4edd',t:'Sphenoidal sinus',b:'Sphenoid-এর body-তে, দুটো, মাঝে septum',d:`ওপরে pituitary (sella turcica) আর optic chiasma, দুই পাশে cavernous sinus আর internal carotid, নিচে nasopharynx-এর ছাদ। Sphenoethmoidal recess-এ (superior concha-র ওপরে-পেছনে) খোলে। নাক দিয়ে এই sinus পার হয়ে pituitary-তে অপারেশন করা হয় (trans-sphenoidal hypophysectomy)। Nerve: posterior ethmoidal আর V2-এর orbital শাখা। ${DT}`,l:[SIN]}
};
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const STR={
 sinus:{t:'Paranasal sinus',b:'Nasal cavity-র চারপাশের হাড়ে বাতাসভরা ঘর',d:`চারটা জোড়া: frontal, ethmoidal, maxillary, sphenoidal। Mucous membrane nasal cavity-র ধারাবাহিক, ciliated; mucus meatus-এর দিকে ঠেলে দেয়। কাজ: মাথা হালকা করা, কণ্ঠস্বরে অনুরণন, বাতাস গরম আর ভেজা করা। ${DT}`,l:[SIN]},
 bones:{t:'মুখ আর খুলির হাড়',b:'',d:'',l:[SCAN]},
 skin:{t:'নাক আর মুখের skin',b:'',d:'',l:[SCAN]},
 eth:{t:'Ethmoid হাড়',b:'Superior আর middle concha, labyrinth, perpendicular plate, cribriform plate',d:`Cribriform plate-এর ছিদ্র দিয়ে olfactory nerve-এর আঁশ নাকের ছাদে নামে; এটা ভাঙলে নাক দিয়ে CSF পড়ে (CSF rhinorrhoea), গন্ধ চলে যায়। Perpendicular plate septum-এর ওপরের-পেছনের অংশ। ${DT}`,l:[SCAN]},
 conc:{t:'Inferior nasal concha',b:'আলাদা হাড়, সবচেয়ে বড় concha',d:`নিচে inferior meatus, সেখানে nasolacrimal duct খোলে। তিন concha বাতাসকে ঘুরিয়ে mucosa-র সংস্পর্শে আনে (গরম, ভেজা, পরিষ্কার)। ${DT}`,l:[SCAN]},
 vom:{t:'Vomer',b:'Septum-এর পেছনের-নিচের অংশ',d:`Septum তিন অংশে: ওপরে-পেছনে ethmoid-এর perpendicular plate, নিচে-পেছনে vomer, সামনে septal cartilage। প্রায়ই এক দিকে বাঁকা (deviated nasal septum)। ${DT}`,l:[SCAN]},
 sepC:{t:'Septal cartilage',b:'Septum-এর সামনের অংশ',d:`${DT}`,l:[SCAN]},
 ulc:{t:'Lateral (upper lateral) nasal cartilage',b:'নাকের ওপরের অংশের পাশে',d:`Nasal হাড়ের নিচের কিনারা থেকে; external nose-এর ওপরের এক-তৃতীয়াংশ হাড়, নিচের দুই-তৃতীয়াংশ cartilage। ${DT}`,l:[SCAN]},
 alc:{t:'Major alar (lower lateral) cartilage',b:'নাসারন্ধ্রের চারপাশে',d:`Medial crus septum-এর নিচের কিনারা (columella), lateral crus ala। ${DT}`,l:[SCAN]},
 hiatus:{t:'Hiatus semilunaris (middle meatus)',b:'Middle concha-র নিচে, বাঁকা খাঁজ',d:`সামনে infundibulum: frontal sinus (frontonasal duct দিয়ে) আর anterior ethmoidal cell; মাঝে-পেছনে maxillary sinus-এর মুখ। ওপরে ethmoidal bulla। ${DT}`,l:['বিন্দু']},
 bulla:{t:'Ethmoidal bulla',b:'Middle meatus-এ hiatus-এর ওপরে',d:`Middle ethmoidal cell-এর উঁচু অংশ; এর ওপরে বা গায়ে এরা খোলে। ${DT}`,l:['বিন্দু']},
 supm:{t:'Superior meatus',b:'Superior concha-র নিচে',d:`Posterior ethmoidal cell এখানে খোলে। পেছনে sphenopalatine foramen (sphenopalatine artery আর nerve ঢোকে)। ${DT}`,l:['বিন্দু']},
 ser:{t:'Sphenoethmoidal recess',b:'Superior concha-র ওপরে-পেছনে',d:`Sphenoidal sinus এখানে খোলে। ${DT}`,l:['বিন্দু']},
 infm:{t:'Inferior meatus',b:'Inferior concha-র নিচে',d:`Nasolacrimal duct-এর মুখ, সামনের দিকে। ${DT}`,l:['বিন্দু']},
 drM:SN('Maxillary sinus-এর ostium','Hiatus semilunaris-এর পেছনের অংশে','দেয়ালের ওপরের দিকে, তাই নিজে খালি হওয়া কঠিন; মাথা উল্টো দিকে কাত করলে খালি হয়। Accessory ostium থাকতে পারে।',['পথ স্কিম্যাটিক']),
 drF:SN('Frontonasal duct','Frontal sinus থেকে infundibulum-এ','',['পথ স্কিম্যাটিক']),
 drEa:SN('Anterior ethmoidal cell-এর মুখ','Infundibulum-এ','',['পথ স্কিম্যাটিক']),
 drEm:SN('Middle ethmoidal cell-এর মুখ','Ethmoidal bulla-য়','',['পথ স্কিম্যাটিক']),
 drEp:SN('Posterior ethmoidal cell-এর মুখ','Superior meatus-এ','',['পথ স্কিম্যাটিক']),
 drS:SN('Sphenoidal sinus-এর মুখ','Sphenoethmoidal recess-এ','',['পথ স্কিম্যাটিক']),
 nld:SN('Nasolacrimal duct','Inferior meatus-এ','চোখের জল নাকে আনে।'),
 cn1:SN('Olfactory bulb আর tract','Cribriform plate-এর ওপরে','গন্ধের প্রথম nerve।'),
 cn1f0:SN('Olfactory nerve-এর আঁশ','Cribriform plate দিয়ে নাকের ছাদে','নাকের ছাদ, superior concha আর septum-এর ওপরের অংশের mucosa (olfactory অঞ্চল)।'),
 spa:SN('Sphenopalatine artery','Maxillary artery থেকে, sphenopalatine foramen দিয়ে','নাকের প্রধান artery: বাইরের দেয়ালের পেছনের অংশ আর septum (nasopalatine শাখা)। পেছনের নাক দিয়ে রক্ত পড়ায় এটা বাঁধা হয়।'),
 npn:SN('Nasopalatine nerve','V2, pterygopalatine ganglion থেকে','Septum ধরে নিচে-সামনে গিয়ে incisive canal দিয়ে তালুর সামনের অংশে।'),
 gpa:SN('Greater palatine artery','Maxillary থেকে, palate হয়ে','Incisive canal দিয়ে উঠে septum-এর সামনে-নিচে Little\'s area-য় মেশে।'),
 aea:SN('Anterior ethmoidal artery','Ophthalmic থেকে','Septum-এর ওপরের-সামনের অংশ; Little\'s area-য় মেশে।'),
 aen:SN('Anterior ethmoidal nerve','V1, nasociliary থেকে','নাকের ভেতরের সামনের অংশ, শেষে external nasal হয়ে নাকের ডগার skin।'),
 sla:SN('Superior labial artery-র septal শাখা','Facial artery থেকে','Little\'s area-য় মেশে।'),
 little:{t:'Little\'s area (Kiesselbach\'s plexus)',b:'Septum-এর সামনে-নিচে',d:`চারটা artery এখানে মেশে: sphenopalatine (septal শাখা), greater palatine, anterior ethmoidal আর superior labial (septal শাখা)। Mucosa পাতলা আর বাইরে থেকে আঘাত সহজ: নাক দিয়ে রক্ত পড়ার (epistaxis) সবচেয়ে সাধারণ জায়গা। ${DT}`,l:['বিন্দু']}
};
const TUBE=/^(dr[MFS]|drE[amp]|nld|cn1|cn1f\d|spa|npn|gpa|aea|aen|sla)$/;
for(const k of Object.keys(STR))if(TUBE.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
STR.cn1f1R=STR.cn1f1L=STR.cn1f2R=STR.cn1f2L=STR.cn1f0;
const SHOW={drM:'drain',drF:'drain',drEm:'drain',drEp:'drain',drS:'drain',nld:'drain',hiatus:'drain',bulla:'drain',supm:'drain',ser:'drain',infm:'drain',
 cn1:'nvs',cn1f0:'nvs',spa:'nvs',npn:'nvs',gpa:'nvs',aea:'nvs',aen:'nvs',sla:'nvs',little:'nvs',conc:'wall',vom:'wall',eth:'wall',sepC:'ext',ulc:'ext',alc:'ext'};
function lmInfo(id){
 let m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'part',quiz:true,quizName:o.t.replace(/ \(.*\)$/,''),show:'sinus'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^dr|^nld$/.test(base)?'drain':/^(spa|gpa|aea|sla|little)$/.test(base)?'art':/^(cn1|cn1f\d|npn|aen)$/.test(base)?'nerve':/^(hiatus|bulla|supm|ser|infm)$/.test(base)?'open':'part';
  const q=/^(hiatus|bulla|supm|ser|infm|little|conc|vom|sepC|spa|cn1f0|drM|drF|drS)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'sinus'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={bones:['#ece4d4',1],skin:['#e8b89a',.3],eth:['#d9cfbd',1],conc:['#cdbfa8',1],vom:['#d9cfbd',1],sepC:['#cfe0d8',1],ulc:['#cfe0d8',1],alc:['#bcd4c8',1]};
const VIEWS={ant:[0,.05,1],lat:[-1,.06,.0001],med:[1,.06,.0001],aobl:[-.6,.35,.7],sup:[-.05,1,.12],inf:[-.15,-1,.25]};
const R=k=>k+'R';
const DRC='#2ec4b6',AR='#e0443e',NV='#f2c230',OL='#ffd166';
const L_DR=[[R('drF'),DRC],[R('drEm'),DRC],[R('drEp'),DRC],[R('drM'),DRC],[R('drS'),DRC],[R('nld'),'#8ecae6']];
const L_NV=[['little','#ff6b6b'],[R('spa'),AR],[R('gpa'),AR],[R('aea'),AR],[R('sla'),AR],[R('cn1f0'),OL],[R('cn1'),OL],[R('npn'),NV],[R('aen'),NV]];
const B={id:'nose',startMode:'sinus',PARTS,REG:{},CH:{},STR,MUS_REG:{},STYLE,views:VIEWS,target:[0,0,0],dist:200,minDist:25,maxDist:800,innerP:false,
 muscleReal:false,baseColor:'#a8dadc',boneRough:.5,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'Sinus',regLabel:'',
 MK:[['part','Sinus'],['open','মুখ'],['drain','নিষ্কাশন'],['art','Artery'],['nerve','Nerve']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। Sinus দুই পাশেই; বিন্দু শুধু ডান পাশে।',quizDist:200,
 modes:{
  sinus:{paint:'parts',layers:{},view:['aobl',190],card:{t:'Paranasal sinus',b:'চার জোড়া',d:STR.sinus.d,l:[SIN]}},
  ext:{paint:'parts',boneOp:.2,layers:{skin:1,cart:1,sept:1,bone:1},view:['aobl',170],card:{t:'External nose আর septum',b:'ওপরে হাড়, নিচে cartilage',d:`${STR.ulc.d} ${STR.alc.d} ${STR.vom.d} Nerve: external nasal (V1), infratrochlear, infraorbital (V2)। Danger area-র অংশ: এখানের infection facial আর ophthalmic vein হয়ে cavernous sinus-এ যেতে পারে।`,l:[SCAN]}},
  wall:{paint:'parts',boneOp:.15,layers:{wall:1,sept:0,drain:1},view:['med',150],card:{t:'Nasal cavity-র বাইরের দেয়াল',b:'তিন concha, তিন meatus',d:`Superior আর middle concha ethmoid-এর অংশ, inferior concha আলাদা হাড়। প্রতিটা concha-র নিচে একটা meatus; superior concha-র ওপরে sphenoethmoidal recess। ${STR.hiatus.d}`,l:[SCAN]}},
  drain:{paint:'parts',boneOp:.12,layers:{drain:1,wall:1},legend:L_DR,view:['aobl',170],card:{t:'কোন sinus কোথায় খোলে',b:'',d:'Sphenoethmoidal recess: sphenoidal। Superior meatus: posterior ethmoidal। Middle meatus: frontal, anterior আর middle ethmoidal, maxillary। Inferior meatus: nasolacrimal duct। মনে রাখার উপায়: middle meatus সবচেয়ে ব্যস্ত।',l:[SCH]}},
  nvs:{paint:'parts',boneOp:.12,layers:{artery:1,nerve:1,sept:1},legend:L_NV,view:['lat',160],card:{t:'Septum-এর রক্ত আর nerve',b:'Little\'s area',d:`${STR.little.d} Nerve: ওপরে olfactory, সামনে-ওপরে anterior ethmoidal (V1), পেছনে-নিচে nasopalatine (V2)। Lymph: সামনের অংশ submandibular node-এ, পেছনের অংশ retropharyngeal আর upper deep cervical node-এ।`,l:[SCH]}},
  quiz:{paint:'parts',boneOp:.15,layers:{drain:1,wall:1,artery:1,nerve:1,sept:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:1.2};
B.lmInfo=lmInfo;window.BONE=B;
}
