import { createRoot } from "react-dom/client";
import App from "./app/App";
import "./styles/globals.css";
import { registerServiceWorker } from "./pwa/offline";
registerServiceWorker();
createRoot(document.getElementById("root")!).render(<App />);
