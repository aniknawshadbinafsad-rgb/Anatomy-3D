/* Brain: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর brain অংশের বিষয়ক্রম অনুযায়ী, নিজের ভাষায়;
   পৃষ্ঠা নম্বর নেই, বইয়ের সাথে মিলিয়ে নিতে হবে। নম্বর pipeline/brain.py-র সাথে মেলে: PARTS = lobe, CH.gyr = gyrus, CH.art = artery-র এলাকা। medical term সবসময় English। */
{
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক পথ, আসল brain আর খুলির জায়গা ধরে বসানো';
const DT='Datta, Head & Neck: brain';
const NOIFG='Inferior frontal gyrus স্ক্যানে নেই, তাই পাশ থেকে insula খোলা দেখা যায়; আসলে frontal, parietal আর temporal operculum insula ঢেকে রাখে';
const PARTS={
 1:{c:'#e76f51',t:'Frontal lobe',b:'Central sulcus-এর সামনে, lateral sulcus-এর ওপরে',d:`সবচেয়ে বড় lobe। Precentral gyrus: primary motor area (area 4), শরীরের উল্টো দিক উল্টো করে (homunculus)। তার সামনে premotor (area 6) আর frontal eye field (area 8)। Inferior frontal gyrus-এ Broca's motor speech area (area 44, 45; সাধারণত বাঁ দিকে)। Prefrontal অংশ: ব্যক্তিত্ব, বিচার, পরিকল্পনা। ${DT}`,l:[SCAN,NOIFG]},
 2:{c:'#2a9d8f',t:'Parietal lobe',b:'Central sulcus আর parieto-occipital sulcus-এর মাঝে',d:`Postcentral gyrus: primary somatosensory area (area 3, 1, 2)। Superior parietal lobule: শরীরের অবস্থানের ধারণা; inferior parietal lobule-এ supramarginal আর angular gyrus (ভাষা, পড়া-লেখা; বাঁ angular gyrus-এ ক্ষতে পড়তে না পারা)। ডান parietal-এ ক্ষতে বাঁ দিক উপেক্ষা (neglect)। ${DT}`,l:[SCAN]},
 3:{c:'#e9c46a',t:'Temporal lobe',b:'Lateral sulcus-এর নিচে',d:`Superior temporal gyrus-এর ওপরের পৃষ্ঠে transverse temporal gyrus: primary auditory area (area 41, 42)। Superior temporal gyrus-এর পেছনের অংশে Wernicke's area (ভাষা বোঝা)। ভেতরে hippocampus আর amygdala (স্মৃতি, আবেগ)। ${DT}`,l:[SCAN]},
 4:{c:'#457b9d',t:'Occipital lobe',b:'পেছনের মেরু',d:`Medial পৃষ্ঠে calcarine sulcus-এর দুই পাশে primary visual area (area 17), চারপাশে visual association area (18, 19)। ${DT}`,l:[SCAN]},
 5:{c:'#9d4edd',t:'Insula',b:'Lateral sulcus-এর গভীরে লুকানো lobe',d:`স্বাদ, অন্তর্নালীর অনুভূতি, ব্যথা আর আবেগের সংযোগ। ওপরে middle cerebral artery-র শাখা চলে। ${DT}`,l:[SCAN,NOIFG]},
 6:{c:'#f4a261',t:'Limbic lobe',b:'Medial পৃষ্ঠে corpus callosum ঘিরে',d:`Cingulate gyrus আর parahippocampal gyrus; hippocampus আর amygdala-র সাথে limbic system: আবেগ, স্মৃতি, আচরণ। ${DT}`,l:[SCAN]}
};
const GY=[
 ['sfg','Superior frontal gyrus','মাঝরেখার পাশে, ওপরে','Supplementary motor area-র অংশ; medial পৃষ্ঠে paracentral lobule-এর সামনের অংশ।'],
 ['mfg','Middle frontal gyrus','মাঝের সারি','পেছনের অংশে frontal eye field (area 8): চোখ উল্টো দিকে ঘোরানো।'],
 ['pre','Precentral gyrus','Central sulcus-এর ঠিক সামনে','Primary motor area (area 4)। ওপর থেকে নিচে: পা (medial পৃষ্ঠে), শরীর, হাত, মুখ। Pyramidal tract-এর বড় অংশ এখান থেকে।'],
 ['orb','Orbital gyri আর gyrus rectus','Frontal lobe-এর নিচের পৃষ্ঠ, orbit-এর ছাদের ওপরে','নিচে olfactory bulb আর tract।'],
 ['post','Postcentral gyrus','Central sulcus-এর ঠিক পেছনে','Primary somatosensory area (area 3, 1, 2): উল্টো দিকের স্পর্শ, ব্যথা, অবস্থান।'],
 ['smg','Supramarginal gyrus','Lateral sulcus-এর পেছনের প্রান্ত ঘিরে','Inferior parietal lobule-এর অংশ; ভাষার সাথে যুক্ত (area 40)।'],
 ['ang','Angular gyrus','Superior temporal sulcus-এর প্রান্ত ঘিরে','Area 39: পড়া আর লেখা; বাঁ দিকে ক্ষতে alexia, agraphia (Gerstmann syndrome)।'],
 ['spl','Superior parietal lobule আর precuneus','ওপরে আর medial পৃষ্ঠে','শরীরের ছবি আর জায়গার ধারণা (area 5, 7)।'],
 ['stg','Superior temporal gyrus','Lateral sulcus-এর নিচে','ওপরের পৃষ্ঠে auditory area (41, 42); পেছনের অংশে Wernicke\'s area (22): বাঁ দিকে ক্ষতে কথা বোঝা যায় না (sensory aphasia)।'],
 ['mtg','Middle temporal gyrus','মাঝের সারি',''],
 ['itg','Inferior temporal gyrus','পাশ থেকে নিচের পৃষ্ঠ পর্যন্ত','দেখা জিনিস চেনা।'],
 ['fus','Fusiform gyrus','নিচের পৃষ্ঠে','মুখ চেনা (fusiform face area)।'],
 ['occ','Occipital lobe','পেছনের মেরু','Visual area; calcarine sulcus medial পৃষ্ঠে।'],
 ['ins','Insula','Lateral sulcus-এর গভীরে','লম্বা আর ছোট gyrus; MCA-র শাখা ওপর দিয়ে।'],
 ['cing','Cingulate gyrus','Corpus callosum-এর ওপরে, medial পৃষ্ঠে','Limbic: আবেগ আর মনোযোগ।'],
 ['phg','Parahippocampal gyrus','Temporal lobe-এর নিচের-ভেতরের পৃষ্ঠে','সামনে uncus (olfactory cortex)। Uncus herniation-এ III চাপা পড়ে।']
];
const GCOL=['#f4a261','#e76f51','#d62828','#f9c74f','#2a9d8f','#43aa8b','#90be6d','#577590','#e9c46a','#f8961e','#f3722c','#bc6c25','#457b9d','#9d4edd','#ff8fab','#c77dff'];
const CH={gyr:{},art:{
 1:{c:'#4ea8de',t:'Anterior cerebral artery (ACA)-র এলাকা',d:`Medial পৃষ্ঠ (parieto-occipital sulcus পর্যন্ত) আর ওপরের কিনারার একটা সরু ফালি। পা আর perineum-এর motor ও sensory এলাকা এখানে, তাই ACA বন্ধ হলে উল্টো দিকের পা অবশ বেশি। ${DT}`,l:['এলাকা জ্যামিতি থেকে আনুমানিক']},
 2:{c:'#e63946',t:'Middle cerebral artery (MCA)-র এলাকা',d:`পাশের পৃষ্ঠের বেশিরভাগ, insula; গভীরে lenticulostriate শাখা basal ganglia আর internal capsule-এ (stroke-এর সবচেয়ে সাধারণ জায়গা)। MCA বন্ধ হলে উল্টো দিকের মুখ আর হাত অবশ বেশি; বাঁ দিকে হলে aphasia। ${DT}`,l:['এলাকা জ্যামিতি থেকে আনুমানিক']},
 3:{c:'#90be6d',t:'Posterior cerebral artery (PCA)-র এলাকা',d:`Occipital lobe আর temporal lobe-এর নিচের পৃষ্ঠ; thalamus আর midbrain-এ শাখা। বন্ধ হলে উল্টো দিকের দৃষ্টির অর্ধেক যায় (macula প্রায়ই বাঁচে, কারণ MCA-ও কিছু রক্ত দেয়)। ${DT}`,l:['এলাকা জ্যামিতি থেকে আনুমানিক']}
}};
GY.forEach((g,i)=>{CH.gyr[i+1]={c:GCOL[i],t:g[1],d:`${g[3]} ${DT}`,l:[SCAN]}});
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const S=(t,b,d,l=[SCAN])=>({t,b,d:d?`${d} ${DT}`:'',l});
const STR={
 cortex:S('Cerebral hemisphere','দুই hemisphere, মাঝে longitudinal fissure','পৃষ্ঠ ভাঁজ করা (gyrus আর sulcus); প্রধান sulcus: central, lateral, parieto-occipital, calcarine। ভেতরে white matter, তার গভীরে basal ganglia আর lateral ventricle। দুই hemisphere corpus callosum দিয়ে যুক্ত।'),
 skull:S('খুলি',''),
 thal:S('Thalamus','Third ventricle-এর দুই পাশে, ডিমের মতো','প্রায় সব sensory পথ (গন্ধ বাদে) এখানে relay হয়ে cortex-এ যায়। পেছনে pulvinar, নিচে lateral আর medial geniculate body (দেখা আর শোনা)।'),
 caud:S('Caudate nucleus','Lateral ventricle-এর দেয়াল ধরে C-এর মতো','মাথা সামনের শিং-এর পাশে, লেজ temporal শিং পর্যন্ত। Putamen-এর সাথে striatum; Huntington\'s disease-এ ক্ষয়।'),
 put:S('Putamen','Lentiform nucleus-এর বাইরের অংশ','Globus pallidus-এর সাথে lentiform nucleus। Internal capsule এর ভেতর দিকে।'),
 gp:S('Globus pallidus','Lentiform nucleus-এর ভেতরের অংশ','Basal ganglia-র প্রধান বের হওয়ার পথ; চলাফেরা নিয়ন্ত্রণ।'),
 amyg:S('Amygdala','Temporal lobe-এর সামনের গভীরে, uncus-এর নিচে','ভয় আর আবেগ।'),
 hipp:S('Hippocampus','Lateral ventricle-এর temporal শিং-এর মেঝেতে','নতুন স্মৃতি তৈরি; Alzheimer\'s-এ আগে ক্ষয়।'),
 forn:S('Fornix','Hippocampus থেকে mammillary body পর্যন্ত বাঁকা পথ','Papez circuit-এর অংশ।'),
 cc:S('Corpus callosum','দুই hemisphere-এর সবচেয়ে বড় সংযোগ','সামনে genu আর rostrum, মাঝে body, পেছনে splenium।'),
 hyp:S('Hypothalamus','Third ventricle-এর মেঝে আর পাশের দেয়ালের নিচে','শরীরের তাপ, ক্ষুধা, তৃষ্ণা, ঘুম আর pituitary নিয়ন্ত্রণ।'),
 mam:S('Mammillary body','Hypothalamus-এর পেছনে দুটো গোল উঁচু অংশ','স্মৃতির পথ; thiamine-এর অভাবে (Wernicke-Korsakoff) ক্ষতি।'),
 pin:S('Pineal body','Third ventricle-এর পেছনে, superior colliculus-এর ওপরে','Melatonin; বড়দের প্রায়ই calcified, X-ray-তে মাঝরেখা বোঝার চিহ্ন।'),
 chp:S('Choroid plexus','Ventricle-এর ভেতরে','CSF তৈরি করে (দিনে প্রায় ৫০০ মিলি)।'),
 lv:S('Lateral ventricle','প্রতিটা hemisphere-এ একটা','সামনের শিং (frontal), body, পেছনের শিং (occipital), নিচের শিং (temporal)। Interventricular foramen (Monro) দিয়ে third ventricle-এ।'),
 v3:S('Third ventricle','দুই thalamus-এর মাঝে সরু ফাঁক','Cerebral aqueduct দিয়ে fourth ventricle-এ।'),
 aq:S('Cerebral aqueduct (Sylvius)','Midbrain-এর ভেতরে সরু নল','বন্ধ হলে obstructive hydrocephalus (শিশুদের সবচেয়ে সাধারণ কারণ)।'),
 v4:S('Fourth ventricle','Pons আর medulla-র পেছনে, cerebellum-এর সামনে','Median (Magendie) আর দুই lateral (Luschka) aperture দিয়ে subarachnoid space-এ। CSF শেষে arachnoid granulation দিয়ে superior sagittal sinus-এ।'),
 mb:S('Midbrain','Brainstem-এর সবচেয়ে ওপরের অংশ','সামনে দুই cerebral peduncle, পেছনে চারটা colliculus। III আর IV-এর nucleus।'),
 ped:S('Cerebral peduncle','Midbrain-এর সামনে','Corticospinal আর corticobulbar পথ এর ভেতর দিয়ে নামে। দুই peduncle-এর মাঝ থেকে III বের হয়।'),
 col:S('Superior আর inferior colliculus','Midbrain-এর পেছনে','Superior: দেখার reflex; inferior: শোনার পথ। Inferior-এর নিচে IV বের হয় (একমাত্র cranial nerve যা পেছন থেকে বের হয়)।'),
 pons:S('Pons','Brainstem-এর মাঝের উঁচু অংশ','সামনে চওড়া basilar অংশ (basilar artery এর ওপর দিয়ে)। পাশ থেকে V বের হয়; pons আর medulla-র খাঁজ থেকে VI, VII, VIII।'),
 med:S('Medulla oblongata','Brainstem-এর নিচের অংশ, foramen magnum পর্যন্ত','সামনে pyramid (এখানে বেশিরভাগ corticospinal আঁশ পার হয়), পাশে olive। IX, X, XI olive-এর পেছন থেকে, XII pyramid আর olive-এর মাঝ থেকে। শ্বাস আর হৃদস্পন্দনের কেন্দ্র।'),
 cbl:S('Cerebellum','Posterior cranial fossa-য়, tentorium-এর নিচে','দুই hemisphere আর মাঝে vermis। Peduncle দিয়ে brainstem-এ যুক্ত। একই দিকের চলাফেরার সমন্বয় আর ভারসাম্য; ক্ষতে সেই দিকে ataxia, intention tremor, nystagmus। মাথায় চাপ বাড়লে tonsil foramen magnum-এ নেমে medulla চাপে (coning)।'),
 onv:S('Optic nerve',''),chi:S('Optic chiasma','Pituitary-র ওপরে','Nasal retina-র আঁশ পার হয়।'),otr:S('Optic tract','Chiasma থেকে lateral geniculate body',''),pit:S('Pituitary gland','Sella turcica-য়, stalk দিয়ে hypothalamus-এ',''),
 ica:SN('Internal carotid artery','Cavernous sinus থেকে বের হয়ে','Ophthalmic, posterior communicating, anterior choroidal দিয়ে শেষে ACA আর MCA-তে ভাগ।'),
 mca:SN('Middle cerebral artery','ICA-র বড় শেষ শাখা','Lateral sulcus দিয়ে insula-র ওপর হয়ে পাশের পৃষ্ঠে; lenticulostriate শাখা ("artery of cerebral haemorrhage")।'),
 aca:SN('Anterior cerebral artery','ICA-র ছোট শেষ শাখা','Optic chiasma-র ওপর দিয়ে মাঝরেখায় এসে corpus callosum-এর ওপর দিয়ে পেছনে।'),
 acom:SN('Anterior communicating artery','দুই ACA-র মাঝে','Berry aneurysm-এর সবচেয়ে সাধারণ জায়গা।'),
 pcom:SN('Posterior communicating artery','ICA থেকে PCA পর্যন্ত','III এর পাশ দিয়ে যায়: এখানে aneurysm হলে III চাপা পড়ে (pupil বড়)।'),
 pca:SN('Posterior cerebral artery','Basilar-এর শেষ শাখা','Midbrain ঘুরে occipital lobe আর temporal-এর নিচের পৃষ্ঠে। III PCA আর superior cerebellar artery-র মাঝ দিয়ে বের হয়।'),
 va:SN('Vertebral artery','Subclavian থেকে, foramen magnum দিয়ে','Medulla-র সামনে দুই দিকেরটা মিলে basilar artery।'),
 bas:SN('Basilar artery','Pons-এর সামনে','Pontine শাখা, labyrinthine, cerebellar শাখা; শেষে দুই PCA।'),
 cn1:SN('Olfactory bulb আর tract (I)','Orbital পৃষ্ঠের নিচে',''),cn3:SN('Oculomotor (III)','দুই cerebral peduncle-এর মাঝ থেকে',''),cn4:SN('Trochlear (IV)','Midbrain-এর পেছন থেকে, inferior colliculus-এর নিচে',''),
 cn5:SN('Trigeminal (V)','Pons-এর পাশ থেকে, বড় sensory আর ছোট motor root',''),cn6:SN('Abducent (VI)','Pons আর medulla-র খাঁজে, pyramid-এর ওপরে',''),
 cn7:SN('Facial (VII)','Pons আর medulla-র খাঁজে, পাশে',''),cn8:SN('Vestibulocochlear (VIII)','VII-এর পাশে, cerebellopontine angle-এ',''),
 cn9:SN('Glossopharyngeal (IX)','Olive-এর পেছনের খাঁজ থেকে',''),cn10:SN('Vagus (X)','Olive-এর পেছনের খাঁজ থেকে, IX-এর নিচে',''),cn11:SN('Accessory (XI)','Medulla আর spinal cord-এর ওপরের অংশ থেকে',''),
 cn12:SN('Hypoglossal (XII)','Pyramid আর olive-এর মাঝ থেকে','')
};
STR.trans=SN('Transverse sinus','Occipital bone-এর খাঁজে, tentorium-এর কিনারে','Confluence of sinuses থেকে পাশে গিয়ে sigmoid sinus হয়।');
STR.sigm=SN('Sigmoid sinus','Mastoid-এর ভেতরের পৃষ্ঠে S-আকারে','Jugular foramen দিয়ে internal jugular vein হয়। Mastoid-এর সংক্রমণ থেকে thrombosis হতে পারে।');
STR.sps=SN('Superior petrosal sinus','Petrous temporal-এর ওপরের কিনারে','Cavernous sinus থেকে transverse sinus-এ যায়।');
STR.ips=SN('Inferior petrosal sinus','Petrous আর occipital-এর খাঁজে','Cavernous sinus থেকে internal jugular vein-এ যায়।');
STR.cav=SN('Cavernous sinus','Sphenoid body-র দুই পাশে','ভেতরে ICA আর VI; পাশের দেওয়ালে III, IV, V1, V2। মুখের danger area থেকে সংক্রমণে thrombosis।');
GY.forEach((g,i)=>{STR['g~'+g[0]]={t:g[1],b:g[2],d:`${g[3]} ${DT}`,l:[SCAN]}});
for(const k in CH.art)STR['art~'+k]=CH.art[k];
const TUBE=/^(ica|mca|aca|pcom|pca|va|cn\d+|trans|sigm|sps|ips|cav)$/;
for(const k of Object.keys(STR))if(TUBE.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
const DEEPK=['thal','caud','put','gp','amyg','hipp','forn','cc','hyp','mam','pin','chp'],VENTK=['lv','v3','aq','v4'],STEMK=['mb','ped','col','pons','med','cbl'],VISK=['onv','chi','otr','pit'];
const SHOW={};DEEPK.forEach(k=>SHOW[k]='deep');VENTK.forEach(k=>SHOW[k]='vent');STEMK.forEach(k=>SHOW[k]='stem');VISK.forEach(k=>SHOW[k]='stem');
['ica','mca','aca','acom','pcom','pca','va','bas'].forEach(k=>SHOW[k]='art');for(let i=1;i<=12;i++)SHOW['cn'+i]='stem';
function lmInfo(id){
 let m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t,kind:'lm',type:'part',quiz:true,quizName:o.t,show:'lobes'}}
 m=id.match(/^g~(.+)$/);if(m){const o=STR[id];return {inf:o,lab:o.t,kind:'lm',type:'gyr',quiz:true,quizName:o.t,show:'gyr'}}
 m=id.match(/^art~(\d+)$/);if(m){const o=CH.art[m[1]];return {inf:o,lab:o.t.replace(/ \(.*$/,''),kind:'lm',type:'part',quiz:false,show:'art'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^(ica|mca|aca|acom|pcom|pca|va|bas)$/.test(base)?'art':/^cn\d/.test(base)?'nerve':DEEPK.includes(base)?'deep':VENTK.includes(base)?'vent':'stem';
  const q=!/^(skull|chp|onv|otr)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'lobes'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={skull:['#ece4d4',1],thal:['#7b2cbf',1],caud:['#3a86ff',1],put:['#ff006e',1],gp:['#fb5607',1],amyg:['#ffbe0b',1],hipp:['#8338ec',1],forn:['#e0aaff',1],cc:['#f8f9fa',1],
 hyp:['#ff99c8',1],mam:['#fcf6bd',1],pin:['#d0f4de',1],chp:['#e5989b',1],lv:['#4cc9f0',1],v3:['#4895ef',1],aq:['#4361ee',1],v4:['#3f37c9',1],
 mb:['#ddb892',1],ped:['#c9a87a',1],col:['#e6ccb2',1],pons:['#d4a373',1],med:['#c08552',1],cbl:['#b07d62',1],onv:['#f2c230',1],chi:['#f2c230',1],otr:['#f2c230',1],pit:['#d4a5c9',1]};
const VIEWS={lat:[-1,.1,.0001],latL:[1,.1,.0001],sup:[0,1,.05],ant:[0,.1,1],post:[0,.1,-1],inf:[0,-1,.05],med:[1,.05,.0001]};
const R=k=>k+'R';
const AR='#e0443e',NV='#f2c230';
const L_DEEP=DEEPK.filter(k=>k!=='chp').map(k=>[k,STYLE[k][0]]);
const L_VENT=VENTK.map(k=>[k,STYLE[k][0]]);
const L_ART=[[R('ica'),AR],[R('aca'),AR],['acom',AR],[R('mca'),AR],[R('pcom'),AR],[R('pca'),AR],['bas',AR],[R('va'),AR]];
const L_STEM=[['mb','#ddb892'],['pons','#d4a373'],['med','#c08552'],['cbl','#b07d62'],[R('cn3'),NV],[R('cn4'),NV],[R('cn5'),NV],[R('cn6'),NV],[R('cn7'),NV],[R('cn8'),NV],[R('cn9'),NV],[R('cn10'),NV],[R('cn12'),NV]];
const B={id:'brain',startMode:'lobes',PARTS,REG:{},CH,STR,MUS_REG:{},STYLE,views:VIEWS,target:[0,0,0],dist:330,minDist:40,maxDist:1000,innerP:false,
 muscleReal:false,baseColor:'#e8c4b8',boneRough:.75,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'Lobe',regLabel:'',
 MK:[['part','Lobe'],['gyr','Gyrus'],['deep','গভীরের অংশ'],['vent','Ventricle'],['stem','Brainstem ও cerebellum'],['art','Artery'],['nerve','Cranial nerve']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। গভীরের অংশ দেখতে cortex স্বচ্ছ করা হয়।',quizDist:330,
 modes:{
  lobes:{paint:'parts',layers:{},view:['lat',320],card:{t:'Cerebral hemisphere-এর lobe',b:'চারটা বাইরের lobe, insula আর limbic lobe',d:STR.cortex.d,l:[SCAN,NOIFG]}},
  gyr:{paint:'ch',chan:'gyr',chLabel:'Gyrus',layers:{},view:['lat',320],card:{t:'Gyrus আর কাজের এলাকা',b:'ভাঁজ করা পৃষ্ঠ',d:`${CH.gyr[3].d} ${CH.gyr[5].d} ${CH.gyr[9].d}`,l:[SCAN,NOIFG]}},
  art:{paint:'ch',chan:'art',chLabel:'Artery-র এলাকা',boneOp:1,layers:{artery:1,stem:1,vis:1},legend:L_ART,view:['inf',320],card:{t:'Circle of Willis আর artery-র এলাকা',b:'দুই ICA আর basilar মিলে আংটি',d:`আংটি: দুই ACA, anterior communicating, দুই ICA, দুই posterior communicating, দুই PCA। Optic chiasma, pituitary stalk আর mammillary body ঘিরে থাকে। এক দিকে বন্ধ হলে অন্য দিক থেকে রক্ত আসতে পারে। ${CH.art[1].d} ${CH.art[2].d} ${CH.art[3].d}`,l:[SCH]}},
  deep:{paint:'parts',boneOp:.12,layers:{deep:1,vent:0},legend:L_DEEP,view:['lat',260],card:{t:'গভীরের অংশ',b:'Basal ganglia, thalamus, limbic অংশ',d:`Basal ganglia: caudate, putamen আর globus pallidus (lentiform = putamen + globus pallidus; striatum = caudate + putamen)। Internal capsule caudate আর thalamus-এর বাইরে, lentiform-এর ভেতরে; পেছনের limb-এ corticospinal পথ, তাই ছোট ক্ষতেই উল্টো দিকের পুরো অর্ধেক অবশ। ${STR.thal.d}`,l:[SCAN]}},
  vent:{paint:'parts',boneOp:.12,layers:{vent:1},legend:L_VENT,view:['lat',260],card:{t:'Ventricle আর CSF-এর পথ',b:'দুই lateral, third, fourth',d:`CSF: choroid plexus থেকে lateral ventricle, foramen of Monro, third ventricle, cerebral aqueduct, fourth ventricle, Magendie আর Luschka দিয়ে subarachnoid space, arachnoid granulation দিয়ে superior sagittal sinus। ${STR.aq.d}`,l:[SCAN]}},
  stem:{paint:'parts',boneOp:.12,layers:{stem:1,cn:1,vis:1},legend:L_STEM,view:['inf',280],card:{t:'Brainstem, cerebellum আর cranial nerve-এর উৎপত্তি',b:'Midbrain, pons, medulla',d:`${STR.mb.d} ${STR.pons.d} ${STR.med.d} ${STR.cbl.d}`,l:[SCAN,'Nerve-এর পথ স্কিম্যাটিক']}},
  quiz:{paint:'parts',boneOp:.15,layers:{deep:1,vent:1,stem:1,artery:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:2};
B.lmInfo=lmInfo;window.BONE=B;
}
