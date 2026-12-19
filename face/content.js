/* Scalp ও face: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর scalp আর face অধ্যায়ের বিষয়ক্রম অনুযায়ী;
   এই খণ্ডের PDF কাজের সময় ছিল না, তাই পৃষ্ঠা নম্বর নেই, শিক্ষককে দিয়ে বইয়ের সাথে মিলিয়ে নিতে হবে।
   নম্বর pipeline/face.py-র সাথে মেলে: PARTS = skin-এর অংশ, TERR = sensory এলাকা, CH.danger, REG = muscle। medical term সবসময় English। */
{
const D=window.DATA,M=D.meas;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক পথ, muscle আর হাড়ের আসল জায়গা ধরে বসানো';const AREA='এলাকার সীমা স্কিম্যাটিক';
const DT='Datta, Head & Neck: scalp ও face';
const PARTS={
 1:{c:'#e9c46a',t:'Scalp',b:'Supraorbital margin থেকে superior nuchal line, দুই পাশে superior temporal line',d:`কপাল scalp-এর সামনের অংশ। পাঁচ স্তর: Skin, dense Connective tissue, Aponeurosis (galea), Loose areolar tissue, Pericranium; প্রথম তিনটে মিলে আসল scalp, একসাথে নড়ে। ${DT}`},
 2:{c:'#f4a261',t:'Temple (temporal region)',b:'Superior temporal line আর zygomatic arch-এর মাঝে',d:`এখানে galea নেই; তার জায়গায় temporal fascia, নিচে temporalis। স্তর: skin, superficial fascia (superficial temporal vessel, auriculotemporal nerve), temporal fascia, temporalis, pericranium। ${DT}`},
 3:{c:'#90be6d',t:'Eyelid (palpebral region)',b:'উপরের আর নিচের পাতা',d:`Skin খুব পাতলা, নিচে fat নেই, loose areolar tissue; তাই অল্পতেই ফোলে (oedema)। উপরের পাতা V1, নিচের পাতা V2। ${DT}`},
 4:{c:'#c77dce',t:'External nose',b:'Root, dorsum, apex, ala',d:`Dorsum ও আগা: external nasal (V1); ala আর পাশ: infraorbital (V2)। আগার skin মোটা ও sebaceous gland-এ ভরা, nasal bone-এর ওপরের skin পাতলা ও নড়ে। ${DT}`},
 5:{c:'#e63946',t:'Lip (oral region)',b:'উপরের আর নিচের ঠোঁট',d:`উপরের ঠোঁট V2 (infraorbital), নিচের ঠোঁট V3 (mental)। মাঝে philtrum। স্তর: skin, superficial fascia, orbicularis oris, submucosa (labial gland, labial artery), mucosa। ${DT}`},
 6:{c:'#577590',t:'Chin (mental region)',b:'',d:`Mental nerve (V3); নিচে mental protuberance, mentalis। ${DT}`},
 7:{c:'#f2cfc0',t:'Cheek (buccal, zygomatic, parotid-masseteric region)',b:'',d:`সামনে infraorbital (V2), নিচে-পেছনে buccal (V3), ear-এর সামনে auriculotemporal (V3), angle-এর ওপর great auricular (C2, C3)। Superficial fascia-য় buccal pad of fat, facial artery ও vein, facial nerve-এর শাখা। ${DT}`},
 8:{c:'#b9c4c9',t:'Neck ও ঘাড়ের পেছন',b:'Face-এর বাইরে',d:'সামনে transverse cervical (C2, C3); পেছনে cervical dorsal rami। Neck triangle আলাদা পেজে।'},
 9:{c:'#e8b4a0',t:'Auricle (কানের skin)',b:'',d:`উপরের দুই-তৃতীয়াংশের বাইরের পৃষ্ঠ auriculotemporal (V3), নিচের অংশ ও পেছন great auricular (C2, C3), পেছনের উপরের অংশ lesser occipital। Ear আলাদা পেজে। ${DT}`}
};
const TERR={
 1:{c:'#f4a261',t:'V1: Ophthalmic nerve',k:'nSOR',d:`Supratrochlear আর supraorbital: কপাল, উপরের পাতা, scalp vertex পর্যন্ত। Infratrochlear: নাকের root ও medial canthus; external nasal: dorsum থেকে আগা; lacrimal: উপরের পাতার বাইরের অংশ। ${DT}`,l:[AREA]},
 2:{c:'#e9c46a',t:'V2: Maxillary nerve',k:'nIOpR',d:`Infraorbital: নিচের পাতা, নাকের পাশ ও ala, গাল, উপরের ঠোঁট। Zygomaticofacial: গালের উঁচু অংশ; zygomaticotemporal: temple-এর সামনের অংশ। ${DT}`,l:[AREA]},
 3:{c:'#90be6d',t:'V3: Mandibular nerve',k:'nMlR',d:`Mental: নিচের ঠোঁট ও chin; buccal: গাল (buccinator-এর ওপরের skin; buccinator-এর motor নয়); auriculotemporal: ear-এর সামনে, temple-এর পেছনের অংশ, scalp-এর পাশ, auricle-এর উপরের অংশ, external acoustic meatus। Angle-এর ওপরের skin V3 নয়। ${DT}`,l:[AREA]},
 4:{c:'#4cc9f0',t:'Great auricular nerve (C2, C3)',k:'nGAR',d:`Cervical plexus; angle of mandible আর parotid-এর ওপরের skin, auricle-এর নিচের অংশ ও পেছন, mastoid। ${DT}`,l:[AREA]},
 5:{c:'#4361ee',t:'Lesser occipital nerve (C2)',k:'nLOR',d:`Cervical plexus; SCM-এর পেছনের কিনারা ধরে উঠে auricle-এর পেছনের scalp। ${DT}`,l:[AREA]},
 6:{c:'#7209b7',t:'Greater occipital nerve (C2 dorsal ramus)',k:'nGOR',d:`Semispinalis capitis আর trapezius ফুঁড়ে occipital artery-র সাথে উঠে পেছনের scalp, vertex পর্যন্ত। ${DT}`,l:[AREA]},
 7:{c:'#b5179e',t:'Third occipital ও নিচের dorsal rami (C3–C5)',k:'nTOR',d:`Third occipital (C3 dorsal ramus): ঘাড়ের পেছনের উপরের অংশ, inion-এর নিচে। ${DT}`,l:[AREA]},
 8:{c:'#43aa8b',t:'Transverse cervical nerve (C2, C3)',k:'nTCR',d:'Cervical plexus; ঘাড়ের সামনের skin, mandible-এর নিচ থেকে sternum পর্যন্ত।',l:[AREA]}
};
const CH={danger:{1:{c:'#e63946',t:'Danger area of face',d:`নাকের root থেকে দুই মুখের কোণ পর্যন্ত ত্রিভুজ: উপরের ঠোঁট আর নাকের নিচের অংশ। এখানকার পুঁজভরা সংক্রমণ (যেমন ফোড়া চেপে দেওয়া) facial vein থেকে দুই পথে cavernous sinus-এ যেতে পারে: (১) angular vein → superior ophthalmic vein → cavernous sinus; (২) deep facial vein → pterygoid plexus → emissary vein → cavernous sinus। Facial vein-এ valve নেই, আর মুখ নাড়ালে muscle-এর চাপে রক্ত উল্টো দিকে যায়। ফল: cavernous sinus thrombosis। ${DT}`,l:[AREA]}}};
const MW=(o,i)=>`Origin: ${o}। Insertion: ${i}।`;
/* REG = muscle। k = মেশের key, w = কোথায় লাগে */
const REG={
 1:{c:'#f4a261',k:'frontalis',t:'Frontalis (occipitofrontalis-এর frontal belly)',b:'Nerve: facial-এর temporal শাখা',w:MW('হাড়ে লাগে না; ভুরুর skin, orbicularis oculi আর procerus-এর সাথে মেশে','epicranial aponeurosis, coronal suture-এর সামনে'),d:`ভুরু তোলে, কপালে আড়াআড়ি ভাঁজ (অবাক হওয়া)। Occipitalis-এর সাথে মিলে scalp সামনে-পেছনে টানে। ${DT}`},
 2:{c:'#e76f51',k:'occipitalis',t:'Occipitalis (occipital belly)',b:'Nerve: facial-এর posterior auricular শাখা',w:MW('highest nuchal line-এর বাইরের দুই-তৃতীয়াংশ আর mastoid','epicranial aponeurosis'),d:`Scalp পেছনে টানে। ${DT}`},
 3:{c:'#efe6cf',k:'galea',t:'Epicranial aponeurosis (galea aponeurotica)',b:'Scalp-এর তৃতীয় স্তর',w:'দুই frontal ও দুই occipital belly-র মাঝে; পেছনে external occipital protuberance আর highest nuchal line, দুই পাশে temporal fascia-য় পাতলা হয়ে নামে।',d:`আড়াআড়ি কাটলে frontalis আর occipitalis দুই দিকে টানে, তাই ক্ষত হাঁ হয়ে থাকে; সেলাই এই স্তরে দিতে হয়। ${DT}`},
 4:{c:'#e9c46a',k:'tempPar',t:'Temporoparietalis',b:'Nerve: temporal শাখা',w:MW('auricle-এর উপরের temporal fascia','epicranial aponeurosis-এর পাশের অংশ'),d:`অবশিষ্ট (vestigial) muscle, frontalis আর auricular muscle-এর মাঝে। ${DT}`},
 5:{c:'#2a9d8f',k:'ooOrb',t:'Orbicularis oculi: orbital part',b:'Nerve: temporal ও zygomatic শাখা',w:MW('medial palpebral ligament, frontal bone-এর nasal part, maxilla-র frontal process','orbit ঘিরে গোল ঘুরে আবার শুরুর জায়গায়'),d:`জোরে চোখ বন্ধ করে, কপাল-গালের skin টেনে আনে (চোখ কোঁচকানো, আলো থেকে বাঁচা)। Facial palsy-তে চোখ বন্ধ হয় না, Bell's phenomenon দেখা যায়। ${DT}`},
 6:{c:'#90be6d',k:'ooPalp',t:'Orbicularis oculi: palpebral part',b:'Nerve: zygomatic শাখা',w:MW('medial palpebral ligament','lateral palpebral raphe'),d:`পলক ফেলা আর ঘুমের সময় আলতো করে চোখ বন্ধ রাখা। এর পেছনে lacrimal part (Horner's muscle): lacrimal sac প্রসারিত করে, চোখের জল sac-এ টানে। ${DT}`},
 7:{c:'#43aa8b',k:'corr',t:'Corrugator supercilii',b:'Nerve: temporal শাখা',w:MW('superciliary arch-এর ভেতরের অংশ','ভুরুর মাঝের skin'),d:`ভুরু ভেতরে-নিচে টানে, দুই ভুরুর মাঝে খাড়া ভাঁজ (ভ্রুকুটি, চিন্তা)। ${DT}`},
 8:{c:'#9d4edd',k:'proc',t:'Procerus',b:'Nerve: facial (temporal ও নিচের zygomatic শাখা)',w:MW('nasal bone আর upper lateral nasal cartilage','দুই ভুরুর মাঝের skin'),d:`নাকের root-এ আড়াআড়ি ভাঁজ (হুমকি, অপছন্দ)। ${DT}`},
 9:{c:'#c77dce',k:'nasalis',t:'Nasalis',b:'Nerve: buccal শাখা',w:MW('maxilla, incisor আর canine-এর ওপরে','transverse part: নাকের dorsum-এ অন্য পাশের সাথে aponeurosis; alar part: ala-র cartilage'),d:`Transverse part (compressor naris) নাসারন্ধ্র চাপে, alar part (dilator naris) খোলে। ${DT}`},
 10:{c:'#b388eb',k:'dsn',t:'Depressor septi',b:'Nerve: buccal শাখা',w:MW('maxilla-র incisive fossa','nasal septum-এর নড়াচড়ার অংশ'),d:`Septum নিচে টানে, নাসারন্ধ্র বড় করে। ${DT}`},
 11:{c:'#ff8fab',k:'llsan',t:'Levator labii superioris alaeque nasi',b:'Nerve: zygomatic ও buccal শাখা',w:MW('maxilla-র frontal process','ala আর উপরের ঠোঁট'),d:`উপরের ঠোঁট তোলে, নাসারন্ধ্র খোলে। ${DT}`},
 12:{c:'#f28482',k:'lls',t:'Levator labii superioris',b:'Nerve: zygomatic ও buccal শাখা',w:MW('infraorbital margin, infraorbital foramen-এর ঠিক ওপরে','উপরের ঠোঁট'),d:`উপরের ঠোঁট তোলে ও বের করে। এর নিচে infraorbital foramen থেকে nerve আর vessel বের হয়। ${DT}`},
 13:{c:'#ff6b6b',k:'zmin',t:'Zygomaticus minor',b:'Nerve: zygomatic ও buccal শাখা',w:MW('zygomatic bone-এর বাইরের পৃষ্ঠ','উপরের ঠোঁট'),d:`উপরের ঠোঁট তোলে, nasolabial furrow গভীর করে (দুঃখ)। ${DT}`},
 14:{c:'#e63946',k:'zmaj',t:'Zygomaticus major',b:'Nerve: zygomatic ও buccal শাখা',w:MW('zygomatic bone, zygomatico-temporal suture-এর সামনে','মুখের কোণ (modiolus)'),d:`মুখের কোণ উপরে-বাইরে টানে: হাসি। Facial artery আর vein এর নিচ দিয়ে যায়। ${DT}`},
 15:{c:'#c9184a',k:'lao',t:'Levator anguli oris',b:'Nerve: zygomatic ও buccal শাখা',w:MW('maxilla-র canine fossa, infraorbital foramen-এর নিচে','মুখের কোণ'),d:`মুখের কোণ তোলে। Infraorbital nerve আর vessel এর আর levator labii superioris-এর মাঝে থাকে। ${DT}`},
 16:{c:'#fb8500',k:'ris',t:'Risorius',b:'Nerve: buccal শাখা',w:MW('masseter-এর ওপরের parotid fascia','মুখের কোণ'),d:`মুখের কোণ পাশে টানে (দাঁত বের করা হাসি)। ${DT}`},
 17:{c:'#577590',k:'dao',t:'Depressor anguli oris',b:'Nerve: marginal mandibular শাখা',w:MW('mandible-এর oblique line','মুখের কোণ'),d:`মুখের কোণ নামায় (দুঃখ)। ${DT}`},
 18:{c:'#4d908e',k:'dli',t:'Depressor labii inferioris',b:'Nerve: marginal mandibular শাখা',w:MW('mandible-এর oblique line, symphysis আর mental foramen-এর মাঝে','নিচের ঠোঁট'),d:`নিচের ঠোঁট নিচে-বাইরে টানে। ${DT}`},
 19:{c:'#277da1',k:'ment',t:'Mentalis',b:'Nerve: marginal mandibular শাখা',w:MW('mandible-এর incisive fossa','chin-এর skin'),d:`Chin-এর skin তোলে, নিচের ঠোঁট বের করে (সন্দেহ, ঠোঁট ফোলানো)। ${DT}`},
 20:{c:'#b5179e',k:'oor',t:'Orbicularis oris',b:'Nerve: buccal ও marginal mandibular শাখা',w:'নিজস্ব (intrinsic) আঁশ ঠোঁটে; বাইরের (extrinsic) আঁশ আসে buccinator আর অন্য muscle থেকে, মুখের কোণে (modiolus) জড়ো হয়।',d:`ঠোঁট বন্ধ করে, চেপে ধরে, সামনে বের করে (শিস দেওয়া, চুমু)। Sphincter of the mouth। ${DT}`},
 21:{c:'#9a6b4f',k:'buc',t:'Buccinator',b:'Nerve: facial-এর buccal শাখা (motor)',w:MW('maxilla আর mandible-এর alveolar process-এর বাইরের পৃষ্ঠ, molar দাঁতের উল্টো দিকে, আর pterygomandibular raphe','মুখের কোণ: মাঝের আঁশ কাটাকাটি করে, উপরের আঁশ উপরের ঠোঁটে, নিচের আঁশ নিচের ঠোঁটে'),d:`চিবানোর সময় গাল দাঁতের সাথে চেপে রাখে (খাবার vestibule-এ জমে না), ফুঁ দেয় (trumpeter's muscle)। Parotid duct এটা ফুঁড়ে উপরের second molar-এর উল্টো দিকে খোলে। V3-এর buccal nerve এর ওপরের skin আর ভেতরের mucosa-র sensory, muscle-এর নয়। ${DT}`},
 22:{c:'#bc6c25',k:'plat',t:'Platysma',b:'Nerve: cervical শাখা',w:MW('pectoralis major আর deltoid-এর ওপরের deep fascia','mandible-এর নিচের কিনারা, মুখের নিচের skin, পেছনের আঁশ মুখের কোণে'),d:`ঘাড়ের skin টানটান করে (খাড়া ভাঁজ), mandible আর মুখের কোণ নামায় (ভয়)। ${DT}`},
 23:{c:'#8e2a23',k:'mass',t:'Masseter (চিবানোর muscle, পাশের প্রসঙ্গ)',b:'Nerve: masseteric (V3)',w:MW('zygomatic arch: superficial অংশ নিচের কিনারার সামনের দুই-তৃতীয়াংশ, deep অংশ ভেতরের পৃষ্ঠ','ramus-এর বাইরের পৃষ্ঠ আর angle'),d:'Mandible তোলে। Facial expression-এর muscle নয়: চিবানোর muscle first pharyngeal arch থেকে, তাই V3। এর সামনের কিনারায় facial artery mandible পার হয়, বাইরের পৃষ্ঠে parotid duct আর facial nerve-এর শাখা।'},
 24:{c:'#6d2e46',k:'temporalis',t:'Temporalis (পাশের প্রসঙ্গ)',b:'Nerve: deep temporal (V3)',w:MW('temporal fossa আর temporal fascia','coronoid process আর ramus-এর সামনের কিনারা'),d:'Mandible তোলে, পেছনের আঁশ পেছনে টানে। Temple-এ temporal fascia-র নিচে।'},
 25:{c:'#7f5539',k:'scm',t:'Sternocleidomastoid (প্রসঙ্গ)',b:'Nerve: spinal accessory',w:MW('manubrium আর clavicle-এর ভেতরের তৃতীয়াংশ','mastoid process আর superior nuchal line'),d:'এর পেছনের কিনারার মাঝখান (Erb\'s point) থেকে great auricular, lesser occipital, transverse cervical বের হয়।'},
 26:{c:'#6c584c',k:'trap',t:'Trapezius (প্রসঙ্গ)',b:'Nerve: spinal accessory',w:'উপরের অংশ: superior nuchal line, external occipital protuberance, ligamentum nuchae।',d:'Greater occipital nerve আর occipital artery এর উপরের অংশ ফুঁড়ে scalp-এ আসে।'}
};
const MUS_REG={};for(const k in REG)MUS_REG[REG[k].k]=+k;
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const STR={
 skin:{t:'Skin',b:'',d:''},skull:{t:'খুলি ও mandible',b:'',d:'',l:[SCAN]},eye:{t:'Eyeball',b:'',d:'',l:[SCAN]},ear:{t:'Auricle',b:'',d:'',l:[SCAN]},ncart:{t:'Nasal cartilage',b:'',d:'',l:[SCAN]},
 fnT:SN('Facial nerve: extracranial trunk','Stylomastoid foramen থেকে parotid-এ','Parotid-এর ভেতরে, retromandibular vein আর external carotid-এর বাইরে দিয়ে সামনে যায়; প্রথমে temporofacial আর cervicofacial ভাগ, তারপর পাঁচ শাখা (pes anserinus)। বের হওয়ার পরই posterior auricular, digastric (posterior belly) আর stylohyoid-এর শাখা।'),
 fnTe:SN('Temporal branch','Zygomatic arch পার হয়ে উপরে','Frontalis, orbicularis oculi-র উপরের অংশ, corrugator, auricular muscle। Arch-এর ওপর খুব ভাসা, কাটা পড়লে ভুরু তুলতে পারে না।'),
 fnZ:SN('Zygomatic branch','Zygomatic bone-এর ওপর দিয়ে চোখের দিকে','Orbicularis oculi (চোখ বন্ধ করা)।'),
 fnB:SN('Buccal branch (উপরের)','Parotid duct-এর ওপর দিয়ে সামনে','Zygomaticus, levator labii, nose-এর muscle।'),
 fnB2:SN('Buccal branch (নিচের)','Parotid duct-এর নিচ দিয়ে','Buccinator, orbicularis oris, risorius।'),
 fnM:SN('Marginal mandibular branch','Mandible-এর নিচের কিনারা ধরে','Platysma-র নিচে থেকে facial artery আর vein-এর বাইরে দিয়ে পার হয়; depressor anguli oris, depressor labii inferioris, mentalis। Submandibular অপারেশনে কাটা পড়ার ভয়, তাই incision কিনারা থেকে দুই আঙুল নিচে।'),
 fnC:SN('Cervical branch','Angle-এর নিচ দিয়ে ঘাড়ে','Platysma।'),
 fnPA:SN('Posterior auricular branch','Mastoid-এর পেছন দিয়ে উপরে','Occipitalis আর auricular muscle।'),
 nSO:SN('Supraorbital nerve (V1)','Supraorbital notch বা foramen থেকে','Frontal nerve-এর শাখা; কপাল আর scalp, vertex পর্যন্ত; উপরের পাতা। Frontalis-এর নিচে উঠে aponeurosis ফুঁড়ে superficial fascia-য়।'),
 nST:SN('Supratrochlear nerve (V1)','Supraorbital notch-এর ভেতর দিকে','কপালের মাঝের অংশ, উপরের পাতার ভেতরের অংশ।'),
 nIOp:SN('Infraorbital nerve: palpebral শাখা (V2)','Infraorbital foramen থেকে','নিচের পাতা।'),
 nIOn:SN('Infraorbital nerve: nasal শাখা (V2)','','নাকের পাশ ও ala।'),
 nIOl:SN('Infraorbital nerve: labial শাখা (V2)','','উপরের ঠোঁট আর গালের সামনের অংশ।'),
 nEN:SN('External nasal nerve (V1)','Anterior ethmoidal-এর শেষ শাখা','Nasal bone আর cartilage-এর মাঝ দিয়ে বের হয়ে dorsum থেকে আগা পর্যন্ত। Herpes zoster-এ নাকের আগায় ফোসকা মানে nasociliary আক্রান্ত, চোখও ঝুঁকিতে (Hutchinson\'s sign)।'),
 nZT:SN('Zygomaticotemporal nerve (V2)','Zygomatic bone থেকে','Temple-এর সামনের অংশ।'),
 nZF:SN('Zygomaticofacial nerve (V2)','Zygomatic bone-এর ছিদ্র থেকে','গালের উঁচু অংশ।'),
 nAT:SN('Auriculotemporal nerve (V3)','TMJ-এর পেছন থেকে superficial temporal artery-র পেছনে উঠে','Auricle-এর উপরের অংশ, external acoustic meatus, tympanic membrane-এর বাইরের পৃষ্ঠ, temple আর scalp-এর পাশ। Parotid-এ secretomotor আঁশ নেয় (otic ganglion থেকে)। দাঁতের ব্যথা কানে ছড়ায় এই পথে।'),
 nBu:SN('Buccal nerve (V3)','Buccinator-এর বাইরে','গালের skin আর ভেতরের mucosa: শুধু sensory।'),
 nMl:SN('Mental nerve: নিচের ঠোঁট (V3)','Mental foramen থেকে (second premolar-এর নিচে)','নিচের ঠোঁটের skin ও mucosa।'),
 nMc:SN('Mental nerve: chin (V3)','','Chin-এর skin।'),
 nGA:SN('Great auricular nerve (C2, C3)','Erb\'s point থেকে SCM-এর ওপর দিয়ে উপরে','Angle আর parotid-এর ওপরের skin, auricle-এর নিচের অংশ; parotid-এর capsule-ও। External jugular vein-এর পেছনে-সমান্তরালে চলে।'),
 nLO:SN('Lesser occipital nerve (C2)','SCM-এর পেছনের কিনারা ধরে উপরে','Auricle-এর পেছনের scalp।'),
 nTC:SN('Transverse cervical nerve (C2, C3)','Erb\'s point থেকে সামনে','ঘাড়ের সামনের skin।'),
 nGO:SN('Greater occipital nerve (C2)','Semispinalis ও trapezius ফুঁড়ে','পেছনের scalp, vertex পর্যন্ত; occipital artery-র সাথে।'),
 nTO:SN('Third occipital nerve (C3)','','ঘাড়ের পেছনের উপরের অংশ।'),
 aFac:SN('Facial artery','External carotid থেকে','Masseter-এর সামনের কিনারায় mandible পার হয় (নাড়ি অনুভব করা যায়); তারপর এঁকেবেঁকে (মুখ নড়লেও টান পড়ে না) মুখের কোণ আর নাকের পাশ দিয়ে medial canthus পর্যন্ত, শেষ অংশের নাম angular artery। Zygomaticus major আর risorius-এর নিচে, buccinator-এর ওপরে। শাখা: inferior labial, superior labial, lateral nasal।'),
 aSL:SN('Superior labial artery','Facial থেকে, মুখের কোণের কাছে','উপরের ঠোঁটে, orbicularis oris আর mucosa-র মাঝে; অন্য পাশের সাথে মিলে ঠোঁটের চারপাশে রিং। Septal শাখা Little\'s area-য়।'),
 aIL:SN('Inferior labial artery','Facial থেকে','নিচের ঠোঁটে।'),
 aLN:SN('Lateral nasal artery','Facial থেকে','নাকের ala আর dorsum।'),
 aSTA:SN('Superficial temporal artery','External carotid-এর শেষ শাখা (parotid-এর ভেতরে)','Tragus-এর সামনে zygomatic arch পার হয়ে উঠে (নাড়ি অনুভব করা যায়), auriculotemporal nerve এর পেছনে; arch-এর ৫ সেমি ওপরে frontal আর parietal শাখায় ভাগ। Transverse facial এর শাখা।'),
 aSTf:SN('Superficial temporal: frontal শাখা','','কপালের দিকে; supraorbital-এর সাথে মেলে।'),
 aSTp:SN('Superficial temporal: parietal শাখা','','Scalp-এর পাশ থেকে vertex।'),
 aTF:SN('Transverse facial artery','Superficial temporal থেকে, parotid-এর ভেতরে','Zygomatic arch আর parotid duct-এর মাঝে সামনে।'),
 aPA:SN('Posterior auricular artery','External carotid থেকে','Auricle-এর পেছনের scalp।'),
 aOcc:SN('Occipital artery','External carotid থেকে','Mastoid-এর নিচ দিয়ে পেছনে, trapezius ফুঁড়ে greater occipital nerve-এর সাথে পেছনের scalp।'),
 aSO:SN('Supraorbital artery','Ophthalmic থেকে (internal carotid)','কপাল আর scalp-এর সামনের অংশ।'),
 aST:SN('Supratrochlear artery','Ophthalmic থেকে (internal carotid)','কপালের মাঝের অংশ। Scalp-এ internal আর external carotid এখানে মেলে।'),
 vFac:SN('Facial vein','Angular vein থেকে শুরু','Facial artery-র পেছনে, তুলনায় সোজা; masseter-এর সামনের কিনারায় mandible পার হয়ে retromandibular vein-এর সামনের ভাগের সাথে মিলে internal jugular-এ। Valve নেই।'),
 vAng:SN('Angular vein','Supratrochlear আর supraorbital vein মিলে','Medial canthus-এ; superior ophthalmic vein-এর সাথে যুক্ত: danger area-র প্রথম পথ।'),
 vOph:SN('Angular থেকে superior ophthalmic vein-এ যোগ','','Orbit-এর ভেতর দিয়ে cavernous sinus-এ।'),
 vDF:SN('Deep facial vein','Facial vein থেকে পেছনে','Buccinator-এর ওপর দিয়ে masseter-এর গভীরে pterygoid plexus-এ: danger area-র দ্বিতীয় পথ।'),
 vSTV:SN('Superficial temporal vein','','Scalp-এর পাশ থেকে নেমে maxillary vein-এর সাথে মিলে retromandibular vein।'),
 vPt:SN('Pterygoid venous plexus','Lateral pterygoid-এর চারপাশে','Emissary vein (foramen ovale ইত্যাদি) দিয়ে cavernous sinus-এর সাথে যুক্ত।',['স্কিম্যাটিক জাল']),
 hsov:{t:'Superior ophthalmic vein',b:'',d:'Orbit থেকে superior orbital fissure দিয়ে cavernous sinus-এ।',l:[SCH]},
 hcav:{t:'Cavernous sinus',b:'',d:'Sella-র দুই পাশে; ভেতরে internal carotid আর abducent, দেয়ালে III, IV, V1, V2। Thrombosis হলে চোখ ফোলা, চোখ বের হয়ে আসা, ophthalmoplegia।',l:[SCH]},
 hrmv:{t:'Retromandibular vein',b:'',d:'Superficial temporal আর maxillary vein মিলে; parotid-এর ভেতরে।',l:[SCH]},
 hijv:{t:'Internal jugular vein',b:'',d:'',l:[SCH]},
 sl1:{t:'S: Skin',b:'স্তর ১',d:`পুরু, চুল আর sebaceous gland-এ ভরা (sebaceous cyst সাধারণ)। নিচের স্তরের সাথে শক্ত করে লাগানো। ${DT}`,l:['পুরুত্ব দ্বিগুণ করে দেখানো']},
 sl2:{t:'C: Dense connective tissue (superficial fascia)',b:'স্তর ২',d:`ঘন আঁশে fat-এর ছোট ছোট খোপ; এখানেই artery, vein, nerve আর lymphatic। Vessel-এর দেয়াল আঁশের সাথে লাগানো, তাই কাটলে চুপসে বন্ধ হয় না, প্রচুর রক্ত পড়ে; চাপ দিয়ে থামাতে হয়। সংক্রমণ ছড়াতে পারে না, তাই ফোলা ছোট কিন্তু ব্যথা বেশি। ${DT}`,l:['পুরুত্ব দ্বিগুণ করে দেখানো']},
 sl3:{t:'A: Aponeurosis (galea aponeurotica)',b:'স্তর ৩',d:`${REG[3].d}`,l:['পুরুত্ব দ্বিগুণ করে দেখানো']},
 sl4:{t:'L: Loose areolar tissue',b:'স্তর ৪, "dangerous area of scalp"',d:`এর ওপর দিয়ে প্রথম তিন স্তর পিছলে নড়ে (scalp-এর অস্ত্রোপচারে flap এখানেই ওঠে, scalping injury-ও)। Emissary vein এই স্তর দিয়ে খুলির ভেতরের sinus-এ যায়, তাই পুঁজ বা রক্ত এখানে জমলে সহজে ছড়ায় আর খুলির ভেতরে সংক্রমণ যেতে পারে। Frontalis-এর হাড়ে লাগা নেই, তাই এখানকার রক্ত সামনে নেমে চোখের পাতায় জমে: black eye। ${DT}`,l:['পুরুত্ব দ্বিগুণ করে দেখানো']},
 sl5:{t:'P: Pericranium',b:'স্তর ৫',d:`খুলির বাইরের periosteum; suture-এ হাড়ের ভেতরের দিকে লেগে থাকে, তাই এর নিচে জমা রক্ত (cephalhaematoma, নবজাতকে) একটা হাড়ের সীমায় আটকে থাকে। ${DT}`,l:['পুরুত্ব দ্বিগুণ করে দেখানো']},
 scA:{t:'Scalp-এর artery (dense connective tissue-এ)',b:'',d:'পাঁচটা artery প্রতি পাশে: সামনে supratrochlear ও supraorbital (internal carotid), পাশে superficial temporal, পেছনে posterior auricular ও occipital (external carotid)। নিচ থেকে উপরে ওঠে, তাই flap-এর গোড়া নিচে রাখতে হয়।',l:['স্কিম্যাটিক']},
 scN:{t:'Scalp-এর nerve (dense connective tissue-এ)',b:'',d:'Sensory: supratrochlear, supraorbital (V1), zygomaticotemporal (V2), auriculotemporal (V3), lesser occipital, greater occipital, third occipital। Motor: facial nerve-এর temporal আর posterior auricular শাখা।',l:['স্কিম্যাটিক']},
 emV:{t:'Emissary vein',b:'Loose areolar tissue থেকে হাড় ফুঁড়ে',d:'Scalp-এর vein-কে খুলির ভেতরের dural venous sinus-এর সাথে যোগ করে (যেমন parietal emissary vein, parietal foramen দিয়ে superior sagittal sinus-এ)। চতুর্থ স্তরের সংক্রমণ এ পথে ভেতরে যায়।',l:['স্কিম্যাটিক']}
};
for(const r in REG){const o=REG[r];STR[o.k]={t:o.t,b:o.b,d:o.d,l:[o.w]}}
for(const k of Object.keys(STR))if(/^(fn|n[A-Z]|a[A-Z]|v[A-Z]|h[a-z])/.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
for(let j=0;j<5;j++)for(const s of 'RL')STR['vPt'+j+s]=STR.vPt;
function lmInfo(id){
 let m=id.match(/^m~(.+)$/);if(m){const r=MUS_REG[m[1]],o=REG[r];return {inf:{t:o.t,b:o.b,d:o.d,l:[o.w]},lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'mus',quiz:true,quizName:o.t.replace(/ \(.*\)$/,''),show:'mus'}}
 m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'part',quiz:false,show:'parts'}}
 if(STR[id]){const o=STR[id];
  const ty=/^sl\d/.test(id)?'layer':/^a/.test(id)||id==='scA'?'art':/^v|^emV|^h[a-z]/.test(id)?'ven':/^fn/.test(id)?'motor':'sens';
  const sh=/^sl\d|^sc|^emV/.test(id)?'scalp':/^fn/.test(id)?'motor':/^n/.test(id)?'sens':'blood';
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:false,show:sh}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'part',quiz:false,show:'none'};
}
const STYLE={muscle:[null,.92],skull:['#ece4d4',1],eye:['#f4f1ea',1],ear:['#e8b89a',1],ncart:['#cfe8f2',1],
 sl1:['#e8b89a',1],sl2:['#f2cf5b',1],sl3:['#efe6cf',1],sl4:['#cfe8f2',1],sl5:['#c9b79c',1]};
const VIEWS={ant:[0,.05,1],lat:[-1,.05,.0001],latL:[1,.05,.0001],aobl:[-.65,.18,.75],post:[0,.1,-1],sup:[0,1,.15]};
const R=k=>k+'R';
const FN=['fnT','fnTe','fnZ','fnB','fnB2','fnM','fnC','fnPA'].map(k=>[R(k),'#f2c230']);
const SENSL=['nSO','nST','nIOp','nIOn','nIOl','nEN','nZT','nZF','nAT','nBu','nMl','nMc','nGA','nLO','nTC','nGO','nTO'].map(k=>[R(k),'#ffd166']);
const BL=['aFac','aSL','aIL','aLN','aSTA','aSTf','aSTp','aTF','aPA','aOcc','aSO','aST'].map(k=>[R(k),'#e0443e']).concat(['vFac','vAng','vSTV','vDF'].map(k=>[R(k),'#4a78e0']));
const B={id:'face',startMode:'mus',PARTS,REG,TERR,CH,STR,MUS_REG,STYLE,views:VIEWS,target:[0,8,0],dist:360,minDist:40,maxDist:1100,innerP:false,
 muscleReal:false,baseColor:'#e8b89a',boneRough:.55,boneLook:{f:.3,b:.25,m:.12,tr:.35,cc:.35,sh:.5},peelBone:false,partLabel:'অংশ',regLabel:'Muscle',terrLabel:'Sensory nerve',
 MK:[['part','অংশ'],['mus','Muscle'],['layer','Scalp-এর স্তর'],['motor','Facial nerve (motor)'],['sens','Sensory nerve'],['art','Artery'],['ven','Vein']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। কোনো muscle দুইবার ট্যাপে (বা চেপে ধরে) সরান।',quizDist:300,
 modes:{
  mus:{paint:'reg',hideBone:true,layers:{muscle:1,mast:1,neckm:1,bone:1,ctx:1},view:['ant',360],card:{t:'Muscles of facial expression',b:'সব second pharyngeal arch থেকে, সবার nerve facial',d:`Subcutaneous muscle: skin-এর নিচে superficial fascia-য়, অন্তত এক মাথা skin-এ লাগে; deep fascia নেই (parotid আর masseter-এর ওপরেরটা ছাড়া)। তিন খোলার (চোখ, নাক, মুখ) চারপাশে sphincter আর dilator হিসেবে সাজানো, আর scalp, কান ও ঘাড়ে। Buccinator-ও এই দলে। Masseter আর temporalis চিবানোর muscle (V3), শুধু তুলনার জন্য। ${DT}`,l:['মেশ '+SCAN,'রং দল অনুযায়ী: কমলা scalp, সবুজ চোখ, বেগুনি নাক, লাল-গোলাপি মুখ']}},
  parts:{paint:'parts',layers:{ctx:1},view:['aobl',360],card:{t:'Scalp আর face-এর অঞ্চল',b:'Skin '+SCAN,d:`Face: কপাল থেকে chin, দুই পাশে কান পর্যন্ত; কপাল আসলে scalp-এর সামনের অংশ। Face-এর skin-এ প্রচুর sebaceous আর sweat gland (acne এখানে), রক্ত বেশি, তাই ক্ষত দ্রুত সারে। ${DT}`,l:[AREA]}},
  scalp:{hideBone:true,layers:{slab:1,bone:1},legend:[['sl1','#e8b89a'],['sl2','#f2cf5b'],['sl3','#efe6cf'],['sl4','#cfe8f2'],['sl5','#c9b79c'],['scA','#e0443e'],['scN','#f2c230'],['emV','#4a78e0']],
   view:[M.slabDir,140,M.slabT],card:{t:'Scalp-এর পাঁচ স্তর: S-C-A-L-P',b:'ডান parietal-এর ওপর সিঁড়ির মতো কাটা',d:`${STR.sl2.d} ${STR.sl4.d}`,l:['স্তর স্কিম্যাটিক, পুরুত্ব দ্বিগুণ','খুলি '+SCAN]}},
  motor:{hideBone:true,layers:{muscle:1,nerve:1,bone:1,ctx:1,mast:1},legend:FN,view:['lat',330],card:{t:'Facial nerve: পাঁচ শাখা',b:'Temporal, Zygomatic, Buccal, Marginal mandibular, Cervical',d:`${STR.fnT.d} মনে রাখার উপায়: "Ten Zebras Bit My Cat"। শাখাগুলো muscle-এর গভীর পৃষ্ঠ দিয়ে ঢোকে (buccinator, mentalis আর levator anguli oris ছাড়া, এগুলোর বাইরের পৃষ্ঠ দিয়ে)। ${DT}`,l:[SCH,'শাখার শেষ বিন্দু যে muscle-এ ঢোকে তার মেশে']}},
  sens:{paint:'terr',boneOp:.72,layers:{sens:1,ctx:1},legend:SENSL,view:['aobl',360],card:{t:'Sensory nerve: কে কোথায়',b:'Face: trigeminal; angle-এর ওপর ছাড়া',d:`Face-এর skin trigeminal-এর তিন ভাগ (V1, V2, V3); শুধু angle of mandible আর parotid-এর ওপরের অংশ great auricular (C2, C3)। Scalp: সামনে V1, পাশে V2 ও V3, পেছনে C2 ও C3। Facial nerve face-এর skin-এ sensory দেয় না। ${DT}`,l:[AREA]}},
  blood:{hideBone:true,layers:{artery:1,vein:1,bone:1,ctx:1},legend:BL,view:['aobl',360],card:{t:'Artery আর vein',b:'Face: মূলত facial; scalp: পাঁচ জোড়া',d:`${STR.aFac.d} Scalp-এর artery-গুলো একে অন্যের সাথে প্রচুর মেলে, তাই আধা-ছেঁড়া scalp flap-ও বেঁচে থাকে। Lymph: face-এর বেশিরভাগ submandibular, চিবুক ও নিচের ঠোঁটের মাঝ submental, কপাল-চোখের পাশ parotid (preauricular); scalp-এর সামনে parotid, পাশে mastoid (retro-auricular), পেছনে occipital node। ${DT}`,l:[SCH]}},
  danger:{paint:'ch',chan:'danger',chLabel:'Danger area',boneOp:.5,layers:{vein:1,deep:1,bone:1},legend:[['vFacR','#4a78e0'],['vAngR','#4a78e0'],['vOphR','#4a78e0'],['hsovR','#4a78e0'],['hcavR','#4a78e0'],['vDFR','#4a78e0'],['vPtR','#4a78e0']],view:['aobl',300],card:CH.danger[1]},
  quiz:{paint:'reg',hideBone:true,layers:{muscle:1,mast:1,neckm:1,bone:1,ctx:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:1.5};
B.lmInfo=lmInfo;window.BONE=B;
}
