import type {
  Activity,
  Certification,
  FreelancePlatform,
  Project,
  Service,
  SkillGroup,
} from "./content.en";

export const profile = {
  monogram: "AM",
  photo: "/images/profile.jpg",
  location: "مصر",
  education: "علوم الحاسوب والذكاء الاصطناعي",
  university: "جامعة المنوفية الوطنية، مصر",
  graduation: "متوقع 2027",
  github: "https://github.com/Alpha2005elhagary",
  linkedin: "https://www.linkedin.com/in/abdelrhman-mohamed-attia-47059822b/",
  email: "alphaelhagary@gmail.com",
  phone: "01017301151",
  phoneIntl: "+201017301151",
  whatsapp: "https://wa.me/201017301151",
  summary:
    "أنا مهندس برمجيات شغوف ببناء حلول برمجية عملية، وتطبيقات ذكية، وأنظمة خلفية، وسير عمل أتمتة مدعومة بالذكاء الاصطناعي.",
  summaryLong: [
    "أعمل في تطوير البرمجيات، وهندسة الواجهة الخلفية، وتطوير تطبيقات الجوال، ومعالجة البيانات، ودمج الذكاء الاصطناعي. أستمتع بتحويل متطلبات الأعمال المعقدة إلى حلول موثوقة وقابلة للتوسع والصيانة.",
    "اهتماماتي الأساسية: وكلاء الذكاء الاصطناعي، وأنظمة RAG، وأتمتة سير العمل، وتطوير الواجهة الخلفية، والتطبيقات full-stack.",
  ],
  focus: ["وكلاء الذكاء الاصطناعي", "أنظمة RAG", "أتمتة سير العمل", "تطوير الواجهة الخلفية", "التطبيقات full-stack"],
};

export const navLinks = [
  { id: "home", label: "الرئيسية" },
  { id: "about", label: "نبذة" },
  { id: "skills", label: "المهارات" },
  { id: "projects", label: "المشاريع" },
  { id: "spatial", label: "3D" },
  { id: "services", label: "الخدمات" },
  { id: "freelance", label: "العمل الحر" },
  { id: "contact", label: "التواصل" },
];

export const skillGroups: SkillGroup[] = [
  { title: "لغات البرمجة", icon: "code", description: "اللغات الأساسية التي أستخدمها لبناء الخدمات والأدوات والأتمتة.", items: ["Python", "C++", "C#", "JavaScript", "SQL"] },
  { title: "تطوير الواجهة الخلفية", icon: "server", description: "تصميم APIs ونماذج البيانات والهندسات القابلة للصيانة.", items: ["ASP.NET Core", "REST APIs", "Entity Framework Core", "PostgreSQL", "SQL Server", "Firebase", "Supabase", "Clean Architecture", "MVVM"] },
  { title: "الذكاء الاصطناعي والتعلم الآلي", icon: "brain", description: "الاسترجاع، والوكلاء، ودمج نماذج اللغة في المنتجات الحقيقية.", items: ["Large Language Models (LLMs)", "Retrieval-Augmented Generation (RAG)", "AI Agents", "Prompt Engineering", "OCR", "AI API Integration", "Vector Databases", "pgvector", "Google Gemini", "Groq", "Ollama"] },
  { title: "الأتمتة والتكامل", icon: "workflow", description: "ربط الأنظمة وإزالة العمل اليدوي من العمليات.", items: ["n8n", "Telegram Bot API", "Slack & Discord Bots", "Webhooks", "API Integration", "Google Sheets Automation", "Gmail Automation", "Workflow Design", "Error Handling"] },
  { title: "الجوال والواجهة", icon: "device", description: "واجهات تبدو أصلية، متجاوبة ومتسقة.", items: ["Flutter", "Dart", "Responsive Web Design", "HTML", "CSS"] },
  { title: "DevOps والأدوات", icon: "terminal", description: "البيئة التي أ ship وأتحكم بإصداراتها وأفحص فيها العمل.", items: ["Docker", "Docker Compose", "Git", "GitHub", "Linux", "Redis", "Qdrant", "MinIO", "DBeaver"] },
];

export const projectCategories = ["الكل", "الذكاء الاصطناعي", "الأتمتة", "المستندات", "البيانات", "الأعمال"] as const;

export const projects: Project[] = [
  { id: "eduai-course-assistant", title: "EduAI — مساعد المقررات الجامعية (DEPI)", category: "الذكاء الاصطناعي", tag: "مشروع تخرج DEPI · 16 سير عمل n8n · RAG", summary: "مساعد تعلم ثنائي اللغة للمقررات الجامعية: تطبيق Flutter ومنظومة أتمتة كاملة على n8n، يجيب من مواد المقرر الحقيقية مع اقتباسات من المحاضرات والصفحات، ويولّد الاختبارات والملخصات، ويرسل تحليلات أسبوعية للمحاضرين عبر Telegram وSlack وDiscord.", features: ["16 سير عمل n8n مؤتمتة من البداية للنهاية", "تطبيق Flutter للطلاب مع رفع المحاضرات وملفات PDF والعروض من Google Drive", "إجابات RAG بالعربية والإنجليزية مبنية على مواد المقرر", "اقتباسات تشير إلى اسم المحاضرة ورقم الصفحة", "استيعاب المستندات: استخراج النص والتقطيع والتضمين والبحث المتجهي", "مساعد واحد على ثلاث منصات: Telegram وSlack وDiscord", "ملخصات المحاضرات واختبارات ذكية وتصحيح آلي مع توضيح", "ذاكرة محادثة خاصة بكل طالب", "كشف الأسئلة التي لا يمكن الإجابة عنها من المواد المتاحة", "تقارير أسبوعية للمحاضرين مع المواضيع الصعبة والأسئلة المتكررة", "تحديد معدل الطلبات ومعالجة الأخطاء والمراقبة ونموذج Groq احتياطي"], tech: ["Flutter", "n8n", "Supabase", "PostgreSQL", "pgvector", "Google Gemini", "Groq", "Google Drive", "Telegram", "Slack", "Discord", "RAG"], status: "مشروع تخرج DEPI", featured: true },
  { id: "medicare", title: "MediCare — تطبيق حجز مواعيد الأطباء", category: "الأعمال", tag: "مشروع React في ITI · تطبيق ويب مباشر · Firebase / ASP.NET Core", summary: "تطبيق ويب متجاوب لحجز مواعيد الأطباء، مبني لمشروع React في ITI Menofya DotNet Belts. يبحث المريض عن الأطباء، ويشوف أيام العمل والمواعيد المتاحة، ثم يحجز أو يعدّل أو يلغي مواعيده من حسابه.", features: ["بحث عن الأطباء وفلترة حسب التخصص، مع المفضلة والترتيب", "صفحات الأطباء مع أيام العمل والمواعيد المتاحة والتقييم", "حجز المواعيد وتعديلها وإلغاؤها مع تحقق من صحة النماذج", "إدارة الحساب والملف الشخصي والصورة مع مسارات محمية", "وضع فاتح وداكن وحالات تحميل وفراغ وصفحة 404", "واجهتان خلفيتان: Firebase (Auth + Firestore) أو ASP.NET Core Web API مع SQL Server", "نسخة تجريبية مباشرة مع حساب جاهز للتجربة"], tech: ["React", "React Router", "Vite", "Tailwind CSS", "Axios", "Firebase", "Zustand", "React Hook Form", "ASP.NET Core", "SQL Server"], status: "ITI · T25/T26", href: "https://github.com/Alpha2005elhagary/medicare", demo: "https://sublime-formula-461415-v7.web.app/" },
  { id: "ai-project-manager", title: "AI Project Manager", category: "الذكاء الاصطناعي", tag: "وكلاء ذكاء اصطناعي · أتمتة", summary: "نظام إدارة مشاريع مدعوم بالذكاء الاصطناعي لمساعدة إدارة المهام ومعلومات المشاريع وسير عمل الإنتاجية.", features: ["تكامل Gmail للتواصل", "جدولة Google Calendar", "Airtable كمستودع للمشاريع", "واجهات Search APIs لجمع السياق", "وكلاء ذكاء اصطناعي لمعالجة المهام", "معالجة المهام تلقائياً"], tech: ["AI Agents", "Gmail", "Google Calendar", "Airtable", "Search APIs"], href: "https://github.com/Alpha2005elhagary/AI-project-manager" },
  { id: "wasy-search", title: "Wasy Search — بوت البحث متعدد المحركات", category: "الأتمتة", tag: "وكلاء · n8n", summary: "بوت بحث متعدد المحركات مبني بالكامل في n8n، مدعوم بسير عمل فرعية معيارية وتوجيه ذكي عبر الويب والفيديو والخرائط وTelegram.", features: ["موجّه Telegram رئيسي يوجّه النوايا عبر switch تفاعلي", "وكلاء ذكاء اصطناعي على Qwen Cloud لتحليل اللغة الطبيعية", "بحث فيديو ووسائط عبر SerpApi", "بحث خرائط مخصص", "استرجاع ويب عميق عبر Oxylabs وApify", "عقد JavaScript لتنظيف البيانات", "سير عمل فرعية منفصلة"], tech: ["n8n", "Telegram Bot API", "Qwen Cloud", "SerpApi", "Oxylabs", "Apify", "JavaScript"] },
  { id: "telegram-icpc-bot", title: "Telegram ICPC Bot", category: "الأتمتة", tag: "أتمتة · برمجة تنافسية", summary: "بوت Telegram أتمتة لدعم أنشطة البرمجة التنافسية ومعلومات ICPC الجامعية.", features: ["تفاعلات Telegram", "سير عمل تلقائية", "جمع ومعالجة البيانات", "دعم ICPC الجامعي"], tech: ["n8n", "Telegram Bot API", "APIs", "Data Processing"] },
  { id: "student-data-pipeline", title: "خط أنابيب بيانات الطلاب", category: "البيانات", tag: "بيانات · أتمتة", summary: "خط أنابيب n8n آلي يجمع وينظف ويتحقق ويحفظ بيانات الطلاب لمجتمع ICPC في جامعة المنوفية.", features: ["سير عمل end-to-end: جمع → تنظيف → تحقق → حفظ → استرجاع", "نموذج n8n لجمع البيانات", "تنظيف وتحقق تلقائي", "حقول موحدة", "بيانات متحقق منها كمصدر واحد للحقيقة", "استرجاع وتصفية واستعلام"], tech: ["n8n", "Google Sheets", "Data Validation", "Workflow Automation", "No-Code Automation"] },
  { id: "invoice-ocr", title: "أتمتة OCR للفواتير", category: "المستندات", tag: "مستندات · أتمتة", summary: "خط أنابيب آلي لمعالجة الفواتير ي recibir ملفات PDF ويستخرج معلومات منظمة.", features: ["استلام فواتير عبر webhooks", "معالجة PDF رقمية وممسوحة", "OCR عبر Tesseract", "استخراج نص الفاتورة", "معالجة معلومات منظمة", "ربط البيانات مع سير عمل لاحق", "معالجة الأخطاء والتحقق"], tech: ["n8n", "Docker", "Tesseract OCR", "Python", "Webhooks", "PDF Processing"] },
  { id: "ai-cv-reviewer", title: "AI CV Reviewer", category: "الذكاء الاصطناعي", tag: "أتمتة · توظيف", summary: "مساعد توظيف آلي يقيّم سير المرشحين مقابل متطلبات الوظيفة ويُعد تقييمات منظمة.", features: ["استلام سير المرشحين", "استخراج معلومات المرشح", "تقييم المهارات والخبرة", "دعم تصنيفات Junior/Senior/Expert", "توليد نتائج تقييم منظمة", "إعداد مسودات رسائل قبول/رفض"], tech: ["n8n", "AI Models", "Gmail Integration", "Document Processing"] },
  { id: "news-automation", title: "نظام أتمتة الأخبار", category: "البيانات", tag: "بيانات · أتمتة", summary: "منصة جمع وإخطار أخبار آلية مبنية على سير عمل مجدولة.", features: ["استرجاع أخبار عبر APIs", "معالجة وتنظيم محتوى الأخبار", "إرسال تحديثات عبر Telegram", "حفظ معلومات في Google Sheets", "إخطارات مجدولة"], tech: ["n8n", "Telegram", "News APIs", "Google Sheets"] },
  { id: "excel-automation", title: "أتمتة معالجة بيانات Excel", category: "البيانات", tag: "أعمال · بيانات", summary: "سير عمل أتمتة لمعالجة جداول businesses وتنظيم البيانات التشغيلية في مخرجات نظيفة ومتحقق منها.", features: ["معالجة ملفات Excel", "تنظيف وتنظيم البيانات", "التحقق من الحقول", "أتمتة عمليات الجداول", "توليد مخرجات وتقارير منظمة"], tech: ["Python", "ExcelJS", "n8n", "JavaScript"] },
  { id: "bank-churn-prediction", title: "نظام التنبؤ بترك العملاء (Bank Churn)", category: "الذكاء الاصطناعي", tag: "تعلم آلي · تحليل تنبؤي", summary: "تطبيق end-to-end للتنبؤ بالترك يجمع نماذج classification مدرّبة مع عميل Flutter.", features: ["تطوير وتدريب نماذج classification في Python", "واجهة تنبؤ عبر Supabase Edge Function", "واجهة Flutter للتنبؤ في الوقت الحقيقي", "تحضير البيانات وتقييم النماذج بـ Pandas وScikit-learn"], tech: ["Python", "Pandas", "Scikit-learn", "Flutter", "Dart", "Supabase", "REST API"] },
  { id: "foodcare", title: "FoodCare — تطبيق التشخيص بالذكاء الاصطناعي", category: "الذكاء الاصطناعي", tag: "تعلم آلي · تشخيص", summary: "تطبيق تشخيص بالذكاء الاصطناعي يجمع نماذج ML/DL مخصصة مع واجهة Flutter.", features: ["نماذج regression/classification مبنية من الصفر", "خط معالجة: هندسة ميزات، تطبيع، موازنة فئات", "تدريب بـ MSE/MAE وcross-entropy", "تقييم بـ R², RMSE, MAE, accuracy, precision, recall, F1, confusion matrix", "تطبيق Flutter مع Firebase Auth وFirestore", "خدمة استدلال على Railway"], tech: ["Python", "TensorFlow/Keras", "Scikit-learn", "Pandas", "Flutter", "Firebase", "Railway", "Figma"] },
  { id: "finance-scoring-app", title: "نظام التقييم المالي (Finance Scoring)", category: "الأعمال", tag: "جوال · هندسة", summary: "تطبيق Flutter لتقييم وإدارة التقييم المالي، مصمم للصيانة والتوسع والعمل دون اتصال.", features: ["Flutter وDart على MVVM Clean Architecture", "فصل الطبقات", "إدارة حالة قابلة للتوسع", "تخزين محلي", "مكونات معيارية", "بناء تعاوني"], tech: ["Flutter", "Dart", "MVVM", "Clean Architecture", "Local Storage", "State Management"] },
  { id: "worksphare", title: "WorkSphare — منصة التوظيف", category: "الأعمال", tag: "مشروع تخرج · جوال", summary: "تطبيق Flutter متعدد المنصات يربط студентův (الطلاب/الخريجين) بالفرص في الشركات الناشئة.", features: ["قوائم وظائف + بحث متقدم", "منشورات وتدفقات", "دردشة في الوقت الحقيقي", "ملفات مستخدم", "Firebase auth + realtime DB", "MVVM مع Cubit", "UI/UX في Figma"], tech: ["Flutter", "Dart", "Firebase", "Cubit", "MVVM", "Figma"], status: "مشروع تخرج" },
  { id: "attendance-system", title: "نظام الحضور والغياب", category: "الأعمال", tag: "برمجيات · مفهوم", summary: "منصة إدارة حضور للمؤسسات: سجلات الموظفين، وتتبع الحضور، والتقارير.", features: ["إدارة الموظفين", "تتبع الحضور", "إدارة الغياب", "واجهات موظف/مدير", "طرق حضور متعددة", "تقارير وتحليلات", "إخطارات آلية"], tech: ["Flutter", "Backend APIs", "Database Systems", "n8n"], status: "مفهوم" },
  { id: "ai-news-bots", title: "روبوتات AI News & Telegram", category: "الأتمتة", tag: "وكلاء · Telegram", summary: "مجموعة من روبوتات Telegram وسير عمل AI لمعالجة المحتوى والإخطارات والأتمتة.", features: ["معالجة محتوى آلية", "ردود مدعومة بالذكاء الاصطناعي", "إخطارات أخبار", "أتمتة البحث", "جمع البيانات", "تكاملات جداول"], tech: ["n8n", "Telegram API", "AI Models", "Webhooks"] },
];

export const services: Service[] = [
  { icon: "workflow", title: "أتمتة الذكاء الاصطناعي", description: "إزالة العمليات المتكررة من عمل دون كسر الأجزاء التي تعمل بالفعل.", items: ["أتمتة عمليات الأعمال", "تطوير سير عمل n8n", "أتمتة مدعومة بالذكاء الاصطناعي", "تكاملات API"] },
  { icon: "sparkles", title: "وكلاء AI ودمج LLM", description: "مساعدون يجيبون من معرفة حقيقية ويقومون بإجراءات مفيدة، وليس merely محادثة عامة.", items: ["وكلاء AI مخصصون", "روبوتات محادثة", "أنظمة RAG", "مساعدون AI مستندين للمستندات"] },
  { icon: "server", title: "تطوير Web والواجهة الخلفية", description: "خدمات ونماذج بيانات تبقى قابلة للقراءة والصيانة مع نمو المتطلبات.", items: ["تطوير REST API", "تصميم قواعد البيانات", "هندسة الواجهة الخلفية", "تطبيقات Web"] },
  { icon: "table", title: "تحليل ومعالجة البيانات", description: "تحويل جداول ومستندات فوضوية إلى بيانات منظمة ومتحقق منها.", items: ["أتمتة Excel", "تنظيف البيانات", "استخراج البيانات", "تحليل وتقارير آلية"] },
  { icon: "send", title: "روبوتات Telegram", description: "روبوتات تتعامل مع تفاعلات حقيقية: إخطارات، بحث، مساعد، سير عمل.", items: ["روبوتات Telegram مخصصة", "أنظمة إخطار", "مساعدون Telegram مدعومون بالذكاء الاصطناعي"] },
  { icon: "scan", title: "أتمتة المستندات", description: "خطوط أنابيب تقرأ المستندات بشكل موثوق، بما في ذلك المسح، وتمرر بيانات نظيفة.", items: ["معالجة PDF", "أنظمة OCR", "استخراج الفواتير", "خطوط أنابيب معالجة المستندات"] },
  { icon: "code", title: "تطوير Python", description: "سكربتات وخدمات وأدوات بيانات مكتوبة لتُقرأ وتُوسّع لاحقاً.", items: ["سكربتات أتمتة", "خطوط أنابيب بيانات", "خدمات الواجهة الخلفية", "عملاء API"] },
  { icon: "plug", title: "تكامل API", description: "ربط الأدوات التي يدفع العمل عليها بالفعل لنقل البيانات دون نسخ/لصق.", items: ["واجهات third-party", "Webhooks", "تدفقات المصادقة", "مزامنة البيانات"] },
  { icon: "smartphone", title: "تطوير تطبيقات الجوال", description: "تطبيقات Flutter متعددة المنصات مدعومة بواجهة خلفية حقيقية وهندسة قابلة للصيانة.", items: ["تطبيقات Flutter", "MVVM & Clean Architecture", "Firebase & REST backends", "بناءات إصدار"] },
];

export const freelanceServices = ["وكلاء AI & أتمتة", "تصميم سير عمل n8n", "تطوير Python", "تطوير Web والواجهة الخلفية", "تحليل ومعالجة البيانات", "تكامل API", "تطوير تطبيقات الجوال", "أتمتة Telegram · Sheets · Gmail"];

export const freelancePlatforms: FreelancePlatform[] = [
  { id: "freelanceyard", name: "Freelance Yard", handle: "abdelrhman-mohamed-attia", description: "ملف شخصي باللغة الإنجليزية للbriefs الدولية.", href: "https://freelanceyard.com/en/freelancers/abdelrhman-mohamed-attia", icon: "globe" },
  { id: "khamsat-ai", name: "خمسات — أتمتة AI", handle: "خدمة AI Agent Automation", description: "عرض خدمة عربي لوكلاء AI والأتمتة.", href: "https://khamsat.com/ai-machine-learning/ai-agent-automation/4507510", icon: "sparkles" },
  { id: "khamsat-n8n", name: "خمسات — سير عمل n8n", handle: "خدمة n8n Workflow", description: "عرض مخصص لتصميم وتسليم سير عمل n8n.", href: "https://khamsat.com/ai-machine-learning/ai-agent-automation/4463906", icon: "workflow" },
  { id: "nafezly", name: "نفذلي · Nafezly", handle: "abdelrhman_mohamed_a", description: "ملف شخصي على منصة عربية لطلبات المشاريع المباشرة.", href: "https://nafezly.com/u/abdelrhman_mohamed_a", icon: "layers" },
  { id: "mostaql", name: "مستقل · Mostaql", handle: "Abdelrhman240", description: "ملف شخصي على سوق عربي لبرمجيات وأتمتة.", href: "https://mostaql.com/u/Abdelrhman240", icon: "briefcase" },
  { id: "kafiil", name: "كفيل · Kafiil", handle: "alpha2005_elhagary", description: "ملف شخصي على سوق خدمات رقمية.", href: "https://kafiil.com/u/alpha2005_elhagary", icon: "store" },
  { id: "shoghlonline", name: "شغل أون لاين · Shoghl Online", handle: "صفحة الملف", description: "منصة عربية للعمل عن بعد والخدمات.", href: "https://shoghlonline.com/me/profile", icon: "globe", featured: true },
  { id: "linkedin-services", name: "LinkedIn — Services", handle: "صفحة الخدمة", description: "طلب خدمة مباشرة عبر صفحة خدمات LinkedIn.", href: "https://www.linkedin.com/services/page/a803b4339461811843/admin/", icon: "linkedin", featured: true },
];

export const activities: Activity[] = [
  { icon: "briefcase", title: "متدرب — AIX Smart Solutions", meta: "AIX Smart Solutions · تموز 2026 – أيلول 2026", description: "تدريب بدوام كامل في AIX Smart Solutions.", points: ["تدريب"] },
  { icon: "brain", title: "متدرب AI — FlyRank AI", meta: "FlyRank AI · حزيران 2026 – آب 2026", description: "تدريب تركيز على التعلم الآلي.", points: ["تعلم آلي", "تدريب"] },
  { icon: "trophy", title: "معسكر Problem Solving — Shfra Plus", meta: "Shfra Plus · كانون الثاني 2026 – آب 2026", description: "معسكر problem solving مع 2,000+ متعلم.", points: ["2,000+ متعلم", "حل مشاكل", "روبوت تدريب"] },
  { icon: "briefcase", title: "متدرب — National Telecommunication Institute", meta: "NTI · تموز 2025 – آب 2026", description: "تدريب في المعهد (NTI)." },
  { icon: "graduation", title: "بكالوريوس علوم الحاسوب والذكاء الاصطناعي", meta: "جامعة المنوفية · تخرج متوقع 2027", description: "طالب سنة رابعة.", points: ["السنة الرابعة", "مصر"] },
  { icon: "trophy", title: "ICPC Competitive Programming", meta: "حل مشاكل · خوارزميات", description: "مشاركة في ICPC." },
  { icon: "layers", title: "مشاريع هندسة برمجيات عملية", meta: "Backend · Mobile · Data", description: "بناء برمجيات end-to-end.", points: ["ASP.NET Core & Python", "تطبيقات Flutter", "Clean Architecture & MVVM"] },
  { icon: "workflow", title: "تطوير أتمتة سير العمل", meta: "n8n · APIs · Webhooks", description: "تصميم سير عمل أتمتة.", points: ["تصميم سير عمل n8n", "استيعاب webhook", "معالجة الأخطاء والتحقق"] },
  { icon: "briefcase", title: "تطوير برمجيات وأتمتة freelance", meta: "مشاريع عملاء", description: "العمل مع العملاء." },
];

export const certifications: Certification[] = [
  { title: "n8n – Basics", issuer: "AI Automation with Karim", year: "2026", href: "https://brainsmingle.com/certificates/f9759800-2eac-4393-a27b-607f090f5c87" },
  { title: "Software Development — Cross Platform Mobile App Developer", issuer: "Digital Egypt Pioneers Initiative (DEPI)", year: "2025" },
  { title: "Competitive Programming", issuer: "ICPC", year: "2025 · 2026" },
  { title: "UXD", issuer: "MaharaTech — ITIMooca", year: "2025", href: "https://maharatech.gov.eg/mod/customcert/view.php?id=9542&downloadown=1" },
  { title: "UI/UX Design", issuer: "National Telecommunication Institute (NTI)", year: "2025" },
  { title: "Business English Track (Round 3)", issuer: "Digital Egypt Pioneers Initiative (DEPI)", year: "2025" },
  { title: "Introduction to Big Data", issuer: "Simplilearn", year: "2025" },
  { title: "Dart", issuer: "Udemy", year: "2025" },
];

export const achievement = {
  badge: "المركز الثاني",
  meta: "الفائزون · 6 نوفمبر 2026",
  title: "n8n Hackathon Cairo",
  prize: "€600 + $150",
  details: ["n8n Cloud Pro لمدة سنة لكل عضو", "رصيد Meshpool API للفريق", "مجموعة swag n8n لكل عضو"],
  image: { src: "/images/n8n-hackathon.jpg", alt: "عبدالرحمن يحمل شيك المركز الثاني في n8n Hackathon Cairo، 6 نوفمبر 2026" },
};

export const marqueeItems = ["وكلاء AI", "أنظمة RAG", "n8n", "Python", "ASP.NET Core", "Flutter", "روبوتات Telegram", "خطوط OCR", "PostgreSQL", "Docker", "قواعد متجهة", "أتمتة سير العمل"];

export const contactChannels = [
  { id: "email", label: "البريد", value: profile.email, description: "أرسل brief أو مستنداً أو سؤالاً مباشرة.", href: `mailto:${profile.email}` },
  { id: "phone", label: "الهاتف", value: profile.phone, description: "اتصل أو راسل — بتوقيت مصر.", href: `tel:${profile.phoneIntl}` },
  { id: "github", label: "GitHub", value: "Alpha2005elhagary", description: "المشاريع والتجارب والكود.", href: profile.github },
  { id: "linkedin", label: "LinkedIn", value: "Abdelrahman Mohamed Attia", description: "الخلفية المهنية والرسائل المباشرة.", href: profile.linkedin },
];

export const projectImages = {
  "الذكاء الاصطناعي": "/images/ai-llm.jpg",
  "الأتمتة": "/images/automation.jpg",
  "المستندات": "/images/documents.jpg",
  "البيانات": "/images/data.jpg",
  "الأعمال": "/images/business.jpg",
};

export const coverImage = { src: "/images/cover.jpg", alt: "رسوم تقنية تجريدية باللون الأزرق LinkedIn" };
