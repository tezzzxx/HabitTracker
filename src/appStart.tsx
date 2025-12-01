import React from "react";
import { createRoot } from "react-dom/client";

function AppRoutes() {
  return <h1>Heyy</h1>;
}

createRoot(document.getElementById("app")!).render(<AppRoutes />);
