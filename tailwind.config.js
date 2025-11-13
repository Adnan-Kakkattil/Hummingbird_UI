/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          50: '#f4f7ff',
          100: '#e8efff',
          200: '#c7d6ff',
          300: '#9bb6ff',
          400: '#6f95ff',
          500: '#4b75ff',
          600: '#2f54db',
          700: '#1f3da8',
          800: '#152b78',
          900: '#0c1a4a',
        },
        accent: {
          100: '#fdf4ff',
          200: '#f8e0ff',
          300: '#f0c2ff',
          400: '#e5a4ff',
          500: '#d17bff',
          600: '#aa5bd6',
          700: '#843dae',
          800: '#5d2685',
          900: '#3b155c',
        },
        glass: 'rgba(255, 255, 255, 0.08)',
        'glass-border': 'rgba(255, 255, 255, 0.18)',
      },
      boxShadow: {
        glass: '0 20px 45px rgba(15, 23, 42, 0.45)',
      },
      backdropBlur: {
        xs: '4px',
      },
    },
  },
  plugins: [],
}
