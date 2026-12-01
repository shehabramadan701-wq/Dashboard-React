/**
 * 🔀 ترتيب أول الصفحة — نسختين علشان تقارن بينهم:
 *
 * 'hero-first'  → الـ Hero الأول وبعده الفيديو (النسخة الأصلية)
 * 'video-first' → الفيديو الأول وبعده الـ Hero
 *
 * النسخة الافتراضية بتتحدد من defaultLayout،
 * وتقدر تفتح التانية من اللينك من غير ما تغيّر الكود:  ?layout=video-first
 */
export type PageLayout = 'hero-first' | 'video-first';

export const defaultLayout: PageLayout = 'hero-first';

export function getPageLayout(): PageLayout {
  const fromUrl = new URLSearchParams(window.location.search).get('layout');
  return fromUrl === 'hero-first' || fromUrl === 'video-first' ? fromUrl : defaultLayout;
}
