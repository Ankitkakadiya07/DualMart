import { useState } from "react";

export default function ProductReviews({ product }) {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      user: "Rahul Kumar",
      rating: 5,
      comment: "Absolutely amazing product! Delivered on time and quality is top notch.",
      date: "2 Days ago"
    },
    {
      id: 2,
      user: "Priya Sharma",
      rating: 4,
      comment: "Value for money. The material feels premium, but packaging could be better.",
      date: "1 Week ago"
    }
  ]);

  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newReview.comment.trim()) return;

    const review = {
      id: Date.now(),
      user: "Current User", // In real app, get from AuthContext
      rating: newReview.rating,
      comment: newReview.comment,
      date: "Just now"
    };

    setReviews([review, ...reviews]);
    setNewReview({ rating: 5, comment: "" });
  };

  return (
    <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm mt-12">
      <h2 className="text-2xl font-bold mb-8">Customer Reviews</h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Review List */}
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b last:border-0 pb-6 last:pb-0">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs uppercase">
                    {review.user[0]}
                  </div>
                  <span className="font-semibold text-gray-900">{review.user}</span>
                </div>
                <span className="text-xs text-gray-400">{review.date}</span>
              </div>
              
              <div className="flex text-yellow-400 text-sm mb-2">
                {"★".repeat(review.rating)}
                <span className="text-gray-200">{"★".repeat(5 - review.rating)}</span>
              </div>
              
              <p className="text-gray-600 text-sm leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>

        {/* Add Review Form */}
        <div className="bg-gray-50 p-6 rounded-xl h-fit">
          <h3 className="font-bold text-lg mb-4">Write a Review</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setNewReview({ ...newReview, rating: star })}
                    className={`text-2xl transition ${
                      star <= newReview.rating ? "text-yellow-400" : "text-gray-300 hover:text-yellow-200"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Review</label>
              <textarea
                rows="4"
                className="w-full rounded-lg border-gray-300 border focus:border-indigo-500 focus:ring-indigo-500 p-3 text-sm"
                placeholder="Share your experience..."
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gray-900 text-white py-3 rounded-lg font-bold hover:bg-indigo-600 transition shadow-lg shadow-gray-200 hover:shadow-indigo-200"
            >
              Submit Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
