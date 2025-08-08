/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./home/templates/**/*.html",
    "./search/templates/**/*.html",
    "./centella/templates/**/*.html",  // 👈 faltaba esta ruta
  ],
  theme: { extend: {} },
  plugins: [
    // opcional, pero recomendable si usas .prose:
    // require('@tailwindcss/typography'),
  ],
};