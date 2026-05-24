/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#f7efe2',
        parchment: '#fffaf1',
        navy: '#142236',
        'navy-soft': '#243550',
        orange: '#d97832',
        'orange-light': '#f5b26d',
        sage: '#8ea98f',
        'sage-dark': '#55705d',
        moss: '#405749',
        clay: '#b46a45',
        linen: '#fdf7ed',
        oat: '#eadbc4',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        soft: '0 24px 80px rgba(20, 34, 54, 0.12)',
        card: '0 18px 45px rgba(20, 34, 54, 0.10)',
        glow: '0 18px 46px rgba(217, 120, 50, 0.24)',
      },
      backgroundImage: {
        'warm-radial':
          'radial-gradient(circle at 15% 15%, rgba(245, 178, 109, 0.24), transparent 32%), radial-gradient(circle at 86% 16%, rgba(142, 169, 143, 0.22), transparent 30%), linear-gradient(135deg, #fffaf1 0%, #f7efe2 52%, #eef3e7 100%)',
        'navy-glow':
          'linear-gradient(135deg, rgba(20, 34, 54, 0.98), rgba(36, 53, 80, 0.95)), radial-gradient(circle at 82% 18%, rgba(245, 178, 109, 0.24), transparent 34%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.72' },
          '50%': { transform: 'scale(1.08)', opacity: '1' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-soft': 'pulseSoft 2.8s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
