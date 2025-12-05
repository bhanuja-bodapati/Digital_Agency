import React from "react";
import ReactDOM from "react-dom/client";
import Navbar from "./Common/Navbar";
import App from "./App";
import Footer from "./Common/Footer";
import { BrowserRouter } from "react-router-dom";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
    <Navbar/>
    
      <App />
      <Footer/>
   
    </BrowserRouter>
  </React.StrictMode>
);
