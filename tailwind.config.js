/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        pop: 'Poppins',
      },
      height: {
        screen: '100dvh',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        brand: {
          DEFAULT: '#166534',
          mid: '#16a34a',
          light: '#dcfce7',
        },
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};
