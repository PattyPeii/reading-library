import { createRoot } from "react-dom/client";
import library from "virtual:library";
import App from "./App.tsx";
import "./styles.css";

createRoot(document.getElementById("root")!).render(<App library={library} />);
