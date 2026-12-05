import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!

export const lmsWebsite: LandingContent = {
  kind: "solution",
  parent: "web-development",
  slug: "lms-website",
  schemaType: "LMS and online course website development",
  navTitle: { en: "LMS & course websites", fa: "طراحی سایت آموزشی و LMS", ar: "مواقع التعليم وأنظمة LMS" },
  keywords: {
    en: ["LMS website development", "online course website design", "e-learning platform development", "custom LMS", "course selling website"],
    fa: ["طراحی سایت آموزشی", "طراحی سایت lms", "طراحی سامانه lms", "طراحی سایت فروش دوره", "طراحی سایت آموزش آنلاین", "قیمت طراحی سایت آموزشی"],
    ar: ["تصميم موقع تعليمي", "تطوير نظام LMS", "منصة تعليم إلكتروني", "موقع بيع الدورات", "تصميم منصة دورات أونلاين"],
  },
  includedTitle: { en: "What our LMS and course websites include", fa: "آنچه در طراحی سایت آموزشی و LMS تحویل می‌گیرید", ar: "ما تتضمنه مواقع التعليم وأنظمة LMS لدينا" },
  guides: {
    fa: [
      { title: "وردپرس یا سایت اختصاصی؟", href: "/fa/blog/وردپرس-یا-سایت-اختصاصی" },
      { title: "مراحل طراحی سایت و زمان هر مرحله", href: "/fa/blog/مراحل-طراحی-سایت" },
    ],
  },
  seoTitle: {
    en: "LMS & Online Course Website Development",
    fa: "طراحی سایت آموزشی و سامانه LMS",
    ar: "تطوير مواقع التعليم وأنظمة LMS",
  },
  metaDescription: {
    en: "LMS and online course websites with secure video, payments, quizzes, certificates and student panels, for academies, teachers and companies. From {usd:3500}.",
    fa: "طراحی سایت آموزشی و سامانه LMS با ویدیوی امن، فروش دوره، آزمون، گواهی و پنل دانشجو برای آموزشگاه‌ها، مدرس‌ها و سازمان‌ها. از {usd:3500}.",
    ar: "مواقع تعليمية وأنظمة LMS بفيديو آمن ودفع واختبارات وشهادات ولوحة للطالب، للأكاديميات والمدرسين والشركات. من {usd:3500}.",
  },
  h1: {
    en: "LMS and Online Course Website Development",
    fa: "طراحی سایت آموزشی و LMS برای فروش و برگزاری دوره آنلاین",
    ar: "تصميم مواقع تعليمية وأنظمة LMS لبيع الدورات وتقديمها أونلاين",
  },
  eyebrow: { en: "LMS websites", fa: "سایت آموزشی", ar: "المواقع التعليمية" },
  intro: {
    en: "An LMS website lets you sell courses, deliver lessons, run quizzes and issue certificates in one place, under your own brand, instead of renting space on a marketplace.",
    fa: "طراحی سایت آموزشی یا LMS (سامانه مدیریت یادگیری) یعنی دوره بفروشید، درس‌ها را ارائه کنید، آزمون بگیرید و گواهی صادر کنید؛ همه در یک جا و با برند خودتان، به‌جای اجاره فضا در مارکت‌پلیس‌های آموزشی.",
    ar: "يتيح لك موقع LMS بيع الدورات وتقديم الدروس وإجراء الاختبارات وإصدار الشهادات في مكان واحد وبعلامتك التجارية، بدلاً من استئجار مساحة في سوق تعليمي.",
  },
  startingUsd: 3500,
  overviewTitle: {
    en: "Students judge a course by how easy it is to watch, not by the platform.",
    fa: "دانشجو دوره را با راحتی تماشا قضاوت می‌کند، نه با اسم پلتفرم.",
    ar: "يحكم الطالب على الدورة بسهولة المشاهدة لا باسم المنصة.",
  },
  overview: {
    en: [
      "Most course sites lose students at three points: a slow or blocked video player, a confusing checkout, and no reminder after the first lesson. We design around those moments first.",
      "Depending on your size and budget we build on WordPress with a proven LMS plugin, on Laravel, or as a custom React and Node.js platform. Video is protected against downloading and sharing, payments work with Iranian gateways, and the student panel works well on phones.",
    ],
    fa: [
      "بیشتر سایت‌های آموزشی دانشجو را در سه نقطه از دست می‌دهند: پخش‌کننده ویدیوی کند یا فیلترشده، پرداخت گیج‌کننده و نبود یادآوری بعد از جلسه اول. ما طراحی را از همین سه نقطه شروع می‌کنیم.",
      "بسته به اندازه و بودجه شما، سایت را روی وردپرس با یک افزونه LMS قابل اعتماد، روی Laravel، یا به‌صورت پلتفرم اختصاصی با React و Node.js می‌سازیم. ویدیوها در برابر دانلود و اشتراک غیرمجاز محافظت می‌شوند، پرداخت با درگاه‌های ایرانی کار می‌کند و پنل دانشجو روی موبایل راحت است.",
    ],
    ar: [
      "تخسر معظم مواقع الدورات الطلاب في ثلاث نقاط: مشغل فيديو بطيء أو محجوب، ودفع مربك، وغياب التذكير بعد الدرس الأول. نبدأ التصميم من هذه النقاط.",
      "حسب حجمك وميزانيتك نبني على ووردبريس مع إضافة LMS موثوقة، أو على Laravel، أو كمنصة مخصصة بـ React وNode.js. الفيديو محمي من التنزيل والمشاركة، والدفع يعمل مع البوابات المحلية، ولوحة الطالب مريحة على الجوال.",
    ],
  },
  included: [
    { title: { en: "Course catalogue and sales", fa: "فروشگاه دوره", ar: "متجر الدورات" }, body: { en: "Course pages, coupons, installments and payment gateways.", fa: "صفحه دوره، کد تخفیف، پرداخت قسطی و درگاه پرداخت.", ar: "صفحات الدورات والقسائم والتقسيط وبوابات الدفع." } },
    { title: { en: "Secure video", fa: "ویدیوی امن", ar: "فيديو آمن" }, body: { en: "Streaming with watermark and download protection, fast inside Iran.", fa: "پخش آنلاین با واترمارک و جلوگیری از دانلود، سریع در داخل ایران.", ar: "بث مع علامة مائية وحماية من التنزيل." } },
    { title: { en: "Student panel", fa: "پنل دانشجو", ar: "لوحة الطالب" }, body: { en: "Progress, resumes where they left off, notes and downloads.", fa: "پیشرفت دوره، ادامه از جای قبلی، یادداشت و فایل‌های دانلودی.", ar: "التقدم والاستئناف والملاحظات والملفات." } },
    { title: { en: "Quizzes and certificates", fa: "آزمون و گواهی", ar: "الاختبارات والشهادات" }, body: { en: "Timed quizzes, assignments and verifiable certificates.", fa: "آزمون زمان‌دار، تمرین و گواهی قابل استعلام.", ar: "اختبارات موقوتة وواجبات وشهادات قابلة للتحقق." } },
    { title: { en: "Teacher and admin panel", fa: "پنل مدرس و مدیر", ar: "لوحة المدرس والإدارة" }, body: { en: "Upload lessons, see sales and answer students without a developer.", fa: "بارگذاری درس، دیدن فروش و پاسخ به دانشجو بدون برنامه‌نویس.", ar: "رفع الدروس ومتابعة المبيعات والرد على الطلاب دون مطوّر." } },
    { title: { en: "Live classes and reminders", fa: "کلاس آنلاین و یادآوری", ar: "الفصول المباشرة والتذكيرات" }, body: { en: "Integration with Skyroom, BigBlueButton or Zoom, plus SMS reminders.", fa: "اتصال به اسکای‌روم، BigBlueButton یا Zoom و یادآوری پیامکی.", ar: "ربط مع BigBlueButton أو Zoom وتذكيرات بالرسائل." } },
  ],
  process: [
    { title: { en: "Discovery", fa: "شناخت", ar: "الاكتشاف" }, body: { en: "Your courses, students, payment model and the right platform choice.", fa: "دوره‌ها، مخاطبان، مدل فروش و انتخاب فناوری مناسب.", ar: "دوراتك وطلابك ونموذج البيع والتقنية المناسبة." }, duration: { en: "1 week", fa: "۱ هفته", ar: "أسبوع" } },
    { title: { en: "Design", fa: "طراحی", ar: "التصميم" }, body: { en: "Course pages, player and student panel on mobile and desktop.", fa: "صفحه دوره، پخش‌کننده و پنل دانشجو در موبایل و دسکتاپ.", ar: "صفحات الدورة والمشغل ولوحة الطالب." }, duration: { en: "2 weeks", fa: "۲ هفته", ar: "أسبوعان" } },
    { title: { en: "Build", fa: "ساخت", ar: "البناء" }, body: { en: "Sales, video, quizzes and panels, with test payments.", fa: "فروش، ویدیو، آزمون و پنل‌ها همراه با پرداخت آزمایشی.", ar: "البيع والفيديو والاختبارات واللوحات مع دفع تجريبي." }, duration: { en: "3–6 weeks", fa: "۳ تا ۶ هفته", ar: "3–6 أسابيع" } },
    { title: { en: "Content import", fa: "ورود محتوا", ar: "إدخال المحتوى" }, body: { en: "Upload of your first courses and a short training for your team.", fa: "بارگذاری دوره‌های اول و آموزش کوتاه تیم.", ar: "رفع الدورات الأولى وتدريب قصير للفريق." }, duration: { en: "1 week", fa: "۱ هفته", ar: "أسبوع" } },
    { title: { en: "Launch and growth", fa: "انتشار و رشد", ar: "الإطلاق والنمو" }, body: { en: "SEO for course pages, analytics and new features from student feedback.", fa: "سئوی صفحات دوره، آنالیتیکس و امکانات تازه از بازخورد دانشجوها.", ar: "SEO لصفحات الدورات والتحليلات وميزات جديدة." }, duration: { en: "Ongoing", fa: "مستمر", ar: "مستمر" } },
  ],
  plans: [plan("growth"), plan("custom"), plan("care")],
  plansNote: {
    en: "Course sites on WordPress or Laravel usually fit the Growth plan. Platforms with many teachers, live classes or a mobile app are quoted as custom projects.",
    fa: "سایت آموزشی روی وردپرس یا لاراول معمولا در پلن رشد جا می‌شود. پلتفرم‌هایی با چند مدرس، کلاس زنده یا اپلیکیشن موبایل به‌صورت پروژه اختصاصی قیمت‌گذاری می‌شوند.",
    ar: "مواقع الدورات على ووردبريس أو Laravel تناسب عادة باقة النمو، أما المنصات متعددة المدرسين أو الفصول المباشرة فتُسعَّر كمشاريع مخصصة.",
  },
  tools: ["WordPress", "LearnDash / Tutor LMS", "Laravel", "PHP", "React", "Next.js", "Node.js", "NestJS", "Video streaming (HLS)", "MySQL", "PostgreSQL"],
  portfolioCategories: ["website"],
  portfolioSlugs: ["omid-genetics", "dr-lahooti", "nvco"],
  reviewNames: ["Dr. Lahouti", "Mahtab Kheiri", "Sepehr Rajabi"],
  faqs: [
    { q: { en: "How much does an LMS website cost?", fa: "قیمت طراحی سایت آموزشی چقدر است؟", ar: "كم تكلفة موقع LMS؟" }, a: { en: "Course websites start from {usd:3500}. Larger platforms with many teachers, live classes or custom features start from {usd:8000}. You get a fixed price before work starts.", fa: "سایت آموزشی از {usd:3500} شروع می‌شود. پلتفرم‌های بزرگ‌تر با چند مدرس، کلاس زنده یا امکانات اختصاصی از {usd:8000} هستند. قبل از شروع قیمت قطعی می‌گیرید.", ar: "تبدأ مواقع الدورات من {usd:3500}، والمنصات الأكبر من {usd:8000}. تحصل على سعر ثابت قبل البدء." } },
    { q: { en: "What is an LMS?", fa: "سامانه LMS چیست؟", ar: "ما هو نظام LMS؟" }, a: { en: "An LMS (learning management system) is software for selling or assigning courses, delivering lessons, tracking progress, running quizzes and issuing certificates.", fa: "LMS یا سامانه مدیریت یادگیری نرم‌افزاری است برای فروش یا تخصیص دوره، ارائه درس، پیگیری پیشرفت، برگزاری آزمون و صدور گواهی.", ar: "نظام إدارة التعلم برنامج لبيع الدورات أو تخصيصها وتقديم الدروس وتتبع التقدم وإجراء الاختبارات وإصدار الشهادات." } },
    { q: { en: "WordPress LMS or a custom platform?", fa: "سایت آموزشی با وردپرس بسازیم یا اختصاصی؟", ar: "ووردبريس أم منصة مخصصة؟" }, a: { en: "WordPress with a good LMS plugin is enough for most teachers and small academies. Choose a custom platform when you have many teachers, thousands of students or special rules for pricing and access.", fa: "وردپرس با یک افزونه LMS خوب برای بیشتر مدرس‌ها و آموزشگاه‌های کوچک کافی است. پلتفرم اختصاصی وقتی لازم است که چند مدرس، هزاران دانشجو یا قوانین خاص قیمت و دسترسی دارید.", ar: "يكفي ووردبريس مع إضافة LMS جيدة لمعظم المدرسين والأكاديميات الصغيرة. اختر منصة مخصصة عند تعدد المدرسين أو آلاف الطلاب أو قواعد خاصة." } },
    { q: { en: "Can students download or share my videos?", fa: "دانشجو می‌تواند ویدیوها را دانلود یا اشتراک بگذارد؟", ar: "هل يستطيع الطلاب تنزيل الفيديو أو مشاركته؟" }, a: { en: "We use encrypted streaming, watermarks with the student's details and a limit on simultaneous logins, which stops most sharing.", fa: "از پخش رمزگذاری‌شده، واترمارک با مشخصات دانشجو و محدودیت ورود هم‌زمان استفاده می‌کنیم که جلوی بیشتر اشتراک‌گذاری‌ها را می‌گیرد.", ar: "نستخدم بثاً مشفراً وعلامة مائية ببيانات الطالب وحداً لتسجيل الدخول المتزامن." } },
    { q: { en: "How long does it take?", fa: "طراحی سایت آموزشی چقدر زمان می‌برد؟", ar: "كم يستغرق؟" }, a: { en: "A course website takes 6 to 10 weeks. Custom platforms are delivered in phases, with the first release in about 10 to 14 weeks.", fa: "سایت آموزشی ۶ تا ۱۰ هفته زمان می‌برد. پلتفرم‌های اختصاصی فازبندی می‌شوند و نسخه اول حدود ۱۰ تا ۱۴ هفته آماده است.", ar: "يستغرق موقع الدورات 6 إلى 10 أسابيع، والمنصات المخصصة تُسلَّم على مراحل." } },
  ],
  cta: {
    title: { en: "Ready to sell courses under your own brand?", fa: "می‌خواهید دوره‌هایتان را با برند خودتان بفروشید؟", ar: "هل تريد بيع دوراتك بعلامتك التجارية؟" },
    body: { en: "Tell us about your courses and students. We'll recommend a platform and send a fixed price.", fa: "درباره دوره‌ها و مخاطبانتان بگویید. فناوری مناسب را پیشنهاد می‌دهیم و قیمت قطعی می‌فرستیم.", ar: "أخبرنا عن دوراتك وطلابك، وسنقترح المنصة ونرسل سعراً ثابتاً." },
  },
}
