/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#fff1f1',
          100: '#ffdede',
          200: '#ffc1c1',
          300: '#ff9595',
          400: '#ff5a5a',
          500: '#ff2b2b',
          600: '#ed1414',
          700: '#c80c0c',
          800: '#a51010',
          900: '#881414',
          950: '#4b0404',
        },
        ink: {
          900: '#0e0e10',
          800: '#1c1c20',
          700: '#2a2a30',
          500: '#5a5a64',
          400: '#7e7e8a',
          300: '#a4a4ad',
          200: '#d8d8de',
          100: '#eeeef1',
          50:  '#f7f7f9',
        },
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(20,20,30,0.12)',
        card: '0 20px 60px -25px rgba(20,20,30,0.18)',
        glow: '0 30px 80px -30px rgba(255,43,43,0.45)',
      },
      backgroundImage: {
        'radial-fade':
          'radial-gradient(60% 50% at 50% 0%, rgba(255,43,43,0.10) 0%, rgba(255,255,255,0) 70%)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        floatSlow: 'floatSlow 7s ease-in-out infinite',
        fadeUp: 'fadeUp 0.7s ease-out both',
        shimmer: 'shimmer 6s linear infinite',
      },
    },
  },
  plugins: [],
}
