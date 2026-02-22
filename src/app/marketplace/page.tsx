"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import { mockProducts } from "@/lib/mockData";
import type { Product } from "@/lib/types";
import Link from "next/link";

const categoryEmoji: Record<string, string> = {
  grains: "🌽",
  vegetables: "🥬",
  fruits: "🍎",
  legumes: "🫘",
  tubers: "🥔",
};

function getFreshnessStatus(expiryDate: string) {
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffDays = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return { label: "Expired", color: "badge-danger", days: diffDays };
  if (diffDays <= 3) return { label: `${diffDays}d left`, color: "badge-danger", days: diffDays };
  if (diffDays <= 7) return { label: `${diffDays}d left`, color: "badge-warning", days: diffDays };
  return { label: "Fresh", color: "badge-fresh", days: diffDays };
}

const generateOrderId = () => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

export default function MarketplacePage() {
  const [cart, setCart] = useState<{ product: Product; qty: number }[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId] = useState(() => generateOrderId());
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"price_asc" | "price_desc" | "freshest" | "nearest">("freshest");
  const [selectedDistrict, setSelectedDistrict] = useState("all");
  const [paymentMethod, setPaymentMethod] = useState<"mtn_momo" | "airtel_money">("mtn_momo");
  const [momoPhone, setMomoPhone] = useState("");

  const categories = ["all", "vegetables", "grains", "legumes", "tubers", "fruits"];
  const districts = ["all", "Musanze", "Nyagatare", "Kigali", "Huye", "Rubavu"];

  const filteredProducts = mockProducts
    .filter(p => p.status === "available")
    .filter(p => selectedCategory === "all" || p.category === selectedCategory)
    .filter(p => selectedDistrict === "all" || p.farmLocation.includes(selectedDistrict))
    .filter(p => !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.farmLocation.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === "price_asc") return a.pricePerKg - b.pricePerKg;
      if (sortBy === "price_desc") return b.pricePerKg - a.pricePerKg;
      if (sortBy === "freshest") return new Date(b.harvestDate).getTime() - new Date(a.harvestDate).getTime();
      return 0;
    });

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) {
        return prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 10 } : i);
      }
      return [...prev, { product, qty: 10 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
  };

  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) { removeFromCart(productId); return; }
    setCart(prev => prev.map(i => i.product.id === productId ? { ...i, qty } : i));
  };

  const cartTotal = cart.reduce((sum, i) => sum + i.product.pricePerKg * i.qty, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    setCart([]);
    setTimeout(() => {
      setShowCheckout(false);
      setOrderPlaced(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar role="buyer" userName="Patrick" />

      {/* Marketplace Header */}
      <div className="bg-gradient-to-r from-green-700 to-green-600 text-white py-8">
        <div className="container-app">
          <h1 className="text-2xl md:text-3xl font-bold mb-2">🏪 Fresh Produce Marketplace</h1>
          <p className="text-green-200 text-sm mb-4">Direct from Rwanda&apos;s farms to your table</p>

          {/* Search */}
          <div className="flex gap-2 max-w-2xl">
            <div className="flex-1 relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search produce, location..."
                className="w-full pl-10 pr-4 py-3 rounded-xl text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            <button
              onClick={() => setShowCart(true)}
              className="relative bg-yellow-400 text-green-900 font-bold px-4 py-3 rounded-xl hover:bg-yellow-300 transition-colors flex items-center gap-2"
            >
              🛒
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
              <span className="hidden sm:block">Cart ({cartCount} kg)</span>
            </button>
          </div>
        </div>
      </div>

      <div className="container-app py-6">
        {/* Filters */}
        <div className="flex flex-wrap gap-3 mb-6">
          {/* Category Filter */}
          <div className="flex gap-1 overflow-x-auto pb-1">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-green-400"
                }`}
              >
                {cat === "all" ? "🌾 All" : `${categoryEmoji[cat]} ${cat.charAt(0).toUpperCase() + cat.slice(1)}`}
              </button>
            ))}
          </div>

          {/* District Filter */}
          <select
            value={selectedDistrict}
            onChange={e => setSelectedDistrict(e.target.value)}
            className="border border-gray-200 rounded-xl px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            {districts.map(d => (
              <option key={d} value={d}>{d === "all" ? "📍 All Districts" : `📍 ${d}`}</option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as typeof sortBy)}
            className="border border-gray-200 rounded-xl px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="freshest">🌿 Freshest First</option>
            <option value="price_asc">💰 Price: Low to High</option>
            <option value="price_desc">💰 Price: High to Low</option>
          </select>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-gray-600 text-sm">
            Showing <strong>{filteredProducts.length}</strong> products
          </p>
          {cart.length > 0 && (
            <button
              onClick={() => setShowCart(true)}
              className="bg-green-600 text-white text-sm font-medium px-4 py-2 rounded-xl hover:bg-green-700 transition-colors"
            >
              View Cart ({cart.length} items) — {cartTotal.toLocaleString()} RWF
            </button>
          )}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-700 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map(product => {
              const freshness = getFreshnessStatus(product.expiryDate);
              const inCart = cart.find(i => i.product.id === product.id);

              return (
                <div key={product.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden card-hover shadow-sm">
                  {/* Product Banner */}
                  <div className="bg-gradient-to-br from-green-100 to-green-200 h-28 flex items-center justify-center relative">
                    <span className="text-5xl">{categoryEmoji[product.category] || "🌾"}</span>
                    <div className="absolute top-2 right-2">
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${freshness.color}`}>
                        {freshness.label}
                      </span>
                    </div>
                    {product.temperature !== undefined && (
                      <div className="absolute bottom-2 left-2 bg-white/80 rounded-full px-2 py-0.5 text-xs flex items-center gap-1">
                        🌡️ {product.temperature}°C
                      </div>
                    )}
                  </div>

                  <div className="p-3">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-bold text-gray-900">{product.name}</h3>
                      <span className="text-green-700 font-bold text-sm whitespace-nowrap ml-1">
                        {product.pricePerKg.toLocaleString()} RWF/kg
                      </span>
                    </div>

                    <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
                      <span>📍</span> {product.farmLocation}
                    </div>
                    <div className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                      <span>👨‍🌾</span> {product.farmerName}
                    </div>

                    <div className="grid grid-cols-2 gap-1.5 mb-3 text-xs">
                      <div className="bg-gray-50 rounded-lg p-1.5 text-center">
                        <div className="text-gray-500">Available</div>
                        <div className="font-semibold">{product.remainingQuantity.toLocaleString()} kg</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-1.5 text-center">
                        <div className="text-gray-500">Harvested</div>
                        <div className="font-semibold">{new Date(product.harvestDate).toLocaleDateString("en-RW", { day: "numeric", month: "short" })}</div>
                      </div>
                    </div>

                    {inCart ? (
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => updateQty(product.id, inCart.qty - 10)}
                          className="w-8 h-8 bg-gray-100 hover:bg-gray-200 rounded-lg font-bold text-gray-700 flex items-center justify-center"
                        >
                          −
                        </button>
                        <span className="flex-1 text-center text-sm font-semibold">{inCart.qty} kg</span>
                        <button
                          onClick={() => updateQty(product.id, inCart.qty + 10)}
                          className="w-8 h-8 bg-green-600 hover:bg-green-700 rounded-lg font-bold text-white flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => addToCart(product)}
                        className="w-full bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 rounded-lg transition-colors"
                      >
                        Add to Cart
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Cart Sidebar */}
      {showCart && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1 bg-black/50" onClick={() => setShowCart(false)}></div>
          <div className="w-full max-w-sm bg-white h-full overflow-y-auto flex flex-col">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">🛒 Your Cart</h2>
              <button onClick={() => setShowCart(false)} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
            </div>

            {cart.length === 0 ? (
              <div className="flex-1 flex items-center justify-center text-center p-8">
                <div>
                  <div className="text-5xl mb-4">🛒</div>
                  <p className="text-gray-500">Your cart is empty</p>
                  <button onClick={() => setShowCart(false)} className="mt-4 text-green-600 font-medium hover:underline">
                    Browse products →
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex-1 p-4 space-y-3">
                  {cart.map(item => (
                    <div key={item.product.id} className="border border-gray-200 rounded-xl p-3">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="font-semibold text-gray-900 text-sm">{item.product.name}</div>
                          <div className="text-xs text-gray-500">{item.product.farmLocation}</div>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-red-400 hover:text-red-600 text-sm"
                        >
                          ✕
                        </button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQty(item.product.id, item.qty - 10)} className="w-7 h-7 bg-gray-100 rounded-lg font-bold text-sm">−</button>
                          <span className="text-sm font-semibold w-16 text-center">{item.qty} kg</span>
                          <button onClick={() => updateQty(item.product.id, item.qty + 10)} className="w-7 h-7 bg-green-600 text-white rounded-lg font-bold text-sm">+</button>
                        </div>
                        <span className="font-bold text-green-700 text-sm">
                          {(item.product.pricePerKg * item.qty).toLocaleString()} RWF
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 border-t border-gray-200">
                  <div className="flex justify-between mb-3">
                    <span className="font-semibold text-gray-700">Total</span>
                    <span className="font-bold text-xl text-green-700">{cartTotal.toLocaleString()} RWF</span>
                  </div>
                  <button
                    onClick={() => { setShowCart(false); setShowCheckout(true); }}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-colors"
                  >
                    Proceed to Checkout →
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Checkout Modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              {orderPlaced ? (
                <div className="text-center py-8">
                  <div className="text-6xl mb-4">✅</div>
                  <h2 className="text-2xl font-bold text-green-700 mb-2">Order Placed!</h2>
                  <p className="text-gray-600 mb-2">Your order has been confirmed.</p>
                  <p className="text-sm text-gray-500">
                    {paymentMethod === "mtn_momo" ? "📱 MTN MoMo" : "📱 Airtel Money"} payment request sent to {momoPhone || "+250 788 xxx xxx"}
                  </p>
                  <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-3 text-sm text-green-700">
                    Order ID: #ORD-{orderId}
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900">Checkout</h2>
                    <button onClick={() => setShowCheckout(false)} className="text-gray-400 hover:text-gray-600 text-2xl">×</button>
                  </div>

                  {/* Order Summary */}
                  <div className="bg-gray-50 rounded-xl p-3 mb-4">
                    <h3 className="font-semibold text-gray-700 text-sm mb-2">Order Summary</h3>
                    {cart.map(item => (
                      <div key={item.product.id} className="flex justify-between text-sm py-1">
                        <span className="text-gray-600">{item.product.name} × {item.qty}kg</span>
                        <span className="font-medium">{(item.product.pricePerKg * item.qty).toLocaleString()} RWF</span>
                      </div>
                    ))}
                    <div className="border-t border-gray-200 mt-2 pt-2 flex justify-between font-bold">
                      <span>Total</span>
                      <span className="text-green-700">{cartTotal.toLocaleString()} RWF</span>
                    </div>
                  </div>

                  <form onSubmit={handlePlaceOrder} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Address</label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Kicukiro, Kigali"
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("mtn_momo")}
                          className={`border-2 rounded-xl p-3 text-center transition-colors ${
                            paymentMethod === "mtn_momo" ? "border-yellow-500 bg-yellow-50" : "border-gray-200"
                          }`}
                        >
                          <div className="text-2xl mb-1">📱</div>
                          <div className="text-sm font-semibold text-gray-800">MTN MoMo</div>
                          <div className="text-xs text-gray-500">Mobile Money</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => setPaymentMethod("airtel_money")}
                          className={`border-2 rounded-xl p-3 text-center transition-colors ${
                            paymentMethod === "airtel_money" ? "border-red-500 bg-red-50" : "border-gray-200"
                          }`}
                        >
                          <div className="text-2xl mb-1">📱</div>
                          <div className="text-sm font-semibold text-gray-800">Airtel Money</div>
                          <div className="text-xs text-gray-500">Mobile Money</div>
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        {paymentMethod === "mtn_momo" ? "MTN" : "Airtel"} Phone Number
                      </label>
                      <div className="flex gap-2">
                        <div className="flex items-center bg-gray-100 border border-gray-200 rounded-xl px-3 text-sm text-gray-600 whitespace-nowrap">
                          🇷🇼 +250
                        </div>
                        <input
                          required
                          type="tel"
                          value={momoPhone}
                          onChange={e => setMomoPhone(e.target.value)}
                          placeholder="788 123 456"
                          className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                        />
                      </div>
                      <p className="text-xs text-gray-500 mt-1">
                        You will receive a payment prompt on this number
                      </p>
                    </div>

                    <div className="flex gap-3">
                      <button type="button" onClick={() => setShowCheckout(false)} className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl hover:bg-gray-50">
                        Cancel
                      </button>
                      <button type="submit" className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-colors">
                        Pay {cartTotal.toLocaleString()} RWF
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
