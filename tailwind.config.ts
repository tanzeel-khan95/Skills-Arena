import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
    './data/**/*.{ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e'
        },
        neutral: {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0a0a'
        },
        success: {
          100: '#dcfce7',
          600: '#16a34a',
          700: '#15803d'
        },
        warning: {
          100: '#fef3c7',
          600: '#d97706',
          700: '#b45309'
        },
        error: {
          100: '#fee2e2',
          600: '#dc2626',
          700: '#b91c1c'
        }
      },
      borderRadius: {
        lg: '1rem',
        xl: '1.5rem'
      }
    }
  },
  plugins: []
}

export default config
