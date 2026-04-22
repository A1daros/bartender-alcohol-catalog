import { Route, Routes } from "react-router-dom";
import { useState } from "react";
import "./App.scss";
import Header from "./components/Header";
import WelcomePage from "./pages/WelcomePage";
import CatalogPage from "./pages/CatalogPage";
import Footer from "./components/Footer";
import AsideMenu from "./components/AsideMenu";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Header onOpen={() => setIsOpen(true)} />
      <AsideMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <Routes>
        <Route path="/" element={<WelcomePage />}></Route>
        <Route path="/catalog" element={<CatalogPage />}></Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
