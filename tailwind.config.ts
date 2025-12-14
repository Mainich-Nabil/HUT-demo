import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx,js,jsx}',
    './components/**/*.{ts,tsx,js,jsx}',
    './pages/**/*.{ts,tsx,js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        hutBlue: '#0066CC',
        hutLightBlue: '#3399FF',
        hutOrange: '#FF6B35',
        hutYellow: '#F7931E',
      },
      fontFamily: {
        heading: ['"Arial Rounded MT Bold"', '"Helvetica Rounded"', 'Arial', 'sans-serif'],
        body: ['"Source Sans Pro"', 'ui-sans-serif', 'system-ui'],
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 600ms ease-out both',
      },
    },
  },
  plugins: [],
}

export default config
