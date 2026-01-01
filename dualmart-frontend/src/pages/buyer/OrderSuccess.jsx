import { Link } from "react-router-dom";

export default function OrderSuccess() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6 animate-fade-in shadow-xl shadow-green-100">
         <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
      </div>
      
      <h1 className="text-4xl font-bold text-gray-900 mb-4">Order Placed Successfully!</h1>
      <p className="text-gray-500 max-w-md mx-auto mb-8 text-lg">
        Thank you for your purchase. We have received your order and are preparing it for shipment. You will receive a confirmation email shortly.
      </p>

      <div className="flex gap-4">
        <Link 
            to="/profile"
            className="px-6 py-3 border border-gray-200 rounded-xl font-bold text-gray-700 hover:bg-gray-50 transition"
        >
            View Order
        </Link>
        <Link 
            to="/"
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition"
        >
            Continue Shopping
        </Link>
      </div>
    </div>
  );
}
