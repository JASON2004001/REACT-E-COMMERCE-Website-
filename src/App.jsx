import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import HomePage from "./Components/HomePage";
import ProductsPage from "./Components/ProductsPage";
import AboutPage from "./Components/AboutPage";
import ContactsPage from "./Components/ContactsPage";

const App = () => {
  return (
    <Router>
      <div className="bg-white min-h-screen text-black">
        {/* Header with Navigation */}
        <header className="bg-blue-800 shadow-md">
          <div className="container mx-auto flex justify-between items-center py-4 px-6">
            <h1 className="text-[50px] font-bold">GIFT GALORE</h1>
            <nav>
              <ul className="flex space-x-6">
                <li><Link to="/" className="hover:text-yellow-400">Home</Link></li>
                <li><Link to="/products" className="hover:text-yellow-400">Products</Link></li>
                <li><Link to="/about" className="hover:text-yellow-400">About</Link></li>
                <li><Link to="/contacts" className="hover:text-yellow-400">Contacts</Link></li>
              </ul>
            </nav>
          </div>
        </header>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contacts" element={<ContactsPage />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;
