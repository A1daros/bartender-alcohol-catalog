import { Route, Routes } from "react-router-dom";
import "./App.scss";
import Header from "./components/Header";
import WelcomePage from "./pages/WelcomePage";
import CatalogPage from "./pages/CatalogPage";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<WelcomePage />}></Route>
        <Route path="/catalog" element={<CatalogPage />}></Route>
      </Routes>
    </>
  );
}

export default App;
