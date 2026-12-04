import './App.css';
import Footer from './components/Footer/Footer';
import Navbar from './components/Navbar/Navbar';
import Explore from './pages/Explore/Explore';
import Home from './pages/Home/Home';
import ProductComparison from "./pages/ProductComparison/ProductComparison";

function App() {
  return(
    <>
      <Navbar/>
      <Home/>
      <Footer/>
    </>
  )
}

export default App;