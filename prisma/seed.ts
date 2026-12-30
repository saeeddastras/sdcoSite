import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database with Persian personal branding content...");

  // 1. Singleton SiteSettings (id = 1) — Solo Senior Engineer Voice
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {
      brandSubtitle: "توسعه‌دهنده ارشد موبایل و وب",
      heroBadge: "مهندسی و توسعه اختصاصی نرم‌افزار",
      headline: "توسعه‌دهنده ارشد موبایل و وب",
      shortBio:
        "من سعید دسترس، مهندس نرم‌افزار با بیش از ۱۰ سال تجربه هستم.\nمحصولات موبایل و وب را با کیفیت استاندارد و پشتیبانی مستقیم می‌سازم.",
      longBio:
        "بیش از ۱۰ سال است که به‌صورت تخصصی وب‌سایت‌های اختصاصی، اپلیکیشن‌های موبایل و سیستم‌های نرم‌افزاری متناسب با نیاز کسب‌وکارها می‌سازم. در کار با من خبری از مدیر پروژه واسطه، جلسات فرسایشی و قالب‌های آماده نیست؛ خودم طراحی، ساخت و تحویل مرحله‌ای محصول شما را تا راه‌اندازی نهایی انجام می‌دهم.",
    },
    create: {
      id: 1,
      brandName: "سعید دسترس",
      brandSubtitle: "توسعه‌دهنده ارشد موبایل و وب",
      heroBadge: "مهندسی و توسعه اختصاصی نرم‌افزار",
      heroImageUrl: "/images/hero-portrait.jpg",
      heroPortraitPosition: "center top",
      heroPortraitScale: 1.0,
      headline: "توسعه‌دهنده ارشد موبایل و وب",
      shortBio:
        "من سعید دسترس، مهندس نرم‌افزار با بیش از ۱۰ سال تجربه هستم.\nمحصولات موبایل و وب را با کیفیت استاندارد و پشتیبانی مستقیم می‌سازم.",
      longBio:
        "بیش از ۱۰ سال است که به‌صورت تخصصی وب‌سایت‌های اختصاصی، اپلیکیشن‌های موبایل و سیستم‌های نرم‌افزاری متناسب با نیاز کسب‌وکارها می‌سازم. در کار با من خبری از مدیر پروژه واسطه، جلسات فرسایشی و قالب‌های آماده نیست؛ خودم طراحی، ساخت و تحویل مرحله‌ای محصول شما را تا راه‌اندازی نهایی انجام می‌دهم.",
      leadMagnetTitle: "چک‌لیست رایگان ۷ نکته طلایی قبل از سفارش ساخت اپلیکیشن موبایل",
      leadMagnetUrl: "",
      telegramUrl: "https://t.me/saeeddastras",
      whatsappUrl: "",
      phone: "",
      githubUrl: "https://github.com/saeeddastras",
      linkedinUrl: "https://linkedin.com/in/saeeddastras",
    },
  });

  // 2. Featured Mobile-Dev Case Studies (3 Projects)
  const projects = [
    {
      title: "اپلیکیشن سازمانی پخش مویرگی و ثبت سفارش آفلاین (Enterprise SFA)",
      slug: "enterprise-offline-sfa-app",
      summary:
        "سامانه جامع ویزیتوری و فروش مویرگی با قابلیت کارکرد ۱۰۰٪ آفلاین، مدیریت مسیر مشتریان و همگام‌سازی خودکار با سرور ERP برای بیش از ۴۰۰ ویزیتور میدانی.",
      challenge:
        "ویزیتورهای میدانی در انبارها و مسیرهای بین‌شهری با قطعی مکرر اینترنت مواجه بودند که باعث از دست رفتن فاکتورها، تداخل موجودی کالا و تاخیر در ارسال سفارش‌ها می‌شد.",
      solution:
        "پیاده‌سازی معماری Offline-First مبتنی بر Clean Architecture با دیتابیس محلی رمزنگاری‌شده SQLite/Drift، صف همگام‌سازی پس‌زمینه با قابلیت Retry هوشمند و الگوریتم رفع تداخل داده‌ها (Conflict Resolution).",
      result:
        "ثبت ۱۰۰٪ سفارش‌ها بدون وابستگی به اینترنت، کاهش ۶۵٪ زمان همگام‌سازی روزانه و پایداری ۹۹.۸۵٪ در استفاده بیش از ۴۰۰ ویزیتور فعال.",
      techStack: "Flutter, Dart, SQLite, Drift, BLoC, Clean Architecture, REST API",
      coverImage: "",
      galleryImages: [],
      demoUrl: "",
      storeUrl: "https://github.com/saeeddastras",
      featured: true,
      published: true,
      sortOrder: 1,
    },
    {
      title: "اپلیکیشن چندمستاجره (Multi-Tenant SaaS) مدیریت خشکشویی و تحویل درب منزل",
      slug: "multi-tenant-saas-laundry-app",
      summary:
        "پلتفرم SaaS مبتنی بر Flutter برای مدیریت زنجیره خشکشویی‌ها شامل پنل مشتری، اپلیکیشن پیک، زمان‌بندی هوشمند تحویل و درگاه پرداخت اختصاصی هر شعبه.",
      challenge:
        "مجموعه‌های خشکشویی نیاز به اپلیکیشنی وایت‌لیبل (White-Label) داشتند که با یک کدبیس مشترک، برندینگ، تعرفه و محدوده جغرافیایی هر شهر را به‌صورت مستقل پشتیبانی کند.",
      solution:
        "طراحی معماری ماژولار چندمستاجره با سیستم Dynamic Theme & Flavoring در Flutter، مدیریت وضعیت با Riverpod، ردیابی زنده پیک روی نقشه و پوش‌نوتیفیکیشن مرحله‌به‌مرحله.",
      result:
        "راه‌اندازی سریع بیش از ۱۲ برند خشکشویی روی یک کدبیس، کاهش ۵۵٪ هزینه نگهداری و رشد ۳۸٪ تکرار سفارش مشتریان در ۳ ماه اول.",
      techStack: "Flutter, Dart, Riverpod, Firebase, Google Maps, Clean Architecture",
      coverImage: "",
      galleryImages: [],
      demoUrl: "",
      storeUrl: "https://cafebazaar.ir/",
      featured: true,
      published: true,
      sortOrder: 2,
    },
    {
      title: "اپلیکیشن حسابداری شخصی و مدیریت هوشمند دخل‌وخرج با Flutter",
      slug: "personal-accounting-flutter-app",
      summary:
        "اپلیکیشن سریع و سبک مدیریت مالی شخصی با تشخیص خودکار پیامک‌های بانکی، بودجه‌بندی ماهانه، نمودارهای تعاملی ۶۰ فریم و خروجی PDF/Excel.",
      challenge:
        "کاربران به دنبال اپلیکیشنی بدون نیاز به اینترنت دائم و با سرعت ثبت تراکنش زیر ۳ ثانیه بودند که هم‌زمان امنیت کامل داده‌های مالی و گزارش‌گیری دقیق شمسی را فراهم کند.",
      solution:
        "توسعه رابط کاربری روان با انیمیشن‌های بهینه در Flutter، پردازش محلی پیامک‌های بانکی از طریق Platform Channel نیتیو اندروید (Kotlin)، ذخیره‌سازی محلی در SQLite و پشتیبان‌گیری رمزنگاری‌شده.",
      result:
        "بیش از ۳۰ هزار نصب فعال با امتیاز ۴.۸ در مارکت‌ها، زمان اجرای اولیه (Cold Start) زیر ۰.۹ ثانیه و نرخ نگهداری بالای کاربران ماهانه.",
      techStack: "Flutter, Kotlin, Platform Channels, SQLite, Jalali Calendar, Biometric Auth",
      coverImage: "",
      galleryImages: [],
      demoUrl: "",
      storeUrl: "https://myket.ir/",
      featured: true,
      published: true,
      sortOrder: 3,
    },
  ];

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: project,
    });
  }

  // 3. SEO Technical Blog Posts (3 Posts, 2 Popular)
  const posts = [
    {
      title: "معماری Offline-First در Flutter: راهنمای عملی طراحی دیتابیس محلی و Sync Engine",
      slug: "offline-first-architecture-flutter-sync-engine",
      excerpt:
        "چگونه اپلیکیشن‌های فلاتر را طوری طراحی کنیم که در نبود اینترنت بدون کوچک‌ترین خطا کار کنند و پس از اتصال، داده‌ها را بدون تداخل با سرور همگام‌سازی نمایند؟",
      content: `## چرا معماری Offline-First یک مزیت رقابتی حیاتی است؟

در بسیاری از اپلیکیشن‌های سازمانی (مانند پخش مویرگی، انبارداری و خدمات میدانی)، کاربران به اینترنت پایدار دسترسی ندارند. اگر اپلیکیشن شما فقط به درخواست‌های مستقیم HTTP وابسته باشد، با اولین قطعی آنتن تجربه کاربری کاملاً متوقف می‌شود.

در معماری **Offline-First**، دیتابیس محلی (مانند \`SQLite / Drift\`) به‌عنوان **Single Source of Truth** عمل می‌کند و رابط کاربری همیشه از حافظه محلی تغذیه می‌شود.

## ساختار صف همگام‌سازی (Outbox Pattern)

یکی از مطمئن‌ترین الگوها برای همگام‌سازی، استفاده از الگوی **Outbox Queue** است. هر تغییر کاربر ابتدا در جدول محلی ذخیره و یک رکورد در صف ارسال ثبت می‌شود:

\`\`\`dart
class SyncOperation {
  final String id;
  final String entityType;
  final String payloadJson;
  final int retryCount;
  final DateTime createdAt;

  const SyncOperation({
    required this.id,
    required this.entityType,
    required this.payloadJson,
    this.retryCount = 0,
    required this.createdAt,
  });
}
\`\`\`

## نکات کلیدی در مدیریت تداخل داده‌ها (Conflict Resolution)

- از شناسه‌های **UUID v4** در سمت کلاینت استفاده کنید تا نیازی به انتظار برای دریافت ID از سرور نباشد.
- برای هر رکورد فیلد \`updatedAt\` (بر مبنای UTC) و نسخه \`version\` نگهداری کنید.
- درخواست‌های تکراری را با کلید **Idempotency-Key** در سمت سرور ایمن کنید تا در صورت قطع ارتباط حین ارسال، فاکتور تکراری ثبت نشود.

> اگر در حال طراحی یک اپلیکیشن سازمانی هستید و می‌خواهید معماری آفلاین آن را بدون بدهی فنی پیاده‌سازی کنید، در بخش مشاوره با من در ارتباط باشید.`,
      seoTitle: "آموزش معماری Offline-First و Sync Engine در Flutter | سعید دسترس",
      seoDescription:
        "راهنمای مهندسی پیاده‌سازی معماری Offline-First در فلاتر با Drift و SQLite، الگوی Outbox Queue و مدیریت تداخل داده‌ها برای اپلیکیشن‌های مقیاس‌پذیر.",
      isPopular: true,
      published: true,
      publishedAt: new Date("2026-11-15T10:00:00Z"),
    },
    {
      title: "مقایسه واقعی Flutter و Kotlin نیتیو در سال ۱۴۰۵: کدام‌یک برای کسب‌وکار شما مناسب‌تر است؟",
      slug: "flutter-vs-native-kotlin-business-guide",
      excerpt:
        "بررسی فنی و اقتصادی انتخاب بین Flutter و توسعه نیتیو اندروید با Kotlin؛ چه زمانی کراس‌پلتفرم برنده است و چه پروژه‌هایی حتماً به نیتیو نیاز دارند؟",
      content: `## انتخاب تکنولوژی: تصمیم فنی یا تصمیم کسب‌وکاری؟

یکی از پرتکرارترین سوال‌های مدیران محصول و کارفرمایان پیش از شروع پروژه این است: **با Flutter بسازیم یا Android نیتیو (Kotlin)؟** پاسخ حرفه‌ای هیچ‌گاه تعصبی نیست؛ بلکه به بودجه، زمان ورود به بازار و نیازهای سخت‌افزاری محصول بستگی دارد.

## چه زمانی Flutter بهترین انتخاب است؟

1. نیاز به انتشار هم‌زمان روی **Android و iOS** با یک تیم و بودجه بهینه (کاهش ۳۵ تا ۴۵ درصدی هزینه).
2. رابط کاربری اختصاصی و یکسان روی هر دو پلتفرم با اجرای روان ۶۰/۱۲۰ فریم.
3. سرعت بالای عرضه نسخه اولیه (MVP) و تکرار سریع فیچرها.

## چه زمانی Kotlin نیتیو ضروری است؟

- تعامل عمیق و پیوسته با سخت‌افزار (Bluetooth Low Energy پیشرفته، پردازش صوت/تصویر بلادرنگ، سرویس‌های سیستمی پیچیده).
- اپلیکیشن‌های اندرویدی با کدبیس بزرگ قدیمی (Java) که نیاز به مدرن‌سازی مرحله‌ای دارند.

\`\`\`kotlin
class BleConnectionManager(
    private val scope: CoroutineScope
) {
    fun observeDeviceState(deviceId: String): Flow<ConnectionState> = flow {
        emit(ConnectionState.Connecting)
        // مدیریت پایدار اتصال پس‌زمینه با Coroutines
        emit(ConnectionState.Connected(deviceId))
    }
}
\`\`\`

## راه‌حل ترکیبی: قدرت Platform Channels

در بسیاری از پروژه‌ها، هسته UI و منطق کسب‌وکار با **Flutter** ساخته می‌شود و بخش‌های حساس سخت‌افزاری از طریق \`MethodChannel\` به کد نیتیو **Kotlin** متصل می‌گردند. به این ترتیب، سرعت فلاتر و قدرت نیتیو را هم‌زمان در اختیار خواهید داشت.`,
      seoTitle: "مقایسه Flutter و Kotlin نیتیو برای ساخت اپلیکیشن | راهنمای کارفرمایان",
      seoDescription:
        "بررسی تخصصی مزایا، هزینه‌ها و کاربردهای Flutter در برابر Android نیتیو (Kotlin) برای انتخاب بهترین معماری اپلیکیشن موبایل.",
      isPopular: true,
      published: true,
      publishedAt: new Date("2026-12-01T10:00:00Z"),
    },
    {
      title: "چطور با Clean Architecture در Flutter هزینه نگهداری پروژه را نصف کنیم؟",
      slug: "clean-architecture-flutter-maintainability",
      excerpt:
        "چرا بسیاری از پروژه‌های موبایل پس از ۶ ماه قفل می‌شوند و چطور لایه‌بندی استاندارد Domain، Data و Presentation از بازنویسی مجدد جلوگیری می‌کند؟",
      content: `## چرا پروژه‌های بدون معماری در ماه ششم کند می‌شوند؟

در شروع یک پروژه، قرار دادن تمام کدهای API، دیتابیس و UI داخل یک کلاس بسیار سریع به نظر می‌رسد؛ اما به‌محض اینکه تعداد صفحات از ۲۰ عدد عبور کند، هر تغییر کوچک باعث شکستن بخش‌های دیگر می‌شود.

## تفکیک سه‌لایه در Clean Architecture

- **Presentation Layer:** ویجت‌ها و مدیریت وضعیت (BLoC / Riverpod) — بدون هیچ منطق مستقیم دیتابیس یا HTTP.
- **Domain Layer:** موجودیت‌ها (Entities)، قراردادهای Repository و UseCaseها — کاملاً مستقل از پکیج‌های خارجی.
- **Data Layer:** پیاده‌سازی واقعی Remote DataSource (Dio) و Local DataSource (Drift / SQLite).

\`\`\`dart
abstract class OrderRepository {
  Future<Either<Failure, List<Order>>> getPendingOrders();
  Future<Either<Failure, void>> syncOrders();
}
\`\`\`

با این ساختار، تعویض API، تغییر دیتابیس محلی یا نوشتن تست واحد برای منطق کسب‌وکار بدون لمس یک خط از رابط کاربری امکان‌پذیر است.`,
      seoTitle: "پیاده‌سازی Clean Architecture در Flutter | کاهش هزینه نگهداری",
      seoDescription:
        "آشنایی با لایه‌بندی Clean Architecture در فلاتر (Presentation، Domain، Data) برای ساخت اپلیکیشن‌های قابل نگهداری و تست‌پذیر.",
      isPopular: false,
      published: true,
      publishedAt: new Date("2026-12-18T10:00:00Z"),
    },
  ];

  for (const post of posts) {
    await prisma.post.upsert({
      where: { slug: post.slug },
      update: {},
      create: post,
    });
  }

  // 4. Reverse-Chronological Career Timeline (3 Records)
  const existingExpCount = await prisma.experience.count();
  if (existingExpCount === 0) {
    await prisma.experience.createMany({
      data: [
        {
          role: "مشاور معماری و توسعه‌دهنده ارشد موبایل (فریلنسر و سازمانی)",
          company: "همکاری مستقل با استارتاپ‌ها و شرکت‌های سازمانی",
          period: "۱۴۰۲ تا اکنون",
          description:
            "طراحی و تحویل بیش از ۱۰ اپلیکیشن کراس‌پلتفرم Flutter و سیستم‌های Offline-First سازمانی با تمرکز بر معماری تمیز، بهینه‌سازی عملکرد و انتشار موفق در مارکت‌ها.",
          techStack: "Flutter, Dart, Clean Architecture, Drift SQLite, Kotlin",
          sortOrder: 1,
        },
        {
          role: "توسعه‌دهنده ارشد Flutter و Android",
          company: "تیم مهندسی نرم‌افزار پخش و لجستیک سازمانی",
          period: "۱۴۰۰ تا ۱۴۰۲",
          description:
            "رهبری فنی بازنویسی اپلیکیشن ویزیتوری از کدبیس قدیمی به معماری مدرن آفلاین‌محور؛ کاهش ۶۵٪ خطاهای همگام‌سازی و افزایش پایداری در بیش از ۴۰۰ دستگاه میدانی.",
          techStack: "Flutter, BLoC, SQLite, Kotlin, REST API, CI/CD",
          sortOrder: 2,
        },
        {
          role: "برنامه‌نویس نیتیو اندروید (Kotlin / Java)",
          company: "استودیو تولید محصول و اپلیکیشن‌های موبایل",
          period: "۱۳۹۸ تا ۱۴۰۰",
          description:
            "توسعه و نگهداری اپلیکیشن‌های بومی اندروید، پیاده‌سازی سرویس‌های پس‌زمینه، ارتباط با دستگاه‌های بلوتوثی و مهاجرت تدریجی پروژه‌های Java به Kotlin.",
          techStack: "Kotlin, Java, Room DB, Coroutines, Retrofit, MVVM",
          sortOrder: 3,
        },
      ],
    });
  }

  // 5. Testimonials (2 Records)
  const existingTestimonialCount = await prisma.testimonial.count();
  if (existingTestimonialCount === 0) {
    await prisma.testimonial.createMany({
      data: [
        {
          authorName: "مهندس رضا کریمی",
          authorRole: "مدیر فناوری اطلاعات (CTO) در هلدینگ پخش سازمانی",
          quote:
            "تسلط عمیق سعید بر معماری آفلاین و تعهد دقیق به تحویل مرحله‌ای باعث شد نسخه جدید اپلیکیشن ویزیتوری ما بدون قطعی در کل ناوگان عملیاتی شود و تیم داخلی ما به‌راحتی توسعه آن را ادامه دهد.",
          published: true,
        },
        {
          authorName: "سارا محمدی",
          authorRole: "مدیر محصول در استارتاپ خدمات SaaS",
          quote:
            "به‌جای صرفاً پیاده‌سازی تسک‌ها، ریسک‌های معماری و تجربه کاربری را پیش از کدنویسی شفاف می‌کردند. کیفیت کد Flutter و تحویل منظم دموها سرعت ورود ما به بازار را دو برابر کرد.",
          published: true,
        },
      ],
    });
  }

  // 6. Pricing Packages (Iranian 1404/1405 market-calibrated starting prices)
  const existingPackageCount = await prisma.package.count();
  if (existingPackageCount === 0) {
    await prisma.package.createMany({
      data: [
        {
          title: "وب‌سایت و پنل مدیریت اختصاصی",
          subtitle: "مناسب شرکت‌ها، فروشگاه‌ها و استارتاپ‌های وب بدون وابستگی به قالب‌های کند",
          priceText: "شروع از ۸۰ میلیون تومان",
          deliveryTime: "۲ تا ۴ هفته",
          features: [
            "طراحی مدرن و کاملاً ریسپانسیو (Next.js)",
            "سئو فنی و سرعت بارگذاری نزدیک به ۱۰۰ گوگل",
            "پنل مدیریت اختصاصی محتوا، کاربران یا سفارش‌ها",
            "اتصال به درگاه پرداخت و پیامک احراز هویت",
            "تحویل کامل سورس‌کد و آموزش پنل",
          ],
          ctaText: "برآورد دقیق وب‌سایت",
          isPopular: false,
          published: true,
          sortOrder: 1,
        },
        {
          title: "اپلیکیشن موبایل (Android و iOS)",
          subtitle: "ساخت هم‌زمان دو نسخه اندروید و آیفون با Flutter و کیفیت نیتیو",
          priceText: "شروع از ۹۵ میلیون تومان",
          deliveryTime: "۴ تا ۶ هفته",
          features: [
            "خروجی هم‌زمان Android و iOS با یک کدبیس تمیز",
            "طراحی UI/UX استاندارد و کاملاً راست‌چین فارسی",
            "ورود پیامکی، درگاه پرداخت و پوش‌نوتیفیکیشن",
            "معماری Clean Architecture آماده توسعه آینده",
            "انتشار در کافه‌بازار، مایکت و گوگل‌پلی + ۱ ماه پشتیبانی",
          ],
          ctaText: "برآورد دقیق اپلیکیشن",
          isPopular: true,
          published: true,
          sortOrder: 2,
        },
        {
          title: "پکیج کامل: اپلیکیشن + وب‌سایت + پنل یکپارچه",
          subtitle: "راه‌حل جامع برای کسب‌وکارهایی که اکوسیستم کامل و آماده رشد می‌خواهند",
          priceText: "شروع از ۱۶۰ میلیون تومان",
          deliveryTime: "۶ تا ۱۰ هفته",
          features: [
            "اپلیکیشن Android و iOS + وب‌سایت سئومحور",
            "پنل مدیریت مرکزی و API اختصاصی پرسرعت",
            "امکان کارکرد آفلاین (Offline-First) و همگام‌سازی خودکار",
            "تحویل و تسویه مرحله‌ای با دموی هفتگی",
            "مالکیت ۱۰۰٪ سورس‌کد + ۳ ماه پشتیبانی فنی",
          ],
          ctaText: "مشاوره پکیج کامل",
          isPopular: false,
          published: true,
          sortOrder: 3,
        },
      ],
    });
  }

  // 7. FAQ Items
  await prisma.faqItem.updateMany({
    where: { sortOrder: 1 },
    data: {
      question: "روند برآورد زمان و هزینه پروژه چطور انجام می‌شود؟",
      answer:
        "بعد از یک گفتگوی صمیمی ۱۵ دقیقه‌ای و شنیدن ایده‌تان، لیست امکانات هر فاز و زمان دقیق تحویل را به‌صورت شفاف به شما می‌گویم تا بر اساس اولویت و بودجه‌تان تصمیم بگیرید — بدون هیچ هزینه پنهانی وسط کار.",
    },
  });
  const existingFaqCount = await prisma.faqItem.count();
  if (existingFaqCount === 0) {
    await prisma.faqItem.createMany({
      data: [
        {
          question: "روند برآورد زمان و هزینه پروژه چطور انجام می‌شود؟",
          answer:
            "بعد از یک گفتگوی صمیمی ۱۵ دقیقه‌ای و شنیدن ایده‌تان، لیست امکانات هر فاز و زمان دقیق تحویل را به‌صورت شفاف به شما می‌گویم تا بر اساس اولویت و بودجه‌تان تصمیم بگیرید — بدون هیچ هزینه پنهانی وسط کار.",
          published: true,
          sortOrder: 1,
        },
        {
          question: "تفاوت کار مستقیم با شما نسبت به شرکت‌های نرم‌افزاری چیست؟",
          answer:
            "در شرکت‌های سنتی، صحبت شما از طریق مدیر فروش به برنامه‌نویسان کم‌تجربه منتقل می‌شود و هزینه سربار شرکت هم روی قیمت می‌آید. اینجا مستقیماً با خودم (برنامه‌نویس ارشد) در ارتباط هستید؛ سرعت اجرا بالاتر است، هزینه بهینه‌تر است و کیفیت کد تضمین می‌شود.",
          published: true,
          sortOrder: 2,
        },
        {
          question: "پرداخت هزینه و تحویل پروژه چطور انجام می‌شود؟",
          answer:
            "کل پروژه به ۳ یا ۴ فاز مشخص (Milestone) تقسیم می‌شود. تسویه هر مرحله فقط پس از مشاهده نسخه قابل تست (دموی واقعی روی گوشی یا وب) و تایید شما انجام می‌گیرد.",
          published: true,
          sortOrder: 3,
        },
        {
          question: "آیا مالکیت کامل سورس‌کد و دامنه در اختیار من خواهد بود؟",
          answer:
            "بله، ۱۰۰٪. از روز اول کدها روی مخزن Git اختصاصی شما ثبت می‌شوند و در پایان پروژه سورس‌کد تمیز، فایل‌های کلید انتشار و مستندات کامل به شما تحویل داده می‌شود.",
          published: true,
          sortOrder: 4,
        },
        {
          question: "اگر بخواهم حین کار امکان جدیدی اضافه کنم چه می‌شود؟",
          answer:
            "به‌دلیل معماری ماژولار، اضافه کردن ویژگی جدید بسیار ساده است. هر تغییر خارج از توافق اولیه پیش از اجرا برآورد زمان و هزینه می‌شود تا هیچ هزینه پنهانی وجود نداشته باشد.",
          published: true,
          sortOrder: 5,
        },
        {
          question: "پشتیبانی و انتشار در کافه‌بازار، مایکت و گوگل‌پلی هم انجام می‌دهید؟",
          answer:
            "بله؛ تمام مراحل آماده‌سازی خروجی و انتشار در مارکت‌های ایرانی و گوگل‌پلی را انجام می‌دهم و پس از تحویل نیز دوره گارانتی رفع باگ و امکان قرارداد پشتیبانی ماهانه وجود دارد.",
          published: true,
          sortOrder: 6,
        },
      ],
    });
  }

  console.log("Seed completed successfully.");
}

main()
  .catch((error) => {
    console.error("Seed error:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
