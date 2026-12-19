/* Pharynx: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর pharynx অধ্যায়ের বিষয়ক্রম অনুযায়ী, নিজের ভাষায়;
   পৃষ্ঠা নম্বর নেই, বইয়ের সাথে মিলিয়ে নিতে হবে। নম্বর pipeline/pharynx.py-র সাথে মেলে: PARTS = তিন ভাগ, CH.mus = constrictor। medical term সবসময় English। */
{
const D=window.DATA;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক পথ, আসল হাড় আর cartilage-এর জায়গা ধরে বসানো';
const PW='Pharynx-এর দেয়াল স্ক্যানে নেই: cervical vertebra-র সামনে খুলির তলা থেকে cricoid পর্যন্ত, সামনে খোলা নল হিসেবে বানানো; মাপ আনুমানিক';
const DT='Datta, Head & Neck: pharynx';
const PARTS={
 1:{c:'#e76f51',t:'Nasopharynx',b:'Nasal cavity-র পেছনে, soft palate-এর ওপরে',d:`শুধু শ্বাসের পথ; সবসময় খোলা (দেয়াল হাড়ে লাগানো)। সামনে choana দিয়ে nasal cavity। ছাদে আর পেছনের দেয়ালে nasopharyngeal (pharyngeal) tonsil, বড় হলে adenoid। পাশের দেয়ালে auditory tube-এর মুখ, তার পেছনে-ওপরে torus tubarius (tubal elevation), তার পেছনে pharyngeal recess (fossa of Rosenmüller, nasopharyngeal cancer-এর সাধারণ জায়গা)। নিচে pharyngeal isthmus দিয়ে oropharynx; গেলার সময় soft palate ওঠে আর Passavant's ridge সামনে এসে এটা বন্ধ করে। ${DT}`,l:[PW]},
 2:{c:'#e9c46a',t:'Oropharynx',b:'মুখের পেছনে, soft palate থেকে epiglottis-এর ওপরের কিনারা পর্যন্ত',d:`সামনে oropharyngeal isthmus দিয়ে মুখগহ্বর, নিচে জিহ্বার পেছনের এক-তৃতীয়াংশ আর vallecula। পাশের দেয়ালে দুটো arch (সামনে palatoglossal, পেছনে palatopharyngeal) আর মাঝের tonsillar fossa-য় palatine tonsil। ${DT}`,l:[PW]},
 3:{c:'#2a9d8f',t:'Laryngopharynx',b:'Larynx-এর পেছনে, epiglottis থেকে cricoid-এর নিচের কিনারা (C6) পর্যন্ত',d:`সামনে laryngeal inlet, আর arytenoid ও cricoid-এর পেছনের পৃষ্ঠ। Inlet-এর দুই পাশে piriform fossa: খাবারের কাঁটা আটকায়, internal laryngeal nerve এর mucosa-র নিচে থাকে। নিচে C6-এ oesophagus শুরু, এখানে পুরো GI tract-এর সবচেয়ে সরু জায়গাগুলোর একটা। ${DT}`,l:[PW]}
};
const CH={mus:{
 1:{c:'#c1121f',t:'Superior constrictor',d:`Medial pterygoid plate, pterygomandibular raphe, mandible আর জিহ্বার পাশ থেকে, পেছনে মাঝরেখার raphe-তে। ওপরের কিনারা আর খুলির মাঝে ফাঁক, সেখানে pharyngobasilar fascia। ${DT}`,l:[PW]},
 2:{c:'#e85d04',t:'Middle constrictor',d:`Hyoid-এর greater আর lesser horn আর stylohyoid ligament থেকে পাখার মতো। ${DT}`,l:[PW]},
 3:{c:'#f48c06',t:'Inferior constrictor: thyropharyngeus',d:`Thyroid cartilage-এর oblique line থেকে, তেরছা আঁশ। Nerve: pharyngeal plexus (vagus)। ${DT}`,l:[PW]},
 4:{c:'#9d0208',t:'Inferior constrictor: cricopharyngeus',d:`Cricoid-এর পাশ থেকে, আড়াআড়ি আঁশ; oesophagus-এর ওপরের sphincter-এর কাজ করে। Nerve: recurrent laryngeal আর external laryngeal। Thyropharyngeus আর cricopharyngeus-এর মাঝে পেছনে দুর্বল জায়গা (Killian's dehiscence)। ${DT}`,l:[PW]},
 5:{c:'#cdb4db',t:'Pharyngobasilar fascia',d:`Superior constrictor-এর ওপরে, খুলির তলা পর্যন্ত মোটা fibrous অংশ। এখানে auditory tube আর levator veli palatini ঢোকে। ${DT}`,l:[PW]}
}};
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const STR={
 phx:{t:'Pharynx',b:'খুলির তলা থেকে C6 পর্যন্ত প্রায় ১২ সেমি লম্বা muscle-এর নল',d:`ওপরে সবচেয়ে চওড়া (প্রায় ৩.৫ সেমি), নিচে oesophagus-এর মুখে সবচেয়ে সরু (প্রায় ১.৫ সেমি)। সামনে খোলা: nose, mouth আর larynx। পেছনে retropharyngeal space আর prevertebral fascia। দেয়ালের চার স্তর: mucosa, submucosa (pharyngobasilar fascia), muscle, buccopharyngeal fascia। Muscle: বাইরে তিন constrictor (নিচেরটা মাঝেরটার বাইরে, মাঝেরটা ওপরেরটার বাইরে), ভেতরে লম্বালম্বি stylopharyngeus, palatopharyngeus, salpingopharyngeus। ${DT}`,l:[PW]},
 bones:{t:'খুলির তলা, cervical vertebra, hyoid',b:'',d:'',l:[SCAN]},cart:{t:'Thyroid cartilage',b:'',d:'',l:[SCAN]},trach:{t:'Trachea আর larynx',b:'',d:'',l:[SCAN]},
 oes:{t:'Oesophagus',b:'C6-এ শুরু',d:'',l:[SCAN]},
 soft:{t:'Soft palate',b:'Nasopharynx আর oropharynx-এর মাঝে',d:`গেলার সময় ওপরে উঠে nasopharynx বন্ধ করে। ${DT}`,l:['আকার স্কিম্যাটিক']},
 ptons:{t:'Palatine tonsil',b:'Oropharynx-এর পাশের দেয়ালে, দুই arch-এর মাঝে',d:`বাদামের মতো lymphoid অঙ্গ; ভেতরে ১২-১৫টা crypt। বাইরে (bed) superior constrictor, তার বাইরে facial artery-র tonsillar শাখা আর glossopharyngeal nerve। রক্ত: প্রধানত tonsillar artery (facial থেকে)। Vein: paratonsillar (external palatine) vein, tonsillectomy-র পর রক্তপাতের প্রধান উৎস। Lymph: jugulodigastric node। Tonsil-এর ব্যথা কানে লাগে (glossopharyngeal-এর tympanic শাখা)। ${DT}`,l:['আকার স্কিম্যাটিক']},
 adn:{t:'Nasopharyngeal tonsil (adenoid)',b:'Nasopharynx-এর ছাদে আর পেছনের দেয়ালে',d:`শিশুদের বড় থাকে, বয়ঃসন্ধির পরে ছোট হয়। বড় হলে নাক বন্ধ, মুখ খুলে শ্বাস (adenoid facies), auditory tube বন্ধ হয়ে otitis media। ${DT}`,l:['আকার স্কিম্যাটিক']},
 torus:{t:'Torus tubarius আর auditory tube-এর মুখ',b:'Nasopharynx-এর পাশের দেয়ালে, inferior concha-র পেছনে প্রায় ১ সেমি',d:`চারপাশে tubal tonsil। পেছন থেকে salpingopharyngeal fold নামে। ${DT}`,l:['আকার স্কিম্যাটিক']},
 ros:{t:'Pharyngeal recess (fossa of Rosenmüller)',b:'Torus tubarius-এর পেছনে',d:`Nasopharyngeal carcinoma প্রায়ই এখানে শুরু হয়। ${DT}`,l:['বিন্দু']},
 killian:{t:'Killian\'s dehiscence',b:'Thyropharyngeus আর cricopharyngeus-এর মাঝে, পেছনে',d:`দুর্বল জায়গা: এখান দিয়ে mucosa বেরিয়ে pharyngeal pouch (Zenker's diverticulum) হয়। Endoscope ঢোকানোর সময় ছিদ্র হওয়ার ঝুঁকি। ${DT}`,l:['বিন্দু']},
 pirif:{t:'Piriform fossa',b:'Laryngeal inlet-এর দুই পাশে',d:`মাছের কাঁটা আটকায়; বের করার সময় mucosa-র নিচের internal laryngeal nerve কাটা পড়তে পারে, তখন larynx-এর ওপরের অংশ অবশ। ${DT}`,l:['বিন্দু']},
 stp:{t:'Stylopharyngeus',b:'একমাত্র muscle যার nerve glossopharyngeal',d:`Styloid থেকে superior আর middle constrictor-এর ফাঁক দিয়ে ভেতরে ঢুকে thyroid cartilage-এর পেছনের কিনারায়। গেলা আর কথা বলার সময় pharynx আর larynx ওপরে তোলে। ${DT}`,l:['Muscle স্ক্যানে নেই; আকার স্কিম্যাটিক']},
 cn9:SN('Glossopharyngeal nerve (IX)','Stylopharyngeus-এর সাথে superior আর middle constrictor-এর ফাঁক দিয়ে','Stylopharyngeus-এর motor, tonsil আর জিহ্বার পেছনের এক-তৃতীয়াংশের sensory আর স্বাদ, pharyngeal plexus-এর sensory অংশ (gag reflex-এর afferent)।'),
 cn10:SN('Vagus nerve (X)','Carotid sheath-এ','Pharyngeal শাখা pharyngeal plexus-এর motor অংশ: stylopharyngeus আর tensor veli palatini ছাড়া pharynx আর soft palate-এর সব muscle (gag reflex-এর efferent)।'),
 phx10:SN('Vagus-এর pharyngeal শাখা','Middle constrictor-এর ওপরে plexus-এ',''),
 plx0:SN('Pharyngeal plexus','Middle constrictor-এর বাইরে','IX (sensory), X (motor) আর superior cervical sympathetic ganglion-এর শাখা মিলে।'),
 ica:SN('Internal carotid artery','Parapharyngeal space-এ, tonsil-এর প্রায় ২.৫ সেমি পেছনে-বাইরে','Tonsil-এর abscess কাটার সময় সাবধান থাকতে হয়।'),
 ijv:SN('Internal jugular vein','Parapharyngeal space-এ',''),
 apa:SN('Ascending pharyngeal artery','External carotid-এর ছোট শাখা','Pharynx-এর পাশ ধরে ওপরে খুলির তলা পর্যন্ত।'),
 tonA:SN('Tonsillar artery','Facial artery থেকে','Superior constrictor ফুঁড়ে tonsil-এর নিচের অংশে; tonsil-এর প্রধান রক্ত।'),
 pv:SN('Paratonsillar (external palatine) vein','Tonsil-এর bed-এর বাইরে','Tonsillectomy-র পর রক্তপাতের প্রধান উৎস।')
};
STR.plx1=STR.plx0;
const TUBE=/^(cn9|cn10|phx10|plx[01]|ica|ijv|apa|tonA|pv)$/;
for(const k of Object.keys(STR))if(TUBE.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
for(const k in CH.mus)STR['mus~'+k]=CH.mus[k];
const SHOW={ptons:'tonsil',adn:'tonsil',torus:'tonsil',ros:'tonsil',tonA:'tonsil',pv:'tonsil',killian:'mus',stp:'nerve',cn9:'nerve',cn10:'nerve',phx10:'nerve',plx0:'nerve',ica:'nerve',ijv:'nerve',apa:'nerve',pirif:'parts',soft:'parts',cart:'parts',oes:'parts'};
function lmInfo(id){
 let m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t,kind:'lm',type:'part',quiz:true,quizName:o.t,show:'parts'}}
 m=id.match(/^mus~(\d+)$/);if(m){const o=CH.mus[m[1]];return {inf:o,lab:o.t.replace(/:.*$/,'').replace('Inferior constrictor','Inferior constrictor'),kind:'lm',type:'mus',quiz:true,quizName:o.t,show:'mus'}}
 if(id==='m~stp'){const o=STR.stp;return {inf:o,lab:o.t,kind:'lm',type:'mus',quiz:true,quizName:o.t,show:'nerve'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^(ica|apa|tonA)$/.test(base)?'art':/^(ijv|pv)$/.test(base)?'ven':/^(cn9|cn10|phx10|plx[01])$/.test(base)?'nerve':/^(ptons|adn|torus)$/.test(base)?'lymph':'part';
  const q=/^(ptons|adn|torus|ros|killian|pirif|cn9|cn10|tonA|pv|plx0)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'parts'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={bones:['#ece4d4',1],cart:['#cfe0d8',1],trach:['#cfe0d8',1],oes:['#d99a8b',.9],soft:['#e5989b',.95],ptons:['#90be6d',1],adn:['#90be6d',1],torus:['#e8b0a8',1],stp:['#9d0208',1]};
const VIEWS={post:[-.15,.08,-1],lat:[-1,.06,.0001],pobl:[-.7,.1,-.7],ant:[0,.06,1],aobl:[-.6,.15,.75],sup:[-.05,1,-.2]};
const R=k=>k+'R';
const NV='#f2c230',AR='#e0443e',VE='#4a78e0',LG='#90be6d';
const L_NV=[[R('cn9'),NV],[R('cn10'),NV],[R('phx10'),NV],[R('plx0'),NV],['m~stp','#9d0208'],[R('ica'),AR],[R('apa'),AR],[R('ijv'),VE]];
const L_TO=[['adn',LG],['torus','#e8b0a8'],['ptons',LG],[R('tonA'),AR],[R('pv'),VE]];
const B={id:'pharynx',startMode:'parts',PARTS,REG:{},CH,STR,MUS_REG:{},STYLE,views:VIEWS,target:[0,0,0],dist:260,minDist:30,maxDist:900,innerP:false,
 muscleReal:false,baseColor:'#c97b63',boneRough:.65,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'ভাগ',regLabel:'',
 MK:[['part','ভাগ'],['mus','Muscle'],['lymph','Tonsil'],['nerve','Nerve'],['art','Artery'],['ven','Vein']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। পেছন থেকে দেখলে তিন ভাগ বোঝা সহজ; সামনে থেকে দেখলে ভেতরটা।',quizDist:260,
 modes:{
  parts:{paint:'parts',boneOp:.25,layers:{bone:1,ctx:1,larynx:1,lymph:1},view:['lat',260],card:{t:'Pharynx-এর তিন ভাগ',b:'Nasopharynx, oropharynx, laryngopharynx',d:STR.phx.d,l:[PW]}},
  mus:{paint:'ch',chan:'mus',chLabel:'Constrictor',boneOp:.25,layers:{bone:1,larynx:1,ctx:1},view:['post',250],card:{t:'Constrictor',b:'তিনটা, পেছনে মাঝরেখার raphe-তে মেলে',d:`${CH.mus[1].d} ${CH.mus[2].d} ${CH.mus[3].d} ${CH.mus[4].d} Constrictor-এর ফাঁক দিয়ে যা যায়: খুলি আর superior-এর মাঝে auditory tube, levator veli palatini, ascending palatine artery; superior আর middle-এর মাঝে stylopharyngeus আর IX; middle আর inferior-এর মাঝে internal laryngeal nerve আর superior laryngeal vessel; inferior-এর নিচে recurrent laryngeal nerve আর inferior laryngeal vessel।`,l:[PW]}},
  tonsil:{paint:'parts',boneOp:.2,layers:{lymph:1,ctx:1,vessel:1,bone:1},legend:L_TO,view:['aobl',210],card:{t:'Tonsil আর Waldeyer\'s ring',b:'গলার প্রবেশমুখে lymphoid আংটি',d:`চারটা অংশ: ওপরে-পেছনে nasopharyngeal tonsil (adenoid), পাশে tubal tonsil, পাশে palatine tonsil, নিচে-সামনে lingual tonsil। ${STR.ptons.d}`,l:['আকার স্কিম্যাটিক']}},
  nerve:{paint:'parts',boneOp:.2,layers:{nerve:1,vessel:1,muscle:1,bone:1},legend:L_NV,view:['pobl',220],card:{t:'Nerve আর parapharyngeal space',b:'Pharyngeal plexus',d:`${STR.plx0.d} ${STR.cn10.d} ${STR.cn9.d} Gag reflex: afferent IX, efferent X।`,l:[SCH]}},
  quiz:{paint:'parts',boneOp:.2,layers:{lymph:1,ctx:1,nerve:1,vessel:1,muscle:1,larynx:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:1.5};
B.lmInfo=lmInfo;window.BONE=B;
}
