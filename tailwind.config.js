/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./home/templates/**/*.html",
    "./search/templates/**/*.html",
    "./centella/templates/**/*.html",   // 👈 base.html y partials
  ],
  theme: { extend: {} },
  plugins: [
    // Si usas <div class="prose"> en tus plantillas, descomenta:
    // require('@tailwindcss/typography'),
  ],
};