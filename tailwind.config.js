/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        'jakarta': ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        primary: {
          light: '#4ecdc4',
          DEFAULT: '#2ab7ca',
          dark: '#1d8a99',
        },
        secondary: '#ff6b6b',
        accent: '#ffe66d',
        dark: {
          lighter: '#1f2833',
          DEFAULT: '#0b0c10',
          darker: '#020617',
        },
        glass: {
          DEFAULT: 'rgba(255, 255, 255, 0.05)',
          heavy: 'rgba(0, 0, 0, 0.6)',
        }
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        }
      }
    },
  },
  plugins: [],
}
