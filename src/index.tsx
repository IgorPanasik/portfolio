import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { App } from "./components/App";

const root = document.getElementById("root");

if (!root) throw new Error("root not found");

const container = createRoot(root);

// GitHub Pages serves the site from /portfolio/, while the dev server uses the root.
// Change this if the site is deployed to a different base path.
const BASE_PATH = process.env.NODE_ENV === "production" ? "/portfolio" : "/";

container.render(
  <BrowserRouter basename={BASE_PATH}>
    <App />
  </BrowserRouter>,
);
