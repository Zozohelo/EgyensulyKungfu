import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/HomePage/Hero";
import About from "./components/HomePage/About";
import Photos from "./components/HomePage/Photos";
import Methodika from "./components/HomePage/Methodika";
import Rules from "./components/HomePage/Rules";
import Contact from "./components/HomePage/Contact";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Rules />
        <Photos />
        <Methodika />
        <Contact />
      </main>
    </>
  );
}

export default App;
