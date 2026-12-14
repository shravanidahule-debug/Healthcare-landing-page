
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Commitment from './components/Commitement';
import About from './components/About';
import Services from './components/Services';
import Doctors from './components/Doctors';
import Contact from './components/Contact';
import Footer from './components/Footer';


function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Commitment />
      <Services />
      <Doctors />
      <Contact />
      <Footer/>
    </div>
  );
}

export default App;