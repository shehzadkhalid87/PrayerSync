// Export the Tailwind configuration object.
export default {
  // Tell Tailwind which files contain class names.
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  // Keep custom theme settings here.
  theme: {
    // Extend means we add to Tailwind instead of replacing everything.
    extend: {},
  },
  // Add Tailwind plugins here when needed.
  plugins: [],
};
