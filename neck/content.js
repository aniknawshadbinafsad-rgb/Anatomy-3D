/* Triangles of the neck: লেখা ও কনফিগারেশন। লেখা A.K. Datta, Essentials of Human Anatomy, Head & Neck (খণ্ড ৩)-এর
   side of the neck, anterior triangle আর posterior triangle অধ্যায়ের বিষয়ক্রম অনুযায়ী, নিজের ভাষায়; পৃষ্ঠা নম্বর নেই, বইয়ের সাথে মিলিয়ে নিতে হবে।
   নম্বর pipeline/neck.py-র সাথে মেলে: PARTS = skin-এর triangle, CH.big = বড় ভাগ, REG = muscle। medical term সবসময় English। */
{
const D=window.DATA;
const SCAN='স্ক্যান থেকে';const SCH='স্কিম্যাটিক পথ, আসল muscle আর হাড়ের জায়গা ধরে বসানো';
const SKN='গলার skin স্ক্যানে ব্যবহারযোগ্য ছিল না: নিচের আসল muscle আর হাড় ঘিরে বানানো খোলস। Triangle-এর সীমা আসল muscle-এর কিনারা skin-এ টেনে আঁকা';
const DT='Datta, Head & Neck: triangles of the neck';
const PARTS={
 1:{c:'#e63946',t:'Submental triangle',b:'থুতনির নিচে, মাঝখানে একটাই',d:`সীমা: দুই পাশে দুই digastric-এর anterior belly, নিচে (base) hyoid-এর body, apex থুতনিতে। মেঝে: দুই mylohyoid (মাঝের raphe সহ)। ভেতরে: submental lymph node (৩–৪টা), anterior jugular vein-এর শুরু। Unpaired triangle; কেউ কেউ দুই পাশের অর্ধেক ধরে anterior triangle-এর ভাগ বলেন। ${DT}`},
 2:{c:'#f4a261',t:'Digastric (submandibular) triangle',b:'চোয়ালের নিচে',d:`সীমা: ওপরে mandible-এর নিচের কিনারা (base) আর mastoid পর্যন্ত টানা রেখা, সামনে-নিচে digastric-এর anterior belly, পেছনে-নিচে posterior belly আর stylohyoid। মেঝে: mylohyoid আর hyoglossus (পেছনে middle constrictor-এর একটু)। ভেতরে: submandibular gland (superficial অংশ), submandibular lymph node, facial artery আর vein, hypoglossal nerve, nerve to mylohyoid; পেছনের অংশে external carotid, carotid sheath-এর ওপরের অংশ। ${DT}`},
 3:{c:'#2a9d8f',t:'Carotid triangle',b:'SCM-এর সামনের কিনারার ওপরের অংশে',d:`সীমা: পেছনে sternocleidomastoid-এর anterior border, ওপরে digastric-এর posterior belly আর stylohyoid, সামনে-নিচে omohyoid-এর superior belly। ছাদ: skin, superficial fascia (platysma, transverse cervical nerve-এর শাখা), investing fascia। মেঝে: thyrohyoid, hyoglossus, middle আর inferior constrictor। ভেতরে: common carotid ভাগ হয়ে internal আর external carotid (external-এর superior thyroid, lingual, facial, occipital, ascending pharyngeal শাখা), internal jugular vein আর তার শাখা, vagus আর superior laryngeal-এর দুই শাখা, hypoglossal, ansa cervicalis-এর superior root, accessory nerve, sympathetic chain, deep cervical lymph node। Carotid pulse এখানেই পাওয়া যায়। ${DT}`},
 4:{c:'#457b9d',t:'Muscular triangle',b:'Hyoid-এর নিচে, মাঝরেখার পাশে',d:`সীমা: সামনে মাঝরেখা (hyoid থেকে jugular notch), ওপরে-পেছনে omohyoid-এর superior belly, নিচে-পেছনে sternocleidomastoid-এর anterior border। মেঝে আর ভেতরে: infrahyoid muscle (sternohyoid, sternothyroid), তার নিচে thyroid gland, larynx, trachea, oesophagus। ${DT}`},
 5:{c:'#9d4edd',t:'Occipital triangle',b:'Posterior triangle-এর ওপরের বড় অংশ',d:`Omohyoid-এর inferior belly posterior triangle-কে দুই ভাগ করে; ওপরের বড় ভাগ এটা। ভেতরে: accessory nerve (সবচেয়ে গুরুত্বপূর্ণ), cervical plexus-এর cutaneous শাখা (lesser occipital, great auricular, transverse cervical, supraclavicular), brachial plexus-এর ওপরের trunk, transverse cervical artery, occipital artery (apex-এ), lymph node। ${DT}`},
 6:{c:'#e9c46a',t:'Supraclavicular (subclavian) triangle',b:'Clavicle-এর ঠিক ওপরে',d:`Posterior triangle-এর নিচের ছোট ভাগ: ওপরে omohyoid-এর inferior belly, নিচে clavicle-এর মাঝের এক-তৃতীয়াংশ, সামনে sternocleidomastoid। ভেতরে: subclavian artery-র তৃতীয় অংশ, subclavian vein (প্রায়ই clavicle-এর পেছনে), brachial plexus-এর trunk, suprascapular artery, external jugular vein-এর শেষ অংশ, supraclavicular lymph node। ${DT}`},
 7:{c:'#8d99ae',t:'Sternocleidomastoid region',b:'SCM-এর ওপরের skin',d:`এটা নিজে কোনো triangle নয়: sternocleidomastoid গলার পাশটাকে anterior আর posterior triangle-এ ভাগ করে। এর ওপর দিয়ে তেরছা নামে external jugular vein আর great auricular, transverse cervical nerve। ${DT}`},
 8:{c:'#6d597a',t:'গলার পেছন',b:'Trapezius-এর ওপরের skin',d:`Triangle-এর বাইরে: back of neck (suboccipital region এর গভীরে)। ${DT}`},
 9:{c:'#e8c4a8',t:'মুখ আর বুকের skin',b:'',d:''}
};
const CH={big:{
 1:{c:'#e76f51',t:'Anterior triangle',d:`সীমা: সামনে মাঝরেখা, পেছনে sternocleidomastoid-এর anterior border, ওপরে (base) mandible-এর নিচের কিনারা আর তা থেকে mastoid পর্যন্ত রেখা; apex নিচে jugular notch-এ। Digastric আর omohyoid-এর superior belly একে চার ভাগ করে: submental, digastric, carotid, muscular। ${DT}`,l:[SKN]},
 2:{c:'#8d99ae',t:'Sternocleidomastoid',d:`Sternum আর clavicle থেকে mastoid আর superior nuchal line-এ। দুই বড় triangle-এর মাঝের সীমা। ${DT}`,l:[SKN]},
 3:{c:'#9d4edd',t:'Posterior triangle',d:`সীমা: সামনে sternocleidomastoid-এর posterior border, পেছনে trapezius-এর anterior border, নিচে (base) clavicle-এর মাঝের এক-তৃতীয়াংশ; apex ওপরে superior nuchal line-এ, যেখানে দুই muscle প্রায় মেশে। ছাদ: investing layer of deep cervical fascia। মেঝে (ওপর থেকে নিচে): semispinalis capitis, splenius capitis, levator scapulae, scalenus posterior, scalenus medius (কখনো scalenus anterior), সব prevertebral fascia-য় ঢাকা। Omohyoid-এর inferior belly একে occipital আর supraclavicular ভাগে ভাগ করে। ${DT}`,l:[SKN]},
 4:{c:'#e8c4a8',t:'বাকি skin',d:'',l:[SKN]}
}};
/* REG = muscle। k = মেশের key */
const REG={
 1:{c:'#b5654a',k:'scm',t:'Sternocleidomastoid',b:'দুই বড় triangle-এর সীমা',w:'Sternal head manubrium থেকে, clavicular head clavicle-এর মাঝের এক-তৃতীয়াংশ থেকে; mastoid আর superior nuchal line-এ',d:`Nerve: accessory (motor), C2–C3 (proprioceptive)। এক পাশের কাজ: মাথা সেই পাশে কাত আর মুখ উল্টো দিকে ঘোরানো। দুই পাশ একসাথে: মাথা সামনে ঝোঁকানো; জোরে শ্বাস নিতে সাহায্য। Torticollis (wry neck) এর সংকোচনে। ${DT}`},
 2:{c:'#9c6644',k:'trap',t:'Trapezius (ওপরের অংশ)',b:'Posterior triangle-এর পেছনের সীমা',w:'Superior nuchal line, ligamentum nuchae থেকে clavicle-এর বাইরের এক-তৃতীয়াংশে',d:`Nerve: accessory (motor), C3–C4। কাঁধ ওপরে তোলা। ${DT}`},
 3:{c:'#e9c46a',k:'omo',t:'Omohyoid',b:'Triangle ভাগ করে',w:'Inferior belly scapula-র suprascapular notch-এর কাছ থেকে, intermediate tendon SCM-এর নিচে (fascial sling দিয়ে clavicle-এ বাঁধা), superior belly hyoid-এ',d:`Nerve: ansa cervicalis। Superior belly carotid আর muscular triangle ভাগ করে, inferior belly occipital আর supraclavicular। ${DT}`},
 4:{c:'#c9ada7',k:'sth',t:'Sternohyoid',b:'Muscular triangle',w:'Manubrium থেকে hyoid',d:`Infrahyoid (strap) muscle। Nerve: ansa cervicalis। Hyoid নিচে নামায়। ${DT}`},
 5:{c:'#a68a64',k:'stt',t:'Sternothyroid',b:'Muscular triangle, sternohyoid-এর নিচে',w:'Manubrium থেকে thyroid cartilage-এর oblique line',d:`Nerve: ansa cervicalis। Thyroid gland এর ঠিক নিচে; বড় goitre এই muscle-এর জন্য ওপরে উঠতে পারে না। ${DT}`},
 6:{c:'#7f5539',k:'thh',t:'Thyrohyoid',b:'Carotid triangle-এর মেঝে',w:'Thyroid cartilage-এর oblique line থেকে hyoid',d:`Nerve: C1 (hypoglossal-এর সাথে চলে)। ${DT}`},
 7:{c:'#f28482',k:'digA',t:'Digastric: anterior belly',b:'Submental আর digastric triangle-এর সীমা',w:'Mandible-এর digastric fossa থেকে hyoid-এর intermediate tendon',d:`Nerve: nerve to mylohyoid (V3)। ${DT}`},
 8:{c:'#84a59d',k:'digP',t:'Digastric: posterior belly',b:'Digastric আর carotid triangle-এর সীমা',w:'Mastoid notch থেকে intermediate tendon (hyoid-এ fibrous sling)',d:`Nerve: facial। এর নিচ দিয়ে প্রায় সব বড় vessel আর nerve যায়; সার্জনদের "key muscle"। ${DT}`},
 9:{c:'#f6bd60',k:'myl',t:'Mylohyoid',b:'Submental আর digastric triangle-এর মেঝে',w:'Mandible-এর mylohyoid line থেকে hyoid আর মাঝের raphe',d:`মুখগহ্বরের মেঝে (diaphragma oris)। Nerve: nerve to mylohyoid (V3)। ${DT}`},
 10:{c:'#52796f',k:'styh',t:'Stylohyoid',b:'Posterior belly-র সাথে',w:'Styloid process থেকে hyoid; শেষে digastric tendon-কে ঘিরে দুই ভাগ',d:`Nerve: facial। ${DT}`},
 11:{c:'#bc4749',k:'scA',t:'Scalenus anterior',b:'Posterior triangle-এর গভীরে, "key muscle of the root of the neck"',w:'C3–C6-এর transverse process থেকে প্রথম rib-এর scalene tubercle',d:`সামনে phrenic nerve (prevertebral fascia-র নিচে), transverse cervical আর suprascapular artery, subclavian vein; পেছনে subclavian artery-র দ্বিতীয় অংশ আর brachial plexus-এর root। ${DT}`},
 12:{c:'#a7c957',k:'scM',t:'Scalenus medius',b:'Posterior triangle-এর মেঝে',w:'Cervical transverse process থেকে প্রথম rib',d:`এর সামনে দিয়ে brachial plexus-এর trunk আর subclavian artery বের হয়। ${DT}`},
 13:{c:'#6a994e',k:'scP',t:'Scalenus posterior',b:'Posterior triangle-এর মেঝে',w:'নিচের cervical transverse process থেকে দ্বিতীয় rib',d:`${DT}`},
 14:{c:'#386641',k:'levS',t:'Levator scapulae',b:'Posterior triangle-এর মেঝে',w:'C1–C4-এর transverse process থেকে scapula-র medial border-এর ওপরের অংশ',d:`Nerve: C3–C4 আর dorsal scapular (C5)। ${DT}`},
 15:{c:'#6c584c',k:'splC',t:'Splenius capitis',b:'Posterior triangle-এর মেঝে (ওপরে)',w:'Ligamentum nuchae আর ওপরের thoracic spine থেকে mastoid আর superior nuchal line',d:`${DT}`},
 16:{c:'#a98467',k:'ssC',t:'Semispinalis capitis',b:'Apex-এর কাছে মেঝে',w:'Cervical আর thoracic transverse process থেকে occipital bone',d:`${DT}`}
};
const MUS_REG={};for(const k in REG)MUS_REG[REG[k].k]=+k;
const SN=(t,b,d,l=[SCH])=>({t,b,d:d?`${d} ${DT}`:'',l});
const STR={
 skin:{t:'গলার skin',b:'',d:'',l:[SKN]},
 bones:{t:'হাড়: খুলি, mandible, hyoid, cervical vertebra, clavicle, manubrium, প্রথম rib',b:'',d:'',l:[SCAN]},
 cart:{t:'Thyroid cartilage',b:'Adam\'s apple',d:'',l:[SCAN]},trach:{t:'Trachea',b:'',d:'',l:[SCAN]},oes:{t:'Oesophagus',b:'',d:'',l:[SCAN]},
 plat:{t:'Platysma',b:'Superficial fascia-র ভেতরে পাতলা চওড়া muscle',d:`Deltoid আর pectoralis major-এর ওপরের fascia থেকে উঠে clavicle পার হয়ে mandible আর মুখের নিচের অংশে। Nerve: facial-এর cervical শাখা। এর নিচে external jugular vein আর cervical plexus-এর cutaneous nerve। ${DT}`,l:[SCAN]},
 ccaM:{t:'Common carotid artery (নিচের অংশ)',b:'',d:'',l:[SCAN]},sclA:{t:'Subclavian artery',b:'তৃতীয় অংশ supraclavicular triangle-এ',d:`Scalenus anterior-এর বাইরের কিনারা থেকে প্রথম rib-এর বাইরের কিনারা পর্যন্ত তৃতীয় অংশ; এখানে প্রথম rib-এর ওপর চেপে ধরে রক্তপাত থামানো যায়। ${DT}`,l:[SCAN]},
 ijvM:{t:'Internal jugular vein (নিচের অংশ)',b:'',d:'',l:[SCAN]},sclV:{t:'Subclavian vein',b:'',d:'',l:[SCAN]},bcv:{t:'Brachiocephalic vein',b:'IJV + subclavian মিলে',d:'',l:[SCAN]},
 cca:SN('Common carotid artery','Carotid sheath-এ, thyroid cartilage-এর ওপরের কিনারায় ভাগ হয়','ডান দিকে brachiocephalic থেকে, বাঁ দিকে arch of aorta থেকে। Thyroid cartilage-এর ওপরের কিনারার সমান উঁচুতে (C3–C4) internal আর external carotid-এ ভাগ। ভাগের জায়গায় carotid sinus (baroreceptor) আর carotid body (chemoreceptor)। C6-এর carotid (Chassaignac\'s) tubercle-এ চেপে ধরা যায়।'),
 ica:SN('Internal carotid artery','গলায় কোনো শাখা নেই','External carotid-এর পেছনে-বাইরে থেকে শুরু করে ওপরে উঠে carotid canal দিয়ে খুলিতে।'),
 eca:SN('External carotid artery','Carotid triangle-এ সামনের দিকে শাখা দেয়','প্রথমে internal-এর সামনে-ভেতরে, তারপর বাইরে। Carotid triangle-এ শাখা: superior thyroid, lingual, facial (সামনে), occipital (পেছনে), ascending pharyngeal (ভেতরে)।'),
 stA:SN('Superior thyroid artery','External carotid-এর প্রথম শাখা','নিচে নেমে thyroid gland-এর ওপরের মেরুতে; external laryngeal nerve এর কাছ দিয়ে চলে।'),
 lingA:SN('Lingual artery','Hyoid-এর বড় শিং-এর সমান উঁচুতে','Hypoglossal nerve এর ওপর দিয়ে লুপ করে hyoglossus-এর গভীরে জিহ্বায়।'),
 facA:SN('Facial artery','Digastric triangle-এ','Posterior belly-র নিচ দিয়ে submandibular gland-এর পেছনের অংশে খাঁজ কেটে mandible-এর নিচের কিনারা ঘুরে (masseter-এর সামনে) মুখে ওঠে।'),
 occA:SN('Occipital artery','পেছনের শাখা','Posterior belly-র নিচের কিনারা ধরে পেছনে; posterior triangle-এর apex পার হয়ে scalp-এ।'),
 ijv:SN('Internal jugular vein','Carotid sheath-এ, artery-র বাইরে','Jugular foramen থেকে sigmoid sinus-এর ধারাবাহিকতা হিসেবে শুরু, sternoclavicular joint-এর পেছনে subclavian-এর সাথে মিলে brachiocephalic vein। পাশে deep cervical lymph node-এর শিকল।'),
 facV:SN('Facial vein','Submandibular gland-এর ওপর দিয়ে','Retromandibular-এর সামনের ভাগের সাথে মিলে common facial vein হয়ে IJV-তে।'),
 ejv:SN('External jugular vein','SCM-এর ওপর দিয়ে তেরছা, platysma-র নিচে','Angle of mandible-এর একটু নিচে-পেছনে retromandibular-এর পেছনের ভাগ আর posterior auricular vein মিলে শুরু। SCM-এর ওপর দিয়ে নেমে clavicle-এর প্রায় ২.৫ সেমি ওপরে deep fascia ফুঁড়ে supraclavicular triangle-এ subclavian vein-এ পড়ে। ফোঁড়ার জায়গায় fascia-র সাথে আটকে থাকে: কাটলে vein চুপসে যায় না, বাতাস ঢুকে air embolism হতে পারে। Right heart failure-এ ফুলে দেখা যায়।'),
 ajv:SN('Anterior jugular vein','মাঝরেখার কাছে','Submental অঞ্চলে শুরু, মাঝরেখার পাশে নেমে sternum-এর ওপরে suprasternal space-এ দুই পাশের vein jugular arch দিয়ে যুক্ত। তারপর SCM-এর গভীর দিয়ে বাইরে গিয়ে external jugular-এ।'),
 cn10:SN('Vagus nerve (X)','Carotid sheath-এ, artery আর vein-এর মাঝে পেছনে','গলায় শাখা: pharyngeal, superior laryngeal, cardiac; ডান দিকে recurrent laryngeal subclavian artery ঘুরে ওঠে।'),
 cn12:SN('Hypoglossal nerve (XII)','Carotid triangle আর digastric triangle পার হয়','Internal আর external carotid-এর বাইরে দিয়ে সামনে বাঁক নিয়ে (occipital artery-র sternocleidomastoid শাখার নিচে লুপ) lingual artery-র ওপর দিয়ে hyoglossus-এর ওপর জিহ্বায়। এর সাথে চলা C1-এর আঁশ ansa-র superior root আর thyrohyoid-এর nerve দেয়।'),
 sln:SN('Superior laryngeal nerve','Vagus-এর শাখা','ICA-র পেছন দিয়ে নেমে internal (sensory, thyrohyoid membrane ফুঁড়ে) আর external (cricothyroid-এর motor, superior thyroid artery-র কাছে) শাখায় ভাগ।'),
 cn11:SN('Accessory nerve (XI, spinal অংশ)','Posterior triangle-এর সবচেয়ে গুরুত্বপূর্ণ জিনিস','SCM-এর গভীরে ঢুকে একে supply করে, SCM-এর posterior border-এর ওপর আর মাঝের এক-তৃতীয়াংশের সংযোগে বের হয়ে posterior triangle-এর ছাদের ঠিক নিচে (খুব superficial) তেরছা নেমে trapezius-এর anterior border-এর নিচের এক-তৃতীয়াংশে (clavicle-এর প্রায় ৫ সেমি ওপরে) ঢোকে। Lymph node biopsy-তে কাটা পড়লে trapezius পক্ষাঘাত: কাঁধ ঝুলে পড়ে, মাথার ওপরে হাত তোলা কঠিন।'),
 ansaS:SN('Ansa cervicalis: superior root','C1, hypoglossal-এর সাথে এসে','Carotid sheath-এর সামনে দিয়ে নামে।'),
 ansaI:SN('Ansa cervicalis: inferior root','C2, C3','IJV-এর বাইরে বা পেছন দিয়ে ঘুরে এসে superior root-এর সাথে carotid sheath-এর সামনে লুপ বানায়। লুপ থেকে sternohyoid, sternothyroid আর omohyoid-এর nerve।'),
 nLO:SN('Lesser occipital nerve (C2)','Erb\'s point থেকে ওপরে','SCM-এর posterior border ধরে উঠে কানের পেছনের scalp-এ।'),
 nGA:SN('Great auricular nerve (C2, C3)','SCM-এর ওপর দিয়ে কানের দিকে','EJV-এর সমান্তরালে উঠে parotid, কানের লতি আর angle of mandible-এর skin-এ।'),
 nTC:SN('Transverse cervical nerve (C2, C3)','SCM-এর ওপর দিয়ে সামনে','EJV-এর গভীর দিয়ে আড়াআড়ি সামনে গিয়ে anterior triangle-এর skin-এ।'),
 nSCm:SN('Supraclavicular nerve: medial (C3, C4)','Clavicle পার হয়ে নিচে','Sternoclavicular joint আর বুকের ওপরের skin। Diaphragm-এর জ্বালায় (phrenic-ও C4) কাঁধের ডগায় ব্যথা লাগে, কারণ এই skin-ও C4 segment-এর (referred pain)।'),
 nSCi:SN('Supraclavicular nerve: intermediate (C3, C4)','',''),
 nSCl:SN('Supraclavicular nerve: lateral (C3, C4)','কাঁধের ওপর',''),
 erb:{t:'Erb\'s point (nerve point of the neck)',b:'SCM-এর posterior border-এর মাঝামাঝি',d:`Cervical plexus-এর চার cutaneous শাখা এখান দিয়ে একসাথে বের হয়: lesser occipital, great auricular, transverse cervical, supraclavicular। এখানে local anaesthetic দিলে গলার পাশের skin অবশ হয় (cervical plexus block)। ${DT}`,l:['বিন্দু']},
 phr:SN('Phrenic nerve (C3, C4, C5)','Scalenus anterior-এর সামনে','Prevertebral fascia-র নিচে scalenus anterior-এর ওপর দিয়ে বাইরে থেকে ভেতরে নেমে subclavian vein-এর পেছন দিয়ে বুকে। Diaphragm-এর একমাত্র motor nerve। "C3, 4, 5 keeps the diaphragm alive"।'),
 bpU:SN('Brachial plexus: upper trunk (C5, C6)','Scalenus anterior আর medius-এর মাঝ দিয়ে','তিন trunk posterior triangle-এর নিচের অংশে, subclavian artery-র ওপরে-পেছনে। Supraclavicular brachial plexus block এখানে দেওয়া হয়। Upper trunk-এ আঘাত: Erb\'s palsy (waiter\'s tip)।'),
 bpM:SN('Brachial plexus: middle trunk (C7)','',''),
 bpL:SN('Brachial plexus: lower trunk (C8, T1)','প্রথম rib-এর ওপর, subclavian artery-র পেছনে','Cervical rib থাকলে চাপ পড়ে (thoracic outlet syndrome); আঘাতে Klumpke\'s palsy।'),
 tca:SN('Transverse cervical artery','Thyrocervical trunk থেকে','Scalenus anterior আর phrenic-এর সামনে দিয়ে আড়াআড়ি posterior triangle পার হয়ে trapezius-এর গভীরে।'),
 ssa:SN('Suprascapular artery','Thyrocervical trunk থেকে','Clavicle-এর ঠিক পেছন দিয়ে বাইরে গিয়ে scapula-র suprascapular notch-এর কাছে; scapular anastomosis-এ অংশ নেয়।'),
 nJD:{t:'Jugulodigastric node',b:'Digastric-এর posterior belly যেখানে IJV পার হয়',d:`Upper deep cervical node-এর প্রধান: tonsil-এর lymph এখানে আসে; tonsillitis-এ angle of mandible-এর নিচে ফোলা আর ব্যথা। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 nDC:{t:'Deep cervical lymph node',b:'IJV-এর পাশে শিকল',d:`মাথা আর গলার সব lymph শেষে এখানে আসে; এখান থেকে jugular trunk। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 nJO:{t:'Jugulo-omohyoid node',b:'Omohyoid যেখানে IJV পার হয়',d:`জিহ্বার lymph (বিশেষ করে ডগা) এখানে আসে। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 nSM:{t:'Submental lymph node',b:'Submental triangle-এ',d:`থুতনি, নিচের ঠোঁটের মাঝের অংশ, মুখের মেঝের সামনের অংশ আর জিহ্বার ডগার lymph। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 nSMd:{t:'Submandibular lymph node',b:'Submandibular gland-এর ওপরে',d:`মুখের বেশিরভাগ, নাকের সামনের অংশ, দাঁত, মাড়ি আর জিহ্বার পাশের lymph। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 nSCv:{t:'Supraclavicular node (বাঁ দিকে Virchow\'s node)',b:'বাঁ supraclavicular triangle-এ, IJV আর subclavian-এর সংযোগের কাছে',d:`পেটের (বিশেষ করে stomach-এর) ক্যান্সার thoracic duct হয়ে এখানে ছড়াতে পারে: বাঁ supraclavicular fossa-য় শক্ত node (Troisier's sign)। ${DT}`,l:['বিন্দু স্কিম্যাটিক']},
 smg:{t:'Submandibular gland',b:'Digastric triangle-এর প্রধান জিনিস',d:`Superficial অংশ digastric triangle-এ mylohyoid-এর ওপর, deep অংশ mylohyoid-এর পেছনের কিনারা ঘুরে মুখের মেঝেতে; duct (Wharton's) জিহ্বার নিচে খোলে। Facial artery এর পেছনের অংশে খাঁজ কাটে, facial vein এর ওপর দিয়ে যায়। Secretomotor: chorda tympani, submandibular ganglion। ${DT}`,l:['Gland স্ক্যানে নেই: digastric triangle-এর ভেতরে আকার আর জায়গা স্কিম্যাটিক']},
 hyoid:{t:'Hyoid bone',b:'C3-এর সমান উঁচুতে',d:`Submental আর muscular triangle-এর মাঝের সীমা; suprahyoid আর infrahyoid muscle এতে লাগে। ${DT}`,l:[SCAN]},
 notch:{t:'Jugular (suprasternal) notch',b:'Anterior triangle-এর apex',d:`${DT}`,l:[SCAN]},
 mastoid:{t:'Mastoid process',b:'SCM লাগে; anterior triangle-এর base এখান পর্যন্ত',d:`${DT}`,l:[SCAN]}
};
for(const r in REG){const o=REG[r];STR[o.k]={t:o.t,b:o.b,d:o.d,l:[o.w,SCAN]}}
const TUBE=/^(cca|ica|eca|stA|lingA|facA|occA|ijv|facV|ejv|ajv|cn10|cn12|sln|cn11|ansa[SIB]|n(LO|GA|TC|SCm|SCi|SCl)|phr|bp[UML]|tca|ssa)$/;
for(const k of Object.keys(STR))if(TUBE.test(k)){STR[k+'R']=STR[k];STR[k+'L']=STR[k]}
STR.ansaBR=STR.ansaBL=STR.ansaI;
const SHOW={cca:'ant',ica:'ant',eca:'ant',stA:'ant',lingA:'ant',facA:'ant',occA:'ant',ijv:'ant',facV:'ant',cn10:'ant',cn12:'ant',sln:'ant',ansaS:'ant',ansaI:'ant',smg:'ant',
 nJD:'ant',nDC:'ant',nJO:'ant',nSM:'ant',nSMd:'ant',cn11:'post',phr:'post',bpU:'post',tca:'post',ssa:'post',nSCv:'post',ejv:'skin',ajv:'skin',nLO:'skin',nGA:'skin',nTC:'skin',nSCm:'skin',nSCi:'skin',nSCl:'skin',erb:'skin'};
function lmInfo(id){
 let m=id.match(/^m~(.+)$/);if(m){const r=MUS_REG[m[1]],o=REG[r];return {inf:{t:o.t,b:o.b,d:o.d,l:[o.w]},lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'mus',quiz:true,quizName:o.t,show:'mus'}}
 m=id.match(/^p~(\d+)$/);if(m){const o=PARTS[m[1]];return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:'tri',quiz:+m[1]<7,quizName:o.t.replace(/ \(.*\)$/,''),show:'tri'}}
 const base=id.replace(/[RL]$/,'');
 if(STR[id]){const o=STR[id];
  const ty=/^(cca|ica|eca|stA|lingA|facA|occA|tca|ssa)$/.test(base)?'art':/^(ijv|facV|ejv|ajv)$/.test(base)?'ven':/^(n(LO|GA|TC|SC.)|erb)$/.test(base)?'cut':/^(cn|sln|ansa|phr|bp)/.test(base)?'nerve':/^n[A-Z]/.test(base)?'node':base==='smg'?'gland':'bone';
  const q=/^(cca|ica|eca|ijv|ejv|cn10|cn11|cn12|phr|bpU|nGA|erb|smg|nJD|tca|hyoid)$/.test(base);
  return {inf:o,lab:o.t.replace(/ \(.*\)$/,''),kind:'lm',type:ty,quiz:q,quizName:o.t.replace(/ \(.*\)$/,''),show:SHOW[base]||'tri'}}
 return {inf:{t:id,b:'',d:''},lab:id,kind:'lm',type:'bone',quiz:false,show:'none'};
}
const STYLE={muscle:[null,.92],bones:['#ece4d4',1],cart:['#cfe0d8',1],trach:['#cfe0d8',1],oes:['#d99a8b',.9],plat:['#d68c6c',.55],smg:['#d4a5c9',1],
 ccaM:['#e0443e',1],sclA:['#e0443e',1],ijvM:['#4a78e0',1],sclV:['#4a78e0',1],bcv:['#4a78e0',1]};
const VIEWS={ant:[0,.08,1],lat:[-1,.08,.0001],latL:[1,.08,.0001],aobl:[-.7,.12,.7],inf:[-.25,-.75,.6],pobl:[-.75,.15,-.6]};
const R=k=>k+'R';
const NV='#f2c230',AR='#e0443e',VE='#4a78e0',CU='#ffd166',ND='#90be6d';
const L_ANT=[[R('cca'),AR],[R('ica'),AR],[R('eca'),AR],[R('stA'),AR],[R('lingA'),AR],[R('facA'),AR],[R('ijv'),VE],[R('facV'),VE],[R('cn10'),NV],[R('cn12'),NV],[R('ansaS'),NV],[R('ansaI'),NV],['smg','#d4a5c9'],['nJD',ND]];
const L_POST=[[R('cn11'),NV],[R('phr'),NV],[R('bpU'),NV],[R('bpM'),NV],[R('bpL'),NV],[R('tca'),AR],[R('ssa'),AR],['sclA',AR],['sclV',VE],['nSCv',ND]];
const L_SK=[[R('ejv'),VE],[R('ajv'),VE],['erb',CU],[R('nLO'),CU],[R('nGA'),CU],[R('nTC'),CU],[R('nSCm'),CU],[R('nSCi'),CU],[R('nSCl'),CU]];
const B={id:'neck',startMode:'tri',PARTS,REG,CH,STR,MUS_REG,STYLE,views:VIEWS,target:[0,0,0],dist:330,minDist:60,maxDist:1100,innerP:false,
 muscleReal:false,baseColor:'#e8c4a8',boneRough:.7,boneLook:{f:.25,b:.2,m:.1,tr:.3,cc:.3,sh:.45},peelBone:false,partLabel:'Triangle',regLabel:'Muscle',
 MK:[['tri','Triangle'],['mus','Muscle'],['art','Artery'],['ven','Vein'],['nerve','Nerve'],['cut','Cutaneous nerve'],['node','Lymph node'],['gland','Gland'],['bone','হাড়']],
 mkNote:'বিন্দুতে বা মডেলে ট্যাপ করলে নাম আসে। সব কিছু দুই পাশেই আছে; বিন্দু শুধু ডান পাশে।',quizDist:340,
 modes:{
  tri:{paint:'parts',layers:{},view:['aobl',330],card:{t:'গলার triangle',b:'SCM গলার পাশকে দুই বড় ভাগে ভাগ করে, ছোট muscle সেগুলোকে আরও ভাগ করে',d:`Anterior triangle: submental (মাঝে একটা), digastric, carotid, muscular। Posterior triangle: occipital আর supraclavicular। ${DT}`,l:[SKN]}},
  big:{paint:'ch',chan:'big',chLabel:'বড় ভাগ',layers:{},view:['lat',330],card:{t:'Anterior আর posterior triangle',b:'Sternocleidomastoid মাঝের সীমা',d:`${CH.big[1].d} ${CH.big[3].d}`,l:[SKN]}},
  mus:{paint:'reg',boneOp:.18,layers:{muscle:1,bone:1},view:['aobl',330],card:{t:'সীমা আর মেঝের muscle',b:'Skin স্বচ্ছ; muscle রঙিন',d:`Triangle-এর সীমা: sternocleidomastoid, trapezius, digastric-এর দুই belly, omohyoid-এর দুই belly। মেঝে: anterior triangle-এ mylohyoid, hyoglossus, thyrohyoid, constrictor, infrahyoid muscle; posterior triangle-এ semispinalis capitis, splenius capitis, levator scapulae, তিন scalene। ${DT}`,l:[SCAN]}},
  skin:{boneOp:.55,layers:{plat:1,sv:1,cut:1},legend:L_SK,view:['aobl',300],card:{t:'Superficial fascia: platysma, superficial vein, cutaneous nerve',b:'Skin-এর ঠিক নিচে',d:`${STR.plat.d} ${STR.ejv.d} Cervical plexus-এর cutaneous শাখা সব Erb's point দিয়ে বের হয় (SCM-এর posterior border-এর মাঝামাঝি): lesser occipital ওপরে, great auricular কানের দিকে, transverse cervical সামনে, supraclavicular নিচে।`,l:[SCH]}},
  ant:{boneOp:.16,layers:{artery:1,vein:1,nerve:1,node:1,gland:1,bone:1},legend:L_ANT,view:['aobl',290],card:{t:'Anterior triangle-এর ভেতরে',b:'Carotid sheath আর তার চারপাশ',d:`${PARTS[3].d} ${PARTS[2].d} Carotid sheath-এ: common আর internal carotid ভেতরে, internal jugular vein বাইরে, vagus দুইয়ের মাঝে পেছনে; ansa cervicalis sheath-এর সামনে, sympathetic chain পেছনে (sheath-এর বাইরে)।`,l:[SCH]}},
  post:{boneOp:.16,layers:{nerve:1,artery:1,vein:1,node:1,muscle:1,bone:1},legend:L_POST,view:['lat',300],card:{t:'Posterior triangle-এর ভেতরে',b:'Accessory nerve আর brachial plexus',d:`${PARTS[5].d} ${PARTS[6].d} ${STR.cn11.d}`,l:[SCH]}},
  quiz:{paint:'parts',boneOp:.4,layers:{muscle:1,bone:1,artery:1,vein:1,nerve:1,cut:1,sv:1,node:1,gland:1}}
 },relLegend:[],relLabels:[],muscleLabels:[],mkLift:2};
B.lmInfo=lmInfo;window.BONE=B;
}
