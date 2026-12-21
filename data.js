// data.js — Plasticology 2nd Edition 2026
// Book facts follow the official Volume 1–3 index PDFs and the platform's booksData.js.
const R2 = 'https://pub-fb0d46cb77cb4e22b5863540fe118da4.r2.dev/Plasticology%202nd%20ED%202026%20Samples';
const SERIES_INTRO_URL = R2 + '/V1/2nd%20ED%20General%20Intro.pdf';

const BOOKS = [
  {
    id: 'book1', first: 1, show: 3,
    title: 'Volume 1',
    subtitle: 'Fundamentals · Burns · Skin · Breast',
    color: '#8E1B2B',
    cover:      'assets/v1-front.webp',
    backCover:  'assets/v1-back.webp',
    introUrl:   R2 + '/V1/V1%20Intro.pdf',
    samplesUrl: R2 + '/V1/V1%20Samples.pdf',
    indexUrl:   R2 + '/V1/V1%20Index.pdf',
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
    introUrl:   R2 + '/V2/V2%20Intro.pdf',
    samplesUrl: R2 + '/V2/V2%20Samples.pdf',
    indexUrl:   R2 + '/V2/V2%20Index.pdf',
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
    introUrl:   R2 + '/V3/V3%20Intro.pdf',
    samplesUrl: R2 + '/V3/V3%20Samples.pdf',
    indexUrl:   R2 + '/V3/V3%20Index.pdf',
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
  { n: '12,700+', en: 'MCQs with explanations', ar: 'سؤال MCQ بالشرح' },
  { n: '192+', en: 'hours of video lectures, in Arabic', ar: 'ساعة محاضرات بالعربي' },
  { n: 'OSCE', en: 'clinical case bank', ar: 'بنك حالات إكلينيكية' },
  { n: '100', en: 'question timed mock exams', ar: 'سؤال في الامتحان التجريبي بالوقت' },
  { n: 'Radio', en: 'audio revision on the move', ar: 'مراجعة صوتية وإنت في الطريق' },
  { n: 'Flashcards', en: 'bring back what you got wrong', ar: 'بترجّعلك الأسئلة اللي غلطت فيها' },
];

const VIDEOS = [
  { id: 'T1fNVowQjps', en: 'What should I study?', ar: 'أذاكر إيه؟' },
  { id: 'k74JEGIbDiI', en: 'Which book should I use?', ar: 'أذاكر من أي كتاب؟' },
  { id: 'XvL51WUZg2M', en: 'How do I plan my study?', ar: 'أنظّم مذاكرتي إزاي؟' },
];

const REVIEWS = [
  { name: 'د. أ. م.', from: 'زمالة مصرية', quote: 'الكتاب ده مش مجرد مرجع، ده كورس كامل شارح نفسه. كل حاجة مترتبة والتنظيم خرافي.' },
  { name: 'د. س. ع.', from: 'ماجستير جراحة تجميل · ليبيا', quote: 'الكتاب هذا هلبا ممتاز. أحلى شي الحواشي العربية اللي تسهل الفهم.' },
  { name: 'د. ر. خ.', from: 'بورد أردني', quote: 'عنجد إشي بيرفع الراس. الكتاب مرتب بطريقة بتخليك تحفظ المعلومة من أول مرة.' },
  { name: 'د. ي. ق.', from: 'ماجستير جراحة تجميل · العراق', quote: 'هذا مو بس كتاب، هذا موسوعة. التنظيم مالته يخليك تعرف توصل للمعلومة بثواني.' },
  { name: 'د. ح. أ.', from: 'طبيب مقيم · مصر', quote: 'أجمل حاجة هي التكامل بين الكتاب والمنصة. الروح المصرية في الشرح بتخلي أصعب معلومة توصل بسهولة.' },
  { name: 'د. م. ا', from: 'بورد عماني', quote: 'أعجبني جدًا ربط الكتاب بالمنصة التفاعلية. أقرأ الفصل ثم أتوجه مباشرة لحل الأسئلة المتعلقة به.' },
];

const FAQ = [
  { q: 'Can I buy one volume only?', a: 'The 3 volumes are sold together as one set.',
    qa: 'ينفع أشتري جزء واحد بس؟', aa: 'الأجزاء التلاتة بتتباع مع بعض كسلسلة كاملة.' },
  { q: 'Is the book in Arabic or English?', a: 'The scientific text is in English, with Arabic notes that explain the important concepts.',
    qa: 'الكتاب عربي ولا إنجليزي؟', aa: 'المادة العلمية بالإنجليزي، ومعاها حواشي بالعربي بتشرح المفاهيم المهمة.' },
  { q: 'Where is the code, and what does it unlock?', a: 'It is on a sticker inside the back cover of Volume 1. It unlocks a gift and extra features on the platform, and some codes carry a surprise.',
    qa: 'الكود فين، وبيفتح إيه؟', aa: 'على ملصق جوّه الغلاف الخلفي للجزء الأول. بيفتح لك هدية ومزايا إضافية على المنصة، وبعض الأكواد فيها مفاجأة.' },
  { q: 'How do I use the code if I have no account?', a: 'On the platform login page, open "Have a book serial code?", type your code and save it. Then create your account and the code is applied automatically.',
    qa: 'أستخدم الكود إزاي لو معنديش حساب؟', aa: 'في صفحة دخول المنصة افتح "Have a book serial code?"، اكتب الكود واحفظه. بعدها اعمل حسابك والكود هيتفعّل لوحده.' },
  { q: 'I already have an account. Can I still use it?', a: 'Yes. Log in, open your Profile, and enter the code under "Secret Access".',
    qa: 'عندي حساب قديم، ينفع أستخدم الكود؟', aa: 'أيوه. ادخل على البروفايل، وفي خانة "Secret Access" اكتب الكود.' },
  { q: 'Does the platform work on mobile?', a: 'Yes, on phone, tablet and computer, and there is an Android app.',
    qa: 'المنصة بتشتغل على الموبايل؟', aa: 'أيوه، على الموبايل والتابلت والكمبيوتر، وليها تطبيق أندرويد.' },
  { q: 'How can I pay from outside Egypt?', a: 'Western Union, Wise, Binance or bank transfer. Message us on Telegram and we will confirm the details and shipping.',
    qa: 'أدفع إزاي من برّه مصر؟', aa: 'ويسترن يونيون، وايز، بينانس، أو تحويل بنكي. كلمنا على تليجرام ونأكد معاك التفاصيل والشحن.' },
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
