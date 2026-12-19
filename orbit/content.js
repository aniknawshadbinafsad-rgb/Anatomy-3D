/* Orbit ও eyeball: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর orbit আর eyeball অধ্যায়ের বিষয়ক্রম অনুযায়ী, নিজের ভাষায়;
   পৃষ্ঠা নম্বর নেই, বইয়ের সাথে মিলিয়ে নিতে হবে। নম্বর pipeline/orbit.py-র সাথে মেলে: PARTS = eyeball-এর অঞ্চল, REG = extraocular muscle। medical term সবসময় English। */
{
const D=window.DATA,M=D.meas;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক পথ, আসল eyeball, optic nerve আর হাড়ের জায়গা ধরে বসানো';
const MS='Muscle স্ক্যানে নেই: annulus of Zinn থেকে sclera-র ওপর বইয়ের মাপে (limbus থেকে দূরত্ব) বসানো, আকার আনুমানিক';
const DT='Datta, Head & Neck: orbit';
const PARTS={
 1:{c:'#dceef5',t:'Cornea',b:'সামনের এক-ষষ্ঠাংশ, স্বচ্ছ',d:`বেশি বাঁকা, তাই সামনে উঁচু হয়ে থাকে। রক্তনালী নেই (aqueous আর tear film থেকে পুষ্টি), তাই transplant সহজে প্রত্যাখ্যাত হয় না। খুব বেশি sensory nerve (ophthalmic division-এর long ciliary nerve): ছুঁলে চোখ বন্ধ হয় (corneal reflex: afferent V1, efferent VII)। Sclera-র সাথে সংযোগস্থল limbus; এখানে canal of Schlemm। ${DT}`},
 2:{c:'#f1ece0',t:'Sclera: equator-এর সামনে',b:'চার rectus এখানে লাগে',d:`সাদা, শক্ত fibrous coat। Rectus muscle-এর tendon limbus থেকে ক্রমে দূরে লাগে (spiral of Tillaux): medial ৫.৫, inferior ৬.৫, lateral ৬.৯, superior ৭.৭ মিমি। সামনের অংশ conjunctiva-য় ঢাকা। ${DT}`},
 3:{c:'#d8cfc0',t:'Sclera: equator-এর পেছনে',b:'দুই oblique এখানে লাগে',d:`Oblique muscle দুটো equator-এর পেছনে, বাইরের দিকে লাগে; তাই এরা চোখকে বাইরে (abduct) ঘোরায়। পেছনে optic nerve ঢোকার জায়গায় sclera ছিদ্রযুক্ত (lamina cribrosa); তার চারপাশে short ciliary nerve আর artery, equator-এর পেছনে চারটা vortex vein বের হয়। ${DT}`}
};
const REG={
 1:{c:'#c1121f',k:'sr',t:'Superior rectus',b:'Elevation (প্রধান), intorsion, adduction',w:'Annulus of Zinn-এর ওপরের অংশ থেকে; limbus-এর ৭.৭ মিমি পেছনে sclera-য়',d:`Nerve: oculomotor-এর superior division। Orbit-এর অক্ষ চোখের দৃষ্টির অক্ষের সাথে প্রায় ২৩° কোণ করে, তাই এই muscle শুধু ওপরে না, একটু ভেতরে ঘোরায় আর intort করে। চোখ ২৩° বাইরে ঘুরিয়ে পরীক্ষা করলে শুধু elevation দেখা যায়। ${DT}`},
 2:{c:'#e85d04',k:'ir',t:'Inferior rectus',b:'Depression (প্রধান), extorsion, adduction',w:'Annulus-এর নিচের অংশ থেকে; limbus-এর ৬.৫ মিমি পেছনে',d:`Nerve: oculomotor-এর inferior division। চোখ বাইরে ঘুরিয়ে পরীক্ষা করা হয়। ${DT}`},
 3:{c:'#9d0208',k:'mr',t:'Medial rectus',b:'Adduction',w:'Annulus-এর ভেতরের অংশ থেকে; limbus-এর ৫.৫ মিমি পেছনে',d:`Nerve: oculomotor-এর inferior division। সবচেয়ে মোটা extraocular muscle। ${DT}`},
 4:{c:'#dc2f02',k:'lr',t:'Lateral rectus',b:'Abduction',w:'Annulus-এর বাইরের অংশ থেকে, দুই মাথায় (মাঝ দিয়ে III, VI, nasociliary যায়); limbus-এর ৬.৯ মিমি পেছনে',d:`Nerve: abducent (VI)। VI-এর পথ লম্বা, তাই মাথায় চাপ বাড়লে আগে আক্রান্ত হয়: চোখ ভেতরে বেঁকে যায় (convergent squint)। ${DT}`},
 5:{c:'#f48c06',k:'so',t:'Superior oblique',b:'Depression আর abduction, intorsion; চোখ ভেতরে থাকলে সবচেয়ে ভালো নামায়',w:'Sphenoid-এর body থেকে superomedial দেয়াল ধরে trochlea পর্যন্ত; tendon পেছনে-বাইরে ঘুরে superior rectus-এর নিচ দিয়ে equator-এর পেছনে, superolateral অংশে',d:`Nerve: trochlear (IV)। IV অবশ হলে নিচে, বিশেষ করে ভেতরে-নিচে তাকানো যায় না: সিঁড়ি দিয়ে নামতে কষ্ট, মাথা উল্টো দিকে কাত করে রাখে। ${DT}`},
 6:{c:'#faa307',k:'io',t:'Inferior oblique',b:'Elevation আর abduction, extorsion; চোখ ভেতরে থাকলে সবচেয়ে ভালো তোলে',w:'Orbit-এর মেঝের সামনের-ভেতরের অংশ (nasolacrimal canal-এর বাইরে) থেকে; inferior rectus-এর নিচ দিয়ে পেছনে-বাইরে, equator-এর পেছনে inferolateral অংশে',d:`Nerve: oculomotor-এর inferior division। একমাত্র extraocular muscle যা পেছন থেকে শুরু হয় না। ${DT}`},
 7:{c:'#6a040f',k:'lps',t:'Levator palpebrae superioris',b:'Upper eyelid তোলে',w:'Sphenoid-এর lesser wing থেকে, superior rectus-এর ওপর দিয়ে; সামনে চওড়া aponeurosis হয়ে upper eyelid-এর skin আর tarsal plate-এ',d:`Nerve: oculomotor-এর superior division। এর ভেতরের smooth muscle অংশ (superior tarsal বা Müller's muscle) sympathetic-এর। তাই III অবশ হলে পুরো ptosis, Horner's syndrome-এ অল্প ptosis। ${DT}`}
};
const MUS_REG={};for(const k in REG)MUS_REG[REG[k].k]=+k;
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const STR={
 eye:{t:'Eyeball',b:'প্রায় ২৪ মিমি ব্যাসের গোলক; orbit-এর সামনের অর্ধেকে',d:`তিন স্তর: বাইরে fibrous (cornea, sclera), মাঝে vascular (choroid, ciliary body, iris = uvea), ভেতরে nervous (retina)। ভেতরে aqueous humour, lens আর vitreous body। Fascial sheath (Tenon's capsule) একে ঘিরে রাখে, নিচে সেটা মোটা হয়ে suspensory ligament of Lockwood (একটা দোলনার মতো)। ${DT}`,l:[SCAN,'মডেলের eyeball একটু বড় (ব্যাসার্ধ '+M.R+' মিমি)']},
 bones:{t:'Orbit-এর হাড়',b:'সাতটা হাড়: frontal, sphenoid, zygomatic, maxilla, ethmoid, lacrimal, palatine',d:`ছাদ: frontal-এর orbital plate আর sphenoid-এর lesser wing। মেঝে: maxilla, zygomatic, palatine। ভেতরের দেয়াল: maxilla-র frontal process, lacrimal, ethmoid (lamina papyracea, খুব পাতলা), sphenoid-এর body। বাইরের দেয়াল: zygomatic আর sphenoid-এর greater wing (সবচেয়ে মজবুত)। ${DT}`,l:[SCAN]},
 onM:{t:'Optic nerve (II)',b:'প্রায় ৪ সেমি; orbit-এর ভেতরে ২.৫ সেমি, S-এর মতো ঢিলা',d:`আসলে মস্তিষ্কের একটা tract: meninges-এর তিন স্তরে মোড়া, subarachnoid space চোখ পর্যন্ত; তাই মাথায় চাপ বাড়লে papilloedema। চোখের পেছনের মেরুর একটু ভেতরে ঢোকে। Central retinal artery আর vein চোখ থেকে প্রায় ১ সেমি পেছনে nerve-এ ঢোকে। Optic canal দিয়ে মাথার ভেতরে গিয়ে chiasma। ${DT}`,l:[SCAN]},
 chi:{t:'Optic chiasma',b:'Pituitary-র ঠিক ওপরে',d:`দুই চোখের retina-র ভেতরের (nasal) অর্ধেকের আঁশ এখানে পার হয়। Pituitary tumour নিচ থেকে চাপ দিলে দুই চোখের বাইরের দিকের দৃষ্টি যায় (bitemporal hemianopia)। ${DT}`,l:[SCAN]},
 pit:{t:'Pituitary gland',b:'Sella turcica-য়',d:'',l:[SCAN]},
 cn3:SN('Oculomotor nerve (III)','Superior orbital fissure দিয়ে, annulus-এর ভেতর দিয়ে','Orbit-এ ঢোকার আগে superior আর inferior division-এ ভাগ। সব extraocular muscle (LR আর SO বাদে) আর levator-এর motor; parasympathetic আঁশ ciliary ganglion-এ। পুরো III অবশ হলে: ptosis, চোখ নিচে-বাইরে ঘোরানো (down and out), pupil বড় আর আলোয় ছোট হয় না।'),
 cn3s:SN('Oculomotor: superior division','Superior rectus-এর নিচের পৃষ্ঠে ঢোকে','Superior rectus ফুঁড়ে levator palpebrae superioris-এও যায়।'),
 cn3i:SN('Oculomotor: inferior division','তিন শাখা','Medial rectus, inferior rectus, inferior oblique; inferior oblique-এর শাখা থেকে ciliary ganglion-এর parasympathetic root।'),
 cgM:SN('Ciliary ganglion-এর parasympathetic (motor) root','Inferior oblique-এর nerve থেকে','Edinger-Westphal nucleus-এর preganglionic আঁশ।'),
 scn0:SN('Short ciliary nerve','Ciliary ganglion থেকে eyeball-এর পেছনে','Postganglionic parasympathetic আঁশ sphincter pupillae (pupil ছোট) আর ciliary muscle-এ (accommodation)। সাথে sympathetic আর sensory আঁশও যায়।'),
 cg:{t:'Ciliary ganglion',b:'Optic nerve আর lateral rectus-এর মাঝে, apex-এর কাছে',d:`Parasympathetic ganglion, পিনের মাথার মতো ছোট। তিন root: motor (III থেকে, relay হয়), sensory (nasociliary থেকে, relay ছাড়া পার হয়), sympathetic (internal carotid plexus থেকে, relay ছাড়া)। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 cn4:SN('Trochlear nerve (IV)','Superior orbital fissure দিয়ে, annulus-এর বাইরে ওপরে','সবচেয়ে সরু cranial nerve, brainstem-এর পেছন দিক থেকে বের হয়। Orbit-এর ছাদের নিচে ভেতরে গিয়ে superior oblique-এর ওপরের পৃষ্ঠে ঢোকে।'),
 cn6:SN('Abducent nerve (VI)','Superior orbital fissure দিয়ে, annulus-এর ভেতর দিয়ে','Lateral rectus-এর ভেতরের পৃষ্ঠে ঢোকে। Cavernous sinus-এর ভেতর দিয়ে আসে (দেয়ালে নয়), তাই sinus thrombosis-এ প্রথমে আক্রান্ত।'),
 fr:SN('Frontal nerve (V1)','Ophthalmic division-এর সবচেয়ে বড় শাখা; annulus-এর বাইরে','Levator-এর ওপর দিয়ে সামনে গিয়ে supraorbital আর supratrochlear-এ ভাগ: কপাল, scalp আর upper eyelid-এর skin।',['স্কিম্যাটিক পথ']),
 lac:SN('Lacrimal nerve (V1)','Annulus-এর বাইরে, বাইরের দেয়াল ধরে','Lacrimal gland আর upper eyelid-এর বাইরের অংশের sensory। Zygomatic nerve (V2) থেকে আসা secretomotor আঁশ এর সাথে gland-এ যায়।'),
 nc:SN('Nasociliary nerve (V1)','Annulus-এর ভেতর দিয়ে; optic nerve-এর ওপর দিয়ে বাইরে থেকে ভেতরে পার হয়','Long ciliary (cornea-র sensory, dilator pupillae-র sympathetic), ciliary ganglion-এর sensory root, posterior আর anterior ethmoidal, infratrochlear। Anterior ethmoidal নাকের ডগা পর্যন্ত যায় (external nasal); তাই নাকের ডগায় herpes zoster থাকলে চোখও আক্রান্ত হতে পারে (Hutchinson\'s sign)।'),
 aen:SN('Anterior ethmoidal nerve','Nasociliary থেকে','Ethmoid air cell আর নাকের ভেতর হয়ে নাকের ডগার skin-এ।'),
 itn:SN('Infratrochlear nerve','Nasociliary-এর শেষ শাখা','Trochlea-র নিচ দিয়ে চোখের ভেতরের কোণ, lacrimal sac আর নাকের গোড়ার skin।'),
 ophA:SN('Ophthalmic artery','Internal carotid থেকে (cavernous sinus থেকে বের হয়েই)','Optic canal দিয়ে optic nerve-এর নিচে-বাইরে orbit-এ ঢোকে, তারপর nerve-এর ওপর দিয়ে ভেতরে পার হয়ে medial দেয়াল ধরে সামনে। শাখা: central retinal (সবচেয়ে গুরুত্বপূর্ণ), lacrimal, muscular, ciliary, supraorbital, ethmoidal, supratrochlear, dorsal nasal।'),
 cra:SN('Central retinal artery','Ophthalmic artery-র প্রথম শাখা','Optic nerve-এ চোখ থেকে প্রায় ১ সেমি পেছনে ঢুকে মাঝ দিয়ে retina-য়। End artery: বন্ধ হলে হঠাৎ দৃষ্টি চলে যায়।'),
 sov:SN('Superior ophthalmic vein','চোখের ভেতরের কোণে facial vein থেকে শুরু','Superior orbital fissure দিয়ে cavernous sinus-এ। Valve নেই, তাই মুখের danger area-র infection এই পথে cavernous sinus-এ যেতে পারে।'),
 iov:SN('Inferior ophthalmic vein','Orbit-এর মেঝে ধরে','Pterygoid plexus আর cavernous sinus-এ।'),
 vv0:SN('Vortex vein','Equator-এর পেছনে চারটা','Choroid-এর রক্ত ophthalmic vein-এ নেয়।'),
 lg:{t:'Lacrimal gland',b:'Orbit-এর ছাদের সামনে-বাইরে, frontal-এর lacrimal fossa-য়',d:`বাদামের মতো; levator-এর aponeurosis একে বড় orbital আর ছোট palpebral অংশে ভাগ করে। ১০-১২টা duct conjunctiva-র ওপরের-বাইরের fornix-এ খোলে। Secretomotor পথ: superior salivatory nucleus, facial nerve, greater petrosal, nerve of pterygoid canal, pterygopalatine ganglion (relay), zygomatic (V2), lacrimal (V1)। ${DT}`,l:['Gland স্ক্যানে নেই; জায়গা বইয়ের বর্ণনা ধরে, আকার স্কিম্যাটিক']},
 cnU:SN('Lacrimal canaliculus','চোখের ভেতরের কোণে punctum থেকে','ওপর আর নিচের পাতার কিনারার punctum থেকে দুই canaliculus, প্রথমে খাড়া পরে আড়াআড়ি, lacrimal sac-এ।',['স্কিম্যাটিক']),
 sac:SN('Lacrimal sac','Lacrimal fossa-য়, চোখের ভেতরের কোণের পেছনে','Lacrimal আর maxilla-র তৈরি খাঁজে; ওপরের প্রান্ত বন্ধ, নিচে nasolacrimal duct। Orbicularis oculi-র lacrimal অংশ একে চেপে চোখের জল টেনে নেয়।',['আকার স্কিম্যাটিক']),
 nld:SN('Nasolacrimal duct','প্রায় ১.৮ সেমি, নিচে-পেছনে-বাইরে','Inferior meatus-এ (inferior concha-র নিচে) খোলে; মুখে একটা mucosal ভাঁজ (valve of Hasner)। কান্নার সময় নাক দিয়ে পানি পড়ে এই কারণেই।',['পথ স্কিম্যাটিক']),
 troch:{t:'Trochlea',b:'Frontal-এর trochlear fovea-য় একটা fibrocartilage-এর আংটা',d:`Superior oblique-এর tendon এখানে বাঁক নিয়ে পেছনে-বাইরে যায়। ${DT}`,l:['বিন্দু']},
 annulus:{t:'Common tendinous ring (annulus of Zinn)',b:'Optic canal আর superior orbital fissure-এর ভেতরের অংশ ঘিরে',d:`চার rectus এখান থেকে শুরু। এর ভেতর দিয়ে যায়: optic nerve, ophthalmic artery (optic canal দিয়ে), আর fissure দিয়ে III-এর দুই division, nasociliary, VI। বাইরে দিয়ে যায়: lacrimal, frontal, IV আর superior ophthalmic vein। মনে রাখার উপায়: "LFT সবার ওপরে বাইরে"। ${DT}`,l:['বিন্দু']}
};
STR.scn1=STR.scn2=STR.scn0;STR.vv1=STR.vv2=STR.vv3=STR.vv0;STR.cnL=STR.cnU;
STR.cn3l=SN('Oculomotor: levator-এর শাখা','','Superior division থেকে।');STR.cn3m=SN('Oculomotor: medial rectus-এর শাখা','','');STR.cn3o=SN('Oculomotor: inferior oblique-এর শাখা','','Ciliary ganglion-এর motor root এখান থেকে।');
for(const r in REG){const o=REG[r];STR[o.k]={t:o.t,b:o.b,d:o.d,l:[o.w,MS]}}
const TUBE=/^(cn3|cn3s|cn3l|cn3i|cn3m|cn3o|cgM|scn\d|cn4|cn6|fr|lac|nc|aen|itn|ophA|cra|sov|iov|vv\d|sac|nld|cnU|cnL)$/;
for(const k of Object.keys(STR))if(TUBE.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
const SHOW={cn3:'nerve',cn3s:'nerve',cn3i:'nerve',cgM:'nerve',scn0:'nerve',cg:'nerve',cn4:'nerve',cn6:'nerve',fr:'nerve',lac:'nerve',nc:'nerve',
 ophA:'vessel',cra:'vessel',sov:'vessel',iov:'vessel',vv0:'vessel',lg:'lacr',sac:'lacr',nld:'lacr',cnU:'lacr',troch:'mus',annulus:'mus',onM:'parts',chi:'nerve'};
function lmInfo(id){
 let m=id.match(/^m~(.+)$/);if(m){const r=MUS_REG[m[1]],o=REG[r];return {inf:{t:o.t,b:o.b,d:o.d,l:[o.w,MS]},lab:o.t,kind:'lm',type:'mus',quiz:true,quizName:o.t,show:'mus'}}
 m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t.replace(/:.*$/,''),kind:'lm',type:'part',quiz:+m[1]===1,quizName:o.t,show:'parts'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^(ophA|cra)$/.test(base)?'art':/^(sov|iov|vv\d)$/.test(base)?'ven':/^(fr|lac|nc|aen|itn)$/.test(base)?'sens':/^(cgM|scn\d|cg)$/.test(base)?'para':/^(cn|onM|chi)/.test(base)?'nerve':/^(lg|sac|nld|cn[UL])$/.test(base)?'lacr':'part';
  const q=/^(cn3|cn4|cn6|fr|lac|nc|ophA|cra|sov|cg|lg|sac|nld|troch|annulus|onM|chi)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'parts'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={muscle:[null,.95],bones:['#ece4d4',1],onM:['#f2c230',1],chi:['#f2c230',1],pit:['#d4a5c9',1],lg:['#8ecae6',1]};
const VIEWS={ant:[0,.05,1],lat:[-1,.08,.0001],sup:[-.05,1,.12],aobl:[-.6,.3,.75],post:[-.4,.35,-.85],med:[1,.05,.0001]};
const R=k=>k+'R';
const NV='#f2c230',SE='#ffd166',PA='#2ec4b6',AR='#e0443e',VE='#4a78e0',LA='#8ecae6';
const L_NV=[[R('cn3'),NV],[R('cn3s'),NV],[R('cn3i'),NV],[R('cn4'),NV],[R('cn6'),NV],[R('fr'),SE],[R('lac'),SE],[R('nc'),SE],['cg',PA],[R('cgM'),PA],[R('scn0'),PA]];
const L_VS=[[R('ophA'),AR],[R('cra'),AR],[R('sov'),VE],[R('iov'),VE],[R('vv0'),VE]];
const L_LA=[['lg',LA],[R('cnU'),LA],[R('sac'),LA],[R('nld'),LA]];
const B={id:'orbit',startMode:'mus',PARTS,REG,CH:{},STR,MUS_REG,STYLE,views:VIEWS,target:M.target,dist:150,minDist:25,maxDist:700,innerP:false,
 muscleReal:false,baseColor:'#f1ece0',boneRough:.45,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'Eyeball-এর অংশ',regLabel:'Extraocular muscle',
 MK:[['part','Eyeball'],['mus','Muscle'],['nerve','Motor nerve'],['sens','Sensory nerve'],['para','Ciliary ganglion'],['art','Artery'],['ven','Vein'],['lacr','Lacrimal']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। সব কিছু দুই পাশেই আছে; বিন্দু শুধু ডান চোখে।',quizDist:160,
 modes:{
  parts:{paint:'parts',layers:{on:1,bone:1},boneOp:1,view:['aobl',150],card:{t:'Eyeball আর orbit',b:'চোখ orbit-এর সামনের অর্ধেকে',d:`${STR.eye.d} Orbit চার দেয়ালের পিরামিড: ভিত্তি সামনে (orbital margin), apex পেছনে optic canal-এ। দুই orbit-এর ভেতরের দেয়াল প্রায় সমান্তরাল, বাইরের দেয়াল ৯০° কোণে; তাই orbit-এর অক্ষ সামনের দিকে ২৩° বাইরে ঘোরানো।`,l:[SCAN]}},
  mus:{paint:'reg',layers:{muscle:1,on:1},view:['lat',140],card:{t:'Extraocular muscle',b:'চার rectus, দুই oblique, levator',d:`${STR.annulus.d} চার rectus limbus-এর কাছে equator-এর সামনে লাগে; দুই oblique equator-এর পেছনে বাইরের দিকে।`,l:[MS]}},
  act:{paint:'reg',layers:{muscle:1,on:1},view:['sup',150],card:{t:'কোন muscle কী করে',b:'Clinical পরীক্ষা: H-এর আকারে চোখ ঘোরানো',d:`Superior rectus: ওপরে, ভেতরে, intorsion। Inferior rectus: নিচে, ভেতরে, extorsion। Superior oblique: নিচে, বাইরে, intorsion। Inferior oblique: ওপরে, বাইরে, extorsion। Medial rectus: ভেতরে। Lateral rectus: বাইরে। পরীক্ষা: চোখ বাইরে ঘুরিয়ে ওপরে-নিচে তাকালে superior আর inferior rectus একা কাজ করে; চোখ ভেতরে ঘুরিয়ে ওপরে-নিচে তাকালে inferior আর superior oblique। Nerve মনে রাখার উপায়: LR6 SO4, বাকি সব 3।`,l:[MS]}},
  nerve:{boneOp:.35,layers:{nerve:1,sens:1,para:1,on:1,muscle:1},legend:L_NV,view:['sup',160],card:{t:'Orbit-এর nerve',b:'Motor (III, IV, VI), sensory (V1), ciliary ganglion',d:`${STR.cn3.d} ${STR.cn4.d} ${STR.cn6.d} V1 তিন শাখায় ভাগ হয়: lacrimal, frontal, nasociliary। ${STR.cg.d}`,l:[SCH]}},
  vessel:{boneOp:.35,layers:{artery:1,vein:1,on:1},legend:L_VS,view:['sup',150],card:{t:'রক্তনালী',b:'Ophthalmic artery আর vein',d:`${STR.ophA.d} ${STR.cra.d} ${STR.sov.d}`,l:[SCH]}},
  lacr:{boneOp:.6,layers:{lacr:1,bone:1,sens:1},legend:L_LA,view:['aobl',150],card:{t:'Lacrimal apparatus',b:'Gland থেকে নাকে চোখের জলের পথ',d:`${STR.lg.d} পথ: gland, duct, conjunctival sac (চোখের পাতা ফেলায় ভেতরের কোণে নেয়), punctum, canaliculus, lacrimal sac, nasolacrimal duct, inferior meatus।`,l:['Gland আর নালী স্ক্যানে নেই; স্কিম্যাটিক']}},
  quiz:{paint:'reg',boneOp:.4,layers:{muscle:1,on:1,nerve:1,sens:1,para:1,artery:1,vein:1,lacr:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:1.2};
B.lmInfo=lmInfo;window.BONE=B;
}
