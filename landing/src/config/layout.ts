/**
 * 🔀 ترتيب أول الصفحة — نسختين علشان تقارن بينهم:
 *
 * 'video-first' → الفيديو الأول وبعده الـ Hero (النسخة المعتمدة)
 * 'hero-first'  → الـ Hero الأول وبعده الفيديو (النسخة القديمة)
 *
 * النسخة الافتراضية بتتحدد من defaultLayout،
 * وتقدر تفتح التانية من اللينك من غير ما تغيّر الكود:  ?layout=hero-first
 */
export type PageLayout = 'hero-first' | 'video-first';

export const defaultLayout: PageLayout = 'video-first';

export function getPageLayout(): PageLayout {
  const fromUrl = new URLSearchParams(window.location.search).get('layout');
  return fromUrl === 'hero-first' || fromUrl === 'video-first' ? fromUrl : defaultLayout;
}
