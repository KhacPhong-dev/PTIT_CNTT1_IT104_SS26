import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductDetail from "../Components/ProductDetail";

function B1() {
  return (
    <Router>
      <Routes>
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </Router>
  );
}

export default B1;
