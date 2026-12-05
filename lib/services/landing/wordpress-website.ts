import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!

export const wordpressWebsite: LandingContent = {
  kind: "solution",
  parent: "web-development",
  slug: "wordpress-website",
  schemaType: "WordPress website design",
  navTitle: { en: "WordPress websites", fa: "طراحی سایت وردپرس", ar: "تصميم مواقع ووردبريس" },
  keywords: {
    en: ["WordPress website design", "custom WordPress development", "WordPress agency", "WooCommerce development", "WordPress theme development"],
    fa: ["طراحی سایت وردپرس", "طراحی سایت وردپرسی", "قیمت طراحی سایت وردپرس", "طراحی قالب وردپرس اختصاصی", "طراحی سایت فروشگاهی وردپرس", "طراحی وردپرس"],
    ar: ["تصميم موقع ووردبريس", "تطوير ووردبريس مخصص", "تصميم قالب ووردبريس", "تطوير ووكومرس", "شركة ووردبريس"],
  },
  includedTitle: { en: "What our WordPress websites include", fa: "آنچه در طراحی سایت وردپرس تحویل می‌گیرید", ar: "ما تتضمنه مواقع ووردبريس لدينا" },
  guides: {
    fa: [
      { title: "وردپرس یا سایت اختصاصی؟ مقایسه کامل", href: "/fa/blog/وردپرس-یا-سایت-اختصاصی" },
      { title: "قیمت طراحی سایت ۱۴۰۵", href: "/fa/blog/قیمت-طراحی-سایت-۱۴۰۵" },
    ],
  },
  seoTitle: {
    en: "WordPress Website Design & Custom Themes",
    fa: "طراحی سایت وردپرس با قالب اختصاصی",
    ar: "تصميم مواقع ووردبريس بقوالب مخصصة",
  },
  metaDescription: {
    en: "WordPress websites with a custom lightweight theme, few plugins, proper RTL and technical SEO, so they stay fast and secure. WooCommerce too. From {usd:1500}.",
    fa: "طراحی سایت وردپرس با قالب اختصاصی سبک، افزونه‌های کم، راست‌چین درست و سئوی فنی؛ سریع و امن. ووکامرس هم داریم. قیمت از {usd:1500}. مشاوره رایگان بگیرید.",
    ar: "مواقع ووردبريس بقالب مخصص خفيف وإضافات قليلة ودعم RTL صحيح وSEO تقني، سريعة وآمنة. ووكومرس أيضاً. من {usd:1500}.",
  },
  h1: {
    en: "WordPress Website Design Without the Slow Theme and Plugin Pile",
    fa: "طراحی سایت وردپرس، بدون قالب سنگین و انبوه افزونه",
    ar: "تصميم مواقع ووردبريس دون قوالب ثقيلة وإضافات كثيرة",
  },
  eyebrow: { en: "WordPress", fa: "وردپرس", ar: "ووردبريس" },
  intro: {
    en: "WordPress is the right choice for many content and company websites. We build it properly: a custom theme coded for your design, only the plugins you need, and the speed and security most WordPress sites lack.",
    fa: "وردپرس برای بسیاری از سایت‌های شرکتی و محتوایی انتخاب درستی است. ما آن را درست می‌سازیم: قالب اختصاصی که برای طرح خود شما کدنویسی می‌شود، فقط افزونه‌های لازم، و سرعت و امنیتی که بیشتر سایت‌های وردپرسی ندارند.",
    ar: "ووردبريس خيار صحيح لكثير من مواقع الشركات والمحتوى. نبنيه بشكل صحيح: قالب مخصص مبرمج لتصميمك، والإضافات الضرورية فقط، والسرعة والأمان اللذان تفتقدهما معظم مواقع ووردبريس.",
  },
  startingUsd: 1500,
  overviewTitle: {
    en: "WordPress isn't slow. Bloated themes and 40 plugins are.",
    fa: "وردپرس کند نیست؛ قالب‌های سنگین و چهل افزونه کند هستند.",
    ar: "ووردبريس ليس بطيئاً، القوالب الثقيلة والإضافات الكثيرة هي البطيئة.",
  },
  overview: {
    en: [
      "Most WordPress sites are built on multipurpose themes and page builders that load code for every feature imaginable, then patched with plugins for each new need. The result is a slow, fragile site that breaks after updates and is a common target for attacks.",
      "We code a lightweight theme for your design, use the block editor so your team can edit safely, and keep plugins to a short, maintained list. RTL, Persian fonts, schema and caching are set up from the start. If your needs outgrow WordPress, we will tell you, and we also build on Laravel, Node.js and Next.js.",
    ],
    fa: [
      "بیشتر سایت‌های وردپرسی روی قالب‌های چندمنظوره و صفحه‌سازها ساخته می‌شوند که کد همه امکانات ممکن را بار می‌کنند و برای هر نیاز تازه یک افزونه اضافه می‌شود. نتیجه سایتی کند و شکننده است که بعد از به‌روزرسانی‌ها خراب می‌شود و هدف رایج حمله است.",
      "ما برای طرح شما یک قالب سبک کدنویسی می‌کنیم، از ویرایشگر بلوکی استفاده می‌کنیم تا تیمتان با خیال راحت ویرایش کند و افزونه‌ها را به فهرستی کوتاه و پشتیبانی‌شده محدود می‌کنیم. راست‌چین، فونت فارسی، اسکیما و کش از ابتدا تنظیم می‌شوند. اگر نیازتان از وردپرس بزرگ‌تر باشد، صادقانه می‌گوییم؛ روی لاراول، Node.js و Next.js هم کار می‌کنیم.",
    ],
    ar: [
      "تُبنى معظم مواقع ووردبريس على قوالب متعددة الأغراض ومنشئات صفحات تحمّل كوداً لكل ميزة، ثم تُرقّع بإضافات لكل حاجة جديدة، فتصبح بطيئة وهشة وهدفاً شائعاً للهجمات.",
      "نبرمج قالباً خفيفاً لتصميمك، ونستخدم محرر المكوّنات ليعدّل فريقك بأمان، ونقلل الإضافات إلى قائمة قصيرة مدعومة. ونخبرك بصراحة إن تجاوزت احتياجاتك ووردبريس، فنحن نبني أيضاً على Laravel وNode.js وNext.js.",
    ],
  },
  included: [
    { title: { en: "Custom lightweight theme", fa: "قالب اختصاصی سبک", ar: "قالب مخصص خفيف" }, body: { en: "Coded for your design, no multipurpose theme or heavy page builder.", fa: "کدنویسی‌شده برای طرح شما، بدون قالب چندمنظوره و صفحه‌ساز سنگین.", ar: "مبرمج لتصميمك دون قالب متعدد الأغراض." } },
    { title: { en: "Proper RTL and Persian", fa: "راست‌چین و فارسی درست", ar: "RTL ولغة عربية صحيحة" }, body: { en: "Persian fonts, numbers and Jalali dates that work everywhere.", fa: "فونت، اعداد و تاریخ شمسی که همه جا درست کار می‌کند.", ar: "خطوط وأرقام وتواريخ صحيحة في كل مكان." } },
    { title: { en: "Few, maintained plugins", fa: "افزونه‌های کم و معتبر", ar: "إضافات قليلة وموثوقة" }, body: { en: "Only what you need, from vendors with a security track record.", fa: "فقط آنچه لازم است، از سازندگان معتبر با سابقه امنیتی.", ar: "ما تحتاجه فقط من مطورين موثوقين." } },
    { title: { en: "Speed and caching", fa: "سرعت و کش", ar: "السرعة والتخزين المؤقت" }, body: { en: "Image optimisation, caching and a CDN for good Core Web Vitals.", fa: "بهینه‌سازی تصویر، کش و CDN برای Core Web Vitals خوب.", ar: "تحسين الصور والتخزين المؤقت وCDN." } },
    { title: { en: "WooCommerce", fa: "فروشگاه ووکامرس", ar: "ووكومرس" }, body: { en: "Online stores with Iranian payment gateways and shipping rules.", fa: "فروشگاه اینترنتی با درگاه‌های پرداخت ایرانی و قوانین ارسال.", ar: "متاجر إلكترونية مع بوابات دفع وقواعد شحن." } },
    { title: { en: "Security and backups", fa: "امنیت و بکاپ", ar: "الأمان والنسخ الاحتياطي" }, body: { en: "Hardening, firewall, automatic updates and daily backups.", fa: "مقاوم‌سازی، فایروال، به‌روزرسانی خودکار و بکاپ روزانه.", ar: "تقوية الحماية وجدار حماية وتحديثات ونسخ يومية." } },
  ],
  process: webDevelopment.process,
  plans: [plan("launch"), plan("growth"), plan("care")],
  plansNote: {
    en: "WordPress sites use the same published plans as our other websites. WooCommerce stores with large catalogues are quoted after a short call.",
    fa: "سایت‌های وردپرسی با همان پلن‌های منتشرشده سایت‌های دیگر ما قیمت‌گذاری می‌شوند. فروشگاه‌های ووکامرس با محصولات زیاد بعد از یک جلسه کوتاه قیمت‌گذاری می‌شوند.",
    ar: "تستخدم مواقع ووردبريس نفس الباقات المنشورة، ومتاجر ووكومرس الكبيرة تُسعَّر بعد مكالمة قصيرة.",
  },
  tools: ["WordPress", "PHP", "Gutenberg blocks", "WooCommerce", "ACF", "MySQL", "Redis cache", "Cloudflare"],
  portfolioCategories: ["website", "ecommerce"],
  portfolioSlugs: ["diakoo", "arantouch", "gilan-amlak"],
  reviewNames: ["Sepehr Rajabi", "Farzad Forouhi", "Saman Nooraei"],
  faqs: [
    { q: { en: "How much does a WordPress website cost?", fa: "قیمت طراحی سایت وردپرس چقدر است؟", ar: "كم تكلفة موقع ووردبريس؟" }, a: { en: "Our WordPress sites start from {usd:1500} for up to 5 pages with a custom theme, and {usd:3500} for a 15-page bilingual site with a blog.", fa: "سایت وردپرسی لستار با قالب اختصاصی از {usd:1500} برای تا ۵ صفحه و {usd:3500} برای سایت دو زبانه ۱۵ صفحه‌ای با بلاگ شروع می‌شود.", ar: "تبدأ مواقع ووردبريس لدينا من {usd:1500} حتى 5 صفحات، و{usd:3500} لموقع بلغتين من 15 صفحة." } },
    { q: { en: "Should I use WordPress or a custom-coded site?", fa: "وردپرس بهتر است یا سایت اختصاصی؟", ar: "ووردبريس أم موقع مبرمج خصيصاً؟" }, a: { en: "WordPress suits content and company sites your team edits often. Choose a custom build for complex integrations, web apps or very high traffic. We build both and recommend after one call.", fa: "وردپرس برای سایت‌های شرکتی و محتوایی که تیمتان مرتب ویرایش می‌کند مناسب است. برای اتصال‌های پیچیده، وب‌اپ یا ترافیک خیلی بالا سایت اختصاصی بهتر است. ما هر دو را می‌سازیم و بعد از یک جلسه پیشنهاد می‌دهیم.", ar: "ووردبريس يناسب مواقع الشركات والمحتوى، والبناء المخصص يناسب التكاملات المعقدة وتطبيقات الويب. نبني الاثنين." } },
    { q: { en: "Do you use ready-made themes?", fa: "از قالب آماده استفاده می‌کنید؟", ar: "هل تستخدمون قوالب جاهزة؟" }, a: { en: "No. We code a lightweight theme for your design, which is faster, safer and unique to your brand.", fa: "خیر. برای طرح شما قالب سبک اختصاصی کدنویسی می‌کنیم که سریع‌تر، امن‌تر و مخصوص برند شماست.", ar: "لا. نبرمج قالباً خفيفاً لتصميمك، أسرع وأكثر أماناً." } },
    { q: { en: "Can you speed up or fix our existing WordPress site?", fa: "سایت وردپرسی فعلی ما را بهینه یا تعمیر می‌کنید؟", ar: "هل يمكنكم تسريع موقعنا الحالي على ووردبريس؟" }, a: { en: "Yes. We start with an audit of speed, plugins and security, then fix, rebuild the theme or migrate, whichever is cheaper over time.", fa: "بله. با بررسی سرعت، افزونه‌ها و امنیت شروع می‌کنیم و بعد تعمیر، بازسازی قالب یا انتقال را، هر کدام در بلندمدت ارزان‌تر باشد، انجام می‌دهیم.", ar: "نعم. نبدأ بتدقيق السرعة والإضافات والأمان ثم نصلح أو نعيد البناء." } },
    { q: { en: "Will I be able to edit the site myself?", fa: "خودم می‌توانم سایت را ویرایش کنم؟", ar: "هل يمكنني تعديل الموقع بنفسي؟" }, a: { en: "Yes. Pages are built from editable blocks, so you can change text, images and sections without breaking the design.", fa: "بله. صفحه‌ها از بلوک‌های قابل ویرایش ساخته می‌شوند و متن، تصویر و بخش‌ها را بدون به‌هم ریختن طرح تغییر می‌دهید.", ar: "نعم. الصفحات مبنية من مكوّنات قابلة للتعديل دون كسر التصميم." } },
  ],
  cta: {
    title: { en: "Need a WordPress site done properly?", fa: "سایت وردپرسی درست و اصولی می‌خواهید؟", ar: "تحتاج موقع ووردبريس مبنياً بشكل صحيح؟" },
    body: { en: "Tell us what the site must do. We'll confirm WordPress is the right fit and send a fixed price.", fa: "بگویید سایت باید چه کاری انجام دهد. اگر وردپرس انتخاب درستی باشد تایید می‌کنیم و قیمت قطعی می‌فرستیم.", ar: "أخبرنا بما يجب أن يفعله الموقع، وسنؤكد ملاءمة ووردبريس ونرسل سعراً ثابتاً." },
  },
}
