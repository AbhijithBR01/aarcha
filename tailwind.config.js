/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Core romantic-blue palette (see brief)
        primary: '#2563EB', // Deep Blue
        sky: '#38BDF8', // Sky Blue
        navy: '#0B1120', // Navy (deep background)
        navy2: '#0F1B3D',
        silver: '#CBD5E1', // Soft Silver
        blush: '#F472B6', // accent heart tone
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        hand: ['"Dancing Script"', 'cursive'],
      },
      boxShadow: {
        glow: '0 0 40px rgba(37, 99, 235, 0.45)',
        glowSoft: '0 0 60px rgba(56, 189, 248, 0.25)',
        card: '0 20px 60px -20px rgba(15, 27, 61, 0.6)',
      },
      backdropBlur: {
        xs: '2px',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        twinkle: {
          '0%,100%': { opacity: '0.2' },
          '50%': { opacity: '1' },
        },
        aurora: {
          '0%,100%': { transform: 'translate3d(-10%,0,0) rotate(0deg)', opacity: '0.5' },
          '50%': { transform: 'translate3d(10%,-6%,0) rotate(8deg)', opacity: '0.8' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        twinkle: 'twinkle 3s ease-in-out infinite',
        aurora: 'aurora 18s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
    },
  },
  plugins: [],
}
