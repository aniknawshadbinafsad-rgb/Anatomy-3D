/* Hyoid-এর লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর বিষয়ক্রম অনুযায়ী;
   পৃষ্ঠা নম্বর মেলানো বাকি (এই খণ্ডের PDF কাজের সময় ছিল না)। PARTS: ১ body, ২ greater horn, ৩ lesser horn (pipeline/jaw.py)। */
{
const SCAN='স্ক্যান থেকে মাপা',EST='body আর horn-এর সীমা জ্যামিতি দিয়ে আনুমানিক',ZN='muscle-এর মেশ যেখানে হাড়ের ২ মিমির মধ্যে, বইয়ে বলা কিনারার ভেতরে (infrahyoid নিচের অর্ধেকে, suprahyoid উপরের অর্ধেকে)';
const PARTS={
 1:{c:'#e9c46a',t:'Body',b:'body of hyoid',d:'সামনের চতুর্ভুজ অংশ। সামনের পৃষ্ঠ উত্তল, সামনে-উপরে মুখ করা, মাঝে আড়াআড়ি রেখা; পেছনের পৃষ্ঠ অবতল, মসৃণ, epiglottis-এর দিকে; thyrohyoid membrane-এর সাথে মাঝে bursa। উপরের কিনারায় thyrohyoid membrane, নিচের কিনারায় infrahyoid muscle।',l:[EST]},
 3:{c:'#c77dce',t:'Lesser horn',b:'lesser cornu',d:'Body আর greater horn-এর সংযোগে উপরে-পেছনে ওঠা ছোট শঙ্কু। ডগায় stylohyoid ligament (styloid process থেকে); গোড়ায় middle constrictor আর chondroglossus। প্রায়ই body-র সাথে fibrous বা synovial জোড়া, সারাজীবন আলাদা থাকতে পারে।',l:[EST]},
 2:{c:'#8ecae6',t:'Greater horn',b:'greater cornu',d:'Body-র দুই পাশ থেকে পেছনে-উপরে যাওয়া চ্যাপ্টা সরু ডাল, শেষে ছোট tubercle। উপরের পৃষ্ঠে hyoglossus আর middle constrictor, বাইরের কিনারায় thyrohyoid, ভেতরে thyrohyoid membrane। ঘাড়ে আঙুল দিয়ে দুই পাশে অনুভব করা যায়।',l:[EST]}
};
const REG={
 1:{c:'#43aa8b',k:'genio',t:'Geniohyoid',b:'geniohyoid',w:'Body-র সামনের পৃষ্ঠের উপরের অংশ',d:'Hyoid সামনে-উপরে টানে; hyoid স্থির থাকলে mandible নামায়। Nerve: C1 (hypoglossal nerve-এর সাথে)।'},
 2:{c:'#2a9d8f',k:'mylo',t:'Mylohyoid',b:'mylohyoid',w:'Body-র সামনের পৃষ্ঠ, geniohyoid-এর নিচে',d:'মুখের মেঝে; hyoid আর মেঝে তোলে। Nerve: nerve to mylohyoid।'},
 3:{c:'#f4a261',k:'stylohy',t:'Stylohyoid',b:'stylohyoid',w:'Body আর greater horn-এর সংযোগ; tendon দুই ভাগ হয়ে digastric-এর tendon-কে ঘিরে ধরে',d:'Hyoid উপরে-পেছনে টানে। Nerve: facial nerve।'},
 4:{c:'#f9c74f',k:'digant',t:'Digastric (anterior belly)',b:'digastric',w:'দুই belly-র মাঝের tendon fibrous loop দিয়ে body আর greater horn-এর সংযোগে বাঁধা',d:'Mandible নামায়, hyoid তোলে। Anterior belly: nerve to mylohyoid।'},
 5:{c:'#e9c46a',k:'digpost',t:'Digastric (posterior belly)',b:'digastric',w:'একই fibrous loop, সংযোগের কাছে',d:'Posterior belly: facial nerve।'},
 6:{c:'#d1495b',k:'sternohy',t:'Sternohyoid',b:'sternohyoid',w:'Body-র নিচের কিনারা, মধ্যরেখার পাশে',d:'গেলার পরে hyoid নামায়। Nerve: ansa cervicalis।'},
 7:{c:'#b5838d',k:'omohy',t:'Omohyoid (superior belly)',b:'omohyoid',w:'Body-র নিচের কিনারা, sternohyoid-এর বাইরে',d:'Hyoid নামায়। Nerve: ansa cervicalis।'},
 9:{c:'#7b2cbf',k:'thyrohy',t:'Thyrohyoid',b:'thyrohyoid',w:'Greater horn-এর নিচের কিনারা আর body-র নিচের কিনারার বাইরের অংশ',d:'Hyoid নামায়; hyoid স্থির থাকলে larynx তোলে। Nerve: C1 (hypoglossal nerve-এর সাথে)।'}
};
const MUS_REG={genio:1,mylo:2,stylohy:3,digant:4,digpost:5,sternohy:6,omohy:7,thyrohy:9};
const STR={
 mandible:{t:'Mandible',b:'নিচের চোয়াল',d:'Hyoid mandible-এর নিচে, mylohyoid, geniohyoid আর digastric দিয়ে যুক্ত। বিস্তারিত mandible পেজে।',l:[SCAN]},
 thyroid:{t:'Thyroid cartilage',b:'larynx',d:'Hyoid-এর নিচে; দুইয়ের মাঝে thyrohyoid membrane (superior laryngeal vessels আর internal laryngeal nerve ফুঁড়ে যায়) আর thyrohyoid muscle।',l:[SCAN]}
};
for(const r of Object.values(REG))if(r.k)STR[r.k]={t:r.t,b:r.b,d:r.w+'। '+r.d,l:['Muscle '+SCAN+'; hyoid-এর কাছের অংশ']};
const L=(t,b,d,type)=>({t,b,d,type,show:['lm']});
const LMS={
 bodyAnt:L('Body-র সামনের পৃষ্ঠ','anterior surface','উত্তল, মাঝে আড়াআড়ি রেখা; উপরে geniohyoid, নিচে mylohyoid।','surf'),
 bodyUp:L('Body-র উপরের কিনারা','upper border','Genioglossus-এর নিচের তন্তু; পেছনে thyrohyoid membrane লাগে।','part'),
 bodyLow:L('Body-র নিচের কিনারা','lower border','Sternohyoid (ভেতরে), omohyoid (বাইরে), thyrohyoid।','part'),
 lesserHorn:L('Lesser horn-এর ডগা','lesser cornu','ছোট শঙ্কু, body আর greater horn-এর সংযোগে; ডগায় stylohyoid ligament। এর ঠিক নিচে-সামনে stylohyoid আর digastric-এর fibrous loop।','elev'),
 greaterHorn:L('Greater horn','greater cornu','উপরে hyoglossus আর middle constrictor, বাইরে thyrohyoid।','part'),
 ghTip:L('Greater horn-এর ডগা','tubercle','পেছনের প্রান্তের ছোট tubercle; thyrohyoid membrane-এর পাশের মোটা অংশ (lateral thyrohyoid ligament) লাগে।','elev')
};
const VIEWS={ant:[0,0,1],post:[0,0,-1],lat:[-1,0,.0001],med:[1,0,.0001],sup:[0,1,.05],inf:[0,-1,.05]};
const B={
 id:'hyoid',startMode:'parts',PARTS,REG,MUS_REG,STR,views:VIEWS,target:[0,0,0],dist:120,minDist:25,maxDist:500,innerP:false,
 MK:[['part','অংশ বা কিনারা'],['surf','পৃষ্ঠ'],['elev','উঁচু অংশ'],['joint','সংযোগ']],
 mkNote:'মার্কে ট্যাপ করলে নাম আর বিবরণ। ডান পাশের মার্ক দেখায়।',
 modes:{
  parts:{paint:'parts',layers:{},view:[[-.5,.6,1],120],card:{t:'Hyoid',b:'U আকার, C3-এর সমান উচ্চতায়',d:'Body, দুই greater horn আর দুই lesser horn। কোনো হাড়ের সাথে জোড়া নেই; muscle আর ligament দিয়ে ঝুলে থাকে। জিভের গোড়া ধরে রাখে, larynx এর সাথে ঝোলে। অংশে ট্যাপ করুন।',l:[SCAN,EST]}},
  lm:{paint:'parts',layers:{},view:[[-.5,.6,1],120],card:{t:'Landmark',b:'Body আর horn',d:'মার্কে ট্যাপ করুন। উপর থেকে দেখলে U আকার সবচেয়ে ভালো বোঝা যায়।'}},
  att:{paint:'reg',layers:{muscle:1},view:[[0,-.3,1],180],card:{t:'কোন muscle কোথায় লাগে',b:'Suprahyoid · infrahyoid',d:'উপরের দল (suprahyoid): mylohyoid, geniohyoid, stylohyoid, digastric। নিচের দল (infrahyoid): sternohyoid, omohyoid, thyrohyoid।',l:[ZN]}},
  rel:{paint:'parts',layers:{vert:1,cart:1},view:[[-1,.2,.6],260],card:{t:'আশেপাশে',b:'Mandible আর thyroid cartilage',d:'Hyoid mandible-এর নিচে আর thyroid cartilage-এর উপরে, C3-এর সামনে। Thyroid cartilage-এর সাথে thyrohyoid membrane।'}},
  quiz:{layers:{}}
 },
 muscleView:r=>[[3,4,5].includes(r)?[-1,.2,.3]:[0,-.3,1],180],
 partLabel:'অংশ',regLabel:'Muscle'
};
B.lmInfo=id=>{const o=LMS[id];return {inf:o,lab:o.t,kind:'lm',type:o.type,quiz:true,quizName:o.t,show:o.show}};
/*NV*/(()=>{const NV={"STR":{"cca":{"t":"Common carotid artery","b":"ঘাড়ে carotid sheath-এ","d":"ডানটা brachiocephalic trunk থেকে, বামটা arch of aorta থেকে। Carotid sheath-এ ভেতরে CCA, বাইরে IJV, মাঝে পেছনে vagus। Thyroid cartilage-এর উপরের কিনারায় (C3-C4) ICA আর ECA-তে ভাগ।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"ica":{"t":"Internal carotid artery","b":"Carotid canal → cavernous sinus → circle of Willis","d":"ঘাড়ে কোনো শাখা দেয় না। Petrous temporal-এর carotid canal দিয়ে খুলিতে ঢোকে, foramen lacerum-এর উপর দিয়ে উঠে cavernous sinus-এর ভেতরে S-আকারে (carotid siphon) এগোয়, anterior clinoid-এর ভেতর পাশে dura ফুঁড়ে ophthalmic শাখা দেয়, তারপর ACA আর MCA-তে ভাগ।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"eca":{"t":"External carotid artery","b":"ঘাড় আর মুখের মূল artery","d":"CCA থেকে; parotid gland-এর ভেতরে mandible-এর neck-এর পেছনে শেষ, superficial temporal আর maxillary-তে ভাগ। শাখা: superior thyroid, lingual, facial, occipital, posterior auricular, ascending pharyngeal।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"facA":{"t":"Facial artery","b":"Masseter-এর সামনে mandible-এর নিচের কিনারা পেঁচিয়ে","d":"ECA থেকে; submandibular gland-এর ভেতর দিয়ে, masseter-এর সামনের কিনারায় mandible-এর নিচের কিনারায় নাড়ি; ঠোঁটের কোণ দিয়ে উঠে নাকের পাশে angular artery।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"lingA":{"t":"Lingual artery","b":"Hyoid-এর greater horn-এর উপরে","d":"ECA থেকে; greater horn-এর উপরে লুপ, hyoglossus-এর ভেতর দিয়ে জিভে।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"stA":{"t":"Superior thyroid artery","b":"ECA-র প্রথম শাখা","d":"নিচে নেমে thyroid gland-এর উপরের মেরুতে; সাথে external laryngeal nerve।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"ijv":{"t":"Internal jugular vein","b":"Jugular foramen থেকে ঘাড়ে","d":"Sigmoid sinus-এর ধারাবাহিকতা; carotid sheath-এ CCA-র বাইরে; clavicle-এর পেছনে subclavian-এর সাথে মিলে brachiocephalic vein।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"facV":{"t":"Facial vein","b":"Angular vein → IJV","d":"নাকের পাশে angular vein থেকে নেমে facial artery-র পেছনে; retromandibular-এর শাখার সাথে মিলে IJV-তে।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"cn10":{"t":"Vagus nerve (CN X)","b":"Jugular foramen → carotid sheath","d":"Jugular foramen দিয়ে বের হয়ে carotid sheath-এ ICA/CCA আর IJV-এর মাঝে পেছনে নামে; pharynx, larynx, heart, lungs আর gut।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"sln":{"t":"Superior laryngeal nerve","b":"Vagus-এর শাখা, larynx-এ","d":"Internal শাখা thyrohyoid membrane ভেদ করে larynx-এর ভেতরের অনুভূতি; external শাখা cricothyroid-এ।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"cn12":{"t":"Hypoglossal nerve (CN XII)","b":"Hypoglossal canal → hyoid-এর উপর দিয়ে জিভে","d":"Occipital condyle-এর উপরে hypoglossal canal দিয়ে বের হয়ে ICA আর IJV-এর মাঝ দিয়ে নামে, ECA-কে পার হয়ে hyoid-এর greater horn-এর উপর দিয়ে জিভের muscle-এ। আঘাতে জিভ বের করলে আক্রান্ত দিকে বাঁকে।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]}},"mode":{"paint":"parts","layers":{"nerve":1,"artery":1,"vein":1},"boneOp":0.5,"card":{"t":"Hyoid-এর কাছে","b":"Lingual artery, hypoglossal nerve, carotid","d":"Greater horn-এর ঠিক উপরে lingual artery-র লুপ আর hypoglossal nerve; পাশে ECA আর ICA-র ভাগ, facial artery-র শুরু; নিচে superior laryngeal nerve thyrohyoid membrane-এ।","l":["স্কিম্যাটিক: মাপা ছিদ্র আর খাঁজের ভেতর দিয়ে, বইয়ের বর্ণনা অনুযায়ী বসানো"]},"legend":[["cca","#e0443e"],["ica","#e0443e"],["eca","#e0443e"],["facA","#e0443e"],["lingA","#e0443e"],["stA","#e0443e"],["ijv","#4a78e0"],["facV","#4a78e0"],["cn10","#f2c230"],["sln","#f2c230"],["cn12","#f2c230"]]}};B.STR=Object.assign(B.STR||{},NV.STR);NV.mode.view=[[-1,.2,.5],(B.dist||300)*(B.id==="skull"?1:1.15)];B.modes.nv=NV.mode;})();/*NV-END*/
window.BONE=B;
}
