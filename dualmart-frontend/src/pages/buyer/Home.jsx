import { useState, useEffect } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import ProductCard from "../../components/ProductCard";
import Filters from "../../components/Filters";
import { products } from "../../data/products";

export default function Home() {
  const { search } = useLocation();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const searchParam = searchParams.get("search");

  // 🔹 STATE
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "All");
  const [searchQuery, setSearchQuery] = useState(searchParam || "");
  const [price, setPrice] = useState(50000);
  const [rating, setRating] = useState(0);

  // Sync state with URL params
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    } else {
      setSelectedCategory("All");
    }

    if (searchParam) {
      setSearchQuery(searchParam);
    } else {
      setSearchQuery("");
    }
  }, [categoryParam, searchParam]);

  // 🔹 FILTER LOGIC
  const filteredProducts = products.filter((product) => {
    // 1. Category Filter
    const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
    
    // 2. Search Filter
    const searchMatch = !searchQuery || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    // 3. Price Filter
    const priceMatch = product.price <= price;

    // 4. Rating Filter
    const ratingMatch = product.rating >= rating;

    return categoryMatch && searchMatch && priceMatch && ratingMatch;
  });

  return (
    <div className="w-full px-6 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">
          {searchQuery ? `Search Results for "${searchQuery}"` : "Explore Products"}
        </h1>
        <span className="text-gray-500">{filteredProducts.length} items found</span>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Filters */}
        <aside className="col-span-12 lg:col-span-2">
          <Filters
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            price={price}
            setPrice={setPrice}
            rating={rating}
            setRating={setRating}
          />
        </aside>

        {/* Products */}
        <main className="col-span-12 lg:col-span-10">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 bg-white rounded-xl shadow-sm border border-gray-100 min-h-[50vh]">
               <div className="bg-gray-50 p-6 rounded-full mb-4">
                 <svg className="w-16 h-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
               </div>
               <h3 className="text-xl font-bold text-gray-900 mb-2">No matching products</h3>
               <p className="text-gray-500 text-center max-w-sm mb-6">
                 We couldn't find any products matching "{searchQuery || selectedCategory}".
               </p>
               <button 
                 onClick={() => {
                   setSelectedCategory("All");
                   setSearchQuery("");
                   setPrice(50000);
                   setRating(0);
                   // Clear URL params logic could go here if using navigate
                 }}
                 className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
               >
                 Clear All Filters
               </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
