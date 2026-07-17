import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import MenuPage from "./pages/MenuPage";

export default function App() {
  return (
    <div className="bg-cream min-h-screen font-body relative">
      <div className="fixed inset-0 bg-grain pointer-events-none z-50 mix-blend-multiply" />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
    </div>
  );
}