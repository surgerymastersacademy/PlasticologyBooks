// data.js — Plasticology 2nd Edition 2026
// Book facts follow the official Volume 1–3 index PDFs and the platform's booksData.js.
// Sample pages are watermarked images in assets/pages/<folder>/NN.webp (no PDFs are published)
const SAMPLE_PAGES = { v1: { samples: 9, index: 25, intro: 2 }, v2: { samples: 6, index: 24, intro: 1 }, v3: { samples: 9, index: 32, intro: 1 }, series: { intro: 2 } };

const BOOKS = [
  {
    id: 'book1', first: 1, show: 3,
    title: 'Volume 1',
    subtitle: 'Fundamentals · Burns · Skin · Breast',
    color: '#8E1B2B',
    cover:      'assets/v1-front.webp',
    backCover:  'assets/v1-back.webp',
    chapters: [
      'Principles & History of Plastic Surgery',
      'Skin Anatomy, Physiology & Wound Healing',
      'Flaps — Classification, Design & Management',
      'Grafts — Skin, Bone, Cartilage, Composite, Fat, Tendon & Nerve',
      'Tissue Expansion, NPWT, Lasers & Biomaterials',
      'Anesthesia & Modern Technology in Plastic Surgery',
      'Burn — Pathophysiology, Resuscitation & Acute Care',
      'Specialized Burn Categories',
      'Burn Reconstruction',
      'Skin Lesions & Cutaneous Malignancies',
      'Vascular Anomalies, Lymphedema & Tattoos',
      'Breast — Anatomy, Development & Clinical Evaluation',
      'Male Breast Pathologies',
      'Breast Tumors — Benign, Premalignant & Malignant',
      'Breast Reconstruction & Nipple-Areolar Reconstruction',
      'Reduction, Augmentation & Mastopexy',
      'Ethics, The Law & Medical Statistics',
      'Exam Strategy — Written & MCQ',
    ],
  },
  {
    id: 'book2', first: 19, show: 27,
    title: 'Volume 2',
    subtitle: 'Trunk · Lower Limb · Genitourinary · Hand & Upper Extremity',
    color: '#B08A1E',
    cover:      'assets/v2-front.webp',
    backCover:  'assets/v2-back.webp',
    chapters: [
      'Thoracic Reconstruction',
      'Abdominal Reconstruction',
      'Pressure Sores — Diagnosis & Management',
      'Lower Limb Trauma & Reconstruction',
      'Chronic Ulcers & The Diabetic Foot',
      'Necrotizing Soft Tissue Infections (NSTI)',
      'Genitourinary Reconstruction & Gender Affirmation Surgery',
      'Hand & Wrist Examination, Applied Anatomy & Basic Principles',
      'Tendon Injuries & Pathologies',
      'Amputation, Replantation, Fingertip & Nail Bed Injuries',
      'Principles of Microsurgery, Replantation & Hand Transplantation',
      'Nerve Injuries, Compression Syndromes & Tendon Transfers',
      'Fractures & Dislocations of the Hand & Wrist',
      'Congenital Upper Extremity Anomalies & Thumb Reconstruction',
      'Brachial Plexus Injury',
      'Hand Infections, Compartment Syndrome & High-Pressure Injection Injuries',
      "Rheumatoid Arthritis, Osteoarthritis, Dupuytren's Contracture & Hand Tumors",
    ],
  },
  {
    id: 'book3', first: 36, show: 50,
    title: 'Volume 3',
    subtitle: 'Head & Neck · Aesthetic Surgery',
    color: '#2B3C9E',
    cover:      'assets/v3-front.webp',
    backCover:  'assets/v3-back.webp',
    chapters: [
      'Head & Neck Embryology',
      'Congenital Ear & Otoplasty',
      'Cleft Lip & Congenital Nasal Anomalies',
      'Cleft Palate & Velopharyngeal Insufficiency',
      'Craniosynostosis, Craniofacial Clefts & Distraction Osteogenesis',
      'Face & Neck Anatomy & Facial Paralysis',
      'Head & Neck Masses & Swellings',
      'Head & Neck SCC — Workup, Staging & Treatment',
      'Head & Neck Reconstruction by Anatomic Region',
      'Facial Trauma & Skeletal Fractures',
      'Orthognathic Surgery',
      'Scalp, Calvarial, Eyelid & Nasal Reconstruction',
      'Lip & Cheek Reconstruction & Surgical Treatment of Migraine',
      'Facial Analysis & Facelift',
      'Blepharoplasty, Brow Lift & Rhinoplasty',
      'Genioplasty',
      'Body Contouring, Liposuction & Fat Injection',
      'Gluteal Augmentation & Body Lift',
      'Nonoperative Facial Rejuvenation, Fillers & Botox',
      'Noninvasive Body Contouring, Hair Transplantation & Female Genital Plastic Surgery',
      'Complications, Pain Management & Body Dysmorphic Disorder',
    ],
  },
];

const POPULAR = ['Rhinoplasty', 'Burn resuscitation', 'Flexor tendon', 'DIEP', 'Cleft lip', 'Melanoma', 'Facelift', 'Brachial plexus'];

// Pages shown under the loupe: vol + page number inside that volume's Samples PDF
const PAGES = [
  { vol: 3, n: 4, en: 'Tracheostomy tubes, side by side', ar: 'أنواع أنابيب الـ Tracheostomy جنب بعض' },
  { vol: 2, n: 3, en: 'Claw hand, with Arabic notes', ar: 'الـ Claw hand بحواشي عربي' },
  { vol: 1, n: 5, en: 'Degrees of burn in one table', ar: 'درجات الحروق في جدول واحد' },
  { vol: 1, n: 9, en: 'Breast implant planes', ar: 'مستويات وضع الـ Breast implant' },
  { vol: 2, n: 5, en: 'Ossification centres', ar: 'مراكز التعظّم Ossification centres' },
  { vol: 3, n: 8, en: 'Botulinum toxin dilution chart', ar: 'جدول تخفيف الـ Botulinum toxin' },
  { vol: 1, n: 3, en: 'Tissue expanders', ar: 'أنواع الـ Tissue expanders' },
  { vol: 3, n: 9, en: 'Hair transplantation, FUE and FUT', ar: 'زراعة الشعر FUE و FUT' },
];

// From the author's preface to the 2nd edition
const NEW_TOPICS = ['Basic Surgical Skills', 'AI & Robotics', '3D Technology', 'Regenerative Medicine', 'Aesthetic Medicine & Injectables', 'Advanced Microsurgery', 'Advances in Facial Rejuvenation', 'Advances in Rhinoplasty', 'Patient Safety & ERAS', 'Pain Management', 'The Business of Plastic Surgery'];

const FEATURES = [
  { n: '12,700+', en: 'MCQs with explanations', ar: 'سؤال MCQ مع الشرح' },
  { n: '8,000+', en: 'OSCE stations', ar: 'محطة OSCE' },
  { n: '840', en: 'essay questions', ar: 'سؤالًا مقاليًا' },
  { n: '250+', en: 'hours of video, updated and upgraded regularly: 16 modules, 700 lectures and mini-lectures, and a special Skill Lab', ar: 'ساعة فيديو تُحدَّث وتُطوَّر باستمرار: 16 موديولًا، و700 محاضرة ومحاضرة مصغّرة، ومعمل مهارات خاص' },
  { n: '200+', en: 'hours of Plasticology FM audio lectures, explained differently from the video course', ar: 'ساعة محاضرات صوتية على Plasticology FM، بطريقة شرح مختلفة عن الكورس المرئي' },
  { n: '100', en: 'question timed mock exams', ar: 'سؤالًا في امتحان تجريبي موقوت' },
];

const VIDEOS = [
  { id: 'T1fNVowQjps', en: 'What should I study?', ar: 'أذاكر إيه؟' },
  { id: 'k74JEGIbDiI', en: 'Which book should I use?', ar: 'أذاكر من أي كتاب؟' },
  { id: 'XvL51WUZg2M', en: 'How do I plan my study?', ar: 'أنظّم مذاكرتي إزاي؟' },
];

const COUNTRY = { eg: ['مصر', 'Egypt'], ly: ['ليبيا', 'Libya'], iq: ['العراق', 'Iraq'], jo: ['الأردن', 'Jordan'], sa: ['السعودية', 'Saudi Arabia'], kw: ['الكويت', 'Kuwait'], om: ['عُمان', 'Oman'], ye: ['اليمن', 'Yemen'], bh: ['البحرين', 'Bahrain'], ae: ['الإمارات', 'UAE'] };
// Genuine reader reviews (shown with initials only)
const REVIEWS = [
  { name: 'د. أ. م.', c: 'eg', from: 'زمالة مصرية', quote: 'بصراحة يا جماعة، إبداع مصري يفوق العالمية! الكتاب ده مش مجرد مرجع، ده كورس كامل شارح نفسه. كل حاجة مترتبة والتنظيم خرافي.' },
  { name: 'د. س. ع.', c: 'ly', from: 'ماجستير جراحة تجميل', quote: 'الكتاب هذا هلبا ممتاز، شامل المنهج كله ومفيشي حاجة ناقصة. أحلى شي الحواشي العربية اللي تسهل الفهم.' },
  { name: 'د. ر. خ.', c: 'jo', from: 'بورد أردني', quote: 'عنجد إشي بيرفع الراس. الكتاب مرتب بطريقة بتخليك تحفظ المعلومة من أول مرة.' },
  { name: 'د. ف. ح.', c: 'eg', from: 'طبيب مقيم', quote: 'الكتاب تحفة فنية وعلمية. بنصح بيه أي حد في رحلته في جراحة التجميل.' },
  { name: 'د. ح. أ.', c: 'eg', from: 'طبيب مقيم', quote: 'أجمل حاجة هي التكامل بين الكتاب والمنصة. الروح المصرية في الشرح بتخلي أصعب معلومة توصل بسهولة.' },
  { name: 'د. ف. ا', c: 'sa', from: 'بورد سعودي', quote: 'من السعودية أحيي الدكتور بيشوي. الجداول في الكتاب قصة ثانية، تلخص فصول كاملة بطريقة بصرية مذهلة.' },
  { name: 'د. إ. المنصوري', c: 'ly', from: 'بورد ليبي', quote: 'الكتاب مع المنصة منظومة متكاملة. ما سبتوش حاجة للصدفة. شغل نظيف هلبا. تحية من طرابلس.' },
  { name: 'د. ك. س.', c: 'eg', from: 'زمالة مصرية', quote: 'كنت بستخدم المنصة من فترة، ولما جبت الكتاب حسيت إن الصورة كملت. دكتور بيشوي عمل معادلة صعبة ومحدش عملها قبله.' },
  { name: 'د. هـ. العبدالله', c: 'kw', from: 'بورد كويتي', quote: 'الجداول المنظمة والحواشي العربية بالكتاب سهلت عليّ المراجعة بشكل كبير. إبداع مصري أصيل.' },
  { name: 'د. ز. طارق', c: 'iq', from: 'طبيب مقيم', quote: 'شرح دكتور بيشوي بيه روح مصرية حلوة، يوصل الفكرة ببساطة وبدون تعقيد. الكتاب والمنصة واحد يكمل الثاني.' },
  { name: 'د. م. ا', c: 'om', from: 'بورد عماني', quote: 'أعجبني جدًا ربط الكتاب بالمنصة التفاعلية. أقرأ الفصل ثم أتوجه مباشرة لحل الأسئلة المتعلقة به.' },
  { name: 'د. ر. فؤاد', c: 'eg', from: 'ماجستير جراحة تجميل', quote: 'الجداول في الكتاب عبقرية، بتلخص صفحات طويلة في مكان واحد. ولما تحتاج تفاصيل أكتر بتلاقيها في شرح دكتور بيشوي على المنصة.' },
  { name: 'د. ع. صالح', c: 'ye', from: 'بورد عربي', quote: 'الروح المصرية في الشرح خفيفة على القلب وتساعد على الفهم. الكتاب مع المنصة ثنائي لا يقهر لأي امتحان.' },
  { name: 'د. ل. المغربي', c: 'ly', from: 'طبيب مقيم', quote: 'أكثر ما يميز Plasticology هو التكامل. الكتاب للدراسة العميقة والمنصة للتطبيق والمراجعة.' },
  { name: 'د. و. الأحمد', c: 'jo', from: 'ماجستير جراحة تجميل', quote: 'الكتاب والمنصة مع بعض أفضل طريقة للمذاكرة. إبداع دكتور بيشوي واضح في كل تفصيلة.' },
  { name: 'د. ب. ناصر', c: 'bh', from: 'بورد عربي', quote: 'الجداول المنظمة في الكتاب تختصر الكثير من الوقت. دكتور بيشوي قدم لنا عملاً متكاملاً بروح مصرية أصيلة.' },
  { name: 'د. ش. السيد', c: 'eg', from: 'زمالة مصرية', quote: 'المنصة والكتاب وجهان لعملة واحدة. شرح دكتور بيشوي الرائع والجداول المنظمة جعلوا المذاكرة أسهل وأمتع.' },
  { name: 'د. ق. العاني', c: 'iq', from: 'بورد عراقي', quote: 'تناغم الكتاب مع المنصة فكرة عظيمة. طريقة دكتور بيشوي في الشرح مميزة وبها روح مصرية لطيفة.' },
  { name: 'د. أ. سالم', c: 'ly', from: 'ماجستير جراحة تجميل', quote: 'المنصة تكمل الكتاب بشكل مثالي. أفضل تجربة تعليمية في جراحة التجميل.' },
  { name: 'د. ج. ا', c: 'ae', from: 'بورد عربي', quote: 'الكتاب والمنصة يقدمان تجربة تعليمية متكاملة. إبداع الدكتور بيشوي واضح في كل صفحة وكل فيديو.' },
  { name: 'د. ن. العراقي', c: 'iq', from: 'طبيب مقيم', quote: 'إبداع مصري خالص. دكتور بيشوي قدم محتوى عالمي بروح عربية. الكتاب بجداوله والمنصة بأسئلتها الذكية هما كل ما يحتاجه أي متدرب.' },
  { name: 'د. ر. عبدالله', c: 'sa', from: 'بورد سعودي', quote: 'عمل متقن ومدروس. الكتاب بجداوله المنظمة والمنصة التفاعلية يقدمان أفضل ما يمكن الحصول عليه.' },
  { name: 'د. هـ. خليل', c: 'eg', from: 'طبيب مقيم', quote: 'الجمع بين الكتاب والمنصة هو سر التفوق. تجربة فريدة لا يمكن الاستغناء عنها.' },
  { name: 'د. و. ا', c: 'eg', from: 'زمالة مصرية', quote: 'أخيرًا محتوى عربي ينافس بقوة. شرح دكتور بيشوي والجداول المنظمة هما العمود الفقري لهذه المنظومة الرائعة.' },
  { name: 'د. ي. ق.', c: 'iq', from: 'ماجستير جراحة تجميل', quote: 'هذا مو بس كتاب، هذا موسوعة. التنظيم مالته يخليك تعرف توصل للمعلومة بثواني. شغل مصريين يبيض الوجه.' },
  { name: 'د. م. الساعدي', c: 'iq', from: 'ماجستير جراحة تجميل', quote: 'الروح المصرية بالشرح تخبل! دكتور بيشوي كأنه صديق يشرحلك، مو دكتور يلقي محاضرة.' },
  { name: 'د. ف. ا', c: 'sa', from: 'زمالة سعودية', quote: 'أفضل ما في هذه المنظومة هو التكامل. شرح دكتور بيشوي بروح مصرية خفيفة جعل المادة محبوبة.' },
];

const FAQ = [
  { q: 'Can I buy one volume only?', a: 'No. The 3 volumes are sold together as one set.',
    qa: 'هل يمكن شراء جزء واحد فقط؟', aa: 'لا، تُباع الأجزاء الثلاثة معًا كسلسلة كاملة.' },
  { q: 'Is the book in Arabic or English?', a: 'The scientific text is in English, with Arabic notes that explain the key concepts.',
    qa: 'هل الكتاب بالعربية أم بالإنجليزية؟', aa: 'المادة العلمية بالإنجليزية، وتدعمها حواشٍ عربية تشرح المفاهيم الأساسية.' },
  { q: 'Where is the code, and what does it unlock?', a: 'It is on a sticker inside the back cover of Volume 1. It gives you 30 days on the Plasticology platform, extended special access to Plasticos TV and Plasticology FM, 10% off every platform bundle, the Plasticologist badge and special gifts. Each code works once, for one account.',
    qa: 'أين الكود، وماذا يتيح؟', aa: 'على ملصق داخل الغلاف الخلفي للجزء الأول. يمنحك 30 يومًا على منصة Plasticology، ووصولًا خاصًا ممتدًا إلى Plasticos TV وPlasticology FM، وخصم 10% على كل باقات المنصة، وشارة Plasticologist، وهدايا خاصة. يُستخدم الكود مرة واحدة لحساب واحد.' },
  { q: 'How do I use the code if I have no account?', a: 'On the platform login page, open "Have a book serial code?", type your code and save it. Then create your account and the code is applied automatically.',
    qa: 'كيف أستخدم الكود إن لم يكن لدي حساب؟', aa: 'في صفحة الدخول على المنصة افتح "Have a book serial code?"، واكتب الكود واحفظه. ثم أنشئ حسابك، وسيُفعَّل الكود تلقائيًا.' },
  { q: 'I already have an account. Can I still use it?', a: 'Yes. Log in, open your Profile, and enter the code under "Secret Access".',
    qa: 'لدي حساب بالفعل، فهل يمكنني استخدام الكود؟', aa: 'نعم. سجّل الدخول، وافتح ملفك الشخصي، وأدخل الكود في خانة "Secret Access".' },
  { q: 'Does the platform work on mobile?', a: 'Yes, on phone, tablet and computer, and there is an Android app.',
    qa: 'هل تعمل المنصة على الموبايل؟', aa: 'نعم، على الموبايل والتابلت والكمبيوتر، ولها تطبيق على أندرويد.' },
  { q: 'How can I pay from outside Egypt?', a: 'Western Union, Wise, Binance or bank transfer. Message us on Telegram and we will confirm the details and shipping.',
    qa: 'كيف أدفع من خارج مصر؟', aa: 'عبر ويسترن يونيون أو وايز أو بينانس أو تحويل بنكي. راسلنا على تليجرام لنؤكد معك التفاصيل والشحن.' },
];

const COMMUNITY = [
  ['Facebook group', 'https://www.facebook.com/groups/912100319624846'],
  ['Study Camp group', 'https://www.facebook.com/groups/3334492170114962/'],
  ['Telegram channel', 'https://t.me/EgyPSA'],
  ['Telegram discussion', 'https://t.me/joinchat/WHEthd8_TLosaDKR'],
  ['YouTube', 'https://www.youtube.com/channel/UC-JTAKMZZ9qcC5eqc9PvDeA'],
];
const PLATFORMS = [
  ['Surgery Masters Academy', 'https://surgerymastersacademy.com/'],
  ['Plasticology platform', 'https://plasticology.surgerymastersacademy.com/'],
  ['Plasticology Radio', 'https://plasticologyradio.surgerymastersacademy.com/'],
  ["Surgeon's Tool Box", 'https://plasticologytoolbox.surgerymastersacademy.com/'],
  ['Master The MRCS', 'https://masterthemrcs.surgerymastersacademy.com/'],
];

const WHATSAPP_NUMBER = '201008688791';
function buildOrderMessage() {
  return (
    'السلام عليكم 👋\n\n' +
    'أرغب في طلب سلسلة Plasticology الكاملة\n' +
    'الطبعة الثانية 2026 — 3 أجزاء\n\n' +
    '📚 الجزء الأول: Fundamentals · Burns · Skin · Breast\n' +
    '📚 الجزء الثاني: Trunk · Lower Limb · Genitourinary · Hand\n' +
    '📚 الجزء الثالث: Head & Neck · Aesthetic Surgery\n\n' +
    '💰 السعر: 2,500 جنيه + رسوم الشحن حسب المنطقة\n\n' +
    '📦 بيانات التوصيل:\n' +
    'الاسم:\n' +
    'المحافظة / المدينة:\n' +
    'رقم الموبايل:\n\n' +
    '💳 طريقة الدفع المفضّلة:\n' +
    '☐ Instapay\n' +
    '☐ Vodafone Cash\n' +
    '☐ تحويل بنكي\n\n' +
    '🔗 https://plasticologybooks.surgerymastersacademy.com/\n\n' +
    'شكراً!'
  );
}
