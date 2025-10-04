import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
export default function AppLayout({ children }) {
  return (
    <div className="page">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">ContactList</h1>
          {/* Botones rápidos si quieres */}
          {/* <div className="actions"><button className="button">Nuevo</button></div> */}
        </div>

        {/* Barra de búsqueda / filtros */}
        <div className="toolbar">
          <input className="input" placeholder="Buscar contacto..." />
          <select className="input" defaultValue="recent">
            <option value="recent">Recientes</option>
            <option value="name">Nombre (A–Z)</option>
          </select>
          <button className="button">+ Añadir</button>
        </div>

        {/* Lista principal */}
        <div className="list">
          {/* .row para cada contacto */}
          {/* <div className="row">...</div> */}
        </div>

        {/* Área extra: formularios o textos de ayuda */}
        {/* <div className="section mt-4"> ... </div> */}
      </div>
    </div>
  );
}
