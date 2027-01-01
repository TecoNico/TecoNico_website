import { hydrateRoot, createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/big-shoulders/wght.css";
import "@fontsource-variable/ibm-plex-sans/wght.css";
import "./styles.css";
import App from "./App";

const root = document.getElementById("root")!;
const app = <BrowserRouter><App /></BrowserRouter>;
// The dev server has no prerendered markup to hydrate.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
