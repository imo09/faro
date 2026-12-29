/* Punto di ingresso web di faro.
   faro.jsx legge e scrive i dati con window.storage (get e set asincroni).
   Il browser non lo ha: qui lo si realizza sopra localStorage. */
import { createRoot } from "react-dom/client";
import Faro from "./faro.jsx";

if (!window.storage) {
  window.storage = {
    async get(k) { const v = localStorage.getItem(k); return v == null ? null : { key: k, value: v }; },
    async set(k, v) { localStorage.setItem(k, v); return { key: k, value: v }; },
    async delete(k) { localStorage.removeItem(k); return { key: k, deleted: true }; },
  };
}

createRoot(document.getElementById("root")).render(<Faro />);
