
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';

import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import StockExchange from './pages/StockExchange';
import Workforce from './pages/Workforce';
import Hotels from './pages/Hotels';
import Communication from './pages/Communication';


function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/stock-exchange" element={<StockExchange />} />
        <Route path="/workforce" element={<Workforce />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/communication" element={<Communication />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
