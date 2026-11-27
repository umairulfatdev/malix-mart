"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "../../../context/CartContext";
import { useParams, useRouter } from "next/navigation";

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  
  const [reviews, setReviews] = useState<any[]>([]);
  const [newReview, setNewReview] = useState({ rating: 5, comment: "" });
  const [reviewMessage, setReviewMessage] = useState("");
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('malix_user');
    if (storedUser) setUser(JSON.parse(storedUser));

    if (params.id) {
      // --- RECENTLY VIEWED LOGIC ---
      const viewed = JSON.parse(localStorage.getItem("malix_recently_viewed") || "[]");
      const updatedViewed = [params.id, ...viewed.filter((id: string) => id !== params.id)].slice(0, 10);
      localStorage.setItem("malix_recently_viewed", JSON.stringify(updatedViewed));
      // -----------------------------

      fetch(`/api/products/${params.id}`)
        .then((res) => res.json())
        .then((data) => {
          setProduct(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));

      fetch(`/api/reviews?productId=${params.id}`)
        .then((res) => res.json())
        .then((data) => setReviews(data))
        .catch((err) => console.log(err));
    }
  }, [params.id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        imageUrl: product.imageUrl,
        quantity: quantity,
      });
      alert("Added to cart!");
    }
  };

  const handleAddToWishlist = async () => {
    if (!user) {
      alert("Please login to add to wishlist");
      return;
    }
    try {
      await fetch('/api/wishlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id, productId: product.id }),
      });
      alert("Added to Wishlist!");
    } catch (err) {
      alert("Failed to add to wishlist");
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      alert("Please login to write a review");
      return;
    }
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          userId: user.id,
          userName: user.name,
          rating: newReview.rating,
          comment: newReview.comment,
        }),
      });
      if (res.ok) {
        setReviewMessage("Review added successfully!");
        setNewReview({ rating: 5, comment: "" });
        const updated = await fetch(`/api/reviews?productId=${params.id}`);
        setReviews(await updated.json());
      }
    } catch (err) {
      setReviewMessage("Failed to add review");
    }
  };

  if (loading) return <div className="text-center py-20 text-white bg-[#0a0a0a] min-h-screen">Loading...</div>;
  if (!product) return <div className="text-center py-20 text-white bg-[#0a0a0a] min-h-screen">Product not found</div>;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white py-6">
      <div className="container mx-auto px-4 max-w-7xl">
        
        <div className="text-sm text-[#a1a1aa] mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#f5c518]">🏠 Home</Link> 
          <span>›</span>
          <Link href={`/category/${product.category}`} className="hover:text-[#f5c518]">{product.category}</Link> 
          <span>›</span>
          <span className="text-[#f5c518]">{product.name}</span>
        </div>

        <div className="bg-[#121212] border border-[#1f1f1f] rounded-2xl p-6 md:p-8 mb-8 flex flex-col lg:flex-row gap-8 relative overflow-hidden shadow-[0_0_20px_rgba(245,197,24,0.05)]">
          
          <div className="w-full lg:w-5/12 flex flex-col gap-4">
            <div className="w-full h-[350px] md:h-[450px] bg-[#1f1f1f] rounded-xl flex items-center justify-center relative overflow-hidden group border border-[#2a2a2a]">
              <img 
                src={product.imageUrl || "/placeholder.png"} 
                alt={product.name} 
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition duration-500" 
              />
              <span className="absolute top-4 left-4 bg-[#f5c518] text-black text-sm font-bold px-3 py-1 rounded">
                -25%
              </span>
              <button onClick={handleAddToWishlist} className="absolute top-4 right-4 text-white hover:text-[#f5c518] text-2xl transition z-10">
                ♡
              </button>
            </div>
            <div className="flex gap-4">
               <div className="w-20 h-20 bg-[#1f1f1f] rounded-lg border border-[#f5c518] overflow-hidden p-1">
                  <img src={product.imageUrl || "/placeholder.png"} className="w-full h-full object-cover" />
               </div>
            </div>
          </div>

          <div className="w-full lg:w-7/12 flex flex-col">
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3">{product.name}</h1>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="flex text-[#f5c518] text-lg">★★★★★</div>
              <span className="text-[#a1a1aa] text-sm">4.8 ({reviews.length} Reviews)</span>
            </div>

            <div className="flex items-end gap-3 mb-6">
              <span className="text-4xl font-extrabold text-[#f5c518]">Rs. {product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-[#a1a1aa] line-through mb-1">Rs. {product.originalPrice}</span>
              )}
              <span className="bg-[#f5c518] text-black px-2 py-1 rounded text-sm font-bold mb-1">-25%</span>
            </div>

            <p className="text-[#a1a1aa] mb-8 leading-relaxed">
              {product.description || "Experience next-level sound with Active Noise Cancellation, longer battery life and premium build."}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-lg p-3 text-center">
                <span className="block text-2xl mb-1 text-[#f5c518]">🎧</span>
                <span className="text-xs text-white">Active Noise<br/>Cancellation</span>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-lg p-3 text-center">
                <span className="block text-2xl mb-1 text-[#f5c518]">🔋</span>
                <span className="text-xs text-white">Up to 30 Hours<br/>Battery</span>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-lg p-3 text-center">
                <span className="block text-2xl mb-1 text-[#f5c518]">⚡</span>
                <span className="text-xs text-white">Wireless<br/>Charging</span>
              </div>
              <div className="bg-[#0a0a0a] border border-[#1f1f1f] rounded-lg p-3 text-center">
                <span className="block text-2xl mb-1 text-[#f5c518]">🔊</span>
                <span className="text-xs text-white">Crystal Clear<br/>Sound</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center gap-4 mt-auto">
              <div className="flex items-center border border-[#1f1f1f] rounded-lg overflow-hidden bg-[#0a0a0a]">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 text-white hover:bg-[#1f1f1f]">-</button>
                <span className="px-6 py-3 text-white font-medium">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 text-white hover:bg-[#1f1f1f]">+</button>
              </div>

              <button onClick={handleAddToCart} className="flex-1 bg-[#f5c518] text-black font-bold py-3.5 rounded-xl hover:bg-[#d4a911] transition flex items-center justify-center gap-2">
                🛒 Add to Cart
              </button>
              <button className="flex-1 border border-[#f5c518] text-[#f5c518] font-bold py-3.5 rounded-xl hover:bg-[#f5c518] hover:text-black transition flex items-center justify-center gap-2">
                ⚡ Buy Now
              </button>
            </div>
            
            <div className="flex gap-6 mt-6 text-sm text-[#a1a1aa]">
              <button onClick={handleAddToWishlist} className="hover:text-[#f5c518] flex items-center gap-1 transition">♡ Add to Wishlist</button>
              <button className="hover:text-[#f5c518] flex items-center gap-1 transition">↗ Share Product</button>
              <Link href="/compare" className="hover:text-[#f5c518] flex items-center gap-1 transition">⚖️ Compare Product</Link>
            </div>

          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="flex gap-4 border-b border-[#1f1f1f] mb-6">
              <button className="px-4 py-2 border-b-2 border-[#f5c518] text-[#f5c518] font-bold">Description</button>
              <button className="px-4 py-2 text-[#a1a1aa] hover:text-white">Specifications</button>
              <button className="px-4 py-2 text-[#a1a1aa] hover:text-white">Reviews ({reviews.length})</button>
            </div>
            
            <div className="bg-[#121212] border border-[#1f1f1f] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">Product Description</h3>
              <p className="text-[#a1a1aa] leading-relaxed mb-4">
                {product.description || "The AirPods Pro (2nd Gen) offer an immersive listening experience with Active Noise Cancellation, spatial audio and a sleek, upgraded design. Perfect for work, travel and everyday use."}
              </p>
              <ul className="space-y-2 text-[#a1a1aa]">
                <li className="flex items-center gap-2"><span className="text-[#f5c518]">✓</span> Active Noise Cancellation for distraction-free audio</li>
                <li className="flex items-center gap-2"><span className="text-[#f5c518]">✓</span> Up to 30 hours of battery life with charging case</li>
              </ul>
            </div>
          </div>

          <div className="w-full lg:w-1/3">
            <div className="bg-[#121212] border border-[#1f1f1f] rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4">Customer Reviews</h3>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="text-4xl font-bold text-[#f5c518]">4.8</span>
                <div>
                  <div className="flex text-[#f5c518]">★★★★★</div>
                  <p className="text-xs text-[#a1a1aa]">Based on {reviews.length || 1} reviews</p>
                </div>
              </div>

              <div className="space-y-2 mb-6">
                {[5,4,3,2,1].map((star) => (
                  <div key={star} className="flex items-center gap-2 text-xs">
                    <span className="w-8 text-[#a1a1aa]">{star} Star</span>
                    <div className="flex-1 bg-[#1f1f1f] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#f5c518] h-full" style={{ width: star === 5 ? '89%' : star === 4 ? '7%' : '2%' }}></div>
                    </div>
                    <span className="w-8 text-right text-[#a1a1aa]">{star === 5 ? '89%' : '7%'}</span>
                  </div>
                ))}
              </div>

              {/* Yahan Link Add Kar Diya Hai */}
              <Link href={`/reviews?productId=${product.id}`} className="block w-full text-center bg-[#0a0a0a] border border-[#1f1f1f] text-[#f5c518] font-bold py-2 rounded-lg hover:bg-[#1f1f1f] mb-6 transition">
                View All Reviews →
              </Link>

              <button className="w-full bg-[#f5c518] text-black font-bold py-2 rounded-lg hover:bg-[#d4a911] mb-6">
                Write a Review
              </button>

              <form onSubmit={handleReviewSubmit} className="mb-6 space-y-3">
                {reviewMessage && <p className="text-green-500 text-xs">{reviewMessage}</p>}
                <select 
                  value={newReview.rating} 
                  onChange={(e) => setNewReview({...newReview, rating: Number(e.target.value)})} 
                  className="w-full bg-[#0a0a0a] text-[#f5c518] p-2 rounded border border-[#1f1f1f] text-sm focus:outline-none"
                >
                  <option value={5}>5 Stars</option>
                  <option value={4}>4 Stars</option>
                  <option value={3}>3 Stars</option>
                  <option value={2}>2 Stars</option>
                  <option value={1}>1 Star</option>
                </select>
                <textarea 
                  value={newReview.comment} 
                  onChange={(e) => setNewReview({...newReview, comment: e.target.value})} 
                  placeholder="Write your review..." 
                  rows={2} 
                  className="w-full bg-[#0a0a0a] text-white p-2 rounded border border-[#1f1f1f] text-sm focus:outline-none"
                  required
                />
                <button type="submit" className="bg-[#1f1f1f] text-white w-full py-2 rounded text-sm hover:bg-[#2a2a2a]">Submit Review</button>
              </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}