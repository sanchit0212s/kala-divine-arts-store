'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';

interface Order {
  id: string;
  orderNumber: string;
  status: string;
  email: string;
  fullName: string;
  totalINR: number;
  createdAt: string;
  items: { title: string; quantity: number }[];
}

const STATUS_COLORS: Record<string, string> = {
  CREATED: 'bg-gray-700 text-gray-200',
  PAID: 'bg-blue-900 text-blue-200',
  PACKED: 'bg-purple-900 text-purple-200',
  SHIPPED: 'bg-amber-900 text-amber-200',
  DELIVERED: 'bg-green-900 text-green-200',
  CANCELLED: 'bg-red-900 text-red-200',
  REFUNDED: 'bg-pink-900 text-pink-200',
};

const STATUS_OPTIONS = ['CREATED', 'PAID', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED', 'REFUNDED'];

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [updating, setUpdating] = useState<string | null>(null);

  const token = typeof window !== 'undefined' ? localStorage.getItem('kala_admin_token') : null;

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({ page: String(page), limit: '20' });
    if (search) params.set('search', search);
    if (statusFilter) params.set('status', statusFilter);

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/admin/orders?${params}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );

    if (res.status === 401) { router.push('/login'); return; }

    const data = await res.json();
    setOrders(data.items ?? []);
    setTotalPages(data.meta?.totalPages ?? 1);
    setLoading(false);
  }, [page, search, statusFilter, token, router]);

  useEffect(() => { fetchOrders(); }, [fetchOrders]);

  const updateStatus = async (id: string, status: string) => {
    setUpdating(id);
    await fetch(`${process.env.NEXT_PUBLIC_API_URL}/admin/orders/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ status }),
    });
    setUpdating(null);
    fetchOrders();
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">Orders</h1>
          <button
            onClick={() => { localStorage.removeItem('kala_admin_token'); router.push('/login'); }}
            className="text-sm text-gray-400 hover:text-white"
          >
            Sign Out
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Search order #, email, name…"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="flex-1 bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="bg-gray-900 border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Table */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading…</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No orders found</div>
        ) : (
          <div className="bg-gray-900 rounded-2xl overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800 text-gray-400 text-left">
                  <th className="px-4 py-3 font-medium">Order</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Items</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order.id} className="border-b border-gray-800 hover:bg-gray-800/50">
                    <td className="px-4 py-3 font-mono text-amber-400">{order.orderNumber}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium">{order.fullName}</div>
                      <div className="text-gray-400 text-xs">{order.email}</div>
                    </td>
                    <td className="px-4 py-3 text-gray-300 text-xs">
                      {order.items?.map((i) => `${i.title} ×${i.quantity}`).join(', ')}
                    </td>
                    <td className="px-4 py-3 font-semibold">₹{order.totalINR}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${STATUS_COLORS[order.status] ?? 'bg-gray-700 text-gray-300'}`}>
                        {order.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">
                      {new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </td>
                    <td className="px-4 py-3">
                      <select
                        disabled={updating === order.id}
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        className="bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs focus:outline-none"
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center gap-2 p-4">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="px-3 py-1 rounded bg-gray-800 hover:bg-gray-700 disabled:opacity-40 text-sm"
                >
                  ← Prev
                </button>
                <span className="px-3 py-1 text-sm text-gray-400">
                  {page} / {totalPages}
                </span>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="px-3 py-1 rounded bg-gray-800 hover:bg-gray-700 disabled:opacity-40 text-sm"
                >
                  Next →
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
