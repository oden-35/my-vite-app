import App from "./App"; 
import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { EventProvider } from "./context/EventContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <EventProvider>
      <App />
    </EventProvider>
  </React.StrictMode>
);


