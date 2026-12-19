/* Larynx: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর larynx অধ্যায়ের বিষয়ক্রম অনুযায়ী, নিজের ভাষায়;
   পৃষ্ঠা নম্বর নেই, বইয়ের সাথে মিলিয়ে নিতে হবে। নম্বর pipeline/larynx.py-র সাথে মেলে: PARTS = cartilage, REG = intrinsic muscle। medical term সবসময় English। */
{
const D=window.DATA;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক, আসল thyroid cartilage আর trachea-র জায়গা ধরে বইয়ের মাপে বসানো';
const SYN='স্ক্যানে নেই: আসল thyroid cartilage আর trachea-র জায়গা ধরে বানানো, আকার আনুমানিক';
const DT='Datta, Head & Neck: larynx';
const PARTS={
 1:{c:'#e8eef0',t:'Thyroid cartilage',b:'সবচেয়ে বড়, hyaline; দুই lamina সামনে মিলে laryngeal prominence',d:`দুই lamina সামনে মিলে কোণ বানায়: পুরুষে প্রায় ৯০° (Adam's apple উঁচু), মহিলায় প্রায় ১২০°। ওপরে thyroid notch। বাইরের পৃষ্ঠে oblique line (sternothyroid, thyrohyoid, inferior constrictor লাগে)। পেছনের কিনারা থেকে superior আর inferior horn; inferior horn cricoid-এর সাথে cricothyroid joint। কোণের ভেতরে vocal আর vestibular ligament, epiglottis-এর ডাঁটা লাগে। ${DT}`,l:[SCAN]},
 2:{c:'#8ecae6',t:'Cricoid cartilage',b:'একমাত্র পুরো আংটি, C6-এর সমান উঁচুতে; সাইনেট আংটির মতো',d:`সামনে সরু arch, পেছনে চওড়া lamina। Lamina-র ওপরের কিনারায় দুই arytenoid বসে (cricoarytenoid joint)। Larynx-এর ভিত্তি; শিশুদের শ্বাসনালীর সবচেয়ে সরু জায়গা। Cricoid pressure (Sellick's manoeuvre): চাপ দিলে পেছনের oesophagus বন্ধ হয়। ${DT}`,l:[SYN]},
 3:{c:'#ffb703',t:'Arytenoid cartilage',b:'জোড়া, ত্রিকোণ pyramid, cricoid lamina-র ওপরে',d:`সামনে vocal process (vocal ligament লাগে), বাইরে muscular process (posterior আর lateral cricoarytenoid লাগে), ওপরে apex (corniculate cartilage)। Cricoarytenoid joint-এ ঘোরে আর পিছলায়, তাতে vocal fold খোলে-বন্ধ হয়। ${DT}`,l:[SYN]},
 4:{c:'#a7c957',t:'Epiglottis',b:'পাতার মতো elastic cartilage, জিহ্বার গোড়ার পেছনে',d:`নিচের সরু ডাঁটা (petiole) thyroid angle-এর ভেতরে thyroepiglottic ligament দিয়ে লাগানো; ওপরের চওড়া অংশ hyoid-এর ওপরে ওঠে। সামনের পৃষ্ঠ আর জিহ্বার মাঝে vallecula। গেলার সময় larynx ওপরে ওঠে আর epiglottis পেছনে হেলে inlet ঢাকে। শিশুদের epiglottis U-এর মতো বাঁকা আর উঁচুতে। ${DT}`,l:[SYN]}
};
const REG={
 1:{c:'#c1121f',k:'pca',t:'Posterior cricoarytenoid',b:'একমাত্র abductor: vocal fold খোলে',w:'Cricoid lamina-র পেছনের পৃষ্ঠ থেকে arytenoid-এর muscular process',d:`Muscular process পেছনে টেনে vocal process বাইরে ঘোরায়: rima glottidis চওড়া হয়। দুই পাশে অবশ হলে glottis খোলে না, শ্বাসকষ্টে জীবন ঝুঁকিতে; "safety muscle of the larynx"। Nerve: recurrent laryngeal। ${DT}`},
 2:{c:'#e85d04',k:'lca',t:'Lateral cricoarytenoid',b:'Adductor: vocal fold বন্ধ করে',w:'Cricoid arch-এর ওপরের কিনারা থেকে muscular process',d:`Muscular process সামনে টেনে vocal process ভেতরে ঘোরায়। Nerve: recurrent laryngeal। ${DT}`},
 3:{c:'#9d0208',k:'ta',t:'Thyroarytenoid (vocalis সহ)',b:'Vocal fold ঢিলা করে, ছোট করে',w:'Thyroid angle-এর ভেতর থেকে arytenoid-এর সামনে-বাইরের পৃষ্ঠ',d:`ভেতরের অংশ vocalis, vocal ligament-এর পাশে; সূক্ষ্ম টান নিয়ন্ত্রণ করে। Nerve: recurrent laryngeal। ${DT}`},
 4:{c:'#d62828',k:'ctm',t:'Cricothyroid',b:'বাইরের muscle: vocal fold টানটান করে',w:'Cricoid arch-এর বাইরে থেকে thyroid cartilage-এর নিচের কিনারা আর inferior horn',d:`Thyroid cartilage সামনে-নিচে হেলায়, vocal fold লম্বা আর টানটান হয়: উঁচু সুর। একমাত্র intrinsic muscle যার nerve external laryngeal। ${DT}`},
 5:{c:'#f48c06',k:'tra',t:'Transverse arytenoid',b:'Adductor: দুই arytenoid কাছে আনে',w:'এক arytenoid-এর পেছন থেকে অন্যটার পেছনে',d:`একমাত্র জোড়াহীন intrinsic muscle। Nerve: recurrent laryngeal (দুই পাশের)। ${DT}`},
 6:{c:'#faa307',k:'oa',t:'Oblique arytenoid',b:'Inlet বন্ধ করতে সাহায্য করে',w:'এক arytenoid-এর muscular process থেকে উল্টো দিকের apex, X-এর মতো',d:`কিছু আঁশ aryepiglottic fold-এ চলে যায় (aryepiglotticus)। Nerve: recurrent laryngeal। ${DT}`}
};
const MUS_REG={};for(const k in REG)MUS_REG[REG[k].k]=+k;
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const STR={
 lar:{t:'Larynx',b:'C3 থেকে C6, শ্বাসনালীর মুখ আর কণ্ঠস্বরের অঙ্গ',d:`কাঠামো: তিনটা একক (thyroid, cricoid, epiglottis) আর তিন জোড়া (arytenoid, corniculate, cuneiform) cartilage। কাজ: শ্বাসনালী রক্ষা (গেলার সময় বন্ধ), শ্বাসের পথ, কণ্ঠস্বর, কাশির আগে চাপ ধরে রাখা। মহিলা আর শিশুদের larynx ছোট আর উঁচুতে। ${DT}`,l:[SCAN,SYN]},
 bones:{t:'Hyoid আর cervical vertebra',b:'',d:'',l:[SCAN]},trach:{t:'Trachea',b:'',d:'',l:[SCAN]},
 vfold:SN('Vocal fold (true vocal cord)','Thyroid angle থেকে arytenoid-এর vocal process','ভেতরে vocal ligament (cricothyroid membrane-এর ওপরের মুক্ত কিনারা) আর vocalis। Mucosa stratified squamous, শক্ত লাগানো, রক্তনালী কম, তাই মুক্তার মতো সাদা দেখায়। দুই fold-এর মাঝের ফাঁক rima glottidis; এটাই larynx-এর সবচেয়ে সরু জায়গা (বড়দের)। Lymph vessel নেই, তাই এখানের cancer দেরিতে ছড়ায়।'),
 vsfold:SN('Vestibular fold (false vocal cord)','Vocal fold-এর ওপরে, একটু বাইরে','ভেতরে vestibular ligament (quadrangular membrane-এর নিচের কিনারা)। কণ্ঠস্বরে ভূমিকা কম, গেলার সময় বন্ধ হয়।'),
 vent:{t:'Laryngeal ventricle (sinus)',b:'Vestibular আর vocal fold-এর মাঝের খাঁজ',d:`সামনে-ওপরে একটা থলি (saccule), তাতে mucous gland: vocal fold ভেজা রাখে। ${DT}`,l:['বিন্দু']},
 rima:{t:'Rima glottidis',b:'দুই vocal fold আর arytenoid-এর মাঝের ফাঁক',d:`সামনের তিন-পঞ্চমাংশ intermembranous, পেছনের দুই-পঞ্চমাংশ intercartilaginous। শান্ত শ্বাসে ত্রিকোণ, গভীর শ্বাসে হীরার মতো, কথার সময় সরু ফাটল। ${DT}`,l:['বিন্দু']},
 aef:SN('Aryepiglottic fold','Epiglottis-এর পাশ থেকে arytenoid-এর apex পর্যন্ত','Laryngeal inlet-এর পাশের সীমা; পেছনের অংশে corniculate আর cuneiform cartilage। বাইরে piriform fossa।'),
 thm:{t:'Thyrohyoid membrane',b:'Hyoid আর thyroid cartilage-এর মাঝে',d:`Internal laryngeal nerve আর superior laryngeal artery এটা ফুঁড়ে ঢোকে। ${DT}`,l:['স্কিম্যাটিক পাত']},
 ctl:{t:'Median cricothyroid ligament',b:'Cricoid arch আর thyroid-এর নিচের কিনারার মাঝে, সামনে',d:`জরুরি অবস্থায় এখানে ছিদ্র করে শ্বাসের পথ খোলা হয় (cricothyrotomy): skin-এর ঠিক নিচে, বড় রক্তনালী নেই। ${DT}`,l:['স্কিম্যাটিক']},
 prom:{t:'Laryngeal prominence (Adam\'s apple)',b:'',d:`${DT}`,l:[SCAN]},
 hyoid:{t:'Hyoid',b:'Larynx এর থেকে ঝুলে থাকে',d:`${DT}`,l:[SCAN]},
 iln:SN('Internal laryngeal nerve','Superior laryngeal (X) থেকে, thyrohyoid membrane ফুঁড়ে','Vocal fold-এর ওপরের mucosa-র sensory (কাশির reflex-এর afferent)। Piriform fossa-র mucosa-র নিচে থাকে।'),
 eln:SN('External laryngeal nerve','Superior laryngeal থেকে','Cricothyroid আর inferior constrictor-এর অংশ। Thyroidectomy-তে ঝুঁকিতে।'),
 rln:SN('Recurrent laryngeal nerve','Tracheo-oesophageal খাঁজ থেকে, cricothyroid joint-এর পেছন দিয়ে','Cricothyroid বাদে সব intrinsic muscle-এর motor; vocal fold-এর নিচের mucosa-র sensory। এক পাশে অবশ: hoarseness, vocal fold মাঝামাঝি অবস্থানে। দুই পাশে: শ্বাসকষ্ট (stridor)।'),
 sla:SN('Superior laryngeal artery','Superior thyroid থেকে','Internal laryngeal nerve-এর সাথে membrane ফুঁড়ে।'),
 ila:SN('Inferior laryngeal artery','Inferior thyroid থেকে','Recurrent laryngeal nerve-এর সাথে।')
};
for(const r in REG){const o=REG[r];STR[o.k]={t:o.t,b:o.b,d:o.d,l:[o.w,'Muscle স্ক্যানে নেই; আকার স্কিম্যাটিক']}}
const TUBE=/^(iln|eln|rln|sla|ila)$/;
for(const k of Object.keys(STR))if(TUBE.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
const SHOW={vfold:'inner',vsfold:'inner',vent:'inner',rima:'inner',aef:'inner',thm:'parts',ctl:'parts',prom:'parts',hyoid:'parts',iln:'nerve',eln:'nerve',rln:'nerve',sla:'nerve',ila:'nerve'};
function lmInfo(id){
 let m=id.match(/^m~(.+)$/);if(m){const r=MUS_REG[m[1]],o=REG[r];return {inf:{t:o.t,b:o.b,d:o.d,l:[o.w]},lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'mus',quiz:true,quizName:o.t.replace(/ \(.*\)$/,''),show:'mus'}}
 m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t,kind:'lm',type:'part',quiz:true,quizName:o.t,show:'parts'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^(sla|ila)$/.test(base)?'art':/^(iln|eln|rln)$/.test(base)?'nerve':/^(vfold|vsfold|vent|rima|aef)$/.test(base)?'fold':'part';
  const q=/^(vfold|vsfold|vent|rima|aef|thm|ctl|iln|eln|rln|prom)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'parts'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={muscle:[null,.95],bones:['#ece4d4',1],trach:['#cfe0d8',1],vfold:['#f8f4ec',1],vsfold:['#e8a0a0',1],aef:['#e8b0a8',.9],thm:['#d8d2c0',.45],ctl:['#d8d2c0',.7]};
const VIEWS={ant:[0,.05,1],lat:[-1,.05,.0001],post:[-.1,.08,-1],pobl:[-.6,.2,-.75],sup:[0,1,-.25],aobl:[-.6,.2,.75]};
const R=k=>k+'R';
const NV='#f2c230',AR='#e0443e';
const L_IN=[['vfold','#f8f4ec'],['vsfold','#e8a0a0'],['aef','#e8b0a8'],['rima','#ffffff'],['vent','#ffffff']];
const L_NV=[[R('iln'),NV],[R('eln'),NV],[R('rln'),NV],[R('sla'),AR],[R('ila'),AR],['thm','#d8d2c0']];
const B={id:'larynx',startMode:'parts',PARTS,REG,CH:{},STR,MUS_REG,STYLE,views:VIEWS,target:[0,0,0],dist:130,minDist:20,maxDist:600,innerP:false,
 muscleReal:false,baseColor:'#e8eef0',boneRough:.45,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'Cartilage',regLabel:'Intrinsic muscle',
 MK:[['part','Cartilage ও membrane'],['fold','Fold'],['mus','Muscle'],['nerve','Nerve'],['art','Artery']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। "ভেতর" মোড ওপর থেকে দেখায়, laryngoscope-এ যেমন দেখা যায়।',quizDist:130,
 modes:{
  parts:{paint:'parts',layers:{bone:1,memb:1},view:['aobl',130],card:{t:'Larynx-এর cartilage',b:'তিনটা একক, তিন জোড়া',d:STR.lar.d,l:[SCAN,SYN]}},
  inner:{paint:'parts',boneOp:.35,layers:{fold:1},legend:L_IN,view:['sup',90],card:{t:'ভেতর থেকে: fold আর rima glottidis',b:'Laryngoscope-এ যেমন দেখা যায়',d:`Inlet থেকে নিচে তিন ভাগ: vestibule (inlet থেকে vestibular fold), মাঝের ভাগ (vestibular আর vocal fold-এর মাঝে, পাশে ventricle), infraglottic ভাগ (vocal fold-এর নিচে, cricoid পর্যন্ত)। ${STR.vfold.d}`,l:[SCH]}},
  mus:{paint:'reg',boneOp:.4,layers:{muscle:1,fold:1},view:['pobl',120],card:{t:'Intrinsic muscle',b:'খোলা, বন্ধ, টানটান, ঢিলা',d:`খোলে (abductor): শুধু posterior cricoarytenoid। বন্ধ করে (adductor): lateral cricoarytenoid, transverse আর oblique arytenoid। টানটান করে: cricothyroid। ঢিলা করে: thyroarytenoid, vocalis। Inlet বন্ধ করে: oblique arytenoid, aryepiglotticus। Nerve: cricothyroid external laryngeal, বাকি সব recurrent laryngeal।`,l:['Muscle স্ক্যানে নেই; আকার স্কিম্যাটিক']}},
  nerve:{paint:'parts',boneOp:.5,layers:{nerve:1,artery:1,memb:1,bone:1},legend:L_NV,view:['lat',140],card:{t:'Nerve আর রক্ত',b:'Superior laryngeal আর recurrent laryngeal',d:`Sensory: vocal fold-এর ওপরে internal laryngeal, নিচে recurrent laryngeal। Motor: cricothyroid external laryngeal, বাকি সব recurrent laryngeal। ${STR.rln.d} Lymph: vocal fold-এর ওপরের অংশ upper deep cervical-এ, নিচের অংশ prelaryngeal আর pretracheal হয়ে lower deep cervical-এ।`,l:[SCH]}},
  quiz:{paint:'parts',boneOp:.4,layers:{muscle:1,fold:1,nerve:1,memb:1,bone:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:.8};
B.lmInfo=lmInfo;window.BONE=B;
}
