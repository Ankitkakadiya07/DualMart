import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/buyer/Home";
import ProductDetail from "./pages/buyer/ProductDetail";
import Cart from "./pages/buyer/Cart";
import Wishlist from "./pages/buyer/Wishlist";
import PaymentQR from "./pages/buyer/PaymentQR";
import Login from "./pages/auth/Login";
import RegisterBuyer from "./pages/auth/RegisterBuyer";
import RegisterSupplier from "./pages/auth/RegisterSupplier";
import Profile from "./pages/buyer/Profile";
import Settings from "./pages/common/Settings";
import SupplierDashboard from "./pages/supplier/Dashboard";
import Checkout from "./pages/buyer/Checkout";
import OrderSuccess from "./pages/buyer/OrderSuccess";
import Footer from "./components/Footer";


function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow bg-gray-50/50">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            
            {/* Purchase Flow */}
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/payment-qr" element={<PaymentQR />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-success" element={<OrderSuccess />} />
            
            {/* Auth Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<RegisterBuyer />} />
            <Route path="/register-supplier" element={<RegisterSupplier />} />
            
            {/* Protected Routes (mock) */}
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/supplier/dashboard" element={<SupplierDashboard />} />
            
            {/* Catch all - Redirect to Home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
