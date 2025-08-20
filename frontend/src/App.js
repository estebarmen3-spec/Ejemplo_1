import React from "react";
import "./App.css";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        {/* Other sections will be added here */}
        <div className="section-padding">
          <div className="dark-full-container">
            <div className="dark-content-container text-center">
              <h2 className="display-medium mb-8">Próximamente</h2>
              <p className="body-large text-white/70">
                Catálogo completo, galería de imágenes y más funcionalidades...
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;