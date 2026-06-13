/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // ── Brand palette ──────────────────────────────
        navy: {
          DEFAULT: '#600E3D', // Deep burgundy/plum — primary dark
          900: '#3D0726',
          800: '#600E3D',
          700: '#7B1751',
          600: '#942263',
        },
        pink: {
          light: '#FDF2F8', // Light Pink — soft background tint
          soft: '#F9A8D4', // Soft Pink — primary accent
          500: '#F472B6',
          600: '#EC4899',
        },
        ink: '#1E293B', // Dark Text
        mist: '#F8FAFC', // Gray surface
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px rgba(96, 14, 61, 0.12)',
        'glass-lg': '0 20px 60px rgba(96, 14, 61, 0.18)',
        glow: '0 0 0 1px rgba(249, 168, 212, 0.4), 0 8px 30px rgba(249, 168, 212, 0.25)',
      },
      backgroundImage: {
        'navy-gradient': 'linear-gradient(135deg, #600E3D 0%, #7B1751 100%)',
        'pink-gradient': 'linear-gradient(135deg, #F9A8D4 0%, #FDF2F8 100%)',
        'hero-radial':
          'radial-gradient(1200px 600px at 80% -10%, rgba(249,168,212,0.25), transparent), linear-gradient(160deg, #600E3D 0%, #3D0726 100%)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.6' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.6s ease-out both',
        'pulse-ring': 'pulse-ring 2.5s ease-out infinite',
      },
    },
  },
  plugins: [],
};
