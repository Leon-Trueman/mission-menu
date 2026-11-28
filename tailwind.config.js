/** @type {import('tailwindcss').Config} */
// Mission Menu design tokens. Components use these names only (no raw hex in src/).
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        red: {
          DEFAULT: '#E11D2E', // brand red: large text, fills, white text on top (4.7:1)
          bright: '#FF4D5A', // small red text on ink (6:1)
          deep: '#5C0A12', // shadows and stripes
        },
        ink: {
          DEFAULT: '#0A0A0A', // page black
          2: '#141414',
          3: '#1F1F1F',
        },
        paper: '#FFFFFF',
        mute: '#A3A3A3', // secondary text on ink (8:1)
        line: '#333333',
      },
      fontFamily: {
        display: ['Anton', 'Impact', 'Arial Narrow', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'Consolas', 'monospace'],
      },
      screens: { xs: '400px' },
    },
  },
  plugins: [],
}
