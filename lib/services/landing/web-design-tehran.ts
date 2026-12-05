import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!

export const webDesignTehran: LandingContent = {
  kind: "solution",
  parent: "web-development",
  slug: "web-design-tehran",
  schemaType: "Web design in Tehran",
  navTitle: { en: "Web design in Tehran", fa: "طراحی سایت در تهران", ar: "تصميم المواقع في طهران" },
  keywords: {
    en: ["web design company in Tehran", "web design agency Iran", "Tehran web development", "website design Tehran", "best web design company Tehran"],
    fa: ["طراحی سایت تهران", "شرکت طراحی سایت تهران", "طراحی سایت در تهران", "بهترین شرکت طراحی سایت در تهران", "شرکت طراحی سایت", "طراحی سایت شمال تهران"],
    ar: ["شركة تصميم مواقع في طهران", "تصميم مواقع إيران", "تطوير مواقع طهران", "أفضل شركة تصميم مواقع في طهران"],
  },
  includedTitle: { en: "What you get from a Tehran web design studio", fa: "آنچه از یک شرکت طراحی سایت در تهران می‌گیرید", ar: "ما تحصل عليه من استوديو تصميم في طهران" },
  guides: {
    fa: [
      { title: "بهترین شرکت طراحی سایت در تهران: ۱۰ معیار انتخاب", href: "/fa/blog/بهترین-شرکت-طراحی-سایت-تهران" },
      { title: "قیمت طراحی سایت ۱۴۰۵", href: "/fa/blog/قیمت-طراحی-سایت-۱۴۰۵" },
      { title: "مراحل طراحی سایت و زمان هر مرحله", href: "/fa/blog/مراحل-طراحی-سایت" },
    ],
  },
  seoTitle: {
    en: "Web Design Company in Tehran",
    fa: "طراحی سایت در تهران | شرکت طراحی سایت",
    ar: "شركة تصميم مواقع في طهران",
  },
  metaDescription: {
    en: "Tehran web design studio building fast, multilingual, SEO-ready websites on the right stack for each client. In-person workshops, published prices from {usd:1500}.",
    fa: "شرکت طراحی سایت در تهران با جلسه حضوری، قیمت منتشرشده و سایت سریع، چندزبانه و آماده سئو با فناوری متناسب هر پروژه. از {usd:1500}. مشاوره رایگان بگیرید.",
    ar: "استوديو تصميم مواقع في طهران يبني مواقع سريعة ومتعددة اللغات وجاهزة لـ SEO بالتقنية المناسبة لكل عميل. أسعار منشورة من {usd:1500}.",
  },
  h1: {
    en: "Web Design in Tehran, From a Studio You Can Visit",
    fa: "طراحی سایت در تهران، با تیمی که می‌توانید حضوری ببینید",
    ar: "تصميم المواقع في طهران مع فريق يمكنك زيارته",
  },
  eyebrow: { en: "Tehran", fa: "تهران", ar: "طهران" },
  intro: {
    en: "Lastaar is a web design and software studio in Tehran (Heravi). We run discovery and design workshops in person, publish our prices, and build each site on the stack that fits it.",
    fa: "لستار شرکت طراحی سایت و نرم‌افزار در تهران (هروی) است. جلسه‌های شناخت و طراحی را حضوری برگزار می‌کنیم، قیمت‌هایمان را منتشر کرده‌ایم و هر سایت را با فناوری متناسب خودش می‌سازیم.",
    ar: "لستار استوديو تصميم مواقع وبرمجيات في طهران. نعقد ورش الاكتشاف والتصميم حضورياً وننشر أسعارنا ونبني كل موقع بالتقنية المناسبة له.",
  },
  startingUsd: 1500,
  overviewTitle: {
    en: "Choosing a web design company in Tehran is hard because everyone claims to be the best.",
    fa: "انتخاب شرکت طراحی سایت در تهران سخت است، چون همه خود را بهترین می‌دانند.",
    ar: "اختيار شركة تصميم في طهران صعب لأن الجميع يدّعي أنه الأفضل.",
  },
  overview: {
    en: [
      "Tehran has hundreds of studios and freelancers, with prices that range from a few million to several hundred million toman. The difference shows up after launch: speed, search visibility, who owns the domain and whether anyone answers the phone.",
      "We make those things checkable before you sign: a written fixed price, live portfolio sites you can test, ownership of code and domain in your name, and technical SEO in the contract. The stack is chosen for your project, from WordPress and Laravel to React, Next.js and NestJS.",
    ],
    fa: [
      "در تهران صدها شرکت و فریلنسر طراحی سایت کار می‌کنند و قیمت‌ها از چند میلیون تا چند صد میلیون تومان است. تفاوت واقعی بعد از تحویل معلوم می‌شود: سرعت، دیده شدن در گوگل، اینکه دامنه به نام کیست و اینکه کسی جواب تلفن را می‌دهد یا نه.",
      "ما این موارد را قبل از امضای قرارداد قابل بررسی می‌کنیم: قیمت قطعی مکتوب، نمونه‌کارهای زنده که خودتان تست کنید، مالکیت کد و دامنه به نام شما و سئوی فنی در متن قرارداد. فناوری هم برای پروژه شما انتخاب می‌شود؛ از وردپرس و لاراول تا React، Next.js و NestJS.",
    ],
    ar: [
      "في طهران مئات الاستوديوهات والمستقلين وأسعار تتراوح بين بضعة ملايين ومئات الملايين من التومان. يظهر الفرق بعد الإطلاق: السرعة والظهور في Google وملكية النطاق والدعم.",
      "نجعل هذه الأمور قابلة للتحقق قبل التوقيع: سعر ثابت مكتوب، وأعمال حية يمكنك اختبارها، وملكية الكود والنطاق باسمك، وSEO تقني في العقد، مع اختيار التقنية حسب مشروعك.",
    ],
  },
  included: [
    { title: { en: "In-person workshops", fa: "جلسه حضوری", ar: "ورش حضورية" }, body: { en: "Discovery and design reviews at our Tehran office or yours.", fa: "جلسه شناخت و بررسی طرح در دفتر ما در تهران یا دفتر شما.", ar: "جلسات الاكتشاف ومراجعة التصميم في مكتبنا أو مكتبك." } },
    { title: { en: "Published, fixed prices", fa: "قیمت منتشرشده و قطعی", ar: "أسعار منشورة وثابتة" }, body: { en: "Plans and prices are on our site; the proposal fixes the details.", fa: "پلن‌ها و قیمت‌ها روی سایت است و پروپوزال جزئیات را قطعی می‌کند.", ar: "الباقات والأسعار منشورة، والعرض يثبّت التفاصيل." } },
    { title: { en: "The right stack", fa: "فناوری متناسب", ar: "التقنية المناسبة" }, body: { en: "WordPress, Laravel, React, Next.js or Node.js, chosen for your needs.", fa: "وردپرس، لاراول، React، Next.js یا Node.js، بر اساس نیاز شما.", ar: "ووردبريس أو Laravel أو React أو Next.js حسب احتياجك." } },
    { title: { en: "Persian, English and Arabic", fa: "فارسی، انگلیسی و عربی", ar: "فارسي وإنجليزي وعربي" }, body: { en: "Native RTL layouts for local and regional markets.", fa: "چیدمان راست‌به‌چپ درست برای بازار داخلی و منطقه.", ar: "تخطيط RTL صحيح للأسواق المحلية والإقليمية." } },
    { title: { en: "SEO, AEO and GEO", fa: "سئو، AEO و GEO", ar: "SEO وAEO وGEO" }, body: { en: "Built to rank on Google and be cited by ChatGPT and Gemini.", fa: "ساخته‌شده برای رتبه در گوگل و دیده شدن در ChatGPT و Gemini.", ar: "مبني للظهور في Google والاقتباس في ChatGPT وGemini." } },
    { title: { en: "Local support", fa: "پشتیبانی در تهران", ar: "دعم محلي" }, body: { en: "A care plan with a team in your time zone and language.", fa: "پلن نگهداری با تیمی هم‌زبان و در همان شهر.", ar: "باقة رعاية مع فريق بلغتك وتوقيتك." } },
  ],
  process: webDevelopment.process,
  plans: [plan("launch"), plan("growth"), plan("custom")],
  plansNote: webDevelopment.plansNote,
  tools: ["WordPress", "PHP", "Laravel", "React", "Next.js", "TypeScript", "Node.js", "NestJS", "Payload CMS"],
  portfolioCategories: ["website", "ecommerce"],
  portfolioSlugs: ["nvco", "steelchi", "partix"],
  reviewNames: ["Mahtab Kheiri", "Sepehr Rajabi", "Saman Nooraei"],
  faqs: [
    { q: { en: "Where is your office in Tehran?", fa: "دفتر لستار در تهران کجاست؟", ar: "أين مكتبكم في طهران؟" }, a: { en: "Heravi, Mousavi St., No. 50, Tehran. Meetings are by appointment, and we also work online with clients in other cities and abroad.", fa: "تهران، هروی، خیابان موسوی، پلاک ۵۰. جلسه‌ها با هماهنگی قبلی است و با مشتریان شهرهای دیگر و خارج از ایران هم آنلاین کار می‌کنیم.", ar: "طهران، هروي، شارع موسوي، رقم 50. الاجتماعات بموعد مسبق، ونعمل أونلاين مع العملاء خارج طهران." } },
    { q: { en: "How much does web design cost in Tehran?", fa: "هزینه طراحی سایت در تهران چقدر است؟", ar: "كم تكلفة تصميم موقع في طهران؟" }, a: { en: "Our sites start from {usd:1500} for up to 5 pages and {usd:3500} for a 15-page bilingual site. Web apps and stores usually start from {usd:8000}.", fa: "سایت‌های لستار از {usd:1500} برای تا ۵ صفحه و {usd:3500} برای سایت دو زبانه ۱۵ صفحه‌ای شروع می‌شوند. وب‌اپ و فروشگاه معمولا از {usd:8000} است.", ar: "تبدأ مواقعنا من {usd:1500} حتى 5 صفحات و{usd:3500} لموقع بلغتين من 15 صفحة." } },
    { q: { en: "Do you only build with one technology?", fa: "فقط با یک فناوری سایت می‌سازید؟", ar: "هل تعملون بتقنية واحدة فقط؟" }, a: { en: "No. We recommend WordPress, Laravel, React, Next.js, Node.js or NestJS depending on your content, budget, integrations and growth plans.", fa: "خیر. بسته به محتوا، بودجه، اتصال‌ها و برنامه رشد شما، وردپرس، لاراول، React، Next.js، Node.js یا NestJS را پیشنهاد می‌دهیم.", ar: "لا. نوصي بووردبريس أو Laravel أو React أو Next.js أو NestJS حسب احتياجك." } },
    { q: { en: "How do I choose a web design company in Tehran?", fa: "چطور شرکت طراحی سایت در تهران انتخاب کنم؟", ar: "كيف أختار شركة تصميم في طهران؟" }, a: { en: "Check live portfolio sites, ask for a written fixed price, make sure code and domain are in your name, and test their sites' speed. Our 10-point checklist is in the blog.", fa: "نمونه‌کارهای زنده را ببینید، قیمت قطعی مکتوب بخواهید، مطمئن شوید کد و دامنه به نام شماست و سرعت سایت‌هایشان را تست کنید. چک‌لیست ۱۰ معیاری ما در وبلاگ است.", ar: "تحقق من الأعمال الحية واطلب سعراً مكتوباً وتأكد من ملكية الكود والنطاق." } },
    { q: { en: "How long does a website take?", fa: "طراحی سایت چقدر زمان می‌برد؟", ar: "كم يستغرق الموقع؟" }, a: { en: "A company website takes 4 to 6 weeks, a bilingual site 6 to 10 weeks, and web apps start at about 8 weeks.", fa: "سایت شرکتی ۴ تا ۶ هفته، سایت دو زبانه ۶ تا ۱۰ هفته و وب‌اپ از حدود ۸ هفته زمان می‌برد.", ar: "موقع الشركة 4 إلى 6 أسابيع، والموقع ثنائي اللغة 6 إلى 10 أسابيع." } },
  ],
  cta: {
    title: { en: "Visit us in Tehran or book an online call", fa: "به دفتر ما در تهران بیایید یا جلسه آنلاین بگذارید", ar: "زورونا في طهران أو احجزوا مكالمة" },
    body: { en: "Tell us about your business. You'll get a stack recommendation, a timeline and a fixed price.", fa: "درباره کسب‌وکارتان بگویید. پیشنهاد فناوری، زمان‌بندی و قیمت قطعی می‌گیرید.", ar: "أخبرنا عن عملك وستحصل على توصية تقنية وجدول وسعر ثابت." },
  },
}
