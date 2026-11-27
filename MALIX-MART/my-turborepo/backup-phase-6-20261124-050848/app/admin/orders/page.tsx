"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = () => {
    fetch('/api/orders') 
      .then(res => res.json())
      .then(data => {
        setOrders(data);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId: string, newStatus: string) => {
    const res = await fetch(`/api/orders/${orderId}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: newStatus }),
    });
    if (res.ok) fetchOrders();
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#f5c518]">Manage Orders</h1>
            <p className="text-[#a1a1aa] mt-1">View and update customer orders</p>
          </div>
          <Link href="/admin" className="text-sm text-[#a1a1aa] hover:text-white transition">← Back to Dashboard</Link>
        </div>

        {loading ? (
          <p className="text-center text-[#a1a1aa]">Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="text-center py-16 bg-[#121212] rounded-2xl border border-[#1f1f1f]">
            <p className="text-[#a1a1aa]">No orders found yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-[#121212] p-6 rounded-2xl border border-[#1f1f1f]">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#1f1f1f] pb-4 mb-4">
                  <div>
                    <p className="text-[#f5c518] font-mono text-sm">#{order.id.slice(0, 8)}</p>
                    <p className="text-white font-bold text-lg">{order.customerName}</p>
                    <p className="text-[#a1a1aa] text-sm">📞 {order.customerPhone}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-[#a1a1aa] text-sm">Total Amount</p>
                    <p className="text-[#f5c518] font-bold text-xl">Rs. {order.totalAmount}</p>
                  </div>
                  <div>
                    <select 
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className={`font-bold text-sm px-4 py-2 rounded-lg focus:outline-none cursor-pointer ${
                        order.status === 'DELIVERED' ? 'bg-green-500/20 text-green-400 border border-green-500/50' : 
                        order.status === 'SHIPPED' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/50' : 
                        'bg-yellow-500/20 text-yellow-400 border border-yellow-500/50'
                      }`}
                    >
                      <option value="PENDING" className="bg-[#121212] text-white">PENDING</option>
                      <option value="SHIPPED" className="bg-[#121212] text-white">SHIPPED</option>
                      <option value="DELIVERED" className="bg-[#121212] text-white">DELIVERED</option>
                    </select>
                  </div>
                </div>
                <div className="text-sm text-[#a1a1aa]">
                  <p className="mb-2"><strong className="text-white">Address:</strong> {order.address}, {order.city}</p>
                  <div className="bg-[#0a0a0a] p-3 rounded-lg">
                    <strong className="text-white block mb-2">Items:</strong>
                    {order.items.map((item: any) => (
                      <div key={item.id} className="flex justify-between py-1 border-b border-[#1f1f1f] last:border-0">
                        <span>{item.name} (x{item.quantity})</span>
                        <span>Rs. {item.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}