/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#F4F0E8',
        },
        obsidian: {
          DEFAULT: '#0D0D0E',
        },
        klein: {
          DEFAULT: '#002FA7',
        },
        stone: {
          400: '#a8a29e',
          500: '#78716c',
          600: '#57534e',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Space Grotesk"', 'sans-serif'],
      },
      boxShadow: {
        'brutal': '4px 4px 0px 0px rgba(13,13,14,1)',
      }
    },
  },
  plugins: [],
}
