/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#2563EB',
        },
        accent: {
          DEFAULT: '#F97316',
        },
        neutral: {
          900: '#111827',
          700: '#374151',
          500: '#6B7280',
          200: '#E5E7EB',
        },
        background: '#F9FAFB',
      },
      spacing: {
        '18': '72px',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.1)',
        'modal': '0 10px 30px rgba(0,0,0,0.15)',
      },
      animation: {
        'lift': 'lift 0.2s ease-out',
      },
      keyframes: {
        lift: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-4px)' },
        },
      },
    },
  },
  plugins: [],
}
