import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Node00 from "./pages/Node00";
import Node01 from "./pages/Node01";
import Wishlist from "./pages/Wishlist";
import Node03 from "./pages/Node03";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/node/00" replace />} />
        <Route path="/node/00" element={<Node00 />} />
        <Route path="/node/01" element={<Node01 />} />
        <Route path="*" element={<Navigate to="/node/00" replace />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/node/03" element={<Node03 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
