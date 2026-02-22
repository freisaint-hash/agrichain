"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import StatCard from "@/components/ui/StatCard";
import { mockWarehouses, mockProducts, mockIoTReadings, mockWasteLogs } from "@/lib/mockData";
import Link from "next/link";

export default function WarehouseDashboard() {
  const [selectedWarehouse, setSelectedWarehouse] = useState(mockWarehouses[0]);
  const [showWasteModal, setShowWasteModal] = useState(false);

  const warehouseProducts = mockProducts.filter(p => p.warehouseId === selectedWarehouse.id);
  const warehouseReadings = mockIoTReadings.filter(r => r.warehouseId === selectedWarehouse.id);
  const latestReading = warehouseReadings[0];
  const activeAlerts = mockIoTReadings.filter(r => r.alertTriggered);
  const totalWaste = mockWasteLogs.reduce((sum, w) => sum + w.quantity, 0);

  const tempHistory = warehouseReadings.slice(0, 6).reverse().map(r => r.temperature);

  const getTempStatus = (temp: number) => {
    if (temp < 0 || temp > 15) return { color: "text-red-600", bg: "bg-red-50 border-red-200", label: "CRITICAL" };
    if (temp > 12) return { color: "text-orange-600", bg: "bg-orange-50 border-orange-200", label: "WARNING" };
    return { color: "text-green-600", bg: "bg-green-50 border-green-200", label: "NORMAL" };
  };

  const getHumidityStatus = (humidity: number) => {
    if (humidity > 80 || humidity < 40) return { color: "text-red-600", label: "CRITICAL" };
    if (humidity > 75) return { color: "text-orange-600", label: "WARNING" };
    return { color: "text-green-600", label: "NORMAL" };
  };

  const tempStatus = latestReading ? getTempStatus(latestReading.temperature) : getTempStatus(8);
  const humidityStatus = latestReading ? getHumidityStatus(latestReading.humidity) : getHumidityStatus(65);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="warehouse" userName="Emmanuel" />

      <div className="container-app py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Warehouse Dashboard</h1>
            <p className="text-gray-500 text-sm">Welcome, Emmanuel Habimana 👋 | Warehouse Manager</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/warehouse/iot"
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-2 text-sm"
            >
              <span>📡</span> IoT Monitor
            </Link>
            <button
              onClick={() => setShowWasteModal(true)}
              className="bg-red-100 hover:bg-red-200 text-red-700 font-semibold px-4 py-2.5 rounded-xl transition-colors flex items-center gap-2 text-sm"
            >
              <span>🗑️</span> Log Waste
            </button>
          </div>
        </div>

        {/* Active Alerts */}
        {activeAlerts.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xl">🚨</span>
              <span className="font-bold text-red-800">{activeAlerts.length} Active IoT Alert(s)</span>
            </div>
            <div className="space-y-1">
              {activeAlerts.slice(0, 3).map(alert => (
                <div key={alert.id} className="text-sm text-red-700 flex items-center gap-2">
                  <span>•</span>
                  <span>{alert.warehouseName}: {alert.alertType === "temperature" ? `Temperature ${alert.temperature}°C` : `Humidity ${alert.humidity}%`} exceeded safe range</span>
                  <span className="text-xs text-red-500">{new Date(alert.timestamp).toLocaleTimeString()}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Warehouse Selector */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {mockWarehouses.map(wh => (
            <button
              key={wh.id}
              onClick={() => setSelectedWarehouse(wh)}
              className={`flex-shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-colors border ${
                selectedWarehouse.id === wh.id
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-blue-300"
              }`}
            >
              <span className="mr-1">🏭</span>
              {wh.name.split(" ").slice(0, 2).join(" ")}
              {wh.status !== "normal" && (
                <span className="ml-1 text-orange-300">⚠️</span>
              )}
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatCard
            title="Total Stock"
            value={(selectedWarehouse.currentStock / 1000).toFixed(1) + "t"}
            unit={`/ ${(selectedWarehouse.capacity / 1000).toFixed(0)}t`}
            icon="⚖️"
            color="blue"
          />
          <StatCard
            title="Temperature"
            value={latestReading?.temperature.toFixed(1) || "N/A"}
            unit="°C"
            icon="🌡️"
            color={latestReading && latestReading.temperature > 12 ? "red" : "green"}
            alert={latestReading && latestReading.temperature > 12}
          />
          <StatCard
            title="Humidity"
            value={latestReading?.humidity || "N/A"}
            unit="%"
            icon="💧"
            color={latestReading && latestReading.humidity > 75 ? "orange" : "green"}
            alert={latestReading && latestReading.humidity > 75}
          />
          <StatCard
            title="Total Waste"
            value={totalWaste.toLocaleString()}
            unit="kg"
            icon="🗑️"
            color="red"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* IoT Live Panel */}
          <div className="lg:col-span-1 space-y-4">
            {/* Live Sensor Card */}
            <div className={`rounded-xl border p-5 ${tempStatus.bg}`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-gray-900">Live Sensor Data</h3>
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-gray-500">Live</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🌡️</span>
                    <div>
                      <div className="text-xs text-gray-500">Temperature</div>
                      <div className={`text-2xl font-bold ${tempStatus.color}`}>
                        {latestReading?.temperature.toFixed(1)}°C
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                    tempStatus.label === "NORMAL" ? "bg-green-200 text-green-800" :
                    tempStatus.label === "WARNING" ? "bg-orange-200 text-orange-800" :
                    "bg-red-200 text-red-800"
                  }`}>
                    {tempStatus.label}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">💧</span>
                    <div>
                      <div className="text-xs text-gray-500">Humidity</div>
                      <div className={`text-2xl font-bold ${humidityStatus.color}`}>
                        {latestReading?.humidity}%
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                    humidityStatus.label === "NORMAL" ? "bg-green-200 text-green-800" :
                    humidityStatus.label === "WARNING" ? "bg-orange-200 text-orange-800" :
                    "bg-red-200 text-red-800"
                  }`}>
                    {humidityStatus.label}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-2xl">⚖️</span>
                  <div>
                    <div className="text-xs text-gray-500">Weight (Load Cell)</div>
                    <div className="text-2xl font-bold text-gray-800">
                      {((latestReading?.weight || 0) / 1000).toFixed(1)}t
                    </div>
                  </div>
                </div>
              </div>

              {/* Temperature Chart */}
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="text-xs text-gray-500 mb-2">Temperature History (last 6h)</div>
                <div className="flex items-end gap-1 h-16">
                  {tempHistory.map((temp, i) => {
                    const height = Math.max(10, ((temp - 4) / 12) * 100);
                    const color = temp > 12 ? "bg-red-400" : temp > 10 ? "bg-orange-400" : "bg-blue-400";
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className={`w-full ${color} rounded-t opacity-80`}
                          style={{ height: `${height}%` }}
                        ></div>
                        <span className="text-xs text-gray-400">{temp.toFixed(0)}°</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <Link
                href="/warehouse/iot"
                className="mt-3 block text-center text-sm text-blue-600 hover:underline"
              >
                Full IoT Dashboard →
              </Link>
            </div>

            {/* Safe Ranges Reference */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="font-semibold text-gray-800 mb-3 text-sm">Safe Storage Ranges</h3>
              <div className="space-y-2 text-xs">
                {[
                  { crop: "Potatoes", temp: "4-10°C", humidity: "85-95%" },
                  { crop: "Tomatoes", temp: "10-15°C", humidity: "85-90%" },
                  { crop: "Maize", temp: "10-15°C", humidity: "60-70%" },
                  { crop: "Beans", temp: "5-10°C", humidity: "50-65%" },
                ].map(item => (
                  <div key={item.crop} className="flex items-center justify-between py-1 border-b border-gray-100">
                    <span className="font-medium text-gray-700">{item.crop}</span>
                    <div className="text-right text-gray-500">
                      <div>🌡️ {item.temp}</div>
                      <div>💧 {item.humidity}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Inventory Table */}
          <div className="lg:col-span-2 space-y-4">
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Current Inventory — {selectedWarehouse.name}</h2>
                <Link href="/warehouse/inventory" className="text-blue-600 text-sm hover:underline">Manage →</Link>
              </div>

              {/* Capacity Bar */}
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-100">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">Storage Capacity</span>
                  <span className="font-semibold text-gray-800">
                    {((selectedWarehouse.currentStock / selectedWarehouse.capacity) * 100).toFixed(0)}% used
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all ${
                      selectedWarehouse.currentStock / selectedWarehouse.capacity > 0.9 ? "bg-red-500" :
                      selectedWarehouse.currentStock / selectedWarehouse.capacity > 0.75 ? "bg-orange-500" :
                      "bg-blue-500"
                    }`}
                    style={{ width: `${(selectedWarehouse.currentStock / selectedWarehouse.capacity) * 100}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>{selectedWarehouse.currentStock.toLocaleString()} kg used</span>
                  <span>{(selectedWarehouse.capacity - selectedWarehouse.currentStock).toLocaleString()} kg free</span>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Product</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Batch</th>
                      <th className="text-right px-4 py-3 text-gray-600 font-medium">Qty (kg)</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Expiry</th>
                      <th className="text-left px-4 py-3 text-gray-600 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {warehouseProducts.length > 0 ? warehouseProducts.map(product => {
                      const days = Math.ceil((new Date(product.expiryDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
                      return (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="px-4 py-3">
                            <div className="font-medium text-gray-900">{product.name}</div>
                            <div className="text-xs text-gray-500">{product.farmerName}</div>
                          </td>
                          <td className="px-4 py-3 text-gray-600 text-xs">{product.batchNumber}</td>
                          <td className="px-4 py-3 text-right font-semibold text-gray-800">
                            {product.remainingQuantity.toLocaleString()}
                          </td>
                          <td className="px-4 py-3 text-gray-600 text-xs">
                            {new Date(product.expiryDate).toLocaleDateString("en-RW", { day: "numeric", month: "short" })}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                              days <= 0 ? "badge-danger" :
                              days <= 3 ? "badge-danger" :
                              days <= 7 ? "badge-warning" :
                              "badge-fresh"
                            }`}>
                              {days <= 0 ? "Expired" : days <= 3 ? `${days}d left` : days <= 7 ? `${days}d left` : "Fresh"}
                            </span>
                          </td>
                        </tr>
                      );
                    }) : (
                      <tr>
                        <td colSpan={5} className="px-4 py-8 text-center text-gray-500">
                          No products in this warehouse
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Waste Log */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Recent Waste Logs</h2>
                <button
                  onClick={() => setShowWasteModal(true)}
                  className="text-red-600 text-sm hover:underline"
                >
                  + Log Waste
                </button>
              </div>
              <div className="divide-y divide-gray-100">
                {mockWasteLogs.map(log => (
                  <div key={log.id} className="px-4 py-3 flex items-center gap-3">
                    <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center text-sm">🗑️</div>
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-800">{log.productName}</div>
                      <div className="text-xs text-gray-500">{log.reason} • {log.date}</div>
                    </div>
                    <div className="text-sm font-bold text-red-600">-{log.quantity} kg</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Log Waste Modal */}
      {showWasteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Log Spoiled Goods</h2>
                <button onClick={() => setShowWasteModal(false)} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
              </div>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setShowWasteModal(false); }}>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product</label>
                  <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white">
                    {mockProducts.map(p => <option key={p.id} value={p.id}>{p.name} ({p.batchNumber})</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Quantity Wasted (kg)</label>
                  <input type="number" placeholder="e.g. 50" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
                  <select className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-red-500 bg-white">
                    <option value="expired">Expired</option>
                    <option value="temperature">Temperature Damage</option>
                    <option value="humidity">Humidity Damage</option>
                    <option value="damaged">Physical Damage</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setShowWasteModal(false)} className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl hover:bg-gray-50">Cancel</button>
                  <button type="submit" className="flex-1 bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition-colors">Log Waste</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
