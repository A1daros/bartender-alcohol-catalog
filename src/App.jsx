import { Route, Routes } from "react-router-dom";
import { useState } from "react";
import "./App.scss";
import WelcomePage from "./pages/WelcomePage";
import Header from "./components/Header";
import AsideMenu from "./components/AsideMenu";
import CatalogPage from "./pages/CatalogPage";
import WhiskeyPage from "./pages/WhiskeyPage";
import GinPage from "./pages/GinPage";
import RumPage from "./pages/RumPage";
import TequilaPage from "./pages/TequilaPage";
import Favorites from "./components/Favorites";
import Footer from "./components/Footer";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Header onOpen={() => setIsOpen(true)} />
      <AsideMenu isOpen={isOpen} onClose={() => setIsOpen(false)} />
      <Routes>
        <Route path="/" element={<WelcomePage />}></Route>
        <Route path="/catalog" element={<CatalogPage />}></Route>
        <Route path="/whiskey" element={<WhiskeyPage />}></Route>
        <Route path="/gin" element={<GinPage />}></Route>
        <Route path="/rum" element={<RumPage />}></Route>
        <Route path="/tequila" element={<TequilaPage />}></Route>
        <Route path="/favorites" element={<Favorites />}></Route>
      </Routes>
      <Footer />
    </>
  );
}

export default App;
