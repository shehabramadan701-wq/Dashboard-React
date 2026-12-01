import type { Service } from '@/types';

export const services: Service[] = [
  {
    id: 'campaigns',
    title: 'حملات إعلانية 360°',
    description:
      'من الفكرة والكونسبت لحد التنفيذ على الأرض والسوشيال — حملة متكاملة بتتكلم بصوت واحد.',
    icon: 'megaphone',
    category: 'ads',
    color: 'magenta',
    tags: ['استراتيجية', 'كونسبت', 'إطلاق'],
  },
  {
    id: 'branding',
    title: 'هوية بصرية وبراندنج',
    description:
      'لوجو، ألوان، خطوط، ودليل استخدام كامل يخلّي براندك مميز ومتّسق في كل مكان.',
    icon: 'palette',
    category: 'ads',
    color: 'yellow',
    tags: ['لوجو', 'دليل هوية', 'تسمية'],
  },
  {
    id: 'social',
    title: 'سوشيال ميديا وإعلانات ممولة',
    description:
      'محتوى بيوقّف السكرول، وإعلانات ممولة مستهدفة بدقة على فيسبوك وإنستجرام وتيك توك.',
    icon: 'trending-up',
    category: 'ads',
    color: 'cyan',
    tags: ['محتوى', 'إعلانات', 'تقارير'],
  },
  {
    id: 'motion',
    title: 'موشن جرافيك وفيديو',
    description: 'فيديوهات إعلانية وموشن جرافيك بيشرح منتجك في ثواني ويخلّي الناس تفتكره.',
    icon: 'clapperboard',
    category: 'ads',
    color: 'magenta',
    tags: ['موشن', 'مونتاج', 'ريلز'],
  },
  {
    id: 'offset',
    title: 'طباعة أوفست',
    description:
      'كميات كبيرة بجودة ثابتة وألوان مظبوطة: كتالوجات، مجلات، بروشورات وفلايرز.',
    icon: 'printer',
    category: 'print',
    color: 'cyan',
    tags: ['كتالوجات', 'بروشورات', 'مجلات'],
  },
  {
    id: 'digital',
    title: 'طباعة ديجيتال سريعة',
    description:
      'للكميات الصغيرة والطلبات المستعجلة — جاهزة في نفس اليوم من غير ما تضحّي بالجودة.',
    icon: 'zap',
    category: 'print',
    color: 'yellow',
    tags: ['نفس اليوم', 'كميات صغيرة', 'كروت'],
  },
  {
    id: 'outdoor',
    title: 'لافتات وإعلانات خارجية',
    description: 'بانرات، رول أب، لافتات محلات وبيلبوردات — تصميم وطباعة وتركيب.',
    icon: 'signpost',
    category: 'print',
    color: 'magenta',
    tags: ['بيلبورد', 'رول أب', 'تركيب'],
  },
  {
    id: 'packaging',
    title: 'تغليف وعلب مطبوعة',
    description: 'علب منتجات، شنط ورق، وستيكرز بتخلّي تجربة فتح المنتج نفسها إعلان.',
    icon: 'package',
    category: 'print',
    color: 'cyan',
    tags: ['علب', 'شنط', 'ستيكرز'],
  },
];
