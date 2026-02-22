"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import StatCard from "@/components/ui/StatCard";
import { mockProducts, mockOrders, mockWarehouses } from "@/lib/mockData";
import Link from "next/link";

const farmerProducts = mockProducts.filter(p => p.farmerId === "u1");
const farmerOrders = mockOrders.filter(o => o.sellerId === "u4");

function getFreshnessStatus(expiryDate: string) {
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return { label: "Expired", color: "badge-danger" };
  if (diffDays <= 3) return { label: `${diffDays}d left`, color: "badge-danger" };
  if (diffDays <= 7) return { label: `${diffDays}d left`, color: "badge-warning" };
  return { label: "Fresh", color: "badge-fresh" };
}

export default function FarmerDashboard() {
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: "",
    quantity: "",
    pricePerKg: "",
    harvestDate: "",
    shelfLifeDays: "14",
    category: "vegetables",
  });

  const totalStock = farmerProducts.reduce((sum, p) => sum + p.remainingQuantity, 0);
  const totalRevenue = farmerOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const expiringProducts = farmerProducts.filter(p => {
    const days = Math.ceil((new Date(p.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days <= 3 && days > 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="farmer" userName="Jean Baptiste" />

      <div className="container-app py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Farmer Dashboard</h1>
            <p className="text-gray-500 text-sm">Welcome back, Jean Baptiste 👋 | Kinigi, Musanze</p>
          </div>
          <button
            onClick={() => setShowAddProduct(true)}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors flex items-center gap-2"
          >
            <span>+</span> Add Harvest
          </button>
        </div>

        {/* Alert Banner */}
        {expiringProducts.length > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 mb-6 flex items-start gap-3">
            <span className="text-2xl">⚠️</span>
            <div>
              <p className="font-semibold text-orange-800">Products Expiring Soon!</p>
              <p className="text-orange-700 text-sm">
                {expiringProducts.map(p => p.name).join(", ")} will expire within 3 days.
                Consider reducing prices or contacting buyers.
              </p>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Total Stock"
            value={totalStock.toLocaleString()}
            unit="kg"
            icon="🌾"
            color="green"
            trend="up"
            trendValue="vs last week"
          />
          <StatCard
            title="Active Products"
            value={farmerProducts.length}
            icon="📦"
            color="blue"
          />
          <StatCard
            title="Revenue (RWF)"
            value={(totalRevenue / 1000).toFixed(0) + "K"}
            icon="💰"
            color="orange"
            trend="up"
            trendValue="+12% this month"
          />
          <StatCard
            title="Expiring Soon"
            value={expiringProducts.length}
            icon="⏰"
            color={expiringProducts.length > 0 ? "red" : "green"}
            alert={expiringProducts.length > 0}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Products List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">My Products</h2>
                <Link href="/farmer/products" className="text-green-600 text-sm hover:underline">View all →</Link>
              </div>
              <div className="divide-y divide-gray-100">
                {farmerProducts.map(product => {
                  const freshness = getFreshnessStatus(product.expiryDate);
                  return (
                    <div key={product.id} className="p-4 flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                        {product.category === "tubers" ? "🥔" :
                         product.category === "vegetables" ? "🥬" :
                         product.category === "grains" ? "🌽" : "🌾"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <span className="font-semibold text-gray-900">{product.name}</span>
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${freshness.color}`}>
                            {freshness.label}
                          </span>
                        </div>
                        <div className="text-sm text-gray-500">
                          {product.remainingQuantity.toLocaleString()} kg remaining • {product.pricePerKg.toLocaleString()} RWF/kg
                        </div>
                        <div className="text-xs text-gray-400">Batch: {product.batchNumber}</div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="text-sm font-semibold text-gray-900">
                          {(product.remainingQuantity * product.pricePerKg).toLocaleString()} RWF
                        </div>
                        {product.warehouseName && (
                          <div className="text-xs text-blue-600 flex items-center gap-1 justify-end mt-1">
                            <span>🏭</span>
                            <span className="truncate max-w-24">{product.warehouseName}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Warehouse Temperature */}
            <div className="bg-white rounded-xl border border-gray-200 mt-4">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Storage Conditions</h2>
                <p className="text-xs text-gray-500">Real-time IoT data from your warehouses</p>
              </div>
              <div className="p-4 space-y-3">
                {mockWarehouses.slice(0, 2).map(wh => (
                  <div key={wh.id} className={`rounded-xl p-3 border ${
                    wh.status === "normal" ? "bg-green-50 border-green-200" :
                    wh.status === "warning" ? "bg-orange-50 border-orange-200" :
                    "bg-red-50 border-red-200"
                  }`}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-sm text-gray-800">{wh.name}</span>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                        wh.status === "normal" ? "bg-green-200 text-green-800" :
                        wh.status === "warning" ? "bg-orange-200 text-orange-800" :
                        "bg-red-200 text-red-800"
                      }`}>
                        {wh.status.toUpperCase()}
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center">
                        <div className="font-bold text-gray-800">🌡️ {wh.temperature}°C</div>
                        <div className="text-gray-500">Temperature</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-gray-800">💧 {wh.humidity}%</div>
                        <div className="text-gray-500">Humidity</div>
                      </div>
                      <div className="text-center">
                        <div className="font-bold text-gray-800">⚖️ {(wh.currentStock / 1000).toFixed(1)}t</div>
                        <div className="text-gray-500">Stock</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Recent Orders */}
            <div className="bg-white rounded-xl border border-gray-200">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Recent Orders</h2>
              </div>
              <div className="p-4 space-y-3">
                {farmerOrders.map(order => (
                  <div key={order.id} className="border border-gray-100 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-semibold text-gray-800">#{order.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        order.orderStatus === "delivered" ? "badge-fresh" :
                        order.orderStatus === "processing" ? "badge-info" :
                        "badge-warning"
                      }`}>
                        {order.orderStatus}
                      </span>
                    </div>
                    <div className="text-xs text-gray-500 mb-1">
                      {order.items.map(i => i.productName).join(", ")}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{order.buyerName}</span>
                      <span className="text-sm font-bold text-green-700">
                        {order.totalAmount.toLocaleString()} RWF
                      </span>
                    </div>
                    <div className="flex items-center gap-1 mt-1">
                      <span className="text-xs text-gray-400">
                        {order.paymentMethod === "mtn_momo" ? "📱 MTN MoMo" : "📱 Airtel Money"}
                      </span>
                      <span className={`text-xs ml-auto ${
                        order.paymentStatus === "paid" ? "text-green-600" : "text-orange-600"
                      }`}>
                        {order.paymentStatus === "paid" ? "✓ Paid" : "⏳ Pending"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h2 className="font-bold text-gray-900 mb-3">Quick Actions</h2>
              <div className="space-y-2">
                {[
                  { icon: "🌾", label: "Add New Harvest", action: () => setShowAddProduct(true) },
                  { icon: "📊", label: "View Analytics", href: "/farmer/analytics" },
                  { icon: "🏭", label: "Request Warehouse", href: "/farmer/warehouse" },
                  { icon: "📦", label: "Track Deliveries", href: "/farmer/orders" },
                ].map((item) => (
                  item.href ? (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 transition-colors border border-gray-100"
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-sm font-medium text-gray-700">{item.label}</span>
                      <span className="ml-auto text-gray-400">→</span>
                    </Link>
                  ) : (
                    <button
                      key={item.label}
                      onClick={item.action}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-green-50 transition-colors border border-gray-100"
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-sm font-medium text-gray-700">{item.label}</span>
                      <span className="ml-auto text-gray-400">→</span>
                    </button>
                  )
                ))}
              </div>
            </div>

            {/* Farm Profile */}
            <div className="bg-gradient-to-br from-green-600 to-green-700 text-white rounded-xl p-4">
              <h3 className="font-bold mb-3">My Farm Profile</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <span>📍</span>
                  <span>Kinigi, Musanze District</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>🌾</span>
                  <span>Potatoes, Tomatoes, Cabbage</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📱</span>
                  <span>+250 788 123 456</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>⭐</span>
                  <span>4.8/5 Rating (24 reviews)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Add Harvested Product</h2>
                <button
                  onClick={() => setShowAddProduct(false)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowAddProduct(false); }}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Crop Name *</label>
                  <input
                    required
                    type="text"
                    value={newProduct.name}
                    onChange={e => setNewProduct(p => ({ ...p, name: e.target.value }))}
                    placeholder="e.g. Irish Potatoes"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select
                    value={newProduct.category}
                    onChange={e => setNewProduct(p => ({ ...p, category: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  >
                    <option value="vegetables">Vegetables</option>
                    <option value="grains">Grains</option>
                    <option value="legumes">Legumes</option>
                    <option value="tubers">Tubers</option>
                    <option value="fruits">Fruits</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Quantity (kg) *</label>
                    <input
                      required
                      type="number"
                      value={newProduct.quantity}
                      onChange={e => setNewProduct(p => ({ ...p, quantity: e.target.value }))}
                      placeholder="e.g. 500"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Price/kg (RWF) *</label>
                    <input
                      required
                      type="number"
                      value={newProduct.pricePerKg}
                      onChange={e => setNewProduct(p => ({ ...p, pricePerKg: e.target.value }))}
                      placeholder="e.g. 350"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Harvest Date *</label>
                    <input
                      required
                      type="date"
                      value={newProduct.harvestDate}
                      onChange={e => setNewProduct(p => ({ ...p, harvestDate: e.target.value }))}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Shelf Life (days)</label>
                    <input
                      type="number"
                      value={newProduct.shelfLifeDays}
                      onChange={e => setNewProduct(p => ({ ...p, shelfLifeDays: e.target.value }))}
                      placeholder="14"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddProduct(false)}
                    className="flex-1 border border-gray-200 text-gray-600 font-medium py-3 rounded-xl hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors"
                  >
                    Add Product ✓
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
