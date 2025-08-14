import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Register from './components/Register'; 
import AllProduct from './components/AllProduct';
import Cart from './components/Cart';
import ProductDetails from './components/ProductDetails';

import ChatbotModel from './components/ChatbotModel';
import About from './components/About';
import Contact from './components/Contact'; 
import Home from './components/Home'

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <ChatbotModel />
      <Routes>
       <Route path="/" element={<Home />} />
       
       <Route path="/login" element={<Login />} /> 
       <Route path="/register" element={<Register />} />
       <Route path="/product" element={<AllProduct />} />
       <Route path="/cart" element={<Cart />} />
       <Route path="/products/:id" element={<ProductDetails />} />
       <Route path="/about" element={<About />} />
       <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;