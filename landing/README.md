# ميركادو (Mercado) — Landing Page

لاندينج بيدج لـ **ميركادو للدعاية والتسويق والطباعة**، معمولة بـ **React + TypeScript + Redux Toolkit**،
وفيها موشن وأنيميشن وفيديو شوريل، وكل المحتوى **Dummy** وجاهز يتبدّل بـ API حقيقي.

> الاسم واللوجو والتليفون والموقع بتوع ميركادو. الأعمال والأرقام والآراء تجريبية (للعرض) — غيّرها من `src/data`.
> اللوجو مرسوم SVG في `src/components/ui/Logo.tsx`؛ لو العميل بعت ملف اللوجو الأصلي حطه مكانه.

---

## التشغيل

```bash
cd landing
npm install
npm run dev        # http://localhost:5173
npm run build      # نسخة الرفع في فولدر dist
npm run preview    # تجربة نسخة الـ build
```

## التقنيات

| الحاجة | المكتبة |
| --- | --- |
| UI | React 18 + TypeScript + Tailwind CSS |
| State + الداتا | Redux Toolkit + RTK Query |
| الأنيميشن | Framer Motion |
| فيديو الشوريل | GSAP + Playwright + ffmpeg (`scripts/reel`) |
| الأيقونات | lucide-react |

## أقسام الصفحة

1. **Preloader** — لوجو ميركادو بيترسم (الدايرة ← M ← النقطة ← MERCADO) + عدّاد + ستارة
2. **Hero** — عنوان بيطلع سطر سطر، كلمة بتتغير، ومطبوعات بهوية ميركادو
3. **Ribbons** — شريطين (بينك وزبرجدي) بيجروا عكس بعض
4. **Showreel** — فيديو موشن جرافيك 15 ثانية بيكبر وانت داخل عليه
5. **About** — النص بيتلوّن كلمة كلمة مع الـ scroll + أرقام بتعد
6. **Services** — فلتر (الكل / دعاية / طباعة) + كروت بكشاف نور مع الماوس
7. **Work** — بورتفوليو بفلتر + Modal بيكبر من الكارت (shared layout animation)
8. **Process** — السكشن بيثبت والخطوات بتتحرك بالعرض مع الـ scroll
9. **Pricing** — حاسبة أسعار تفاعلية، وبتملا فورم التواصل لوحدها
10. **Testimonials** — سلايدر أوتوماتيك
11. **Clients** — شريط لوجوهات
12. **FAQ** — أكورديون
13. **Contact** — فورم بـ validation + رسالة نجاح متحركة
14. **Footer** — MERCADO كبيرة بتترسم حرف حرف

وكمان: ناف بار بيستخبى وانت نازل، منيو موبايل، شريط تقدّم، وزرار واتساب.
الـ scroll طبيعي بتاع المتصفح (من غير مكتبات).

---

## هيكل الملفات

```
src/
├── app/                 # Redux store + typed hooks
│   ├── store.ts
│   └── hooks.ts         # useAppDispatch / useAppSelector
│
├── api/                 # طبقة الـ API
│   ├── client.ts        # 🔌 USE_MOCK: داتا وهمية ولا سيرفر حقيقي
│   └── landingApi.ts    # RTK Query endpoints (useGetServicesQuery ...)
│
├── data/                # 📝 الداتا الوهمية (Dummy) — عدّل المحتوى من هنا
│   ├── services.ts
│   ├── projects.ts
│   ├── content.ts       # أرقام، خطوات، آراء، عملاء، أسئلة
│   └── quote.ts         # أسعار الحاسبة
│
├── config/              # ⚙️ بيانات ثابتة
│   ├── site.ts          # اسم الشركة، التليفون، النصوص، الناف بار
│   └── categories.ts    # أسماء الفلاتر
│
├── features/            # Redux slices (حالة الواجهة)
│   ├── ui/              # الـ preloader + منيو الموبايل
│   ├── services/        # فلتر الخدمات
│   ├── portfolio/       # فلتر الأعمال + المشروع المفتوح
│   ├── quote/           # اختيارات الحاسبة + calculateQuote (معادلة السعر)
│   └── contact/         # بيانات فورم التواصل
│
├── components/
│   ├── ui/              # قطع بتتكرر: Button, Reveal, SplitText, Marquee, Counter ...
│   └── layout/          # Navbar, Footer, Preloader, Cursor ...
│
├── sections/            # كل سكشن في فولدر لوحده (hero, showreel, services ...)
├── pages/HomePage.tsx   # ترتيب السكاشن
├── hooks/               # useScrollLock, useActiveSection ...
├── lib/                 # motion.ts (إعدادات الحركة), scroll.ts, utils.ts, icons.ts
└── types/               # كل الـ Types في مكان واحد
```

## الداتا ماشية إزاي؟

```
data/*.ts  →  api/client.ts (request)  →  api/landingApi.ts (RTK Query)  →  السكشن
                     ↑
           USE_MOCK = true/false
```

جوه أي سكشن:

```tsx
const { data: services = [], isLoading } = useGetServicesQuery();
```

RTK Query بيتكفّل بالـ loading والكاش، ولو الداتا لسه موصلتش بيظهر Skeleton.

### Redux بيتحكم في إيه؟

| Slice | بيشيل إيه | مين بيستخدمه |
| --- | --- | --- |
| `ui` | الـ Preloader خلص؟ المنيو مفتوح؟ | Hero, Navbar, scroll lock |
| `services` | الفلتر المختار | Services |
| `portfolio` | الفلتر + المشروع المفتوح | Work, ProjectModal |
| `quote` | المنتج، الكمية، الإضافات | Pricing |
| `contact` | بيانات الفورم | ContactForm — والحاسبة والـ Modal بيملوه |

الحاجات اللي محدش تاني محتاجها (زي السلايدر والأكورديون) فضلت `useState` عادي جوه الكومبوننت.

---

## أعدّل إزاي؟

| عايز تغيّر | روح على |
| --- | --- |
| اسم الشركة / التليفون / واتساب / نصوص الـ Hero | `src/config/site.ts` |
| الخدمات / الأعمال / الآراء / الأسئلة | `src/data/` |
| الأسعار والخصومات | `src/data/quote.ts` |
| معادلة حساب السعر | `src/features/quote/calculateQuote.ts` |
| الألوان (بينك / زبرجدي / رمادي) | `tailwind.config.js` → `colors` |
| الخطوط | `index.html` (Google Fonts) + `tailwind.config.js` → `fontFamily` |
| سرعة ونعومة الحركة | `src/lib/motion.ts` |
| ترتيب السكاشن / شيل سكشن | `src/pages/HomePage.tsx` |
| الـ Hero الأول ولا الفيديو الأول | `src/config/layout.ts` (الافتراضي الفيديو الأول — والقديمة من اللينك: `?layout=hero-first`) |
| أيقونة جديدة | ضيفها في `src/lib/icons.ts` واستخدم اسمها في الداتا |
| الفيديو | عدّل `scripts/reel/reel.html` وشغّل `node scripts/reel/render.cjs` |

**أغلفة الأعمال:** مرسومة بـ CSS (موك أب) بألوان كل مشروع — في `ProjectCover.tsx`.
لو عندك صور حقيقية للشغل، حط `<img>` مكان `<Mockup />`.

**كلمة ملوّنة في سكشن "مين إحنا":** حطها بين نجمتين في `site.about` — مثال: `*إبداعي*`.

## فيديو الشوريل

الفيديو (`public/video/mercado-reel.mp4`) معمول كود: موشن جرافيك بـ HTML + GSAP في `scripts/reel/reel.html`.
تقدر تفتح الملف ده في المتصفح وتتفرج عليه شغال، ولما تعدّل فيه طلّع الفيديو من جديد:

```bash
node scripts/reel/render.cjs   # محتاج Playwright و ffmpeg
```

بيطلع فيديو 1920×1080 + صورة غلاف. ولو عندك فيديو تاني جاهز، حطه بنفس الاسم في `public/video`.

## ربط API حقيقي

1. في `src/api/client.ts` خلي `USE_MOCK = false`
2. انسخ `.env.example` لـ `.env` وحط عنوان السيرفر في `VITE_API_URL`
3. السيرفر لازم يرجّع نفس شكل الداتا اللي في `src/types/index.ts`:

| Method | Path | بيرجّع |
| --- | --- | --- |
| GET | `/services` | `Service[]` |
| GET | `/projects` | `Project[]` |
| GET | `/stats` | `Stat[]` |
| GET | `/process` | `ProcessStep[]` |
| GET | `/testimonials` | `Testimonial[]` |
| GET | `/clients` | `Client[]` |
| GET | `/faqs` | `Faq[]` |
| GET | `/quote-catalog` | `QuoteCatalog` |
| POST | `/contact` | `{ ok: boolean }` |

## الرفع

### GitHub Pages (شغال أوتوماتيك)

أي push على `main` بيغيّر حاجة في فولدر `landing` بيبني الموقع وينشره لوحده
(`.github/workflows/pages.yml`)، على:

**https://shehabramadan701-wq.github.io/Dashboard-React/**

تتابع النشر من تاب **Actions** في الريبو.

### Vercel / Netlify

المشروع جوه فولدر `landing`، فاختار:

- **Root directory:** `landing`
- **Build command:** `npm run build`
- **Output directory:** `dist`

## الأداء وسهولة الاستخدام

- الحركة بتحترم إعداد **تقليل الحركة** (`prefers-reduced-motion`) عند المستخدم.
- الـ cursor المخصص بيشتغل على الكمبيوتر بس، والموبايل بياخد الـ scroll الطبيعي.
- الأزرار عليها `aria-label` والـ Modal بيتقفل بـ `Esc`.
