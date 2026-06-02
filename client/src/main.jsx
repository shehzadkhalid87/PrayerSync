// Import React so we can write React components.
import React from "react";

// Import ReactDOM so React can place components on the web page.
import ReactDOM from "react-dom/client";

// Import the main App component.
import App from "./App";

// Import the Tailwind CSS styles.
import "./index.css";

// Find the HTML element with id="root" and create a React root inside it.
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render the App component inside the root element.
root.render(
  // StrictMode helps catch common React mistakes during development.
  <React.StrictMode>
    {/* App is the main component for PrayerSync. */}
    <App />
  </React.StrictMode>
);
