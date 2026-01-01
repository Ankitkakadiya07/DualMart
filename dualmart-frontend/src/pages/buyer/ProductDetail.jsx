import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../../data/products";
import { useCart } from "../../context/CartContext";
import ProductReviews from "../../components/ProductReviews";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const product = products.find((p) => p.id === parseInt(id));
  
  const [activeImage, setActiveImage] = useState(product?.images[0]);
  const [zoomStyle, setZoomStyle] = useState({});

  // Reset active image when product changes (or loads)
  useEffect(() => {
    if (product) setActiveImage(product.images[0]);
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-gray-800">Product Not Found</h2>
        <Link to="/" className="text-indigo-600 hover:underline mt-4">Go Back Home</Link>
      </div>
    );
  }

  // 🔹 ZOOM LOGIC
  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.target.getBoundingClientRect();
    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
      transform: "scale(2)", // Zoom level
    });
  };

  const handleMouseLeave = () => {
    setZoomStyle({
      transformOrigin: "center center",
      transform: "scale(1)",
    });
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-8">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* GALERY SECTION */}
        <div className="space-y-4">
          {/* Main Image with Zoom */}
          <div 
            className="border rounded-2xl overflow-hidden relative bg-white shadow-sm cursor-crosshair h-[500px] flex items-center justify-center"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-contain transition-transform duration-200 ease-out"
              style={zoomStyle}
            />
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4 overflow-x-auto py-2">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(img)}
                className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  activeImage === img ? "border-indigo-600 ring-2 ring-indigo-100" : "border-gray-200 hover:border-gray-400"
                }`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* DETAILS SECTION */}
        <div className="space-y-8">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">{product.name}</h1>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex items-center text-yellow-500">
                 {/* Simple Star render */}
                 {[...Array(5)].map((_, i) => (
                   <span key={i} className="text-xl">
                     {i < Math.floor(product.rating) ? "★" : "☆"}
                   </span>
                 ))}
              </div>
              <span className="text-gray-500 text-sm font-medium">({product.rating} Rating)</span>
              {product.category && (
                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wide">
                  {product.category}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-baseline gap-4 border-b border-gray-100 pb-6">
            <span className="text-4xl font-bold text-indigo-600">₹{product.price.toLocaleString()}</span>
            <span className="text-lg text-gray-400 line-through">₹{(product.price * 1.2).toFixed(0)}</span>
            <span className="text-green-600 font-bold text-sm bg-green-50 px-2 py-1 rounded">20% OFF</span>
          </div>

          <p className="text-gray-600 text-lg leading-relaxed">{product.description}</p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button 
              onClick={() => addToCart(product)}
              className="flex-1 bg-indigo-600 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-95"
            >
              Add to Cart
            </button>
            <Link 
              to="/payment-qr" 
              state={{ product }}
              className="flex-1 flex items-center justify-center border-2 border-indigo-600 text-indigo-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transition-all active:scale-95"
            >
              Buy Now
            </Link>
          </div>

           {/* Delivery Info */}
           <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 pt-6">
              <div className="flex items-center gap-2">
                <span className="text-green-600">✔</span> Free Delivery
              </div>
              <div className="flex items-center gap-2">
                 <span className="text-green-600">✔</span> In Stock
              </div>
              <div className="flex items-center gap-2">
                 <span className="text-green-600">✔</span> 7 Days Return
              </div>
              <div className="flex items-center gap-2">
                 <span className="text-green-600">✔</span> Official Warranty
              </div>
           </div>
        </div>
      </div>
      
      {/* Reviews Section */}
      <ProductReviews product={product} />
    </div>
  );
}
