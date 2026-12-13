// Webpack builds (`next build --webpack`, used on Hostinger) need PostCSS to run
// Tailwind; Turbopack builds use @tailwindcss/turbopack instead.
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
