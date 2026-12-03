/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        jp: ['"Noto Sans JP"', 'Inter', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#060911',
          900: '#0B111E',
          850: '#101829',
          800: '#152036',
          700: '#1E293B',
        },
        brand: {
          DEFAULT: 'rgb(var(--brand-primary) / <alpha-value>)',
          secondary: 'rgb(var(--brand-secondary) / <alpha-value>)',
          ink: 'rgb(var(--brand-ink) / <alpha-value>)',
        },
        vermilion: {
          500: '#D9433B',
          600: '#B8322B',
        },
      },
    },
  },
  plugins: [],
};
