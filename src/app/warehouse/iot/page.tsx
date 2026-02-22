"use client";

import { useState, useEffect, useMemo } from "react";
import Navbar from "@/components/layout/Navbar";
import { mockWarehouses, mockIoTReadings } from "@/lib/mockData";
import Link from "next/link";

// Simulate live data updates
function useLiveData(initial: number, min: number, max: number, interval = 3000) {
  const [value, setValue] = useState(initial);
  useEffect(() => {
    const timer = setInterval(() => {
      const delta = (Math.random() - 0.5) * 0.4;
      setValue(prev => Math.max(min, Math.min(max, parseFloat((prev + delta).toFixed(1)))));
    }, interval);
    return () => clearInterval(timer);
  }, [min, max, interval]);
  return value;
}

export default function IoTMonitorPage() {
  const [selectedWarehouse, setSelectedWarehouse] = useState(mockWarehouses[0]);
  const [activeTab, setActiveTab] = useState<"live" | "history" | "alerts">("live");

  const liveTemp = useLiveData(selectedWarehouse.temperature, 2, 18);
  const liveHumidity = useLiveData(selectedWarehouse.humidity, 45, 85);
  const liveWeight = selectedWarehouse.currentStock;

  const warehouseReadings = mockIoTReadings.filter(r => r.warehouseId === selectedWarehouse.id);
  const allAlerts = mockIoTReadings.filter(r => r.alertTriggered);

  const getTempColor = (temp: number) => {
    if (temp > 15 || temp < 0) return "text-red-600";
    if (temp > 12) return "text-orange-500";
    return "text-blue-600";
  };

  const getHumidityColor = (h: number) => {
    if (h > 80 || h < 40) return "text-red-600";
    if (h > 75) return "text-orange-500";
    return "text-cyan-600";
  };

  const getStatusBadge = (wh: typeof mockWarehouses[0]) => {
    if (wh.status === "critical") return "bg-red-100 text-red-700 border-red-300";
    if (wh.status === "warning") return "bg-orange-100 text-orange-700 border-orange-300";
    return "bg-green-100 text-green-700 border-green-300";
  };

  // Generate stable chart data using deterministic offsets
  const tempOffsets = [-0.9, -0.6, -0.3, 0.1, 0.4, -0.2, 0.3, -0.5, 0.2, -0.1, 0.5, 0.0];
  const humOffsets = [3, -2, 4, -1, 2, -3, 1, 2, -2, 3, -1, 0];
  const chartData = useMemo(() => Array.from({ length: 12 }, (_, i) => ({
    hour: `${(new Date().getHours() - 11 + i + 24) % 24}:00`,
    temp: parseFloat((selectedWarehouse.temperature + tempOffsets[i]).toFixed(1)),
    humidity: Math.round(selectedWarehouse.humidity + humOffsets[i]),
  // eslint-disable-next-line react-hooks/exhaustive-deps
  })), [selectedWarehouse.temperature, selectedWarehouse.humidity]);

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar role="warehouse" userName="Emmanuel" />

      <div className="container-app py-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">LIVE MONITORING</span>
            </div>
            <h1 className="text-2xl font-bold">IoT Sensor Dashboard</h1>
            <p className="text-gray-400 text-sm">Real-time warehouse environmental monitoring</p>
          </div>
          <div className="flex gap-2">
            <Link
              href="/warehouse"
              className="bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-xl text-sm transition-colors"
            >
              ← Back to Warehouse
            </Link>
          </div>
        </div>

        {/* Warehouse Selector */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {mockWarehouses.map(wh => (
            <button
              key={wh.id}
              onClick={() => setSelectedWarehouse(wh)}
              className={`flex-shrink-0 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors border ${
                selectedWarehouse.id === wh.id
                  ? "bg-blue-600 text-white border-blue-500"
                  : "bg-gray-800 text-gray-300 border-gray-700 hover:border-blue-500"
              }`}
            >
              <span className="mr-1">🏭</span>
              {wh.name.split(" ").slice(0, 2).join(" ")}
              <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full border ${getStatusBadge(wh)}`}>
                {wh.status.toUpperCase()}
              </span>
            </button>
          ))}
        </div>

        {/* Live Sensor Gauges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Temperature Gauge */}
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🌡️</span>
                <span className="text-gray-400 text-sm">Temperature</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-500">Live</span>
              </div>
            </div>
            <div className={`text-5xl font-bold mb-2 ${getTempColor(liveTemp)}`}>
              {liveTemp.toFixed(1)}°C
            </div>
            <div className="text-xs text-gray-500 mb-3">Safe range: 0°C – 15°C</div>
            {/* Progress bar */}
            <div className="w-full bg-gray-700 rounded-full h-2 mb-1">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  liveTemp > 15 ? "bg-red-500" : liveTemp > 12 ? "bg-orange-500" : "bg-blue-500"
                }`}
                style={{ width: `${Math.min(100, (liveTemp / 20) * 100)}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-600">
              <span>0°C</span>
              <span>10°C</span>
              <span>20°C</span>
            </div>
            {liveTemp > 12 && (
              <div className="mt-3 bg-orange-900/50 border border-orange-700 rounded-lg p-2 text-xs text-orange-300">
                ⚠️ Temperature approaching warning threshold
              </div>
            )}
          </div>

          {/* Humidity Gauge */}
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">💧</span>
                <span className="text-gray-400 text-sm">Humidity</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-500">Live</span>
              </div>
            </div>
            <div className={`text-5xl font-bold mb-2 ${getHumidityColor(liveHumidity)}`}>
              {liveHumidity.toFixed(0)}%
            </div>
            <div className="text-xs text-gray-500 mb-3">Safe range: 50% – 75%</div>
            <div className="w-full bg-gray-700 rounded-full h-2 mb-1">
              <div
                className={`h-2 rounded-full transition-all duration-500 ${
                  liveHumidity > 80 ? "bg-red-500" : liveHumidity > 75 ? "bg-orange-500" : "bg-cyan-500"
                }`}
                style={{ width: `${liveHumidity}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-600">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
            {liveHumidity > 75 && (
              <div className="mt-3 bg-orange-900/50 border border-orange-700 rounded-lg p-2 text-xs text-orange-300">
                ⚠️ High humidity — risk of mold
              </div>
            )}
          </div>

          {/* Weight / Stock */}
          <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">⚖️</span>
                <span className="text-gray-400 text-sm">Stock Weight</span>
              </div>
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-500">Live</span>
              </div>
            </div>
            <div className="text-5xl font-bold mb-2 text-yellow-400">
              {(liveWeight / 1000).toFixed(1)}t
            </div>
            <div className="text-xs text-gray-500 mb-3">
              Capacity: {(selectedWarehouse.capacity / 1000).toFixed(0)}t
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2 mb-1">
              <div
                className={`h-2 rounded-full transition-all ${
                  liveWeight / selectedWarehouse.capacity > 0.9 ? "bg-red-500" :
                  liveWeight / selectedWarehouse.capacity > 0.75 ? "bg-orange-500" :
                  "bg-yellow-500"
                }`}
                style={{ width: `${(liveWeight / selectedWarehouse.capacity) * 100}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-600">
              <span>0</span>
              <span>{((selectedWarehouse.capacity / 1000) / 2).toFixed(0)}t</span>
              <span>{(selectedWarehouse.capacity / 1000).toFixed(0)}t</span>
            </div>
            <div className="mt-3 text-xs text-gray-400">
              {((liveWeight / selectedWarehouse.capacity) * 100).toFixed(0)}% capacity used
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-gray-800 rounded-xl p-1 mb-6 w-fit">
          {(["live", "history", "alerts"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors capitalize ${
                activeTab === tab ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {tab === "live" ? "📊 Live Data" : tab === "history" ? "📈 History" : "🚨 Alerts"}
              {tab === "alerts" && allAlerts.length > 0 && (
                <span className="ml-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {allAlerts.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "live" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Temperature Chart */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="font-bold mb-4 text-gray-200">Temperature (Last 12h)</h3>
              <div className="flex items-end gap-1 h-32">
                {chartData.map((d, i) => {
                  const height = Math.max(5, ((d.temp - 2) / 16) * 100);
                  const color = d.temp > 15 ? "bg-red-500" : d.temp > 12 ? "bg-orange-500" : "bg-blue-500";
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-700 text-xs px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
                        {d.temp}°C
                      </div>
                      <div className={`w-full ${color} rounded-t opacity-80 hover:opacity-100 transition-opacity`} style={{ height: `${height}%` }}></div>
                      {i % 3 === 0 && <span className="text-xs text-gray-600">{d.hour}</span>}
                    </div>
                  );
                })}
              </div>
              <div className="flex items-center gap-4 mt-3 text-xs text-gray-500">
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded"></div> Normal</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-orange-500 rounded"></div> Warning</div>
                <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded"></div> Critical</div>
              </div>
            </div>

            {/* Humidity Chart */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="font-bold mb-4 text-gray-200">Humidity (Last 12h)</h3>
              <div className="flex items-end gap-1 h-32">
                {chartData.map((d, i) => {
                  const height = Math.max(5, (d.humidity / 100) * 100);
                  const color = d.humidity > 80 ? "bg-red-500" : d.humidity > 75 ? "bg-orange-500" : "bg-cyan-500";
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1 group relative">
                      <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-gray-700 text-xs px-1 py-0.5 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap">
                        {d.humidity}%
                      </div>
                      <div className={`w-full ${color} rounded-t opacity-80 hover:opacity-100 transition-opacity`} style={{ height: `${height}%` }}></div>
                      {i % 3 === 0 && <span className="text-xs text-gray-600">{d.hour}</span>}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Device Info */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="font-bold mb-4 text-gray-200">IoT Device Info</h3>
              <div className="space-y-3">
                {[
                  { label: "Sensor Type", value: "DHT22 (Temp + Humidity)", icon: "🔌" },
                  { label: "Weight Sensor", value: "HX711 Load Cell", icon: "⚖️" },
                  { label: "Controller", value: "ESP32 / Raspberry Pi", icon: "💻" },
                  { label: "Connectivity", value: "SIM800L GSM Module", icon: "📡" },
                  { label: "Protocol", value: "MQTT / HTTP REST API", icon: "🔗" },
                  { label: "Update Interval", value: "Every 60 seconds", icon: "⏱️" },
                  { label: "Last Sync", value: new Date().toLocaleTimeString(), icon: "🔄" },
                ].map(item => (
                  <div key={item.label} className="flex items-center justify-between py-2 border-b border-gray-700">
                    <div className="flex items-center gap-2 text-gray-400 text-sm">
                      <span>{item.icon}</span>
                      <span>{item.label}</span>
                    </div>
                    <span className="text-gray-200 text-sm font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SMS Alert Config */}
            <div className="bg-gray-800 rounded-2xl p-6 border border-gray-700">
              <h3 className="font-bold mb-4 text-gray-200">Alert Configuration</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Temperature Alert Threshold</label>
                  <div className="flex items-center gap-3">
                    <input type="range" min="5" max="20" defaultValue="15" className="flex-1 accent-blue-500" />
                    <span className="text-white font-bold w-12 text-right">15°C</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Humidity Alert Threshold</label>
                  <div className="flex items-center gap-3">
                    <input type="range" min="50" max="95" defaultValue="80" className="flex-1 accent-cyan-500" />
                    <span className="text-white font-bold w-12 text-right">80%</span>
                  </div>
                </div>
                <div className="bg-gray-700 rounded-xl p-3">
                  <p className="text-sm text-gray-300 mb-2">SMS Alert Recipients</p>
                  <div className="space-y-1 text-xs text-gray-400">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      Emmanuel Habimana — +250 733 456 789
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                      Admin — +250 700 000 000
                    </div>
                  </div>
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 rounded-xl transition-colors text-sm">
                  Save Alert Settings
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "history" && (
          <div className="bg-gray-800 rounded-2xl border border-gray-700 overflow-hidden">
            <div className="p-4 border-b border-gray-700">
              <h3 className="font-bold text-gray-200">Sensor Reading History</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-700">
                  <tr>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Timestamp</th>
                    <th className="text-right px-4 py-3 text-gray-400 font-medium">Temp (°C)</th>
                    <th className="text-right px-4 py-3 text-gray-400 font-medium">Humidity (%)</th>
                    <th className="text-right px-4 py-3 text-gray-400 font-medium">Weight (kg)</th>
                    <th className="text-left px-4 py-3 text-gray-400 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {warehouseReadings.map(reading => (
                    <tr key={reading.id} className={`hover:bg-gray-700/50 ${reading.alertTriggered ? "bg-red-900/20" : ""}`}>
                      <td className="px-4 py-3 text-gray-300">
                        {new Date(reading.timestamp).toLocaleString("en-RW")}
                      </td>
                      <td className={`px-4 py-3 text-right font-semibold ${getTempColor(reading.temperature)}`}>
                        {reading.temperature}°C
                      </td>
                      <td className={`px-4 py-3 text-right font-semibold ${getHumidityColor(reading.humidity)}`}>
                        {reading.humidity}%
                      </td>
                      <td className="px-4 py-3 text-right text-gray-300">
                        {reading.weight.toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        {reading.alertTriggered ? (
                          <span className="text-xs bg-red-900 text-red-300 px-2 py-1 rounded-full">
                            🚨 {reading.alertType?.toUpperCase()} ALERT
                          </span>
                        ) : (
                          <span className="text-xs bg-green-900 text-green-300 px-2 py-1 rounded-full">
                            ✓ Normal
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === "alerts" && (
          <div className="space-y-4">
            {allAlerts.length === 0 ? (
              <div className="bg-gray-800 rounded-2xl p-12 text-center border border-gray-700">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-200 mb-2">No Active Alerts</h3>
                <p className="text-gray-500">All warehouses are operating within safe parameters.</p>
              </div>
            ) : (
              allAlerts.map(alert => (
                <div key={alert.id} className="bg-red-900/30 border border-red-700 rounded-2xl p-5">
                  <div className="flex items-start gap-4">
                    <div className="text-3xl">🚨</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-bold text-red-300">{alert.alertType?.toUpperCase()} ALERT</span>
                        <span className="text-xs text-gray-500">{new Date(alert.timestamp).toLocaleString()}</span>
                      </div>
                      <p className="text-gray-300 mb-2">{alert.warehouseName}</p>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="bg-gray-800 rounded-lg p-2 text-center">
                          <div className="text-red-400 font-bold">{alert.temperature}°C</div>
                          <div className="text-gray-500 text-xs">Temperature</div>
                        </div>
                        <div className="bg-gray-800 rounded-lg p-2 text-center">
                          <div className="text-orange-400 font-bold">{alert.humidity}%</div>
                          <div className="text-gray-500 text-xs">Humidity</div>
                        </div>
                        <div className="bg-gray-800 rounded-lg p-2 text-center">
                          <div className="text-yellow-400 font-bold">{(alert.weight / 1000).toFixed(1)}t</div>
                          <div className="text-gray-500 text-xs">Weight</div>
                        </div>
                      </div>
                      <div className="mt-3 text-xs text-gray-400">
                        📲 SMS alert sent to warehouse manager and admin
                      </div>
                    </div>
                    <button className="text-gray-500 hover:text-gray-300 text-sm border border-gray-600 px-3 py-1.5 rounded-lg">
                      Dismiss
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
