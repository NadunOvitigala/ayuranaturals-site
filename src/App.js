import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Treatments from "./pages/Treatments";
import Products from "./pages/Products";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery"; // 👈 add this
import { SinglePage } from "./pages/SinglePage";

function App() {
  return (
    <Router>
      <Navbar />

      <main style={{ minHeight: "80vh", padding: "20px" }}>
        <Routes>
          <Route path="/" element={<SinglePage />} />
          <Route path="/treatments" element={<Treatments />} />
          <Route path="/products" element={<Products />} />
          <Route path="/gallery" element={<Gallery />} /> {/* 👈 new route */}
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to={"/"} replace />} />
        </Routes>
      </main>

      <Footer />
    </Router>
  );
}

export default App;
