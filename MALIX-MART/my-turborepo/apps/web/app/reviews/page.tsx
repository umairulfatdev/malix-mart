"use client";
import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

type Review = {
  id: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

function ReviewsContent() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("productId");
  
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [productName, setProductName] = useState("Product");

  useEffect(() => {
    if (productId) {
      // Fetch Product Name
      fetch(`/api/products/${productId}`)
        .then(res => res.json())
        .then(data => { if(data.name) setProductName(data.name); });

      // Fetch Reviews
      fetch(`/api/reviews?productId=${productId}`)
        .then(res => res.json())
        .then(data => {
          setReviews(Array.isArray(data) ? data : []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [productId]);

  // Calculate Averages
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0 
    ? (reviews.reduce((acc, curr) => acc + curr.rating, 0) / totalReviews).toFixed(1) 
    : "0.0";
  
  const starCounts = [5, 4, 3, 2, 1].map(star => ({
    star,
    count: reviews.filter(r => r.rating === star).length,
    percentage: totalReviews > 0 ? (reviews.filter(r => r.rating === star).length / totalReviews) * 100 : 0
  }));

  return (
    <div className="min-h-screen bg-[#090909] px-4 py-7 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1000px]">
        
        {/* HEADER */}
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight sm:text-4xl text-white">
            Customer <span className="text-[#e8c36a]">Reviews</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-400">
            {productId ? `Reviews for ${productName}` : "Product ratings and feedback."}
          </p>
        </div>

        {!productId ? (
          <div className="text-center py-20 bg-[#111] rounded-2xl border border-white/[.08]">
            <span className="text-6xl opacity-20 block mb-4">⭐</span>
            <h2 className="text-lg font-bold text-white mb-2">No product selected</h2>
            <p className="text-sm text-zinc-500 mb-6">Please go to a product page to view its reviews.</p>
            <Link href="/shop" className="rounded-lg bg-[#e8c36a] px-6 py-2.5 text-sm font-bold text-black transition hover:brightness-110">
              Go to Shop
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-6">
            
            {/* LEFT SIDEBAR - SUMMARY */}
            <div className="bg-[#111] border border-white/[.08] rounded-2xl p-6 h-max">
              <h2 className="text-lg font-bold mb-4">Overall Rating</h2>
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-black text-[#e8c36a]">{averageRating}</span>
                <div>
                  <div className="flex text-[#e8c36a] text-lg">{"★".repeat(Math.round(Number(averageRating)))}</div>
                  <p className="text-xs text-zinc-500 mt-1">Based on {totalReviews} reviews</p>
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {starCounts.map((row) => (
                  <div key={row.star} className="flex items-center gap-2 text-xs">
                    <span className="w-10 text-zinc-400">{row.star} Star</span>
                    <div className="flex-1 bg-[#191919] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#e8c36a] h-full" style={{ width: `${row.percentage}%` }}></div>
                    </div>
                    <span className="w-8 text-right text-zinc-500">{row.count}</span>
                  </div>
                ))}
              </div>

              <Link href={`/product/${productId}`} className="block w-full rounded-lg bg-[#191919] border border-white/[.1] py-2.5 text-center text-sm font-bold text-white transition hover:bg-[#222]">
                Back to Product
              </Link>
            </div>

            {/* RIGHT SIDE - REVIEWS LIST */}
            <div className="space-y-4">
              {loading ? (
                <div className="py-10 text-center text-zinc-500">Loading reviews...</div>
              ) : reviews.length === 0 ? (
                <div className="bg-[#111] border border-white/[.08] rounded-2xl p-10 text-center">
                  <p className="text-zinc-500 mb-4">No reviews yet for this product.</p>
                  <Link href={`/product/${productId}`} className="text-[#e8c36a] hover:underline">Be the first to review</Link>
                </div>
              ) : (
                reviews.map((review) => (
                  <div key={review.id} className="bg-[#111] border border-white/[.08] rounded-2xl p-6">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#e8c36a]/20 flex items-center justify-center text-[#e8c36a] font-bold">
                          {review.userName?.charAt(0).toUpperCase() || "U"}
                        </div>
                        <div>
                          <p className="font-bold text-white text-sm">{review.userName}</p>
                          <p className="text-xs text-zinc-500">Verified Purchase</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="flex text-[#e8c36a] text-sm">{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</div>
                        <p className="text-xs text-zinc-500 mt-1">{new Date(review.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <p className="text-sm text-zinc-400 leading-relaxed">{review.comment}</p>
                  </div>
                ))
              )}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default function CustomerReviewsPage() {
  return (
    <Suspense fallback={<div className="py-20 text-center text-zinc-500 min-h-screen bg-[#090909]">Loading reviews...</div>}>
      <ReviewsContent />
    </Suspense>
  );
}
