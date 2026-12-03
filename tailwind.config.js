/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#173A52',      // ocean navy (logo "OCEANSIDE" text): text, dark surfaces
        paper: '#FBF4E6',    // warm sand background
        ticket: '#FFFDF7',   // order ticket stock
        marigold: '#F5B82E', // logo sun yellow: primary action
        chile: '#C9432B',    // logo sunset red: late / at risk
        nopal: '#2E8540',    // logo palm green: on time / done
        pacific: '#187A90',  // logo ocean teal: booked ahead / info
        line: '#EADDC5',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', '"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Atkinson Hyperlegible"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
