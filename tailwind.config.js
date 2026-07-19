/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#1F6B45',
          dark: '#17532F',
          deep: '#14432B',
          tint: '#E8F2EC',
        },
        secondary: {
          DEFAULT: '#D98C2B',
          dark: '#B8721F',
          tint: '#FBF0E1',
        },
        cream: '#F8F5EF',
        ink: '#1E1E1E',
        muted: '#666666',
        line: '#E5E5E5',
        success: '#2E7D32',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        card: '16px',
        pill: '999px',
      },
      maxWidth: {
        container: '1280px',
      },
    },
  },
  plugins: [],
}
