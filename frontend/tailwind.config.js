/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        beige: '#F5EFE6',
        terracotta: {
          DEFAULT: '#C98268',
          dark: '#B26C52',
          light: '#DDA28C',
        },
        peach: '#E8D5C5',
        sage: {
          DEFAULT: '#A9AA91',
          dark: '#7A7C64',
        },
        taupe: '#8C796B',
        charcoal: '#443B36',
        softWhite: '#FFFCF8',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 12px 36px -10px rgba(68, 59, 54, 0.08)',
        card: '0 18px 45px -16px rgba(68, 59, 54, 0.1)',
        terra: '0 10px 26px -8px rgba(201, 130, 104, 0.38)',
      },
    },
  },
  plugins: [],
}
