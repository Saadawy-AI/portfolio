import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

async function bootstrapPortfolio() {
  const desktopProjectsVisible = window.matchMedia(
    "(min-width: 1024px) and (min-height: 900px)"
  ).matches;

  if (desktopProjectsVisible) {
    await import("./components/sections/Projects");
  }

  ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

bootstrapPortfolio();
