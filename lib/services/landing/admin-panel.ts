import type { LandingContent } from "../types"
import { webDevelopment } from "../web-development"

const plan = (id: string) => webDevelopment.plans.find((p) => p.id === id)!

export const adminPanel: LandingContent = {
  kind: "solution",
  parent: "web-development",
  slug: "admin-panel",
  schemaType: "Admin panel and dashboard development",
  navTitle: { en: "Admin panels & dashboards", fa: "طراحی پنل مدیریت و داشبورد", ar: "تصميم لوحات التحكم" },
  keywords: {
    en: ["admin panel development", "custom admin dashboard", "management dashboard design", "user panel development", "custom CRM development"],
    fa: ["طراحی پنل مدیریت", "طراحی پنل ادمین", "طراحی پنل کاربری", "طراحی داشبورد مدیریتی", "قیمت طراحی پنل مدیریت", "طراحی CRM اختصاصی"],
    ar: ["تصميم لوحة تحكم", "تطوير لوحة إدارة", "لوحة تحكم مخصصة", "تصميم لوحة مستخدم", "تطوير CRM مخصص"],
  },
  includedTitle: { en: "What we build in admin panel and dashboard projects", fa: "آنچه در طراحی پنل مدیریت و داشبورد می‌سازیم", ar: "ما نبنيه في مشاريع لوحات التحكم" },
  guides: {
    fa: [
      { title: "راهنمای طراحی وب اپلیکیشن: پنل، داشبورد و سامانه", href: "/fa/blog/طراحی-وب-اپلیکیشن" },
      { title: "هزینه طراحی اپلیکیشن در ۱۴۰۵", href: "/fa/blog/هزینه-طراحی-اپلیکیشن" },
    ],
  },
  seoTitle: {
    en: "Admin Panel & Dashboard Development",
    fa: "طراحی پنل مدیریت، پنل کاربری و داشبورد مدیریتی",
    ar: "تصميم وتطوير لوحات التحكم ولوحات الإدارة",
  },
  metaDescription: {
    en: "Custom admin panels, user panels and management dashboards with roles, reports and integrations, built in phases with a fixed price per phase. From {usd:8000}.",
    fa: "طراحی پنل مدیریت، پنل کاربری و داشبورد مدیریتی اختصاصی با سطح دسترسی، گزارش زنده و اتصال به سامانه‌ها. تحویل فازبندی‌شده با قیمت قطعی، از {usd:8000}.",
    ar: "تصميم لوحات إدارة ولوحات مستخدم ولوحات معلومات مخصصة بصلاحيات وتقارير وتكاملات، تُسلَّم على مراحل بسعر ثابت. من {usd:8000}.",
  },
  h1: {
    en: "Admin Panel and Dashboard Development Your Team Will Actually Use",
    fa: "طراحی پنل مدیریت و داشبورد مدیریتی که تیم شما واقعا از آن استفاده کند",
    ar: "تصميم لوحات تحكم ولوحات معلومات يستخدمها فريقك فعلاً",
  },
  eyebrow: { en: "Admin panels", fa: "پنل مدیریت", ar: "لوحات التحكم" },
  intro: {
    en: "Admin panel development turns spreadsheets, scattered messages and manual reports into one place where your team manages orders, customers and content, and managers see live numbers.",
    fa: "طراحی پنل مدیریت یعنی اکسل‌ها، پیام‌های پراکنده و گزارش‌های دستی را به یک جای واحد تبدیل کنیم؛ جایی که تیم شما سفارش، مشتری و محتوا را مدیریت می‌کند و مدیران عددهای زنده را می‌بینند.",
    ar: "تصميم لوحة التحكم يحوّل الجداول والرسائل المتفرقة والتقارير اليدوية إلى مكان واحد يدير فيه فريقك الطلبات والعملاء والمحتوى، ويرى فيه المدراء الأرقام مباشرة.",
  },
  startingUsd: 8000,
  overviewTitle: {
    en: "A panel is only useful if it matches how your team works.",
    fa: "پنل مدیریت فقط وقتی مفید است که با روش کار تیم شما بخواند.",
    ar: "لوحة التحكم مفيدة فقط إذا طابقت طريقة عمل فريقك.",
  },
  overview: {
    en: [
      "Ready-made admin templates look good in a demo but force your team into someone else's workflow. We start by watching how orders, approvals and reports move today, then design screens around those steps.",
      "We pick the stack to fit your systems: Laravel or NestJS on the back end, React or Next.js on the front end, or an extended CMS such as Payload or WordPress when that is enough. Every panel has role-based access, audit logs and exports from the first release.",
    ],
    fa: [
      "قالب‌های آماده پنل ادمین در دمو زیبا هستند، اما تیم شما را مجبور می‌کنند با فرایند کس دیگری کار کند. ما اول می‌بینیم سفارش‌ها، تاییدها و گزارش‌ها امروز چطور جابه‌جا می‌شوند و بعد صفحه‌ها را حول همان مراحل طراحی می‌کنیم.",
      "فناوری را متناسب با سامانه‌های شما انتخاب می‌کنیم: Laravel یا NestJS در بک‌اند، React یا Next.js در فرانت‌اند، یا توسعه یک CMS مثل Payload یا وردپرس وقتی همین کافی است. هر پنل از نسخه اول سطح دسترسی بر اساس نقش، لاگ تغییرات و خروجی اکسل دارد.",
    ],
    ar: [
      "قوالب لوحات الإدارة الجاهزة تبدو جميلة في العرض لكنها تفرض على فريقك طريقة عمل غيره. نبدأ بمراقبة كيف تتحرك الطلبات والموافقات والتقارير اليوم، ثم نصمم الشاشات حول هذه الخطوات.",
      "نختار التقنية بما يناسب أنظمتك: Laravel أو NestJS في الخلفية، وReact أو Next.js في الواجهة، أو تطوير نظام إدارة محتوى مثل Payload أو ووردبريس عندما يكفي. كل لوحة فيها صلاحيات حسب الدور وسجل تغييرات وتصدير منذ الإصدار الأول.",
    ],
  },
  included: [
    { title: { en: "Admin panel", fa: "پنل مدیریت (ادمین)", ar: "لوحة الإدارة" }, body: { en: "Manage orders, customers, products, content and staff from one place.", fa: "مدیریت سفارش، مشتری، محصول، محتوا و کارکنان از یک جا.", ar: "إدارة الطلبات والعملاء والمنتجات والمحتوى والموظفين من مكان واحد." } },
    { title: { en: "User panel", fa: "پنل کاربری", ar: "لوحة المستخدم" }, body: { en: "Customer accounts for orders, tickets, invoices and documents.", fa: "حساب کاربری مشتری برای سفارش، تیکت، فاکتور و مدارک.", ar: "حسابات العملاء للطلبات والتذاكر والفواتير والمستندات." } },
    { title: { en: "Management dashboard", fa: "داشبورد مدیریتی", ar: "لوحة معلومات الإدارة" }, body: { en: "Live sales, operations and team KPIs with filters and charts.", fa: "شاخص‌های زنده فروش، عملیات و تیم با فیلتر و نمودار.", ar: "مؤشرات مباشرة للمبيعات والعمليات والفريق مع فلاتر ورسوم." } },
    { title: { en: "Roles and permissions", fa: "سطح دسترسی و نقش‌ها", ar: "الأدوار والصلاحيات" }, body: { en: "Each person sees and edits only what their role allows, with audit logs.", fa: "هر نفر فقط آنچه نقشش اجازه می‌دهد را می‌بیند و ویرایش می‌کند، با ثبت لاگ.", ar: "يرى كل شخص ويعدّل ما يسمح به دوره فقط، مع سجل تدقيق." } },
    { title: { en: "Custom CRM", fa: "CRM اختصاصی", ar: "CRM مخصص" }, body: { en: "Leads, follow-ups and sales pipeline shaped around your sales process.", fa: "سرنخ، پیگیری و قیف فروش متناسب با فرایند فروش شما.", ar: "العملاء المحتملون والمتابعات ومسار المبيعات حسب عملية البيع لديك." } },
    { title: { en: "Integrations and exports", fa: "اتصال به سامانه‌ها و خروجی", ar: "التكاملات والتصدير" }, body: { en: "Accounting, SMS, payment gateways and Excel or PDF exports.", fa: "اتصال به حسابداری، پیامک، درگاه پرداخت و خروجی اکسل و PDF.", ar: "ربط بالمحاسبة والرسائل وبوابات الدفع وتصدير Excel وPDF." } },
  ],
  process: [
    { title: { en: "Workflow mapping", fa: "نقشه فرایند", ar: "رسم سير العمل" }, body: { en: "Interviews with the people who will use the panel and a written spec of roles and screens.", fa: "مصاحبه با کاربران پنل و مستند مکتوب نقش‌ها و صفحه‌ها.", ar: "مقابلات مع مستخدمي اللوحة ووثيقة مكتوبة للأدوار والشاشات." }, duration: { en: "1–2 weeks", fa: "۱ تا ۲ هفته", ar: "1–2 أسبوع" } },
    { title: { en: "Prototype", fa: "نمونه اولیه", ar: "النموذج الأولي" }, body: { en: "Clickable screens tested with real users.", fa: "صفحه‌های قابل کلیک که با کاربران واقعی تست می‌شوند.", ar: "شاشات قابلة للنقر تُختبر مع مستخدمين حقيقيين." }, duration: { en: "1–2 weeks", fa: "۱ تا ۲ هفته", ar: "1–2 أسبوع" } },
    { title: { en: "First release", fa: "نسخه اول", ar: "الإصدار الأول" }, body: { en: "The core screens live for a pilot group.", fa: "صفحه‌های اصلی، فعال برای گروه آزمایشی.", ar: "الشاشات الأساسية متاحة لمجموعة تجريبية." }, duration: { en: "4–8 weeks", fa: "۴ تا ۸ هفته", ar: "4–8 أسابيع" } },
    { title: { en: "Data migration and training", fa: "انتقال داده و آموزش", ar: "نقل البيانات والتدريب" }, body: { en: "Import from spreadsheets or the old system, then train the team.", fa: "انتقال اطلاعات از اکسل یا سامانه قبلی و آموزش تیم.", ar: "الاستيراد من الجداول أو النظام القديم ثم تدريب الفريق." }, duration: { en: "1 week", fa: "۱ هفته", ar: "أسبوع" } },
    { title: { en: "Next phases", fa: "فازهای بعد", ar: "المراحل التالية" }, body: { en: "New reports and features planned from real usage.", fa: "گزارش‌ها و امکانات تازه بر اساس استفاده واقعی.", ar: "تقارير وميزات جديدة حسب الاستخدام الفعلي." }, duration: { en: "Ongoing", fa: "مستمر", ar: "مستمر" } },
  ],
  plans: [plan("custom"), plan("care")],
  plansNote: {
    en: "Panels are priced per phase after the workflow mapping. Smaller panels added to an existing website can cost less; we quote after one call.",
    fa: "قیمت پنل بعد از مرحله نقشه فرایند و برای هر فاز جدا اعلام می‌شود. پنل‌های کوچک‌تر که به یک سایت موجود اضافه می‌شوند می‌توانند هزینه کمتری داشته باشند؛ بعد از یک جلسه قیمت می‌دهیم.",
    ar: "تُسعَّر اللوحات لكل مرحلة بعد رسم سير العمل. اللوحات الأصغر المضافة إلى موقع قائم قد تكلف أقل؛ نقدّم السعر بعد مكالمة واحدة.",
  },
  tools: ["Laravel", "PHP", "NestJS", "Node.js", "React", "Next.js", "TypeScript", "Payload CMS", "WordPress", "PostgreSQL", "MySQL"],
  portfolioCategories: ["website"],
  portfolioSlugs: ["gilan-amlak", "partix", "dr-lahooti"],
  reviewNames: ["Dr Ramin Ajami", "Mahtab Kheiri", "Sepehr Rajabi"],
  faqs: [
    { q: { en: "How much does an admin panel cost?", fa: "قیمت طراحی پنل مدیریت چقدر است؟", ar: "كم تكلفة لوحة التحكم؟" }, a: { en: "Standalone panels with several roles start from {usd:8000} for the first release. A small panel added to an existing site can cost less. You get a fixed price per phase.", fa: "پنل‌های مستقل با چند نقش کاربری برای نسخه اول از {usd:8000} شروع می‌شوند. پنل کوچکی که به سایت موجود اضافه شود می‌تواند هزینه کمتری داشته باشد. برای هر فاز قیمت قطعی می‌گیرید.", ar: "تبدأ اللوحات المستقلة متعددة الأدوار من {usd:8000} للإصدار الأول. وقد تكلف لوحة صغيرة تضاف لموقع قائم أقل. تحصل على سعر ثابت لكل مرحلة." } },
    { q: { en: "What is the difference between an admin panel and a user panel?", fa: "تفاوت پنل مدیریت و پنل کاربری چیست؟", ar: "ما الفرق بين لوحة الإدارة ولوحة المستخدم؟" }, a: { en: "The admin panel is for your staff to manage the business. The user panel is for customers to place orders, track requests and download invoices. Most projects need both.", fa: "پنل مدیریت برای کارکنان شماست تا کسب‌وکار را مدیریت کنند. پنل کاربری برای مشتریان است تا سفارش ثبت کنند، درخواست‌ها را پیگیری کنند و فاکتور بگیرند. بیشتر پروژه‌ها هر دو را لازم دارند.", ar: "لوحة الإدارة لموظفيك لإدارة العمل، ولوحة المستخدم للعملاء لتقديم الطلبات وتتبعها وتنزيل الفواتير. معظم المشاريع تحتاج الاثنين." } },
    { q: { en: "Can you build the panel on top of our existing website?", fa: "می‌توانید پنل را روی سایت فعلی ما بسازید؟", ar: "هل يمكن بناء اللوحة فوق موقعنا الحالي؟" }, a: { en: "Usually yes, whether the site runs on WordPress, Laravel or a JavaScript stack. We review the code and database first and tell you whether extending or rebuilding is cheaper.", fa: "معمولا بله، چه سایت روی وردپرس باشد، چه لاراول یا فناوری‌های جاوااسکریپت. اول کد و پایگاه داده را بررسی می‌کنیم و می‌گوییم توسعه ارزان‌تر است یا بازسازی.", ar: "غالباً نعم، سواء كان الموقع على ووردبريس أو Laravel أو تقنيات JavaScript. نراجع الكود وقاعدة البيانات أولاً ونخبرك أيهما أرخص: التوسيع أم إعادة البناء." } },
    { q: { en: "Is a management dashboard the same as Power BI?", fa: "داشبورد مدیریتی همان Power BI است؟", ar: "هل لوحة معلومات الإدارة مثل Power BI؟" }, a: { en: "No. Power BI and Excel dashboards are reports on exported data. A web dashboard is part of your system: numbers update live, and staff can act on them directly.", fa: "خیر. داشبوردهای Power BI و اکسل گزارشی از داده‌های خروجی‌اند. داشبورد وب بخشی از سامانه شماست: عددها زنده به‌روز می‌شوند و کارکنان مستقیم روی آنها اقدام می‌کنند.", ar: "لا. لوحات Power BI وExcel تقارير على بيانات مُصدَّرة، أما لوحة الويب فجزء من نظامك: تتحدث الأرقام مباشرة ويتصرف الموظفون بناءً عليها." } },
    { q: { en: "Who owns the code?", fa: "مالکیت کد با کیست؟", ar: "لمن ملكية الكود؟" }, a: { en: "You do. Source code, database and accounts are handed over in your name with documentation.", fa: "با شما. کد منبع، پایگاه داده و حساب‌ها همراه مستندات به نام شما تحویل می‌شوند.", ar: "لك. يُسلَّم الكود وقاعدة البيانات والحسابات باسمك مع التوثيق." } },
  ],
  cta: {
    title: { en: "Running the business on spreadsheets?", fa: "کسب‌وکار را با اکسل مدیریت می‌کنید؟", ar: "هل تدير عملك بالجداول؟" },
    body: { en: "Tell us how work moves today. We'll suggest a first release, a timeline and a fixed price.", fa: "بگویید کارها امروز چطور جابه‌جا می‌شوند. نسخه اول، زمان‌بندی و قیمت قطعی را پیشنهاد می‌دهیم.", ar: "أخبرنا كيف يسير العمل اليوم، وسنقترح إصداراً أول وجدولاً زمنياً وسعراً ثابتاً." },
  },
}
