import About from "./About";
import Contact from "./Contact";
import Gallery from "./Gallery";
import Home from "./Home";
import Products from "./Products";
import Treatments from "./Treatments";

export const SinglePage = () => {
  return (
    <>
      <Home />
      <Treatments />
      <Products />
      <Gallery />
      <About />
      <Contact />
    </>
  );
};
