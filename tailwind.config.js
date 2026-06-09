/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./*.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      fontWeight: {
        400: '400', 500: '500', 600: '600', 700: '700', 800: '800',
      },
      colors: {
        ink:   '#0c0f17',
        panel: '#141926',
        line:  '#222b3d',
        mute:  '#8b97ad',
        accent:'#5b8cff',
      },
      keyframes: {
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: { fadeUp: 'fadeUp .7s cubic-bezier(.22,1,.36,1) both' },
    },
  },
  plugins: [],
};
