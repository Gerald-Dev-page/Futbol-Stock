// src/App.jsx
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Productos from "./pages/Productos";
import Pedidos from "./pages/Pedidos";
import Stock  from "./pages/Stock";
import "./styles/global.css";

function App() {
  // Inicializamos la app directamente en el Dashboard
  const [currentPage, setCurrentPage] = useState("Pedidos");

  const renderPage = () => {
    switch (currentPage) {
      case "pedidos":
        return <Pedidos />;
      case "productos":
        return <Productos />;
      case "stock":
        return <Stock />;
      default:
        return <Pedidos />;
    }
  };

  return (
    <div className="app-layout">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="page-container">{renderPage()}</main>
    </div>
  );
}

export default App;
