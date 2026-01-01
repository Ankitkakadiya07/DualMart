import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { Link, useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart, totalItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    paymentMethod: "card"
  });

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">Checkout is empty</h2>
        <Link to="/" className="text-indigo-600 hover:text-indigo-800 font-bold">Continue Shopping</Link>
      </div>
    );
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Simulate processing
    setTimeout(() => {
      clearCart();
      navigate("/order-success");
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT: Shipping Form */}
        <div className="lg:col-span-8">
          <form id="checkout-form" onSubmit={handlePlaceOrder} className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm">1</span>
              Shipping Address
            </h2>
            
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                <input 
                  type="text" 
                  name="firstName"
                  required
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" 
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                 <input 
                  type="text" 
                  name="lastName"
                  required
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                name="email"
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
               <label className="block text-sm font-medium text-gray-700 mb-2">Street Address</label>
               <input 
                type="text" 
                name="address"
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                placeholder="123 Main St"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
                  <input 
                    type="text" 
                    name="city"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={formData.city}
                    onChange={handleChange}
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">ZIP Code</label>
                  <input 
                    type="text" 
                    name="zip"
                    required
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                    value={formData.zip}
                    onChange={handleChange}
                  />
               </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
               <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                 <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-sm">2</span>
                 Payment Method
               </h2>
               <div className="space-y-3">
                 <label className="flex items-center gap-3 p-4 border border-indigo-600 bg-indigo-50/50 rounded-xl cursor-pointer">
                   <input 
                     type="radio" 
                     name="paymentMethod" 
                     value="card"
                     checked
                     readOnly
                     className="accent-indigo-600 w-5 h-5"
                   />
                   <span className="font-bold text-gray-900">Credit / Debit Card</span>
                 </label>
                 <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl opacity-50 cursor-not-allowed">
                   <input type="radio" disabled className="w-5 h-5"/>
                   <span>UPI / Net Banking (Coming Soon)</span>
                 </label>
                 <label className="flex items-center gap-3 p-4 border border-gray-200 rounded-xl opacity-50 cursor-not-allowed">
                   <input type="radio" disabled className="w-5 h-5"/>
                   <span>Cash on Delivery (Unavailable)</span>
                 </label>
               </div>

               {/* Mock Card Form */}
               <div className="mt-6 p-6 bg-gray-50 rounded-xl border border-gray-200">
                  <div className="mb-4">
                     <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Card Number</label>
                     <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-white px-4 py-2 border border-gray-300 rounded-lg outline-none font-mono" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">Expiry</label>
                        <input type="text" placeholder="MM/YY" className="w-full bg-white px-4 py-2 border border-gray-300 rounded-lg outline-none font-mono" />
                     </div>
                     <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1">CVC</label>
                        <input type="text" placeholder="123" className="w-full bg-white px-4 py-2 border border-gray-300 rounded-lg outline-none font-mono" />
                     </div>
                  </div>
               </div>
            </div>
          </form>
        </div>

        {/* RIGHT: Order Summary */}
        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                 {cart.map((item) => (
                    <div key={item.id} className="flex gap-4">
                       <div className="w-16 h-16 rounded-lg bg-gray-100 flex-shrink-0 overflow-hidden border border-gray-200">
                          <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                       </div>
                       <div className="flex-1">
                          <h4 className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                          <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                          <p className="text-xs font-bold text-gray-900">₹ {item.price * item.quantity}</p>
                       </div>
                    </div>
                 ))}
              </div>

              <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
                 <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹ {totalPrice}</span>
                 </div>
                 <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span className="text-green-600">Free</span>
                 </div>
                 <div className="flex justify-between text-gray-600">
                    <span>Tax (18%)</span>
                    <span>₹ {(totalPrice * 0.18).toFixed(0)}</span>
                 </div>
              </div>

              <div className="border-t border-gray-100 pt-4 mt-4">
                 <div className="flex justify-between items-center mb-6">
                    <span className="text-lg font-bold">Total</span>
                    <span className="text-2xl font-bold text-indigo-600">₹ {(totalPrice * 1.18).toFixed(0)}</span>
                 </div>
                 <button 
                   form="checkout-form"
                   type="submit"
                   className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
                 >
                    Place Order
                 </button>
                 <p className="text-xs text-gray-400 text-center mt-4 flex items-center justify-center gap-1">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                    Secure Checkout
                 </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
