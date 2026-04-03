import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Deals from "./components/Deals";
import CategorySection from "./components/CategorySection";
import QuoteSection from "./components/QuoteSection";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import "./App.css";
import RecommendedItems from "./components/RecommendedItems";
import ExtraServices from "./components/ExtraServices";


function App() {
  return (
    <>
      <Header />
      <Navbar/>
       <Hero/>
       <Deals/>
       <CategorySection />
       <QuoteSection />
       <RecommendedItems/>
       <ExtraServices/>
      <Newsletter />
      <Footer />
     
    </>
  );
}

export default App;