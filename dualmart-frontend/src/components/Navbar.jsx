import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { useWishlist } from "../context/WishlistContext";

export default function Navbar() {
  const { totalItems } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const { wishlist } = useWishlist();
  const [searchParams] = useSearchParams();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-8">
          
          {/* Logo */}
          <Link to="/" className="text-3xl font-black bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent shrink-0">
            DualMart
          </Link>

          {/* Search Bar (Buyer Only) */}
          {user?.role !== 'supplier' && (
            <div className="hidden md:flex flex-1 max-w-2xl relative group">
              <form onSubmit={handleSearch} className="w-full relative">
                <input 
                  type="text" 
                  placeholder="Search 50+ products..." 
                  className="w-full bg-gray-50 border border-gray-200 rounded-full py-3 px-6 pl-12 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all shadow-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2 group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </form>
            </div>
          )}

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-6">
            
            {user?.role === 'buyer' && (
              <>
                <Link to="/wishlist" className="relative group p-2 rounded-full hover:bg-gray-100 transition">
                  <svg className={`w-7 h-7 ${wishlist.length > 0 ? "text-red-500 fill-red-500" : "text-gray-600 group-hover:text-red-500"} transition`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                  {wishlist.length > 0 && <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">{wishlist.length}</span> }
                </Link>
                <Link to="/cart" className="relative group p-2 rounded-full hover:bg-gray-100 transition">
                  <svg className="w-7 h-7 text-gray-600 group-hover:text-indigo-600 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                  </svg>
                  {totalItems > 0 && 
                    <span className="absolute top-0 right-0 w-5 h-5 bg-indigo-600 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white transform group-hover:scale-110 transition">
                      {totalItems}
                    </span>
                  }
                </Link>
              </>
            )}
          
            {/* Categories Dropdown (Common) */}
            <div className="relative group h-full flex items-center">
              <button className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 transition-colors py-2">
                Categories
                <svg className="w-4 h-4 group-hover:rotate-180 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {/* Mega Menu Dropdown */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-64 hidden group-hover:block">
                <div className="bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2 grid grid-cols-1">
                  <Link to="/?category=Electronics" className="block px-4 py-2 hover:bg-gray-50 hover:text-indigo-600 text-sm">Electronics</Link>
                  <Link to="/?category=Home Appliances" className="block px-4 py-2 hover:bg-gray-50 hover:text-indigo-600 text-sm">Home Appliances</Link>
                  <Link to="/?category=Fashion" className="block px-4 py-2 hover:bg-gray-50 hover:text-indigo-600 text-sm">Fashion</Link>
                  <Link to="/?category=Beauty" className="block px-4 py-2 hover:bg-gray-50 hover:text-indigo-600 text-sm">Beauty</Link>
                  <Link to="/?category=Home & Furniture" className="block px-4 py-2 hover:bg-gray-50 hover:text-indigo-600 text-sm">Home & Furniture</Link>
                  <Link to="/?category=Toys" className="block px-4 py-2 hover:bg-gray-50 hover:text-indigo-600 text-sm">Toys & Baby</Link>
                  <Link to="/?category=Books" className="block px-4 py-2 hover:bg-gray-50 hover:text-indigo-600 text-sm">Books & Stationery</Link>
                  <Link to="/?category=Sports" className="block px-4 py-2 hover:bg-gray-50 hover:text-indigo-600 text-sm">Sports & Fitness</Link>
                  <div className="border-t my-1"></div>
                  <Link to="/" className="block px-4 py-2 hover:bg-gray-50 hover:text-indigo-600 text-sm font-semibold">View All Categories</Link>
               </div>
            </div>
          </div>
          </div> 
          {/* Missing Div Closed Above */}

          <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>

          {/* Role Based Navigation */}
          {!user ? (
            // GUEST USER
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-gray-600 hover:text-indigo-600 transition-colors">
                Login
              </Link>
              <Link
                to="/register"
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-full shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Get Started
              </Link>
            </div>
          ) : user.role === 'buyer' ? (
            // BUYER NAVBAR
            <div className="flex items-center gap-4 sm:gap-6">
               <Link to="/" className="text-gray-600 hover:text-indigo-600 transition-colors hidden sm:block">Home</Link>
               
               {/* Profile Dropdown */}
               <div className="flex items-center gap-3 group relative cursor-pointer pl-2">
                  <div className="h-9 w-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold border border-indigo-200">
                    {user.name && user.name[0]}
                  </div>

                  <div className="absolute top-full right-0 w-56 pt-3 hidden group-hover:block">
                    <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                       <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-bold text-gray-900 leading-tight truncate">{user.name}</p>
                          <p className="text-xs text-gray-500 truncate">{user.email}</p>
                       </div>
                       <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-indigo-600">
                          My Profile
                       </Link>
                       <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-indigo-600">
                          My Orders
                       </Link>
                       <Link to="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-indigo-600">
                          My Addresses
                       </Link>
                       <div className="border-t my-1"></div>
                       <button 
                         onClick={handleLogout}
                         className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium"
                       >
                          Sign Out
                       </button>
                    </div>
                  </div>
               </div>
            </div>
          ) : (
            // SUPPLIER NAVBAR
             <div className="flex items-center gap-6">
                <Link to="/supplier/dashboard" className="text-gray-600 hover:text-indigo-600 transition-colors">Dashboard</Link>
                <Link to="/supplier/dashboard" className="text-gray-600 hover:text-indigo-600 transition-colors">My Products</Link>
                <Link to="/supplier/dashboard" className="text-gray-600 hover:text-indigo-600 transition-colors">Orders</Link>
                
                {/* Profile Dropdown */}
               <div className="flex items-center gap-3 group relative cursor-pointer pl-2">
                  <div className="h-9 w-9 bg-purple-100 rounded-full flex items-center justify-center text-purple-600 font-bold border border-purple-200">
                    {user.name && user.name[0]}
                  </div>

                  <div className="absolute top-full right-0 w-56 pt-3 hidden group-hover:block">
                    <div className="bg-white rounded-xl shadow-xl border border-gray-100 py-2">
                       <div className="px-4 py-3 border-b border-gray-100">
                          <p className="text-sm font-bold text-gray-900 leading-tight truncate">{user.name}</p>
                          <p className="text-xs text-purple-600 font-bold uppercase">Supplier Account</p>
                       </div>
                       <Link to="/supplier/dashboard" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-indigo-600">
                          Dashboard
                       </Link>
                       <Link to="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-indigo-600">
                          Account Settings
                       </Link>
                       <div className="border-t my-1"></div>
                       <button 
                         onClick={handleLogout}
                         className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 font-medium"
                       >
                          Sign Out
                       </button>
                    </div>
                  </div>
               </div>
             </div>
          )}
        </div>
      </div>
    </nav>
  );
}
