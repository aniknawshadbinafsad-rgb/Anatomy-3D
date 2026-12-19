/* Ear: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর ear অধ্যায়ের বিষয়ক্রম অনুযায়ী, নিজের ভাষায়;
   পৃষ্ঠা নম্বর নেই, বইয়ের সাথে মিলিয়ে নিতে হবে। নম্বর pipeline/ear.py-র সাথে মেলে: PARTS = auricle-এর ভাগ। medical term সবসময় English। */
{
const D=window.DATA,M=D.meas;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক: temporal হাড়ের ভেতরে tympanic membrane-এর আসল জায়গা ধরে বইয়ের মাপে বসানো';
const DT='Datta, Head & Neck: ear';
const AUR='Auricle স্ক্যানের; ভাগগুলো আকার দেখে আনুমানিক';
const PARTS={
 1:{c:'#e9a07a',t:'Helix',b:'বাইরের গোটানো কিনারা',d:`Auricle-এর কাঠামো একটা হলুদ elastic cartilage-এর পাত, skin-এ মোড়া; lobule-এ cartilage নেই। Helix-এর ওপরের-পেছনের অংশে কখনো ছোট উঁচু বিন্দু (Darwin's tubercle)। ${DT}`,l:[AUR]},
 2:{c:'#f2c8a8',t:'Antihelix',b:'Helix-এর ভেতরে সমান্তরাল উঁচু ভাঁজ',d:`ওপরে দুই crus-এ ভাগ হয়, মাঝে triangular fossa; helix আর antihelix-এর মাঝে scapha। ${DT}`,l:[AUR]},
 3:{c:'#c97b63',t:'Concha',b:'External acoustic meatus-এর মুখের চারপাশের গভীর খাঁজ',d:`Crus of helix একে ওপরের cymba আর নিচের cavum-এ ভাগ করে। Cymba conchae-র skin vagus-এর auricular শাখা পায়; তাই কানে আঙুল দিলে কাশি আসতে পারে। ${DT}`,l:[AUR]},
 4:{c:'#f4a261',t:'Tragus',b:'Meatus-এর সামনের ছোট ঢাকনা',d:`উল্টো দিকে antitragus, মাঝে intertragic notch। Auriculotemporal nerve এই অংশের sensory। ${DT}`,l:[AUR]},
 5:{c:'#e5989b',t:'Lobule',b:'নিচের নরম অংশ, cartilage নেই',d:`শুধু fibrofatty টিস্যু; কান ফোঁড়ানো হয় এখানে। Great auricular nerve (C2, C3)-এর এলাকা। ${DT}`,l:[AUR]}
};
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const STR={
 aur:{t:'Auricle (pinna)',b:'External ear-এর বাইরের অংশ',d:`Elastic cartilage-এর কাঠামো, skin শক্ত করে লাগানো। Nerve: ওপরে-সামনে auriculotemporal (V3), পেছনে-নিচে great auricular (C2, C3), পেছনের ওপরে lesser occipital (C2), concha-য় vagus-এর auricular শাখা, আর facial nerve-এর কিছু আঁশ। ${DT}`,l:[AUR]},
 bones:{t:'Temporal হাড় আর খুলি',b:'Middle আর inner ear temporal হাড়ের petrous অংশের ভেতরে',d:'',l:[SCAN]},
 eam:SN('External acoustic meatus','প্রায় ২৪ মিমি, S-এর মতো বাঁকা','বাইরের এক-তৃতীয়াংশ cartilage, ভেতরের দুই-তৃতীয়াংশ হাড়। প্রথমে ওপরে-সামনে, পরে পেছনে, শেষে আবার সামনে-নিচে; তাই বড়দের কান দেখতে auricle ওপরে-পেছনে টানতে হয় (শিশুদের নিচে-পেছনে)। Cartilage অংশের skin-এ ceruminous gland আর লোম। সামনের দেয়াল auriculotemporal, পেছনের দেয়াল vagus-এর auricular শাখা।',['নলের পথ স্কিম্যাটিক; শেষ বিন্দু temporal হাড়ের ভেতরের আসল নল থেকে']),
 tm:SN('Tympanic membrane','প্রায় ১০ মিমি ব্যাসের পাতলা, মুক্তার মতো ধূসর পর্দা','তেরছা বসানো: বাইরে, নিচে আর সামনে মুখ করে, meatus-এর মেঝের সাথে প্রায় ৫৫° কোণে। মাঝখানে umbo (malleus-এর handle-এর শেষ)। ওপরের ছোট ঢিলা অংশ pars flaccida, বাকিটা টানটান pars tensa। Otoscope-এ সামনে-নিচে আলোর ঝলক (cone of light)। তিন স্তর: বাইরে skin, মাঝে fibrous, ভেতরে mucosa। বাইরের পৃষ্ঠের nerve auriculotemporal আর vagus, ভেতরের glossopharyngeal।'),
 cav:SN('Tympanic cavity (middle ear)','দুই পাশ থেকে চাপা একটা বাক্স, ছয় দেয়াল','ছাদ: tegmen tympani (ওপরে middle cranial fossa)। মেঝে: jugular bulb। সামনের দেয়াল: internal carotid, auditory tube-এর মুখ। পেছনের দেয়াল: aditus to mastoid antrum, pyramid, facial nerve-এর নামার অংশ। বাইরের দেয়াল: tympanic membrane। ভেতরের দেয়াল: promontory (cochlea-র প্রথম পাক), oval window (stapes), round window, ওপরে facial canal আর lateral semicircular canal-এর উঁচু অংশ। Membrane-এর ওপরের অংশ epitympanic recess।',['গহ্বর স্বচ্ছ করে দেখানো; আকার স্কিম্যাটিক']),
 antr:SN('Mastoid antrum','পেছনে, aditus দিয়ে epitympanic recess-এর সাথে যুক্ত','Mastoid air cell-গুলো এর সাথে খোলে। Surface marking: suprameatal (MacEwen\'s) triangle, কানের ঠিক পেছনে-ওপরে। Middle ear-এর infection এই পথে mastoid-এ যায় (mastoiditis)।'),
 at:SN('Auditory (Eustachian) tube','প্রায় ৩৬ মিমি, middle ear থেকে nasopharynx','পেছনের এক-তৃতীয়াংশ হাড়, সামনের দুই-তৃতীয়াংশ cartilage। গেলা বা হাই তোলার সময় tensor আর levator veli palatini একে খোলে, দুই পাশের বাতাসের চাপ সমান রাখে। শিশুদের নল ছোট, চওড়া আর সমতল; তাই গলার infection সহজে middle ear-এ আসে (otitis media)।'),
 mal:SN('Malleus','সবচেয়ে বাইরের, সবচেয়ে বড় ossicle','Handle membrane-এর ভেতরে লাগানো (শেষে umbo), মাথা epitympanic recess-এ। Tensor tympani (V3) এর handle-এর গোড়ায় লাগে, membrane টানটান করে।',['আকার স্কিম্যাটিক']),
 inc:SN('Incus','মাঝের ossicle','Body malleus-এর মাথার সাথে saddle joint করে; long process নেমে lenticular process দিয়ে stapes-এর মাথায়; short process পেছনে।',['আকার স্কিম্যাটিক']),
 sta:SN('Stapes','সবচেয়ে ছোট হাড়, রেকাবের মতো','Footplate oval window-এ annular ligament দিয়ে আটকানো। Stapedius (facial nerve) এর ঘাড়ে লাগে, জোরে শব্দে কম্পন কমায়; facial palsy-তে শব্দ বেশি জোরে লাগে (hyperacusis)। Otosclerosis-এ footplate আটকে যায়: conductive deafness।',['আকার স্কিম্যাটিক']),
 ves:SN('Vestibule','Bony labyrinth-এর মাঝের অংশ, oval window-এর ভেতরে','ভেতরে membranous labyrinth-এর utricle আর saccule (মাথার অবস্থান আর সরল গতি)।',['আকার স্কিম্যাটিক']),
 lsc:SN('Lateral semicircular canal','অনুভূমিক তলে, সবচেয়ে ছোট','মাথা সোজা থাকলে ৩০° সামনে তোলা। Middle ear-এর ভেতরের দেয়ালে উঁচু হয়ে থাকে, facial canal-এর ওপরে।',['আকার স্কিম্যাটিক']),
 asc:SN('Anterior (superior) semicircular canal','খাড়া, petrous হাড়ের অক্ষের লম্ব তলে','ওপরে arcuate eminence তৈরি করে।',['আকার স্কিম্যাটিক']),
 psc:SN('Posterior semicircular canal','খাড়া, petrous অক্ষের সমান্তরাল তলে','অন্য দিকের anterior canal-এর সাথে একই তলে। তিন canal ঘোরানো গতি (angular acceleration) বোঝে; প্রতিটার এক প্রান্তে ampulla।',['আকার স্কিম্যাটিক']),
 coc:SN('Cochlea','শামুকের খোলের মতো, আড়াই থেকে পৌনে তিন পাক','মাঝের হাড়ের অক্ষ modiolus, ভিত্তি internal acoustic meatus-এর দিকে, চূড়া সামনে-বাইরে। প্রথম পাক middle ear-এর ভেতরের দেয়ালে promontory। ভেতরে scala vestibuli, scala tympani আর মাঝে cochlear duct (organ of Corti, শব্দ)।',['আকার স্কিম্যাটিক']),
 iam:SN('Internal acoustic meatus','Petrous হাড়ের পেছনের পৃষ্ঠে, প্রায় ১ সেমি','এর ভেতর দিয়ে facial nerve, nervus intermedius, vestibulocochlear nerve আর labyrinthine artery যায়। তলায় একটা আড়াআড়ি খাঁজ: ওপরে-সামনে facial, নিচে-সামনে cochlear, পেছনে vestibular।'),
 cn7:SN('Facial nerve (VII) temporal হাড়ের ভেতরে','IAM থেকে stylomastoid foramen পর্যন্ত, তিন অংশ','Labyrinthine অংশ: সামনে-বাইরে গিয়ে geniculate ganglion-এ প্রথম বাঁক। Tympanic অংশ: middle ear-এর ভেতরের দেয়াল ধরে পেছনে, oval window-এর ওপরে। Mastoid অংশ: পেছনের দেয়ালে খাড়া নেমে stylomastoid foramen। শাখা: greater petrosal (geniculate থেকে), nerve to stapedius, chorda tympani। কোন জায়গায় ক্ষত তা বোঝা যায় কোন কাজ চলে গেছে দেখে (চোখের জল, শব্দ, স্বাদ)।'),
 gg:{t:'Geniculate ganglion',b:'Facial nerve-এর প্রথম বাঁকে',d:`Sensory ganglion (স্বাদের আঁশের cell body)। এখান থেকে greater petrosal nerve বের হয়। Herpes zoster এখানে হলে Ramsay Hunt syndrome: কানে ফোস্কা আর facial palsy। ${DT}`,l:['বিন্দু']},
 gpn:SN('Greater petrosal nerve','Geniculate ganglion থেকে সামনে-ভেতরে','Lacrimal gland আর নাক-তালুর gland-এর secretomotor (pterygopalatine ganglion হয়ে)।'),
 nsp:SN('Nerve to stapedius','Facial nerve-এর mastoid অংশ থেকে','Pyramid-এর ভেতরের stapedius muscle-এ।'),
 chorda:SN('Chorda tympani','Stylomastoid foramen-এর একটু ওপরে facial nerve থেকে','পেছনের দেয়াল দিয়ে middle ear-এ ঢুকে tympanic membrane-এর ভেতরের পৃষ্ঠ ধরে malleus-এর handle আর incus-এর long process-এর মাঝ দিয়ে সামনে যায়, petrotympanic fissure দিয়ে বেরিয়ে lingual nerve-এ মেশে। জিহ্বার সামনের দুই-তৃতীয়াংশের স্বাদ আর submandibular ও sublingual gland-এর secretomotor।'),
 cn8:SN('Vestibulocochlear nerve (VIII)','Facial nerve-এর সাথে IAM-এ','দুই ভাগ: cochlear (শুনা) আর vestibular (ভারসাম্য)। Acoustic neuroma এখানে হয়: এক কানে কম শোনা, মাথা ঘোরা, পরে VII আর V আক্রান্ত।'),
 cochN:SN('Cochlear nerve','Modiolus-এ spiral ganglion থেকে',''),
 vesN:SN('Vestibular nerve','Utricle, saccule আর ampulla থেকে; vestibular ganglion IAM-এ',''),
 ica:SN('Internal carotid artery','Middle ear-এর সামনের দেয়ালের পেছনে, carotid canal-এ','পাতলা হাড়ের পাত দিয়ে আলাদা।'),
 sigm:SN('Sigmoid sinus আর jugular bulb','Mastoid antrum-এর পেছনে, middle ear-এর মেঝের নিচে','Mastoid-এর infection sinus-এ গিয়ে thrombosis করতে পারে।')
};
STR.tm.l=[SCH];
const TUBE=/^(cn7|gpn|nsp|chorda|cn8|cochN|vesN|ica|sigm)$/;
for(const k of Object.keys(STR))if(TUBE.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
const SHOW={eam:'ext',tm:'ext',cav:'mid',antr:'mid',at:'mid',mal:'mid',inc:'mid',sta:'mid',chorda:'mid',ica:'mid',sigm:'mid',ves:'inner',lsc:'inner',asc:'inner',psc:'inner',coc:'inner',iam:'inner',cn8:'inner',cochN:'inner',vesN:'inner',cn7:'fac',gg:'fac',gpn:'fac',nsp:'fac'};
function lmInfo(id){
 let m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t,kind:'lm',type:'part',quiz:true,quizName:o.t,show:'ext'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^(mal|inc|sta)$/.test(base)?'oss':/^(ves|lsc|asc|psc|coc|iam)$/.test(base)?'inner':/^(cn7|gg|gpn|nsp|chorda|cn8|cochN|vesN)$/.test(base)?'nerve':/^(ica|sigm)$/.test(base)?'vessel':'part';
  const q=/^(eam|tm|antr|at|mal|inc|sta|ves|lsc|asc|psc|coc|iam|cn7|gg|chorda|gpn|cn8)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'ext'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={bones:['#ece4d4',1],eam:['#e8b89a',.55],tm:['#d8d4c8',.85],cav:['#a8dadc',.28],antr:['#a8dadc',.35],at:['#a8dadc',.6],mal:['#f6f1e4',1],inc:['#efe6d2',1],sta:['#e8dcc0',1],
 ves:['#b5a8e0',1],lsc:['#9d8fd8',1],asc:['#8f7fd0',1],psc:['#8270c8',1],coc:['#c8a2e0',1],iam:['#d8d2c0',.5]};
const VIEWS={lat:[-1,.08,.0001],ant:[0,.06,1],sup:[-.05,1,.1],aobl:[-.6,.35,.7],post:[-.4,.3,-.85],med:[1,.1,.0001]};
const R=k=>k+'R';
const NV='#f2c230',PA='#2ec4b6',AR='#e0443e',VE='#4a78e0';
const L_MID=[['mal','#f6f1e4'],['inc','#efe6d2'],['sta','#e8dcc0'],['tm','#d8d4c8'],['at','#a8dadc'],['antr','#a8dadc'],[R('chorda'),PA],[R('ica'),AR],[R('sigm'),VE]];
const L_IN=[['coc','#c8a2e0'],['ves','#b5a8e0'],['lsc','#9d8fd8'],['asc','#8f7fd0'],['psc','#8270c8'],['iam','#d8d2c0'],[R('cn8'),NV],[R('cochN'),NV],[R('vesN'),NV]];
const L_FA=[[R('cn7'),NV],['gg',NV],[R('gpn'),PA],[R('nsp'),NV],[R('chorda'),PA],['sta','#e8dcc0'],['lsc','#9d8fd8']];
const B={id:'ear',startMode:'ext',PARTS,REG:{},CH:{},STR,MUS_REG:{},STYLE,views:VIEWS,target:[0,0,0],dist:150,minDist:12,maxDist:700,innerP:false,
 muscleReal:false,baseColor:'#e8b89a',boneRough:.6,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'Auricle-এর ভাগ',regLabel:'',
 MK:[['part','Auricle ও external ear'],['oss','Ossicle'],['inner','Inner ear'],['nerve','Nerve'],['vessel','রক্তনালী']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। ভেতরের অংশ খুব ছোট: zoom করে দেখো। বিন্দু শুধু ডান কানে।',quizDist:60,
 modes:{
  ext:{paint:'parts',layers:{outer:1},view:['lat',150],card:{t:'External ear',b:'Auricle আর external acoustic meatus',d:`${STR.aur.d} ${STR.eam.d}`,l:[AUR]}},
  parts:{paint:'parts',boneOp:.25,layers:{outer:1,middle:1,oss:1,inner:1,bone:1},view:['aobl',110],card:{t:'কানের তিন ভাগ',b:'External, middle, inner',d:`External ear শব্দ ধরে tympanic membrane-এ আনে; middle ear তিন ossicle দিয়ে কম্পন oval window-এ পৌঁছায় (চাপ প্রায় ২০ গুণ বাড়ে); inner ear-এ cochlea শব্দ আর vestibule ও semicircular canal ভারসাম্য বোঝে। Middle আর inner ear temporal হাড়ের petrous অংশের ভেতরে।`,l:[SCH]}},
  mid:{boneOp:.12,layers:{middle:1,oss:1,outer:1,nerve:1,vessel:1},legend:L_MID,view:['aobl',45],card:{t:'Middle ear',b:'ছয় দেয়াল, তিন ossicle',d:`${STR.cav.d} ${STR.chorda.d}`,l:[SCH]}},
  inner:{boneOp:.12,layers:{inner:1,oss:1,nerve:1},legend:L_IN,view:['sup',45],card:{t:'Inner ear',b:'Bony labyrinth: vestibule, তিন semicircular canal, cochlea',d:`Petrous হাড়ের ভেতরে bony labyrinth, তার ভেতরে perilymph-এ ভাসা membranous labyrinth (endolymph)। ${STR.coc.d} ${STR.psc.d}`,l:[SCH]}},
  fac:{boneOp:.12,layers:{nerve:1,inner:1,oss:1,middle:0},legend:L_FA,view:['aobl',55],card:{t:'Temporal হাড়ের ভেতরে facial nerve',b:'IAM থেকে stylomastoid foramen',d:STR.cn7.d,l:[SCH]}},
  quiz:{paint:'parts',boneOp:.12,layers:{outer:1,middle:1,oss:1,inner:1,nerve:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:.6};
B.lmInfo=lmInfo;window.BONE=B;
}
