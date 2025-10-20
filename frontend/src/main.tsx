import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/sudoku.css";

import { HealthCheck } from "./HealthCheck";
import { GamePage } from "./pages/GamePage";

const App = () => (
  <>
    <h1>Sudoku Web App</h1>
    <HealthCheck />
    <GamePage />
  </>
);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
