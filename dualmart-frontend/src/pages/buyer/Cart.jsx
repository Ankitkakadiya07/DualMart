import { useCart } from "../../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <div className="bg-indigo-50 p-6 rounded-full mb-6">
          <svg className="w-16 h-16 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-sm">Looks like you haven't added anything to your cart yet. Go ahead and explore our top products.</p>
        <Link to="/" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition shadow-lg hover:shadow-indigo-200">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart <span className="text-gray-400 text-lg font-normal">({totalItems} items)</span></h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Cart Items List */}
        <div className="lg:col-span-8 space-y-6">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row gap-6 bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition">
              {/* Image */}
              <div className="shrink-0">
                <img src={item.images?.[0] || item.image} alt={item.name} className="w-32 h-32 object-cover rounded-lg" />
              </div>

              {/* Info */}
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold text-gray-900 leading-tight mb-1">
                      <Link to={`/product/${item.id}`} className="hover:text-indigo-600 transition">{item.name}</Link>
                    </h3>
                    <p className="font-bold text-xl text-indigo-600">₹ {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                  <p className="text-sm text-gray-500 mb-4">{item.category}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4">
                  {/* Quantity Control */}
                  <div className="flex items-center gap-3 bg-gray-50 p-1 rounded-lg border border-gray-200">
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-md bg-white text-gray-600 hover:text-indigo-600 shadow-sm border border-gray-100 disabled:opacity-50"
                      disabled={item.quantity <= 1}
                    >
                      -
                    </button>
                    <span className="font-semibold text-gray-900 min-w-[1.5rem] text-center">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center rounded-md bg-white text-gray-600 hover:text-indigo-600 shadow-sm border border-gray-100"
                    >
                      +
                    </button>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-4">
                     <button 
                       onClick={() => removeFromCart(item.id)}
                       className="text-red-500 text-sm font-medium hover:text-red-700 flex items-center gap-1 group"
                     >
                       <svg className="w-4 h-4 group-hover:scale-110 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                       Remove
                     </button>
                     <button className="text-gray-500 text-sm font-medium hover:text-indigo-600">Save for later</button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary (Sticky) */}
        <div className="lg:col-span-4 h-fit sticky top-28">
           <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-lg">
             <h3 className="text-xl font-bold mb-6">Order Summary</h3>
             
             <div className="space-y-4 text-gray-600 mb-6">
                <div className="flex justify-between">
                  <span>Subtotal ({totalItems} items)</span>
                  <span className="font-medium text-gray-900">₹ {totalPrice.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping Estimate</span>
                  <span className="text-green-600 font-medium">Free</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax Estimate</span>
                  <span className="font-medium text-gray-900">₹ {(totalPrice * 0.18).toLocaleString()}</span>
                </div>
             </div>
             
             <div className="border-t pt-4 mb-6">
               <div className="flex justify-between items-center text-lg font-bold">
                 <span>Order Total</span>
                 <span className="text-indigo-600">₹ {(totalPrice * 1.18).toLocaleString()}</span>
               </div>
              <Link 
                to="/checkout"
                className="block w-full bg-indigo-600 text-white text-center py-4 rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all active:scale-95"
              >
                Proceed to Checkout
              </Link>

             <p className="text-xs text-gray-500 text-center mt-4">
               Secure Checkout - 100% Money Back Guarantee
             </p>
           </div>
        </div>
      </div>
        
      </div>
    </div>
  );
}
