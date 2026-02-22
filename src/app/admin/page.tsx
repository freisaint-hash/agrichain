"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import StatCard from "@/components/ui/StatCard";
import { mockUsers, mockProducts, mockOrders, mockWasteLogs, mockIoTReadings, mockDashboardSummary, mockWarehouses } from "@/lib/mockData";
import Link from "next/link";

type AdminTab = "overview" | "users" | "products" | "waste" | "iot";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [userFilter, setUserFilter] = useState<string>("all");

  const pendingUsers = mockUsers.filter(u => u.status === "pending");
  const activeAlerts = mockIoTReadings.filter(r => r.alertTriggered);
  const totalWaste = mockWasteLogs.reduce((sum, w) => sum + w.quantity, 0);

  const filteredUsers = userFilter === "all" ? mockUsers : mockUsers.filter(u => u.role === userFilter);

  const roleColors: Record<string, string> = {
    farmer: "bg-green-100 text-green-700",
    warehouse: "bg-blue-100 text-blue-700",
    seller: "bg-orange-100 text-orange-700",
    buyer: "bg-purple-100 text-purple-700",
    admin: "bg-gray-100 text-gray-700",
  };

  const statusColors: Record<string, string> = {
    active: "badge-fresh",
    pending: "badge-warning",
    suspended: "badge-danger",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="admin" userName="Admin" />

      <div className="container-app py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Control Panel</h1>
            <p className="text-gray-500 text-sm">AgriChain Rwanda — System Overview</p>
          </div>
          <div className="flex items-center gap-2">
            {activeAlerts.length > 0 && (
              <div className="bg-red-100 border border-red-300 text-red-700 text-sm px-3 py-1.5 rounded-xl flex items-center gap-1">
                <span>🚨</span>
                <span>{activeAlerts.length} IoT Alert(s)</span>
              </div>
            )}
            {pendingUsers.length > 0 && (
              <div className="bg-yellow-100 border border-yellow-300 text-yellow-700 text-sm px-3 py-1.5 rounded-xl flex items-center gap-1">
                <span>⏳</span>
                <span>{pendingUsers.length} Pending Approval</span>
              </div>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-white border border-gray-200 rounded-xl p-1 mb-6 overflow-x-auto">
          {([
            { id: "overview", label: "📊 Overview" },
            { id: "users", label: "👥 Users" },
            { id: "products", label: "🌾 Products" },
            { id: "waste", label: "🗑️ Waste Logs" },
            { id: "iot", label: "📡 IoT Alerts" },
          ] as { id: AdminTab; label: string }[]).map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tab.id ? "bg-gray-800 text-white" : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Total Stock" value={(mockDashboardSummary.totalStock / 1000).toFixed(1) + "t"} icon="🌾" color="green" trend="up" trendValue="+5% this week" />
              <StatCard title="Active Farmers" value={mockDashboardSummary.activeFarmers} icon="👨‍🌾" color="blue" />
              <StatCard title="Total Revenue" value={(mockDashboardSummary.revenue / 1000000).toFixed(1) + "M"} unit="RWF" icon="💰" color="orange" trend="up" trendValue="+12% this month" />
              <StatCard title="IoT Alerts" value={mockDashboardSummary.temperatureAlerts} icon="🚨" color={mockDashboardSummary.temperatureAlerts > 0 ? "red" : "green"} alert={mockDashboardSummary.temperatureAlerts > 0} />
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard title="Total Waste" value={mockDashboardSummary.totalWaste.toLocaleString()} unit="kg" icon="🗑️" color="red" />
              <StatCard title="Active Orders" value={mockDashboardSummary.activeOrders} icon="📦" color="purple" />
              <StatCard title="Expiring (3d)" value={mockDashboardSummary.expiringIn3Days.toLocaleString()} unit="kg" icon="⏰" color="orange" alert={mockDashboardSummary.expiringIn3Days > 0} />
              <StatCard title="Warehouses" value={mockWarehouses.length} icon="🏭" color="blue" />
            </div>

            {/* Warehouse Status */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Warehouse Status Overview</h2>
              </div>
              <div className="divide-y divide-gray-100">
                {mockWarehouses.map(wh => (
                  <div key={wh.id} className="p-4 flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-xl flex-shrink-0">🏭</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-gray-900 text-sm">{wh.name}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                          wh.status === "normal" ? "badge-fresh" :
                          wh.status === "warning" ? "badge-warning" :
                          "badge-danger"
                        }`}>
                          {wh.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="text-xs text-gray-500">{wh.location}</div>
                      <div className="flex items-center gap-3 mt-1 text-xs text-gray-600">
                        <span>🌡️ {wh.temperature}°C</span>
                        <span>💧 {wh.humidity}%</span>
                        <span>⚖️ {(wh.currentStock / 1000).toFixed(1)}t / {(wh.capacity / 1000).toFixed(0)}t</span>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full ${
                            wh.currentStock / wh.capacity > 0.9 ? "bg-red-500" :
                            wh.currentStock / wh.capacity > 0.75 ? "bg-orange-500" :
                            "bg-blue-500"
                          }`}
                          style={{ width: `${(wh.currentStock / wh.capacity) * 100}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500 text-right mt-0.5">
                        {((wh.currentStock / wh.capacity) * 100).toFixed(0)}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Revenue Chart */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 mb-4">Monthly Revenue (RWF)</h2>
              <div className="flex items-end gap-2 h-32">
                {[
                  { month: "Sep", value: 2800000 },
                  { month: "Oct", value: 3200000 },
                  { month: "Nov", value: 2900000 },
                  { month: "Dec", value: 4100000 },
                  { month: "Jan", value: 3800000 },
                  { month: "Feb", value: 4850000 },
                ].map((d) => {
                  const height = (d.value / 4850000) * 100;
                  return (
                    <div key={d.month} className="flex-1 flex flex-col items-center gap-1">
                      <div className="text-xs text-gray-500 font-medium">{(d.value / 1000000).toFixed(1)}M</div>
                      <div
                        className="w-full bg-green-500 hover:bg-green-600 rounded-t transition-colors cursor-pointer"
                        style={{ height: `${height}%` }}
                        title={`${d.value.toLocaleString()} RWF`}
                      ></div>
                      <span className="text-xs text-gray-500">{d.month}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Food Waste by Reason */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="font-bold text-gray-900 mb-4">Food Waste Analysis</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { reason: "Expired", qty: 120, color: "bg-red-500", pct: 30 },
                  { reason: "Temperature", qty: 80, color: "bg-orange-500", pct: 20 },
                  { reason: "Humidity", qty: 200, color: "bg-yellow-500", pct: 50 },
                ].map(item => (
                  <div key={item.reason} className="text-center">
                    <div className="text-2xl font-bold text-gray-800 mb-1">{item.qty} kg</div>
                    <div className="text-sm text-gray-600 mb-2">{item.reason}</div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div className={`${item.color} h-2 rounded-full`} style={{ width: `${item.pct}%` }}></div>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{item.pct}% of total waste</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Users Tab */}
        {activeTab === "users" && (
          <div className="space-y-4">
            {/* Filter */}
            <div className="flex gap-2 flex-wrap">
              {["all", "farmer", "warehouse", "seller", "buyer"].map(role => (
                <button
                  key={role}
                  onClick={() => setUserFilter(role)}
                  className={`px-3 py-1.5 rounded-xl text-sm font-medium transition-colors ${
                    userFilter === role ? "bg-gray-800 text-white" : "bg-white border border-gray-200 text-gray-600 hover:border-gray-400"
                  }`}
                >
                  {role === "all" ? "All Users" : role.charAt(0).toUpperCase() + role.slice(1) + "s"}
                </button>
              ))}
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">User</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Role</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">District</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Status</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Joined</th>
                      <th className="px-4 py-3 text-gray-600 font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredUsers.map(user => (
                      <tr key={user.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-900">{user.name}</div>
                          <div className="text-xs text-gray-500">{user.phone}</div>
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium capitalize ${roleColors[user.role]}`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{user.district}</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[user.status]}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-500 text-xs">{user.createdAt}</td>
                        <td className="px-4 py-3">
                          <div className="flex gap-1">
                            {user.status === "pending" && (
                              <button className="text-xs bg-green-100 hover:bg-green-200 text-green-700 px-2 py-1 rounded-lg transition-colors">
                                Approve
                              </button>
                            )}
                            {user.status === "active" && (
                              <button className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-2 py-1 rounded-lg transition-colors">
                                Suspend
                              </button>
                            )}
                            {user.status === "suspended" && (
                              <button className="text-xs bg-blue-100 hover:bg-blue-200 text-blue-700 px-2 py-1 rounded-lg transition-colors">
                                Reactivate
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {activeTab === "products" && (
          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="p-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-bold text-gray-900">All Products ({mockProducts.length})</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">Product</th>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">Farmer</th>
                    <th className="text-right px-4 py-3 text-gray-600 font-medium">Qty (kg)</th>
                    <th className="text-right px-4 py-3 text-gray-600 font-medium">Price/kg</th>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">Warehouse</th>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">Expiry</th>
                    <th className="text-left px-4 py-3 text-gray-600 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {mockProducts.map(product => {
                    const days = Math.ceil((new Date(product.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                    return (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3">
                          <div className="font-medium text-gray-900">{product.name}</div>
                          <div className="text-xs text-gray-500">{product.batchNumber}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="text-gray-700">{product.farmerName}</div>
                          <div className="text-xs text-gray-500">{product.farmLocation}</div>
                        </td>
                        <td className="px-4 py-3 text-right font-semibold text-gray-800">
                          {product.remainingQuantity.toLocaleString()}
                        </td>
                        <td className="px-4 py-3 text-right text-gray-600">
                          {product.pricePerKg.toLocaleString()} RWF
                        </td>
                        <td className="px-4 py-3 text-xs text-blue-600">
                          {product.warehouseName || "—"}
                        </td>
                        <td className="px-4 py-3 text-xs text-gray-600">
                          {new Date(product.expiryDate).toLocaleDateString("en-RW", { day: "numeric", month: "short" })}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                            days <= 0 ? "badge-danger" :
                            days <= 3 ? "badge-danger" :
                            days <= 7 ? "badge-warning" :
                            "badge-fresh"
                          }`}>
                            {days <= 0 ? "Expired" : days <= 3 ? `${days}d left` : "Fresh"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Waste Logs Tab */}
        {activeTab === "waste" && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <StatCard title="Total Waste" value={totalWaste.toLocaleString()} unit="kg" icon="🗑️" color="red" />
              <StatCard title="Waste Events" value={mockWasteLogs.length} icon="📋" color="orange" />
              <StatCard title="Waste Value" value={(totalWaste * 400 / 1000).toFixed(0) + "K"} unit="RWF" icon="💸" color="red" />
            </div>

            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Waste Log Records</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Product</th>
                      <th className="text-right px-4 py-3 text-gray-600 font-medium">Qty Wasted (kg)</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Reason</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Date</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Warehouse</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockWasteLogs.map(log => (
                      <tr key={log.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{log.productName}</td>
                        <td className="px-4 py-3 text-right font-bold text-red-600">-{log.quantity} kg</td>
                        <td className="px-4 py-3">
                          <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                            log.reason === "expired" ? "badge-danger" :
                            log.reason === "temperature" || log.reason === "humidity" ? "badge-warning" :
                            "badge-info"
                          }`}>
                            {log.reason}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-gray-600">{log.date}</td>
                        <td className="px-4 py-3 text-xs text-blue-600">
                          {mockWarehouses.find(w => w.id === log.warehouseId)?.name || log.warehouseId}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* IoT Alerts Tab */}
        {activeTab === "iot" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-gray-900">IoT Alert History</h2>
              <Link href="/warehouse/iot" className="text-blue-600 text-sm hover:underline">
                Full IoT Dashboard →
              </Link>
            </div>

            {activeAlerts.length === 0 ? (
              <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-700 mb-2">No Active Alerts</h3>
                <p className="text-gray-500">All warehouses operating normally.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {activeAlerts.map(alert => (
                  <div key={alert.id} className="bg-red-50 border border-red-200 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">🚨</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-bold text-red-800 capitalize">{alert.alertType} Alert</span>
                          <span className="text-xs text-gray-500">{new Date(alert.timestamp).toLocaleString()}</span>
                        </div>
                        <p className="text-red-700 text-sm mb-2">{alert.warehouseName}</p>
                        <div className="flex gap-4 text-sm">
                          <span className="text-red-600">🌡️ {alert.temperature}°C</span>
                          <span className="text-orange-600">💧 {alert.humidity}%</span>
                          <span className="text-gray-600">⚖️ {(alert.weight / 1000).toFixed(1)}t</span>
                        </div>
                        <div className="mt-2 text-xs text-gray-500">
                          📲 SMS sent to warehouse manager
                        </div>
                      </div>
                      <button className="text-xs bg-white border border-red-300 text-red-600 px-3 py-1.5 rounded-lg hover:bg-red-50">
                        Resolve
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* All IoT Readings */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-bold text-gray-900">All Sensor Readings</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Warehouse</th>
                      <th className="text-right px-4 py-3 text-gray-600 font-medium">Temp</th>
                      <th className="text-right px-4 py-3 text-gray-600 font-medium">Humidity</th>
                      <th className="text-right px-4 py-3 text-gray-600 font-medium">Weight</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Time</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {mockIoTReadings.map(reading => (
                      <tr key={reading.id} className={`hover:bg-gray-50 ${reading.alertTriggered ? "bg-red-50/50" : ""}`}>
                        <td className="px-4 py-3 text-gray-700 text-xs">{reading.warehouseName}</td>
                        <td className={`px-4 py-3 text-right font-semibold ${reading.temperature > 12 ? "text-red-600" : "text-blue-600"}`}>
                          {reading.temperature}°C
                        </td>
                        <td className={`px-4 py-3 text-right font-semibold ${reading.humidity > 75 ? "text-orange-600" : "text-cyan-600"}`}>
                          {reading.humidity}%
                        </td>
                        <td className="px-4 py-3 text-right text-gray-600">{reading.weight.toLocaleString()} kg</td>
                        <td className="px-4 py-3 text-xs text-gray-500">{new Date(reading.timestamp).toLocaleTimeString()}</td>
                        <td className="px-4 py-3">
                          {reading.alertTriggered ? (
                            <span className="text-xs badge-danger px-2 py-0.5 rounded-full">🚨 Alert</span>
                          ) : (
                            <span className="text-xs badge-fresh px-2 py-0.5 rounded-full">✓ OK</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
