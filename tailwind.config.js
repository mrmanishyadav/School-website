/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#1E40AF',
        sky: '#38BDF8',
        accent: '#FBBF24',
        success: '#10B981',
        base: '#F8FAFC',
        ink: '#1F2937',
      },
      fontFamily: {
        sans: ['Poppins', 'Nunito', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 45px -20px rgba(30, 64, 175, 0.25)',
      },
    },
  },
  plugins: [],
};
