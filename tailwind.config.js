export default {
  darkMode: 'class',
  content: [
  './index.html',
  './src/**/*.{js,ts,jsx,tsx}'
],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#0B0F19',
          800: '#111827',
        },
      },
      boxShadow: {
        card: '0 1px 2px 0 rgba(15, 23, 42, 0.04)',
        pop: '0 8px 24px -6px rgba(15, 23, 42, 0.16)',
      },
      keyframes: {
        ping2: {
          '75%, 100%': { transform: 'scale(1.9)', opacity: '0' },
        },
      },
      animation: {
        ping2: 'ping2 1.6s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
    },
  },
  plugins: [],
}
