// Import defineConfig to get Vite configuration help.
import { defineConfig, transformWithEsbuild } from "vite";

// Import the React plugin so Vite understands React features.
import react from "@vitejs/plugin-react";

// Export the Vite configuration.
export default defineConfig({
  // Enable the React plugin.
  plugins: [
    // Transform JSX inside .js files before Vite analyzes imports.
    {
      // Give this custom plugin a clear name.
      name: "load-js-files-as-jsx",
      // Run this plugin before Vite's normal plugins.
      enforce: "pre",
      // Transform matching files.
      async transform(code, id) {
        // Only transform JavaScript files inside the src folder.
        if (!id.match(/src\/.*\.js$/)) {
          // Return nothing when this file does not need special handling.
          return null;
        }

        // Ask Vite's esbuild helper to treat this JavaScript file as JSX.
        return transformWithEsbuild(code, id, {
          // Use the JSX loader for this file.
          loader: "jsx",
          // Use the automatic JSX runtime from React.
          jsx: "automatic",
        });
      },
    },
    // Enable the official React plugin.
    react(),
  ],
});
