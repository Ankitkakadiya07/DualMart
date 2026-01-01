import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function PaymentQR() {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;
  const [timer, setTimer] = useState(300); // 5 minutes

  useEffect(() => {
    if (!product) {
      navigate("/");
    }
  }, [product, navigate]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!product) return null;

  // Mock UPI String (In real app, this would be dynamic)
  const upiString = `upi://pay?pa=dualmart@upi&pn=DualMart&am=${product.price}&cu=INR`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(upiString)}`;

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full overflow-hidden flex flex-col md:flex-row">
        
        {/* Order Summary */}
        <div className="p-8 md:w-1/2 border-b md:border-b-0 md:border-r border-gray-100">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>
          <div className="flex gap-4 mb-6">
            <div className="w-24 h-24 rounded-xl overflow-hidden border border-gray-200 shrink-0">
               <img src={product.images?.[0] || product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 line-clamp-2">{product.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{product.category}</p>
              <p className="text-indigo-600 font-bold text-xl mt-2">₹ {product.price.toLocaleString()}</p>
            </div>
          </div>

          <div className="space-y-3 text-gray-600 text-sm border-t pt-4">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹ {product.price.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>
            <div className="flex justify-between font-bold text-gray-900 text-lg pt-2">
              <span>Total to Pay</span>
              <span>₹ {product.price.toLocaleString()}</span>
            </div>
          </div>
          
          <button 
             onClick={() => navigate('/order-success')}
             className="w-full mt-8 bg-gray-100 hover:bg-gray-200 text-gray-800 font-bold py-3 rounded-xl transition"
          >
            Simulate Payment Success
          </button>
        </div>

        {/* QR Section */}
        <div className="p-8 md:w-1/2 flex flex-col items-center justify-center bg-blue-50/50">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-indigo-900">Scan to Pay</h2>
            <p className="text-gray-500 text-sm mt-1">Use any UPI App (Paytm, GPay, PhonePe)</p>
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 mb-6 relative">
            <img src={qrCodeUrl} alt="Payment QR" className="w-64 h-64 object-contain" />
            
            {/* Timer Badge */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold border border-red-200 flex items-center gap-1">
               <span>⏱</span> Expires in {formatTime(timer)}
            </div>
          </div>

          <div className="flex gap-4 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Simple visual cues for payment apps */}
             <div className="h-8 w-12 bg-blue-900 rounded"></div>
             <div className="h-8 w-12 bg-purple-700 rounded"></div>
             <div className="h-8 w-12 bg-blue-500 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
