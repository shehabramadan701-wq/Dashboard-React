import type { IconName } from '@/lib/icons';

/**
 * ⚙️ بيانات الشركة الثابتة ونصوص الأقسام.
 * غيّر الاسم والتليفون والنصوص من هنا وهتتغير في الموقع كله.
 * أي خانة فاضية ('') مش هتظهر في الموقع.
 */
export const site = {
  name: 'ميركادو',
  latinName: 'MERCADO',
  tagline: 'للدعاية والتسويق والطباعة',
  latinTagline: 'FOR ADVERTISING & MARKETING SERVICES',
  /** سطر صغير في الفوتر — امسحه (خليه '') لما تحط بيانات العميل الحقيقية */
  demoNote: 'نسخة عرض: الأعمال والأرقام والآراء تجريبية.',

  phone: '0100 151 8887',
  whatsapp: '201001518887', // من غير + ومن غير مسافات
  website: 'www.mercadoegypt.net',
  email: '',
  address: '',
  hours: '',

  socials: [
    { name: 'Facebook', icon: 'facebook', href: '#' },
    { name: 'Instagram', icon: 'instagram', href: '#' },
    { name: 'LinkedIn', icon: 'linkedin', href: '#' },
    { name: 'YouTube', icon: 'youtube', href: '#' },
  ] satisfies { name: string; icon: IconName; href: string }[],

  /** الـ id لازم يكون نفس id السكشن في الصفحة */
  nav: [
    { id: 'services', label: 'خدماتنا' },
    { id: 'work', label: 'أعمالنا' },
    { id: 'process', label: 'طريقتنا' },
    { id: 'pricing', label: 'الأسعار' },
    { id: 'testimonials', label: 'آراء العملاء' },
    { id: 'faq', label: 'أسئلة' },
  ],

  hero: {
    badge: 'ميركادو — دعاية، تسويق، وطباعة تحت سقف واحد',
    titleLines: ['بنصمّم، بنسوّق،', 'وبنخلّي براندك'],
    rotatingWords: ['يتشاف', 'يتفتكر', 'يبيع', 'يلمع'],
    description:
      'من أول فكرة الحملة لحد آخر كارت بيتطبع — فريق واحد، جودة واحدة، وتسليم في الميعاد. وفّر وقتك ومجهودك واشتغل مع ناس فاهمة الإعلان والتسويق والطباعة.',
    primaryCta: 'ابدأ مشروعك',
    secondaryCta: 'شوف شغلنا',
  },

  /** الكلمات اللي بتجري في الشرايط */
  ribbon: [
    'هوية بصرية',
    'حملات إعلانية',
    'تسويق رقمي',
    'سوشيال ميديا',
    'طباعة',
    'لافتات وبانرات',
    'موشن جرافيك',
    'تغليف',
  ],

  /** الكلمة اللي بين *نجمتين* بتتلوّن */
  about:
    'إحنا ميركادو — وكالة *دعاية* و*تسويق* ومطبعة تحت سقف واحد. بنفكّر في براندك زي ما بتفكّر فيه، وبننفّذ بدقة، علشان فكرتك توصل للناس صح… من الشاشة لحد *الورق*.',
};
