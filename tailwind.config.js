/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./components/**/*.{vue,js,ts}",
      "./layouts/**/*.{vue,js,ts}",
      "./pages/**/*.{vue,js,ts}",
      "./app.vue",
    ],
    theme: {
      extend: {},
    },
    plugins: [require("daisyui")], // Add DaisyUI as a plugin
    daisyui: {
      themes: false, // We'll use our own theme colors
    },
  };
