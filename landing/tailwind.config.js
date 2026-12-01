/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // 🎨 ألوان البراند (ميركادو) — غيّرها من هنا وهتتغير في الموقع كله
      colors: {
        ink: { DEFAULT: '#1B1C21', 800: '#23252B', 700: '#2D2F36', 600: '#3A3D45' }, // رمادي غامق
        paper: { DEFAULT: '#F2F2F4', 200: '#E3E4E8' }, // رمادي فاتح
        brand: {
          pink: { DEFAULT: '#E2268F', deep: '#8E1A5A', dark: '#5E123D', soft: '#F59CCB' },
          teal: '#22B5AF',
          gray: '#8B8E98',
        },
      },
      // 🔤 الخطوط (متحمّلة من Google Fonts في index.html)
      fontFamily: {
        sans: ['"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
        display: ['Alexandria', '"IBM Plex Sans Arabic"', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee var(--duration, 40s) linear infinite',
      },
    },
  },
  plugins: [],
};
