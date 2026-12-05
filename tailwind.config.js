/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'prime-gold': '#D4AF37',
        'prime-gold-light': '#F3E5AB',
        'prime-dark': '#0A0A0A',
        'prime-surface': '#121212',
        'prime-muted': '#A3A3A3',
        'prime-line': '#262626',
        'prime-whatsapp': '#25D366',
      },
      fontFamily: {
        sans: ['Outfit', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gold-metal': 'linear-gradient(175deg, #E9D58A 0%, #D4AF37 55%, #B8962E 100%)',
      },
      boxShadow: {
        premium: '0 20px 50px -15px rgba(0,0,0,0.9)',
        'gold-glow': '0 0 20px -5px rgba(212, 175, 55, 0.4)',
      },
      keyframes: {
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        halo: { '0%': { transform: 'scale(1)', opacity: '0.45' }, '70%, 100%': { transform: 'scale(1.45)', opacity: '0' } },
        'slow-zoom': { '0%': { transform: 'scale(1)' }, '100%': { transform: 'scale(1.1)' } },
      },
      animation: {
        'fade-in': 'fade-in .25s ease-out',
        halo: 'halo 2.8s ease-out infinite',
        'slow-zoom': 'slow-zoom 20s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};