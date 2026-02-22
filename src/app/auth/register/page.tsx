"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { rwandaDistricts, cropTypes } from "@/lib/mockData";

type UserRole = "farmer" | "warehouse" | "seller" | "buyer";

const roleInfo = {
  farmer: {
    icon: "👨‍🌾",
    title: "Farmer",
    desc: "Register your farm and sell produce directly",
    color: "border-green-500 bg-green-50",
    selectedColor: "border-green-600 bg-green-100 ring-2 ring-green-500",
  },
  warehouse: {
    icon: "🏭",
    title: "Warehouse Manager",
    desc: "Manage cold storage and inventory",
    color: "border-blue-500 bg-blue-50",
    selectedColor: "border-blue-600 bg-blue-100 ring-2 ring-blue-500",
  },
  seller: {
    icon: "🛒",
    title: "Seller / Vendor",
    desc: "Market vendor or supermarket retailer",
    color: "border-orange-500 bg-orange-50",
    selectedColor: "border-orange-600 bg-orange-100 ring-2 ring-orange-500",
  },
  buyer: {
    icon: "👤",
    title: "Buyer / Consumer",
    desc: "Buy fresh produce from local farmers",
    color: "border-purple-500 bg-purple-50",
    selectedColor: "border-purple-600 bg-purple-100 ring-2 ring-purple-500",
  },
};

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [role, setRole] = useState<UserRole | null>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    district: "",
    sector: "",
    cropTypes: [] as string[],
    businessName: "",
    marketLocation: "",
  });
  const [loading, setLoading] = useState(false);

  const handleRoleSelect = (r: UserRole) => {
    setRole(r);
    setStep(2);
  };

  const handleCropToggle = (crop: string) => {
    setForm(prev => ({
      ...prev,
      cropTypes: prev.cropTypes.includes(crop)
        ? prev.cropTypes.filter(c => c !== crop)
        : [...prev.cropTypes, crop],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    // Route to appropriate dashboard
    const routes: Record<UserRole, string> = {
      farmer: "/farmer",
      warehouse: "/warehouse",
      seller: "/seller",
      buyer: "/marketplace",
    };
    router.push(routes[role!]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 text-green-700 font-bold text-2xl">
            <span className="text-3xl">🌿</span>
            AgriChain Rwanda
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* Progress */}
          <div className="flex items-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                  step >= s ? "bg-green-600 text-white" : "bg-gray-200 text-gray-500"
                }`}>
                  {step > s ? "✓" : s}
                </div>
                {s < 3 && <div className={`flex-1 h-1 rounded ${step > s ? "bg-green-600" : "bg-gray-200"}`}></div>}
              </div>
            ))}
          </div>

          {/* Step 1: Choose Role */}
          {step === 1 && (
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">Create Account</h1>
              <p className="text-gray-500 text-sm mb-6">Choose your role in the supply chain</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(Object.entries(roleInfo) as [UserRole, typeof roleInfo.farmer][]).map(([r, info]) => (
                  <button
                    key={r}
                    onClick={() => handleRoleSelect(r)}
                    className={`border-2 rounded-xl p-4 text-left transition-all hover:shadow-md ${
                      role === r ? info.selectedColor : info.color
                    }`}
                  >
                    <div className="text-3xl mb-2">{info.icon}</div>
                    <div className="font-bold text-gray-900">{info.title}</div>
                    <div className="text-xs text-gray-600 mt-1">{info.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Basic Info */}
          {step === 2 && role && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(3); }}>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">{roleInfo[role].icon}</span>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Register as {roleInfo[role].title}</h1>
                  <p className="text-gray-500 text-xs">Basic information</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="e.g. Jean Baptiste Nkurunziza"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number *</label>
                  <div className="flex gap-2">
                    <div className="flex items-center bg-gray-100 border border-gray-200 rounded-xl px-3 text-sm text-gray-600 whitespace-nowrap">
                      🇷🇼 +250
                    </div>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm(p => ({ ...p, phone: e.target.value.replace(/\D/g, "") }))}
                      placeholder="788 123 456"
                      className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">District *</label>
                  <select
                    required
                    value={form.district}
                    onChange={e => setForm(p => ({ ...p, district: e.target.value }))}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 bg-white"
                  >
                    <option value="">Select District</option>
                    {rwandaDistricts.map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sector</label>
                  <input
                    type="text"
                    value={form.sector}
                    onChange={e => setForm(p => ({ ...p, sector: e.target.value }))}
                    placeholder="e.g. Kinigi"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password *</label>
                  <input
                    required
                    type="password"
                    value={form.password}
                    onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                    placeholder="Min 8 characters"
                    minLength={8}
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="flex-1 border border-gray-200 text-gray-600 font-medium py-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors"
                >
                  Continue →
                </button>
              </div>
            </form>
          )}

          {/* Step 3: Role-specific info */}
          {step === 3 && role && (
            <form onSubmit={handleSubmit}>
              <h1 className="text-xl font-bold text-gray-900 mb-4">
                {role === "farmer" ? "Farm Details" :
                 role === "warehouse" ? "Warehouse Details" :
                 role === "seller" ? "Business Details" :
                 "Almost Done!"}
              </h1>

              {role === "farmer" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Crops You Grow (select all that apply)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {cropTypes.slice(0, 12).map(crop => (
                        <button
                          key={crop}
                          type="button"
                          onClick={() => handleCropToggle(crop)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                            form.cropTypes.includes(crop)
                              ? "bg-green-600 text-white border-green-600"
                              : "bg-white text-gray-600 border-gray-300 hover:border-green-400"
                          }`}
                        >
                          {crop}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Farm Size (hectares)</label>
                    <input
                      type="number"
                      placeholder="e.g. 2.5"
                      step="0.1"
                      min="0.1"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>
              )}

              {role === "warehouse" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Warehouse Name *</label>
                    <input
                      required
                      type="text"
                      value={form.businessName}
                      onChange={e => setForm(p => ({ ...p, businessName: e.target.value }))}
                      placeholder="e.g. Kigali Cold Storage"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Storage Capacity (kg)</label>
                    <input
                      type="number"
                      placeholder="e.g. 50000"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>
              )}

              {role === "seller" && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Business/Shop Name *</label>
                    <input
                      required
                      type="text"
                      value={form.businessName}
                      onChange={e => setForm(p => ({ ...p, businessName: e.target.value }))}
                      placeholder="e.g. Kimironko Fresh Market"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Market Location</label>
                    <input
                      type="text"
                      value={form.marketLocation}
                      onChange={e => setForm(p => ({ ...p, marketLocation: e.target.value }))}
                      placeholder="e.g. Kimironko Market, Kigali"
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>
                </div>
              )}

              {role === "buyer" && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
                  <div className="text-4xl mb-3">🎉</div>
                  <h3 className="font-bold text-green-800 mb-2">You&apos;re all set!</h3>
                  <p className="text-green-700 text-sm">
                    Your buyer account is ready. Start browsing fresh produce from local farmers across Rwanda.
                  </p>
                </div>
              )}

              {/* Payment Methods */}
              <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                <p className="text-sm font-medium text-gray-700 mb-2">Preferred Payment Method</p>
                <div className="flex gap-3">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="payment" value="mtn" defaultChecked className="accent-yellow-500" />
                    <span className="text-sm text-gray-700">📱 MTN MoMo</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="radio" name="payment" value="airtel" className="accent-red-500" />
                    <span className="text-sm text-gray-700">📱 Airtel Money</span>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="flex-1 border border-gray-200 text-gray-600 font-medium py-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
                >
                  {loading ? "Creating Account..." : "Create Account 🎉"}
                </button>
              </div>
            </form>
          )}

          <div className="mt-4 text-center text-sm text-gray-500">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-green-600 font-semibold hover:underline">
              Login here
            </Link>
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-4">
          🇷🇼 AgriChain Rwanda — Reducing post-harvest losses
        </p>
      </div>
    </div>
  );
}
