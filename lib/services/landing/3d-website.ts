import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!

export const threeDWebsite: LandingContent = {
  kind: "solution",
  parent: "web-development",
  slug: "3d-website",
  schemaType: "3D and immersive website design",
  navTitle: { en: "3D & cinematic websites", fa: "طراحی سایت سه بعدی و سینماتیک", ar: "مواقع ثلاثية الأبعاد وسينمائية" },
  keywords: {
    en: ["3D website design", "immersive website", "cinematic website design", "WebGL website", "Three.js website development"],
    fa: ["طراحی سایت سه بعدی", "طراحی سایت مدرن", "طراحی سایت سینماتیک", "طراحی سایت خلاقانه", "طراحی سایت با three.js", "طراحی سایت انیمیشنی"],
    ar: ["تصميم موقع ثلاثي الأبعاد", "موقع تفاعلي", "تصميم موقع سينمائي", "موقع WebGL", "تطوير موقع Three.js"],
  },
  includedTitle: { en: "What goes into a 3D and cinematic website", fa: "آنچه در طراحی سایت سه بعدی و سینماتیک می‌سازیم", ar: "ما نبنيه في المواقع ثلاثية الأبعاد والسينمائية" },
  guides: {
    fa: [
      { title: "طراحی سایت با هوش مصنوعی: ابزارها و محدودیت‌ها", href: "/fa/blog/طراحی-سایت-با-هوش-مصنوعی" },
      { title: "بهترین شرکت طراحی سایت در تهران", href: "/fa/blog/بهترین-شرکت-طراحی-سایت-تهران" },
    ],
  },
  seoTitle: {
    en: "3D & Cinematic Website Design (WebGL, Three.js)",
    fa: "طراحی سایت سه بعدی، مدرن و سینماتیک",
    ar: "تصميم مواقع ثلاثية الأبعاد وسينمائية",
  },
  metaDescription: {
    en: "3D, cinematic and scroll-animated websites with WebGL and Three.js that still load fast, rank on Google and work on phones. Projects from {usd:3500}.",
    fa: "طراحی سایت سه بعدی، مدرن و سینماتیک با WebGL، Three.js و انیمیشن اسکرول؛ سریع، قابل رتبه در گوگل و روان در موبایل. پروژه‌ها از {usd:3500}.",
    ar: "مواقع ثلاثية الأبعاد وسينمائية بحركة تمرير مع WebGL وThree.js، سريعة ومهيأة لـ Google وتعمل على الجوال. من {usd:3500}.",
  },
  h1: {
    en: "3D and Cinematic Website Design That Still Loads Fast",
    fa: "طراحی سایت سه بعدی و سینماتیک که سریع هم باز می‌شود",
    ar: "تصميم مواقع ثلاثية الأبعاد وسينمائية تبقى سريعة",
  },
  eyebrow: { en: "3D websites", fa: "سایت سه بعدی", ar: "مواقع ثلاثية الأبعاد" },
  intro: {
    en: "A 3D or cinematic website uses real-time 3D, motion and scroll storytelling to make a brand memorable in the first seconds, for launches, luxury products, architecture and tech brands.",
    fa: "سایت سه بعدی یا سینماتیک با مدل سه بعدی زنده، حرکت و روایت هنگام اسکرول، برند شما را در همان چند ثانیه اول به یاد ماندنی می‌کند؛ مناسب معرفی محصول، برندهای لوکس، معماری و شرکت‌های فناوری.",
    ar: "الموقع ثلاثي الأبعاد أو السينمائي يستخدم الأبعاد الثلاثة والحركة والسرد أثناء التمرير ليجعل العلامة التجارية لا تُنسى من الثواني الأولى.",
  },
  startingUsd: 3500,
  overviewTitle: {
    en: "Impressive is easy. Impressive and fast is the craft.",
    fa: "خیره‌کننده بودن ساده است؛ خیره‌کننده و سریع بودن، هنر است.",
    ar: "الإبهار سهل، أما الإبهار مع السرعة فهو الحرفة.",
  },
  overview: {
    en: [
      "Many award-style sites look stunning on a designer's laptop and fall apart on a mid-range phone: heavy models, long loaders and text Google can't read. Visitors leave before the show starts.",
      "We design the 3D and motion around a story, then engineer it: compressed models, lazy-loaded scenes, a lighter fallback on weak devices and real HTML text for search engines. We use Three.js, WebGL and GSAP with React, Next.js or plain JavaScript, whichever fits the project.",
    ],
    fa: [
      "بسیاری از سایت‌های جایزه‌محور روی لپ‌تاپ طراح خیره‌کننده‌اند و روی یک گوشی معمولی از هم می‌پاشند: مدل‌های سنگین، لودینگ طولانی و متنی که گوگل نمی‌تواند بخواند. بازدیدکننده قبل از شروع نمایش می‌رود.",
      "ما سه بعدی و حرکت را حول یک روایت طراحی و بعد مهندسی می‌کنیم: مدل‌های فشرده، بارگذاری تدریجی صحنه‌ها، نسخه سبک‌تر برای دستگاه‌های ضعیف و متن HTML واقعی برای موتورهای جستجو. از Three.js، WebGL و GSAP همراه با React، Next.js یا جاوااسکریپت خالص، هر کدام که مناسب پروژه باشد، استفاده می‌کنیم.",
    ],
    ar: [
      "كثير من المواقع الحائزة على جوائز تبدو مذهلة على حاسوب المصمم وتنهار على هاتف متوسط: نماذج ثقيلة وتحميل طويل ونص لا يقرؤه Google.",
      "نصمم الأبعاد الثلاثة والحركة حول قصة ثم نهندسها: نماذج مضغوطة وتحميل تدريجي ونسخة أخف للأجهزة الضعيفة ونص HTML حقيقي لمحركات البحث، باستخدام Three.js وWebGL وGSAP مع React أو Next.js أو JavaScript خالص.",
    ],
  },
  included: [
    { title: { en: "Story and art direction", fa: "روایت و کارگردانی هنری", ar: "القصة والإخراج الفني" }, body: { en: "A storyboard for each scroll section before any 3D work.", fa: "استوری‌بورد هر بخش اسکرول قبل از هر کار سه بعدی.", ar: "لوحة قصة لكل قسم قبل أي عمل ثلاثي الأبعاد." } },
    { title: { en: "Real-time 3D", fa: "سه بعدی زنده", ar: "ثلاثي الأبعاد مباشر" }, body: { en: "Product or space models users can rotate, explore and configure.", fa: "مدل محصول یا فضا که کاربر می‌چرخاند، می‌گردد و تنظیم می‌کند.", ar: "نماذج للمنتج أو المكان يديرها المستخدم ويستكشفها." } },
    { title: { en: "Cinematic scroll", fa: "اسکرول سینماتیک", ar: "تمرير سينمائي" }, body: { en: "Camera moves, transitions and text that play as the visitor scrolls.", fa: "حرکت دوربین، ترنزیشن و متن که با اسکرول بازدیدکننده پخش می‌شوند.", ar: "حركات كاميرا وانتقالات ونص تعمل مع التمرير." } },
    { title: { en: "Performance budget", fa: "بودجه سرعت", ar: "ميزانية الأداء" }, body: { en: "Compressed assets, lazy scenes and a lighter mode on weak phones.", fa: "فایل‌های فشرده، صحنه‌های تدریجی و حالت سبک برای گوشی‌های ضعیف.", ar: "ملفات مضغوطة ومشاهد تدريجية ووضع أخف للهواتف الضعيفة." } },
    { title: { en: "SEO-readable content", fa: "محتوای قابل خواندن برای گوگل", ar: "محتوى قابل للقراءة لـ Google" }, body: { en: "Real HTML headings and text, schema and meta, not text baked into images.", fa: "عنوان و متن HTML واقعی، اسکیما و متا؛ نه متنی که داخل تصویر جا خوش کرده.", ar: "عناوين ونص HTML حقيقي وبيانات منظمة." } },
    { title: { en: "Editable content", fa: "محتوای قابل ویرایش", ar: "محتوى قابل للتعديل" }, body: { en: "A CMS for copy, images and sections around the 3D scenes.", fa: "CMS برای متن، تصویر و بخش‌های اطراف صحنه‌های سه بعدی.", ar: "نظام إدارة محتوى للنص والصور حول المشاهد." } },
  ],
  process: [
    { title: { en: "Concept", fa: "ایده و روایت", ar: "الفكرة" }, body: { en: "Moodboard, story and storyboard.", fa: "مودبورد، روایت و استوری‌بورد.", ar: "لوحة الإلهام والقصة." }, duration: { en: "1–2 weeks", fa: "۱ تا ۲ هفته", ar: "1–2 أسبوع" } },
    { title: { en: "3D and motion design", fa: "طراحی سه بعدی و حرکت", ar: "تصميم الحركة" }, body: { en: "Models, materials, lighting and motion tests.", fa: "مدل، متریال، نورپردازی و تست حرکت.", ar: "النماذج والخامات والإضاءة واختبارات الحركة." }, duration: { en: "2–3 weeks", fa: "۲ تا ۳ هفته", ar: "2–3 أسابيع" } },
    { title: { en: "Build", fa: "پیاده‌سازی", ar: "البناء" }, body: { en: "WebGL scenes, scroll timeline, CMS and SEO.", fa: "صحنه‌های WebGL، تایم‌لاین اسکرول، CMS و سئو.", ar: "مشاهد WebGL والتمرير وCMS وSEO." }, duration: { en: "3–5 weeks", fa: "۳ تا ۵ هفته", ar: "3–5 أسابيع" } },
    { title: { en: "Device testing", fa: "تست روی دستگاه‌ها", ar: "اختبار الأجهزة" }, body: { en: "Frame rate and load time on low, mid and high-end phones.", fa: "نرخ فریم و زمان بارگذاری روی گوشی‌های ضعیف، متوسط و قوی.", ar: "معدل الإطارات وزمن التحميل على مختلف الهواتف." }, duration: { en: "1 week", fa: "۱ هفته", ar: "أسبوع" } },
    { title: { en: "Launch", fa: "انتشار", ar: "الإطلاق" }, body: { en: "Go live, analytics and award submissions if you want them.", fa: "انتشار، آنالیتیکس و ارسال به جوایزی مثل Awwwards در صورت تمایل.", ar: "الإطلاق والتحليلات والترشح للجوائز." }, duration: { en: "2–3 days", fa: "۲ تا ۳ روز", ar: "2–3 أيام" } },
  ],
  plans: [plan("growth"), plan("custom")],
  plansNote: {
    en: "A 3D hero or a few animated sections fit the Growth plan. Fully 3D experiences and product configurators are quoted as custom projects.",
    fa: "یک بخش اصلی سه بعدی یا چند بخش انیمیشنی در پلن رشد جا می‌شود. تجربه‌های کاملا سه بعدی و پیکربندی‌کننده محصول به‌صورت پروژه اختصاصی قیمت‌گذاری می‌شوند.",
    ar: "قسم رئيسي ثلاثي الأبعاد أو أقسام متحركة تناسب باقة النمو، أما التجارب ثلاثية الأبعاد الكاملة فتُسعَّر كمشاريع مخصصة.",
  },
  tools: ["Three.js", "WebGL", "GSAP", "Blender", "React", "Next.js", "Vanilla JS", "TypeScript", "Figma"],
  portfolioCategories: ["website", "Web Design"],
  portfolioSlugs: ["partix", "steelchi", "nvco"],
  reviewNames: ["Mahtab Kheiri", "Sepehr Rajabi", "Saman Nooraei"],
  faqs: [
    { q: { en: "How much does a 3D website cost?", fa: "قیمت طراحی سایت سه بعدی چقدر است؟", ar: "كم تكلفة الموقع ثلاثي الأبعاد؟" }, a: { en: "Sites with a 3D hero and animated sections start from {usd:3500}. Fully 3D experiences and configurators start from {usd:8000}.", fa: "سایت با بخش اصلی سه بعدی و چند بخش انیمیشنی از {usd:3500} شروع می‌شود. تجربه‌های کاملا سه بعدی و پیکربندی‌کننده محصول از {usd:8000} هستند.", ar: "تبدأ المواقع ذات القسم ثلاثي الأبعاد من {usd:3500}، والتجارب الكاملة من {usd:8000}." } },
    { q: { en: "What is a cinematic website?", fa: "سایت سینماتیک چیست؟", ar: "ما هو الموقع السينمائي؟" }, a: { en: "A cinematic website tells a story with camera-like motion, transitions and timing as the visitor scrolls, similar to a short film you control with the scroll wheel.", fa: "سایت سینماتیک با حرکت شبیه دوربین، ترنزیشن و زمان‌بندی هنگام اسکرول یک داستان تعریف می‌کند؛ مثل فیلم کوتاهی که با اسکرول کنترلش می‌کنید.", ar: "يروي الموقع السينمائي قصة بحركات تشبه الكاميرا وانتقالات أثناء التمرير، كفيلم قصير تتحكم به بالتمرير." } },
    { q: { en: "Will a 3D site be slow or hurt SEO?", fa: "سایت سه بعدی کند نیست و به سئو ضربه نمی‌زند؟", ar: "هل يكون الموقع ثلاثي الأبعاد بطيئاً أو يضر بـ SEO؟" }, a: { en: "Not if it is engineered for it. We set a performance budget, load scenes only when needed and keep all text in real HTML, so Google can read the page and Core Web Vitals stay healthy.", fa: "اگر درست مهندسی شود، نه. بودجه سرعت تعیین می‌کنیم، صحنه‌ها را فقط وقتی لازم است بارگذاری می‌کنیم و همه متن‌ها را HTML واقعی نگه می‌داریم تا گوگل صفحه را بخواند و Core Web Vitals سالم بماند.", ar: "ليس إذا هُندس بشكل صحيح. نحدد ميزانية أداء ونحمّل المشاهد عند الحاجة ونبقي النص HTML حقيقياً." } },
    { q: { en: "Does it work on phones?", fa: "روی موبایل هم کار می‌کند؟", ar: "هل يعمل على الهواتف؟" }, a: { en: "Yes. We test on low, mid and high-end phones and serve a lighter version where the device can't keep a smooth frame rate.", fa: "بله. روی گوشی‌های ضعیف، متوسط و قوی تست می‌کنیم و جایی که دستگاه نتواند روان اجرا کند، نسخه سبک‌تر نمایش داده می‌شود.", ar: "نعم. نختبر على هواتف مختلفة ونقدم نسخة أخف للأجهزة الضعيفة." } },
    { q: { en: "Can you make our current site more modern without a full 3D build?", fa: "می‌شود سایت فعلی را بدون سه بعدی کامل، مدرن‌تر کرد؟", ar: "هل يمكن تحديث موقعنا دون بناء ثلاثي كامل؟" }, a: { en: "Yes. A redesign with motion, a 3D hero and better typography often gives most of the effect at a fraction of the cost.", fa: "بله. بازطراحی با حرکت، یک بخش اصلی سه بعدی و تایپوگرافی بهتر معمولا بیشتر اثر را با بخش کوچکی از هزینه می‌دهد.", ar: "نعم. إعادة تصميم مع حركة وقسم ثلاثي الأبعاد غالباً تحقق معظم الأثر بتكلفة أقل." } },
  ],
  cta: {
    title: { en: "Want a website people remember?", fa: "سایتی می‌خواهید که در ذهن بماند؟", ar: "هل تريد موقعاً لا يُنسى؟" },
    body: { en: "Send us your brand, product or space. We'll pitch a concept, a timeline and a fixed price.", fa: "برند، محصول یا فضایتان را بفرستید. ایده، زمان‌بندی و قیمت قطعی پیشنهاد می‌دهیم.", ar: "أرسل لنا علامتك أو منتجك، وسنقترح فكرة وجدولاً وسعراً ثابتاً." },
  },
}
