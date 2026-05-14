import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Reports from "./pages/Reports";
import Packages from "./pages/Packages";
// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AarogyaPlus from "./pages/AarogyaPlus";
import AarogyaStar from "./pages/AarogyaStar";
import DilSuraksha from "./pages/DilSuraksha";
import GarbhaDharan from "./pages/GarbhaDharan";
import KishorAarogya from "./pages/KishorAarogya";
import MulShastrakriya from "./pages/MulShastrakriya";
import StreeArogya from "./pages/StreeArogya";
import SudhrudhSansar from "./pages/SudhrudhSansar";
import SugarControl from "./pages/SugarControl";
import SurakshitPrawas from "./pages/SurakshitPrawas";
import TotalBodyGold from "./pages/TotalBodyGold";
function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/reports" element={<Reports />} />
        {/* <Route path="/reports" element={<Reports />} /> */}
        {/* <Route path="/aarogyaplus" element={<AarogyaPlus />} />
        <Route path="/aarogyastar" element={<AarogyaStar />} />
        <Route path="/dilsuraksha" element={<DilSuraksha />} />
        <Route path="/garbhadharan" element={<GarbhaDharan />} />
        <Route path="/kishorarogya" element={<KishorAarogya />} />
        <Route path="/mulshastrakriya" element={<MulShastrakriya />} />
        <Route path="/streearogya" element={<StreeArogya />} />
        <Route path="/sudhrudhsansar" element={<SudhrudhSansar />} />
        <Route path="/sugarcontrol" element={<SugarControl />} />
        <Route path="/surakshitprawas" element={<SurakshitPrawas />} />
        <Route path="/totalbodygold" element={<TotalBodyGold />} /> */}


        <Route path="/aarogyaplus/:id" element={<AarogyaPlus />} />
        <Route path="/aarogyastar/:id" element={<AarogyaStar />} />
        <Route path="/dilsuraksha/:id" element={<DilSuraksha />} />
        <Route path="/garbhadharan/:id" element={<GarbhaDharan />} />
        <Route path="/kishorarogya/:id" element={<KishorAarogya />} />
        <Route path="/mulshastrakriya/:id" element={<MulShastrakriya />} />
        <Route path="/streearogya/:id" element={<StreeArogya />} />
        <Route path="/sudhrudhsansar/:id" element={<SudhrudhSansar />} />
        <Route path="/sugarcontrol/:id" element={<SugarControl />} />
        <Route path="/surakshitprawas/:id" element={<SurakshitPrawas />} />
        <Route path="/totalbodygold/:id" element={<TotalBodyGold />} />

          <Route path="/packages" element={<Packages />} />
      </Routes>

      <Footer />
    </Router>
  );
}

export default App;