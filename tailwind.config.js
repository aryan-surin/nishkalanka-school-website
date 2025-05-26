/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./components/**/*.{vue,js,ts}",
      "./layouts/**/*.{vue,js,ts}",
      "./pages/**/*.{vue,js,ts}",
      "./app.vue",
    ],
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: '#1a56db',
            '50': '#f0f5ff',
            '100': '#e0eaff',
            // ...Add additional shades as needed
          },
          secondary: {
            DEFAULT: '#f3f4f6',
            // ...Add additional shades as needed
          },
          accent: {
            DEFAULT: '#fbbf24',
            // ...Add additional shades as needed
          }
        }
      },
    },
    plugins: [require("daisyui")], // Add DaisyUI as a plugin
    daisyui: {
      themes: false, // We'll use our own theme colors
    },
  };
