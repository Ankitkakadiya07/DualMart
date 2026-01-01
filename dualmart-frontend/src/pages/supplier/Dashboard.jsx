import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function SupplierDashboard() {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [products, setProducts] = useState([
    { id: 1, name: "Wireless Headphones Pro Max", category: "Electronics", price: "2499", stock: 45, status: "Active" },
    { id: 2, name: "Smart Fitness Watch", category: "Wearables", price: "3999", stock: 12, status: "Active" },
    { id: 3, name: "Urban Laptop Backpack", category: "Accessories", price: "1999", stock: 8, status: "Low Stock" },
    { id: 4, name: "Mechanical Gaming Keyboard", category: "Electronics", price: "4500", stock: 0, status: "Out of Stock" },
  ]);

  const [newProduct, setNewProduct] = useState({ name: "", category: "Electronics", price: "", stock: "" });

  const stats = [
      { label: "Total Sales", value: "₹ 1,24,500", color: "bg-green-100 text-green-700" },
      { label: "Active Products", value: products.length, color: "bg-blue-100 text-blue-700" },
      { label: "Pending Orders", value: "8", color: "bg-yellow-100 text-yellow-700" },
      { label: "Customer Rating", value: "4.8/5", color: "bg-purple-100 text-purple-700" },
  ];

  const handleAddProduct = (e) => {
    e.preventDefault();
    const product = {
        id: products.length + 1,
        ...newProduct,
        status: "Active"
    };
    setProducts([product, ...products]);
    setIsModalOpen(false);
    setNewProduct({ name: "", category: "Electronics", price: "", stock: "" });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 relative">
        <div className="flex justify-between items-center mb-8">
            <div>
               <h1 className="text-3xl font-bold text-gray-900">Supplier Dashboard</h1>
               <p className="text-gray-500">Welcome back, {user?.name}</p>
            </div>
            <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
            >
               + Add New Product
            </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
           {stats.map((stat, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                 <div className={`w-fit px-3 py-1 rounded-full text-xs font-bold mb-3 ${stat.color}`}>
                    {stat.label}
                 </div>
                 <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              </div>
           ))}
        </div>

        {/* Products Table */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
           <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <h3 className="font-bold text-gray-700">Inventory</h3>
              <Link to="#" className="text-indigo-600 text-sm font-semibold hover:underline">View All</Link>
           </div>
           
           <div className="overflow-x-auto">
              <table className="w-full text-left text-sm text-gray-600">
                 <thead className="bg-gray-50 text-gray-900 font-semibold uppercase text-xs">
                    <tr>
                       <th className="px-6 py-3">Product Name</th>
                       <th className="px-6 py-3">Category</th>
                       <th className="px-6 py-3">Price</th>
                       <th className="px-6 py-3">Stock</th>
                       <th className="px-6 py-3">Status</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                    {products.map((product) => (
                       <tr key={product.id} className="hover:bg-gray-50 transition">
                          <td className="px-6 py-4 font-medium text-gray-900">{product.name}</td>
                          <td className="px-6 py-4">{product.category}</td>
                          <td className="px-6 py-4">₹ {product.price}</td>
                          <td className="px-6 py-4">{product.stock}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                                product.status === 'Active' ? 'text-green-600 bg-green-50' : 
                                product.status === 'Low Stock' ? 'text-yellow-600 bg-yellow-50' :
                                'text-red-600 bg-red-50'
                            }`}>
                                {product.status}
                            </span>
                          </td>
                       </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        {/* Add Product Modal */}
        {isModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-8 transform transition-all">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-2xl font-bold text-gray-900">Add New Product</h2>
                        <button onClick={() => setIsModalOpen(false)} className="text-gray-500 hover:text-gray-700 text-2xl">×</button>
                    </div>
                    
                    <form onSubmit={handleAddProduct} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                            <input 
                                type="text"
                                required
                                value={newProduct.name}
                                onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="e.g. Gamer Chair"
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                                <select 
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                                    value={newProduct.category}
                                    onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                                >
                                    <option>Electronics</option>
                                    <option>Wearables</option>
                                    <option>Accessories</option>
                                    <option>Home</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Price (₹)</label>
                                <input 
                                    type="number"
                                    required
                                    value={newProduct.price}
                                    onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                                    className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                                    placeholder="2999"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Stock Quantity</label>
                            <input 
                                type="number"
                                required
                                value={newProduct.stock}
                                onChange={e => setNewProduct({...newProduct, stock: e.target.value})}
                                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none"
                                placeholder="50"
                            />
                        </div>

                        <div className="pt-4 flex gap-3">
                            <button 
                                type="button" 
                                onClick={() => setIsModalOpen(false)}
                                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 font-bold rounded-lg hover:bg-gray-50 transition"
                            >
                                Cancel
                            </button>
                            <button 
                                type="submit" 
                                className="flex-1 px-4 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition"
                            >
                                Save Product
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )}
    </div>
  );
}
