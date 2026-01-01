import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  const isLiked = isInWishlist ? isInWishlist(product.id) : false;

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-xl transition-all duration-300 group relative border border-gray-100 flex flex-col h-full">
      {/* Discount Badge */}
      {product.discount && (
        <span className="absolute top-4 left-4 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-20">
          {product.discount}
        </span>
      )}

      {/* Wishlist Button */}
      <button 
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          toggleWishlist(product);
        }}
        className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm hover:bg-white text-gray-400 hover:text-red-500 transition-colors"
      >
        <svg 
          className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      </button>

      <Link to={`/product/${product.id}`} className="flex-grow flex flex-col">
        <div className="relative overflow-hidden rounded-xl mb-4 h-56"> 
          <img
            src={product.images?.[0] || product.image}
            alt={product.name}
            className="h-full w-full object-cover transform transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        <div className="flex-1 flex flex-col">
          <h3 className="font-bold text-gray-900 line-clamp-2 mb-1 group-hover:text-indigo-600 transition-colors">
            {product.name}
          </h3>
          
          {/* Rating */}
          <div className="flex items-center gap-1 mb-2">
            <div className="flex text-yellow-400 text-sm">
              {"★".repeat(Math.round(product.rating))}
              <span className="text-gray-200">{"★".repeat(5 - Math.round(product.rating))}</span>
            </div>
            <span className="text-xs text-gray-400">({product.reviews})</span>
          </div>

          <p className="text-xs text-gray-500 line-clamp-2 mb-3">{product.description}</p>
        </div>
      </Link>

      <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-50">
        <div>
            <p className="text-xs text-gray-400 line-through">₹ {Math.round(product.price * 1.2)}</p>
            <p className="font-bold text-lg text-indigo-600">₹ {product.price}</p>
        </div>
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product);
          }}
          className="bg-gray-900 text-white p-2.5 rounded-lg hover:bg-indigo-600 transition-colors shadow-lg shadow-gray-200 hover:shadow-indigo-200"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
}
