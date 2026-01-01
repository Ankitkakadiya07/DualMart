export default function Filters({
  selectedCategory,
  setSelectedCategory,
  price,
  setPrice,
  rating,
  setRating,
}) {
  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-6 sticky top-24">
      <h2 className="font-bold text-lg">Filters</h2>

      {/* Category */}
      <div>
        <h3 className="font-semibold mb-2">Category</h3>
        {[
          "All", 
          "Electronics", 
          "Home Appliances", 
          "Fashion", 
          "Beauty", 
          "Home & Furniture",
          "Toys",
          "Books",
          "Sports"
        ].map((cat) => (
          <label key={cat} className="flex items-center gap-2 mb-1 text-sm text-gray-700 hover:text-indigo-600 cursor-pointer">
            <input
              type="radio"
              name="category"
              className="accent-indigo-600"
              checked={selectedCategory === cat}
              onChange={() => setSelectedCategory(cat)}
            />
            {cat}
          </label>
        ))}
      </div>

      {/* Price */}
      <div>
        <h3 className="font-semibold mb-2">Max Price</h3>
        <input
          type="range"
          min="500"
          max="50000"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full"
        />
        <span className="text-sm">₹ {price}</span>
      </div>

      {/* Rating */}
      <div>
        <h3 className="font-semibold mb-2">Rating</h3>
        {[4, 3].map((r) => (
          <label key={r} className="block text-sm">
            <input type="radio" name="rating" onChange={() => setRating(r)} />{" "}
            {r} ★ & above
          </label>
        ))}
      </div>
    </div>
  );
}
