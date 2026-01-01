import { useAuth } from "../../context/AuthContext";
import { Link } from "react-router-dom";

export default function Profile() {
  const { user, logout } = useAuth();

  // Mock Orders
  const orders = [
    { id: "ORD-7382", date: "Jan 1, 2026", total: 4998, status: "Delivered", items: 2 },
    { id: "ORD-9921", date: "Dec 24, 2025", total: 12999, status: "Shipped", items: 1 },
    { id: "ORD-1123", date: "Dec 10, 2025", total: 899, status: "Delivered", items: 3 },
  ];

  if (!user) {
     return (
        <div className="min-h-screen flex items-center justify-center">
           <p>Please log in to view your profile.</p>
        </div>
     );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">My Account</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Sidebar / User Info */}
        <div className="lg:col-span-4 space-y-6">
           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
              <div className="w-24 h-24 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center text-3xl font-bold mx-auto mb-4 border-2 border-indigo-200">
                 {user.name[0]}
              </div>
              <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-500 mb-6">{user.email}</p>
              
              <div className="space-y-3">
                 <Link to="/settings" className="block w-full py-2 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 font-medium transition">
                    Edit Profile
                 </Link>
                 <button 
                  onClick={logout}
                  className="block w-full py-2 text-red-600 border border-red-100 rounded-lg hover:bg-red-50 font-medium transition"
                 >
                    Sign Out
                 </button>
              </div>
           </div>
        </div>

        {/* Orders */}
        <div className="lg:col-span-8">
           <h2 className="text-xl font-bold mb-6">Recent Orders</h2>
           <div className="space-y-4">
              {orders.map(order => (
                 <div key={order.id} className="bg-white p-6 rounded-2xl border border-gray-100 flex flex-wrap items-center justify-between gap-4 shadow-sm hover:shadow-md transition">
                    <div>
                       <p className="font-bold text-gray-900">{order.id}</p>
                       <p className="text-sm text-gray-500">{order.date}</p>
                    </div>
                    <div>
                       <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                       }`}>
                          {order.status}
                       </span>
                    </div>
                    <div className="text-right">
                       <p className="font-bold text-gray-900">₹ {order.total.toLocaleString()}</p>
                       <p className="text-sm text-gray-500">{order.items} Items</p>
                    </div>
                    <div>
                       <button className="text-indigo-600 font-medium hover:underline text-sm">View Details</button>
                    </div>
                 </div>
              ))}
           </div>
           
           <div className="mt-8 bg-indigo-50 p-6 rounded-2xl flex items-center justify-between">
              <div>
                 <h3 className="font-bold text-indigo-900">Need Help?</h3>
                 <p className="text-indigo-700 text-sm">Our support team is available 24/7.</p>
              </div>
              <button className="bg-white text-indigo-600 px-4 py-2 rounded-lg font-semibold shadow-sm hover:bg-indigo-50">
                 Contact Support
              </button>
           </div>
        </div>

      </div>
    </div>
  );
}
