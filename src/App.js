import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import { scrollToSection } from "./utils/scrollTo";

import Home from "./pages/Home";
import Treatments from "./pages/Treatments";
import Products from "./pages/Products";
import Gallery from "./pages/Gallery";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  useEffect(() => {
    const hash = window.location.hash.slice(1);
    if (hash) {
      setTimeout(() => scrollToSection(hash), 300);
    }
  }, []);

  return (
    <>
      <Navbar />

      <main className="app-main">
        <Home />
        <Treatments />
        <Products />
        <Gallery />
        <About />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
