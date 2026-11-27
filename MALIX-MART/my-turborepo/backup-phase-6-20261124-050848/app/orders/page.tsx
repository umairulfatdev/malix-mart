"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userStr = localStorage.getItem('malix_user');
    const user = userStr ? JSON.parse(userStr) : null;
    
    if (user) {
      fetch(`/api/orders?userId=${user.id}`)
        .then(res => res.json())
        .then(data => {
          setOrders(data);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  if (loading) return <div className="text-center py-20 text-white">Loading orders...</div>;

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <h1 className="text-3xl font-bold mb-8 text-white">My Orders</h1>

      {orders.length === 0 ? (
        <div className="text-center py-10 bg-[#121212] rounded-xl border border-[#1f1f1f]">
          <p className="text-[#a1a1aa] mb-4">You have no orders yet.</p>
          <Link href="/" className="text-[#f5c518] underline">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-[#121212] p-6 rounded-xl border border-[#1f1f1f]">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4 border-b border-[#1f1f1f] pb-4">
                <div>
                  <p className="text-[#a1a1aa] text-sm">Order ID</p>
                  <p className="text-white font-mono text-sm">{order.id.slice(0, 8)}...</p>
                </div>
                <div>
                  <p className="text-[#a1a1aa] text-sm">Date</p>
                  <p className="text-white text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                </div>
                <div>
                  <p className="text-[#a1a1aa] text-sm">Total</p>
                  <p className="text-[#f5c518] font-bold">Rs. {order.totalAmount}</p>
                </div>
                <div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                    order.status === 'DELIVERED' ? 'bg-green-500/20 text-green-400' : 
                    order.status === 'SHIPPED' ? 'bg-blue-500/20 text-blue-400' : 
                    'bg-yellow-500/20 text-yellow-400'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {order.items.map((item: any) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-3">
                      <span className="w-2 h-2 rounded-full bg-[#f5c518]"></span>
                      <span className="text-[#a1a1aa]">{item.name} (x{item.quantity})</span>
                    </div>
                    <span className="text-white">Rs. {item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}