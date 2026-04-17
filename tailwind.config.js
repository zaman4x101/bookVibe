/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        inter: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        primary: '#1313AA',
        accent: '#23BE0A',
        dark: '#131313',
        muted: '#636363',
        light: '#F3F3F3',
        card: '#FFFFFF',
        border: '#E8E8E8',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        bookvibe: {
          "primary": "#1313AA",
          "secondary": "#FFFBF5",
          "accent": "#23BE0A",
          "neutral": "#131313",
          "base-100": "#FFFFFF",
          "base-200": "#F3F3F3",
          "base-300": "#E8E8E8",
          "info": "#3abff8",
          "success": "#23BE0A",
          "warning": "#fbbd23",
          "error": "#f87272",
        },
      },
    ],
    darkTheme: false,
  },
}
