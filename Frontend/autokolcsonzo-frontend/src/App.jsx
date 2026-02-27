import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CarsPage from "./pages/CarsPage";
import AddRentalPage from "./pages/AddRentalPage";
import RentalsPage from "./pages/RentalsPage";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<CarsPage />} />
        <Route path="/add-rental" element={<AddRentalPage />} />
        <Route path="/rentals" element={<RentalsPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;