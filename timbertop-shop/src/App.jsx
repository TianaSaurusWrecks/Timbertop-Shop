// App.jsx    Main application component
// Defines the app's navigation structure using react router

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Cart from './pages/Cart';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import './App.css';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Contact from './pages/Contact';
import Category from './pages/Category'
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import Register from './pages/Register';
import ManageProducts from './pages/ManageProducts';
import ManageUsers from './pages/ManageUsers';


function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <Navbar />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetails />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/category/:category" element={<Category />} />

            <Route 
              path="/admin" 
              element={
                <ProtectedRoute adminOnly={true}>
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/products"
              element={
                  <ProtectedRoute adminOnly={true}>
                      <ManageProducts />
                  </ProtectedRoute>
              }
            />

            <Route
              path="/admin/users"
              element={
                  <ProtectedRoute adminOnly={true}>
                      <ManageUsers />
                  </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;