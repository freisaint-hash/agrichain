"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import StatCard from "@/components/ui/StatCard";
import { mockProducts, mockOrders } from "@/lib/mockData";
import Link from "next/link";

const sellerStock = mockProducts.slice(0, 4).map(p => ({
  ...p,
  retailPrice: Math.round(p.pricePerKg * 1.3),
  shopQuantity: Math.round(p.remainingQuantity * 0.2),
}));

export default function SellerDashboard() {
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<typeof sellerStock[0] | null>(null);

  const totalRevenue = mockOrders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = mockOrders.filter(o => o.orderStatus === "processing").length;
  const lowStockItems = sellerStock.filter(p => p.shopQuantity < 100);

  const expiringItems = sellerStock.filter(p => {
    const days = Math.ceil((new Date(p.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
    return days <= 5 && days > 0;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="seller" userName="Claudine" />

      <div className="container-app py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Seller Dashboard</h1>
            <p className="text-gray-500 text-sm">Claudine Mukamana 👋 | Kimironko Market, Kigali</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/marketplace"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-2 text-sm"
            >
              <span>🏪</span> Order from Warehouse
            </Link>
          </div>
        </div>

        {/* Alerts */}
        {(lowStockItems.length > 0 || expiringItems.length > 0) && (
          <div className="space-y-2 mb-6">
            {lowStockItems.length > 0 && (
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-3 flex items-center gap-3">
                <span className="text-xl">📦</span>
                <div>
                  <span className="font-semibold text-yellow-800">Low Stock Alert: </span>
                  <span className="text-yellow-700 text-sm">
                    {lowStockItems.map(p => p.name).join(", ")} — running low. Order more from warehouse.
                  </span>
                </div>
              </div>
            )}
            {expiringItems.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 flex items-center gap-3">
                <span className="text-xl">⏰</span>
                <div>
                  <span className="font-semibold text-red-800">Expiring Soon: </span>
                  <span className="text-red-700 text-sm">
                    {expiringItems.map(p => p.name).join(", ")} — consider discounting to sell faster.
                  </span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard title="Total Revenue" value={(totalRevenue / 1000).toFixed(0) + "K"} unit="RWF" icon="💰" color="orange" trend="up" trendValue="+8% this week" />
          <StatCard title="Active Stock" value={sellerStock.length} unit="products" icon="🛒" color="green" />
          <StatCard title="Pending Orders" value={pendingOrders} icon="📦" color="blue" />
          <StatCard title="Low Stock Items" value={lowStockItems.length} icon="⚠️" color={lowStockItems.length > 0 ? "red" : "green"} alert={lowStockItems.length > 0} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Stock Management */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">My Shop Stock</h2>
                <Link href="/seller/stock" className="text-orange-600 text-sm hover:underline">Manage →</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Product</th>
                      <th className="text-right px-4 py-3 text-gray-600 font-medium">Stock (kg)</th>
                      <th className="text-right px-4 py-3 text-gray-600 font-medium">Buy Price</th>
                      <th className="text-right px-4 py-3 text-gray-600 font-medium">Retail Price</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Expiry</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Origin</th>
                      <th className="px-4 py-3"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {sellerStock.map(product => {
                      const days = Math.ceil((new Date(product.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                      const isLow = product.shopQuantity < 100;
                      return (
                        <tr key={product.id} className={`hover:bg-gray-50 ${isLow ? "bg-yellow-50/50" : ""}`}>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <span className="text-xl">
                                {product.category === "tubers" ? "🥔" :
                                 product.category === "vegetables" ? "🥬" :
                                 product.category === "grains" ? "🌽" : "🫘"}
                              </span>
                              <div>
                                <div className="font-medium text-gray-900">{product.name}</div>
                                <div className="text-xs text-gray-500">{product.batchNumber}</div>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-right">
                            <span className={`font-semibold ${isLow ? "text-red-600" : "text-gray-800"}`}>
                              {product.shopQuantity.toLocaleString()}
                            </span>
                            {isLow && <span className="ml-1 text-xs text-red-500">⚠️ Low</span>}
                          </td>
                          <td className="px-4 py-3 text-right text-gray-600">
                            {product.pricePerKg.toLocaleString()} RWF
                          </td>
                          <td className="px-4 py-3 text-right">
                            <span className="font-semibold text-orange-600">{product.retailPrice.toLocaleString()} RWF</span>
                          </td>
                          <td className="px-4 py-3">
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                              days <= 0 ? "badge-danger" :
                              days <= 3 ? "badge-danger" :
                              days <= 7 ? "badge-warning" :
                              "badge-fresh"
                            }`}>
                              {days <= 0 ? "Expired" : `${days}d`}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="text-xs text-gray-500">
                              <div>📍 {product.farmLocation}</div>
                              <div>👨‍🌾 {product.farmerName.split(" ")[0]}</div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <button
                              onClick={() => { setSelectedProduct(product); setShowOrderModal(true); }}
                              className="text-xs bg-orange-100 hover:bg-orange-200 text-orange-700 px-2 py-1 rounded-lg transition-colors"
                            >
                              Reorder
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl border border-gray-200 mt-4">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Customer Orders</h2>
                <Link href="/seller/orders" className="text-orange-600 text-sm hover:underline">View all →</Link>
              </div>
              <div className="divide-y divide-gray-100">
                {mockOrders.map(order => (
                  <div key={order.id} className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-lg flex-shrink-0">
                      📦
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-semibold text-gray-900 text-sm">Order #{order.id}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          order.orderStatus === "delivered" ? "badge-fresh" :
                          order.orderStatus === "processing" ? "badge-info" :
                          "badge-warning"
                        }`}>
                          {order.orderStatus}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">
                        {order.buyerName} • {order.items.map(i => i.productName).join(", ")}
                      </div>
                      <div className="text-xs text-gray-400 flex items-center gap-2 mt-0.5">
                        <span>{order.paymentMethod === "mtn_momo" ? "📱 MTN MoMo" : "📱 Airtel Money"}</span>
                        <span className={order.paymentStatus === "paid" ? "text-green-600" : "text-orange-600"}>
                          {order.paymentStatus === "paid" ? "✓ Paid" : "⏳ Pending"}
                        </span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className="font-bold text-gray-900">{order.totalAmount.toLocaleString()} RWF</div>
                      <div className="text-xs text-gray-500">{order.createdAt}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Revenue Chart */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="font-bold text-gray-900 mb-3">Weekly Revenue</h3>
              <div className="flex items-end gap-1 h-24">
                {[45000, 62000, 38000, 71000, 55000, 83000, 57000].map((rev, i) => {
                  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
                  const height = (rev / 83000) * 100;
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-orange-400 rounded-t hover:bg-orange-500 transition-colors"
                        style={{ height: `${height}%` }}
                        title={`${rev.toLocaleString()} RWF`}
                      ></div>
                      <span className="text-xs text-gray-500">{days[i]}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 text-center text-xs text-gray-500">
                Total this week: 411,000 RWF
              </div>
            </div>

            {/* Product Traceability */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="font-bold text-gray-900 mb-3">Product Traceability</h3>
              <p className="text-xs text-gray-500 mb-3">Show customers where their food comes from</p>
              <div className="space-y-2">
                {sellerStock.slice(0, 3).map(p => (
                  <div key={p.id} className="bg-green-50 border border-green-100 rounded-xl p-3">
                    <div className="font-medium text-sm text-gray-800 mb-1">{p.name}</div>
                    <div className="text-xs text-gray-600 space-y-0.5">
                      <div>🌾 Harvested: {new Date(p.harvestDate).toLocaleDateString("en-RW", { day: "numeric", month: "short" })}</div>
                      <div>📍 Farm: {p.farmLocation}</div>
                      <div>👨‍🌾 Farmer: {p.farmerName}</div>
                      <div>🏭 Stored: {p.warehouseName}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="font-bold text-gray-900 mb-3">Quick Actions</h3>
              <div className="space-y-2">
                {[
                  { icon: "🏪", label: "Browse Warehouse Stock", href: "/marketplace" },
                  { icon: "📊", label: "Sales Report", href: "/seller/reports" },
                  { icon: "💰", label: "Update Prices", href: "/seller/stock" },
                  { icon: "📦", label: "Manage Orders", href: "/seller/orders" },
                ].map(item => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-orange-50 transition-colors border border-gray-100"
                  >
                    <span className="text-xl">{item.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{item.label}</span>
                    <span className="ml-auto text-gray-400">→</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Reorder Modal */}
      {showOrderModal && selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Order from Warehouse</h2>
                <button onClick={() => setShowOrderModal(false)} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
              </div>
              <div className="bg-orange-50 border border-orange-200 rounded-xl p-3 mb-4">
                <div className="font-semibold text-orange-800">{selectedProduct.name}</div>
                <div className="text-sm text-orange-700">Available: {selectedProduct.remainingQuantity.toLocaleString()} kg at {selectedProduct.pricePerKg.toLocaleString()} RWF/kg</div>
              </div>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowOrderModal(false); }}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity to Order (kg)</label>
                  <input type="number" placeholder="e.g. 200" min="1" max={selectedProduct.remainingQuantity} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                  <div className="flex gap-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="payment" value="mtn" defaultChecked className="accent-yellow-500" />
                      <span className="text-sm">📱 MTN MoMo</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="payment" value="airtel" className="accent-red-500" />
                      <span className="text-sm">📱 Airtel Money</span>
                    </label>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowOrderModal(false)} className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl hover:bg-gray-50">Cancel</button>
                  <button type="submit" className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-semibold py-3 rounded-xl transition-colors">Place Order</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
