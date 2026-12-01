/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      // 🎨 ألوان البراند — غيّرها من هنا وهتتغير في الموقع كله
      colors: {
        ink: { DEFAULT: '#0B0B0F', 800: '#121219', 700: '#1B1B24', 600: '#272732' },
        paper: { DEFAULT: '#F5F0E6', 200: '#EBE4D6' },
        brand: { cyan: '#1EC8F2', magenta: '#FF2E88', yellow: '#FFD43B' },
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
