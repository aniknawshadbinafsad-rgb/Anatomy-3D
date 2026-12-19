/* Mouth ও tongue: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর mouth, tongue আর palate অধ্যায়ের বিষয়ক্রম অনুযায়ী, নিজের ভাষায়;
   পৃষ্ঠা নম্বর নেই, বইয়ের সাথে মিলিয়ে নিতে হবে। নম্বর pipeline/mouth.py-র সাথে মেলে: PARTS = tongue-এর অংশ, CH.sens = sensory এলাকা, REG = muscle। medical term সবসময় English। */
{
const D=window.DATA,M=D.meas;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক পথ, আসল দাঁত, mandible আর মেঝের muscle-এর জায়গা ধরে বসানো';
const TG='Tongue স্ক্যানে নেই: দাঁত, palate আর মুখের মেঝের muscle-এর ভেতরের জায়গা ভরে বানানো, আকার আনুমানিক';
const DT='Datta, Head & Neck: mouth, tongue ও palate';
const PARTS={
 1:{c:'#f4978e',t:'Oral part (সামনের দুই-তৃতীয়াংশ)',b:'Sulcus terminalis-এর সামনে, মুখগহ্বরে',d:`Dorsum-এ মাঝরেখায় একটা অগভীর খাঁজ। Papilla: filiform (সবচেয়ে বেশি, স্বাদ নেই, খসখসে), fungiform (লাল বিন্দু, স্বাদ), foliate (পাশে পেছনে), আর sulcus terminalis-এর ঠিক সামনে ৮-১২টা বড় circumvallate (স্বাদের কুঁড়ি সবচেয়ে বেশি)। Embryo-তে first pharyngeal arch থেকে। ${DT}`,l:[TG]},
 2:{c:'#b5838d',t:'Pharyngeal part (পেছনের এক-তৃতীয়াংশ)',b:'Sulcus terminalis-এর পেছনে, oropharynx-এর সামনের দেয়াল',d:`Papilla নেই; mucosa-র নিচে lymphoid follicle (lingual tonsil), তাই উঁচু-নিচু দেখায়। পেছনে epiglottis-এর সাথে median আর lateral glossoepiglottic fold, মাঝে vallecula। Sulcus terminalis-এর V-এর চূড়ায় foramen caecum (thyroglossal duct-এর শুরু)। Embryo-তে third arch থেকে। ${DT}`,l:[TG]},
 3:{c:'#ffcdb2',t:'Inferior surface',b:'নিচের মসৃণ পাতলা mucosa',d:`মাঝে frenulum linguae, দুই পাশে deep lingual vein দেখা যায় (sublingual tablet এখান দিয়ে দ্রুত রক্তে যায়)। Frenulum-এর গোড়ায় sublingual papilla-য় submandibular duct খোলে, পাশে sublingual fold। ${DT}`,l:[TG]}
};
const CH={sens:{
 1:{c:'#f2c230',t:'সামনের দুই-তৃতীয়াংশ: lingual nerve আর chorda tympani',d:`সাধারণ অনুভূতি lingual nerve (V3), স্বাদ chorda tympani (VII, lingual nerve-এর সাথে চলে)। ${DT}`,l:[TG]},
 2:{c:'#2ec4b6',t:'পেছনের এক-তৃতীয়াংশ: glossopharyngeal',d:`সাধারণ অনুভূতি আর স্বাদ দুটোই glossopharyngeal (IX)। Circumvallate papilla সামনে থাকলেও IX-এর এলাকা। ${DT}`,l:[TG]},
 3:{c:'#9d4edd',t:'Vallecula-র কাছের অংশ: vagus',d:`Internal laryngeal nerve (X) সাধারণ অনুভূতি আর স্বাদ। ${DT}`,l:[TG]}
}};
const REG={
 1:{c:'#c1121f',k:'gg',t:'Genioglossus',b:'পাখার মতো, মাঝরেখার দুই পাশে',w:'Mandible-এর superior genial tubercle থেকে জিহ্বার ডগা থেকে গোড়া পর্যন্ত আর hyoid-এর body-তে',d:`জিহ্বা সামনে ঠেলে বের করে (protrusion)। এক পাশ অবশ হলে জিভ বের করলে অবশ দিকে বেঁকে যায়। অজ্ঞান রোগীর genioglossus ঢিলা হলে জিহ্বা পেছনে পড়ে শ্বাসনালী আটকায়; চোয়াল সামনে ঠেলে (jaw thrust) তা সরানো হয়। "Safety muscle of the tongue"। ${DT}`},
 2:{c:'#e85d04',k:'hg',t:'Hyoglossus',b:'চারকোনা পাত, জিহ্বার পাশে',w:'Hyoid-এর greater horn আর body থেকে জিহ্বার পাশে',d:`জিহ্বা নিচে নামায়। এর বাইরের পৃষ্ঠে (ওপর থেকে নিচে): lingual nerve, submandibular duct, hypoglossal nerve; ভেতরে lingual artery। ${DT}`},
 3:{c:'#f48c06',k:'sg',t:'Styloglossus',b:'Styloid থেকে জিহ্বার পাশে',w:'Styloid process-এর ডগা থেকে জিহ্বার পাশ ধরে ডগা পর্যন্ত',d:`জিহ্বা ওপরে আর পেছনে টানে (গেলার সময়)। ${DT}`},
 4:{c:'#9d0208',k:'pg',t:'Palatoglossus',b:'Palatoglossal arch-এর ভেতরে',w:'Soft palate-এর palatine aponeurosis থেকে জিহ্বার পাশে',d:`Nerve: vagus (pharyngeal plexus দিয়ে), জিহ্বার একমাত্র muscle যার nerve hypoglossal নয়। জিহ্বার পেছন ওপরে তোলে আর মুখ থেকে oropharynx-এ যাওয়ার পথ সরু করে। ${DT}`},
 5:{c:'#bc6c25',k:'myl',t:'Mylohyoid',b:'মুখের মেঝে (diaphragma oris)',w:'Mandible-এর mylohyoid line থেকে মাঝের raphe আর hyoid',d:`Nerve: nerve to mylohyoid (V3)। মেঝে তোলে (গেলার প্রথম ধাপ)। এর পেছনের কিনারা ঘুরে submandibular gland-এর superficial আর deep অংশ যুক্ত। ${DT}`},
 6:{c:'#dda15e',k:'gh',t:'Geniohyoid',b:'Mylohyoid-এর ওপরে, মাঝরেখার পাশে',w:'Inferior genial tubercle থেকে hyoid-এর body',d:`Nerve: C1 (hypoglossal-এর সাথে চলে)। Hyoid সামনে-ওপরে টানে। ${DT}`},
 7:{c:'#f28482',k:'digA',t:'Digastric: anterior belly',b:'Mylohyoid-এর নিচে',w:'Digastric fossa থেকে intermediate tendon',d:`${DT}`}
};
const MUS_REG={};for(const k in REG)MUS_REG[REG[k].k]=+k;
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const MS='Muscle স্ক্যানে নেই: আসল styloid, hyoid আর mandible-এর জায়গা ধরে চ্যাপ্টা ফালি, আকার আনুমানিক';
const STR={
 tongue:{t:'Tongue',b:'মুখের মেঝে আর oropharynx-এর সামনের দেয়ালে muscle-এর অঙ্গ',d:`দুই অংশ (oral আর pharyngeal), সীমা V-এর মতো sulcus terminalis। মাঝে একটা fibrous septum। Intrinsic muscle (superior আর inferior longitudinal, transverse, vertical) আকার বদলায়; extrinsic muscle (genioglossus, hyoglossus, styloglossus, palatoglossus) জিহ্বা নাড়ায়। Palatoglossus ছাড়া সব muscle-এর nerve hypoglossal (XII)। ${DT}`,l:[TG,'মডেলে আয়তন '+M.vol+' সিসি']},
 bones:{t:'Hard palate, mandible, hyoid',b:'Hard palate: maxilla-র palatine process (সামনের তিন-চতুর্থাংশ) আর palatine-এর horizontal plate',d:`Hard palate মুখের ছাদ আর নাকের মেঝে। সামনে incisive fossa (nasopalatine nerve), পেছনে-পাশে greater আর lesser palatine foramen। ${DT}`,l:[SCAN]},
 soft:{t:'Soft palate',b:'Hard palate-এর পেছনের কিনারা থেকে ঝুলে থাকা পর্দা',d:`পাঁচটা muscle: tensor veli palatini (V3), বাকি চারটা (levator veli palatini, palatoglossus, palatopharyngeus, musculus uvulae) vagus-এর pharyngeal plexus দিয়ে। গেলার সময় ওপরে-পেছনে উঠে nasopharynx বন্ধ করে। দুই পাশে দুটো arch: সামনে palatoglossal, পেছনে palatopharyngeal; মাঝে palatine tonsil। ${DT}`,l:['স্ক্যানে নেই; আকার স্কিম্যাটিক']},
 uvula:{t:'Uvula',b:'Soft palate-এর মাঝের ঝুলন্ত অংশ',d:`Vagus অবশ হলে "আ" বলালে uvula সুস্থ দিকে সরে যায়। ${DT}`,l:['আকার স্কিম্যাটিক']},
 fc:{t:'Foramen caecum',b:'Sulcus terminalis-এর চূড়ায়',d:`Thyroid gland এখান থেকে thyroglossal duct ধরে গলায় নামে। Duct থেকে যাওয়া অংশে thyroglossal cyst বা lingual thyroid হতে পারে। ${DT}`,l:['বিন্দু']},
 cvp:{t:'Circumvallate papilla',b:'Sulcus terminalis-এর ঠিক সামনে, ৮-১২টা',d:`চারপাশে খাঁজ, খাঁজের দেয়ালে স্বাদের কুঁড়ি। Oral part-এ থাকলেও nerve glossopharyngeal। ${DT}`,l:['আকার স্কিম্যাটিক']},
 smg:{t:'Submandibular gland',b:'Superficial অংশ digastric triangle-এ, deep অংশ mylohyoid-এর ওপরে',d:`দুই অংশ mylohyoid-এর পেছনের কিনারা ঘুরে যুক্ত। Mixed (serous আর mucous)। Secretomotor: superior salivatory nucleus, chorda tympani, lingual nerve, submandibular ganglion। পাথর (calculus) সবচেয়ে বেশি এখানে, কারণ duct ওপরের দিকে যায় আর লালা ঘন। ${DT}`,l:['Gland স্ক্যানে নেই; জায়গা বইয়ের বর্ণনা ধরে, আকার স্কিম্যাটিক']},
 slg:{t:'Sublingual gland',b:'সবচেয়ে ছোট, জিহ্বার নিচে mylohyoid-এর ওপরে',d:`বাদামের মতো; ১৫-২০টা ছোট duct sublingual fold-এ খোলে, কিছু submandibular duct-এ। মূলত mucous। ${DT}`,l:['আকার স্কিম্যাটিক']},
 whd:SN('Submandibular (Wharton\'s) duct','প্রায় ৫ সেমি, deep অংশ থেকে সামনে','Hyoglossus-এর ওপর দিয়ে, sublingual gland-এর ভেতরের দিক ধরে সামনে গিয়ে frenulum-এর পাশে sublingual papilla-য় খোলে। Lingual nerve একে দুবার পার হয়: প্রথমে বাইরে দিয়ে, তারপর নিচ দিয়ে ঘুরে ভেতরে।'),
 papS:{t:'Sublingual papilla',b:'Frenulum-এর গোড়ার পাশে',d:`Submandibular duct-এর মুখ। ${DT}`,l:['বিন্দু']},
 lingN:SN('Lingual nerve (V3)','Mandible-এর তৃতীয় molar-এর ভেতরের দিকে, mucosa-র ঠিক নিচে','Chorda tympani-র আঁশ বয়ে আনে। Submandibular duct-এর চারপাশে ঘুরে জিহ্বায় যায়। তৃতীয় molar তোলার সময় কাটা পড়তে পারে।'),
 smgang:{t:'Submandibular ganglion',b:'Lingual nerve থেকে ঝুলে, hyoglossus-এর ওপরে',d:`Parasympathetic: chorda tympani-র আঁশ এখানে relay হয়ে submandibular আর sublingual gland-এ। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 cn12:SN('Hypoglossal nerve (XII)','Hyoglossus-এর ওপরে, duct-এর নিচে','Palatoglossus ছাড়া জিহ্বার সব muscle। LMN ক্ষতে অবশ দিকে জিহ্বা শুকিয়ে যায়, বের করলে সেই দিকে বেঁকে।'),
 lingA:SN('Lingual artery','External carotid থেকে, hyoglossus-এর ভেতরে','জিহ্বার প্রধান artery। শাখা: dorsal lingual, sublingual, deep lingual (ডগা পর্যন্ত)।'),
 dlv:SN('Deep lingual vein','Inferior surface-এ, frenulum-এর পাশে দেখা যায়',''),
 inc:{t:'Incisor',b:'সামনের চারটা ওপরে, চারটা নিচে',d:`কাটার দাঁত, একটা root। ${DT}`,l:[SCAN]},
 can:{t:'Canine',b:'প্রতিটা চতুর্ভাগে একটা',d:`সবচেয়ে লম্বা root; ওপরের canine-এর root নাকের পাশ পর্যন্ত। ${DT}`,l:[SCAN]},
 pm:{t:'Premolar',b:'প্রতিটা চতুর্ভাগে দুটো',d:`দুই cusp। ওপরের দ্বিতীয় premolar-এর root maxillary sinus-এর মেঝের কাছে। ${DT}`,l:[SCAN]},
 mol:{t:'Molar',b:'প্রতিটা চতুর্ভাগে তিনটা (মডেলে দুটো)',d:`ওপরের molar-এর তিন root, নিচের molar-এর দুই। স্থায়ী দাঁতের সূত্র: ২-১-২-৩ (প্রতি চতুর্ভাগে), মোট ৩২। দুধ দাঁত: ২-১-০-২, মোট ২০। Nerve: ওপরের দাঁত superior alveolar (V2), নিচের দাঁত inferior alveolar (V3)। ${DT}`,l:[SCAN]},
 gumU:{t:'Gingiva (মাড়ি)',b:'',d:'',l:[SCAN]}
};
STR.gumL=STR.gumU;
for(const r in REG){const o=REG[r];STR[o.k]={t:o.t,b:o.b,d:o.d,l:[o.w,/^(myl|gh|digA)$/.test(o.k)?SCAN:MS]}}
const TUBE=/^(whd|lingN|cn12|lingA|dlv)$/;
for(const k of Object.keys(STR))if(TUBE.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
for(const k in CH.sens)STR['sens~'+k]=CH.sens[k];
const SHOW={fc:'parts',cvp:'parts',whd:'floor',papS:'floor',lingN:'floor',smgang:'floor',cn12:'floor',lingA:'floor',dlv:'floor',smg:'floor',slg:'floor',soft:'palate',uvula:'palate',bones:'palate',inc:'teeth',can:'teeth',pm:'teeth',mol:'teeth'};
function lmInfo(id){
 let m=id.match(/^m~(.+)$/);if(m){const r=MUS_REG[m[1]],o=REG[r];return {inf:{t:o.t,b:o.b,d:o.d,l:[o.w]},lab:o.t.replace(/:.*$/,''),kind:'lm',type:'mus',quiz:true,quizName:o.t,show:'mus'}}
 m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'part',quiz:true,quizName:o.t.replace(/ \(.*\)$/,''),show:'parts'}}
 m=id.match(/^sens~(\d+)$/);if(m){const o=CH.sens[m[1]];return {inf:o,lab:o.t.replace(/:.*$/,''),kind:'lm',type:'part',quiz:false,show:'sens'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^(lingA)$/.test(base)?'art':/^dlv$/.test(base)?'ven':/^(lingN|cn12|smgang)$/.test(base)?'nerve':/^(smg|slg|whd|papS)$/.test(base)?'gland':/^(inc|can|pm|mol)$/.test(base)?'tooth':'part';
  const q=/^(fc|cvp|whd|lingN|cn12|lingA|smg|slg|smgang|soft|uvula|inc|can|pm|mol)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'parts'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={muscle:[null,.92],bones:['#ece4d4',1],soft:['#e5989b',.95],smg:['#d4a5c9',1],slg:['#c39bd3',1],inc:['#fbf8f0',1],can:['#f4ecd8',1],pm:['#ede0c0',1],mol:['#e2d2a8',1],gumU:['#e8a0a0',1],gumL:['#e8a0a0',1]};
const VIEWS={lat:[-1,.08,.0001],sup:[-.05,1,.25],ant:[0,.1,1],aobl:[-.6,.4,.7],inf:[-.3,-1,.3],post:[-.4,.4,-.85]};
const R=k=>k+'R';
const NV='#f2c230',AR='#e0443e',VE='#4a78e0';
const L_FL=[['smg','#d4a5c9'],['slg','#c39bd3'],[R('whd'),'#f1faee'],[R('lingN'),NV],['smgang','#2ec4b6'],[R('cn12'),NV],[R('lingA'),AR],[R('dlv'),VE]];
const L_TE=[['inc','#fbf8f0'],['can','#f4ecd8'],['pm','#ede0c0'],['mol','#e2d2a8'],['gumU','#e8a0a0']];
const B={id:'mouth',startMode:'parts',PARTS,REG,CH,STR,MUS_REG,STYLE,views:VIEWS,target:[0,0,0],dist:180,minDist:25,maxDist:700,innerP:false,
 muscleReal:false,baseColor:'#e5989b',boneRough:.7,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'Tongue-এর অংশ',regLabel:'Muscle',
 MK:[['part','Tongue'],['mus','Muscle'],['gland','Gland ও duct'],['nerve','Nerve'],['art','Artery'],['ven','Vein'],['tooth','দাঁত']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। সব কিছু দুই পাশেই আছে; বিন্দু শুধু ডান পাশে।',quizDist:180,
 modes:{
  parts:{paint:'parts',layers:{teeth:1,palate:1,pap:1},view:['sup',170],card:{t:'Tongue-এর অংশ',b:'Oral আর pharyngeal, মাঝে sulcus terminalis',d:STR.tongue.d,l:[TG]}},
  sens:{paint:'ch',chan:'sens',chLabel:'Nerve-এর এলাকা',layers:{pap:1},view:['sup',160],card:{t:'জিহ্বার sensory আর স্বাদ',b:'তিন এলাকা, চার nerve',d:`${CH.sens[1].d} ${CH.sens[2].d} ${CH.sens[3].d} Motor: palatoglossus বাদে সব hypoglossal। Lymph: ডগা submental node-এ, সামনের দুই-তৃতীয়াংশের পাশ submandibular-এ, মাঝের অংশ দুই দিকের deep cervical-এ (তাই এখানের cancer দুই দিকে ছড়ায়), পেছনের এক-তৃতীয়াংশ jugulo-omohyoid আর deep cervical-এ।`,l:[TG]}},
  mus:{paint:'reg',boneOp:.3,layers:{muscle:1,floorm:1,bone:1},view:['lat',180],card:{t:'Extrinsic muscle আর মুখের মেঝে',b:'Genioglossus, hyoglossus, styloglossus, palatoglossus',d:`${REG[1].d} ${REG[2].d} Intrinsic muscle জিহ্বার আকার বদলায় (লম্বা, ছোট, সরু, চ্যাপ্টা)।`,l:[MS]}},
  floor:{boneOp:.3,layers:{gland:1,nerve:1,artery:1,vein:1,floorm:1,bone:1},legend:L_FL,view:['aobl',170],card:{t:'মুখের মেঝে: gland, duct, nerve',b:'Hyoglossus-এর ওপরের সম্পর্ক',d:`${STR.smg.d} ${STR.whd.d} ${STR.lingN.d}`,l:[SCH]}},
  teeth:{paint:'parts',boneOp:.55,layers:{teeth:1,gum:1,bone:1},legend:L_TE,view:['aobl',200],card:{t:'দাঁত',b:'স্থায়ী ৩২, দুধ দাঁত ২০',d:STR.mol.d,l:[SCAN]}},
  palate:{paint:'parts',boneOp:1,layers:{palate:1,bone:1,teeth:1},view:['inf',180],card:{t:'Palate',b:'Hard আর soft',d:`${STR.bones.d} ${STR.soft.d}`,l:[SCAN]}},
  quiz:{paint:'parts',boneOp:.3,layers:{teeth:1,palate:1,muscle:1,floorm:1,gland:1,nerve:1,artery:1,pap:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:1.2};
B.lmInfo=lmInfo;window.BONE=B;
}
