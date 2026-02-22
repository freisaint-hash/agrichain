"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

const demoAccounts = [
  { role: "farmer", name: "Jean Baptiste (Farmer)", phone: "+250788123456", href: "/farmer" },
  { role: "warehouse", name: "Emmanuel (Warehouse)", phone: "+250733456789", href: "/warehouse" },
  { role: "seller", name: "Claudine (Seller)", phone: "+250788567890", href: "/seller" },
  { role: "buyer", name: "Patrick (Buyer)", phone: "+250722678901", href: "/marketplace" },
  { role: "admin", name: "Admin", phone: "+250700000000", href: "/admin" },
];

export default function LoginPage() {
  const router = useRouter();
  const [loginMethod, setLoginMethod] = useState<"phone" | "email">("phone");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendOTP = async () => {
    if (!phone) { setError("Please enter your phone number"); return; }
    setLoading(true);
    setError("");
    // Simulate OTP send
    await new Promise(r => setTimeout(r, 1000));
    setOtpSent(true);
    setLoading(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    await new Promise(r => setTimeout(r, 800));

    // Demo: route based on phone number
    const account = demoAccounts.find(a => a.phone === phone);
    if (account) {
      router.push(account.href);
    } else if (loginMethod === "email") {
      router.push("/marketplace");
    } else {
      setError("Phone number not found. Try a demo account below.");
    }
    setLoading(false);
  };

  const handleDemoLogin = (href: string) => {
    router.push(href);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-green-700 font-bold text-2xl">
            <span className="text-3xl">🌿</span>
            AgriChain Rwanda
          </Link>
          <p className="text-gray-600 mt-2 text-sm">Smart Food Supply Chain Management</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h1>
          <p className="text-gray-500 text-sm mb-6">Login to your AgriChain account</p>

          {/* Login Method Toggle */}
          <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
            <button
              onClick={() => setLoginMethod("phone")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                loginMethod === "phone" ? "bg-white text-green-700 shadow-sm" : "text-gray-500"
              }`}
            >
              📱 Phone (SMS OTP)
            </button>
            <button
              onClick={() => setLoginMethod("email")}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                loginMethod === "email" ? "bg-white text-green-700 shadow-sm" : "text-gray-500"
              }`}
            >
              📧 Email
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm mb-4 flex items-center gap-2">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {loginMethod === "phone" ? (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone Number
                  </label>
                  <div className="flex gap-2">
                    <div className="flex items-center bg-gray-100 border border-gray-200 rounded-xl px-3 text-sm text-gray-600 whitespace-nowrap">
                      🇷🇼 +250
                    </div>
                    <input
                      type="tel"
                      value={phone.replace("+250", "")}
                      onChange={(e) => setPhone("+250" + e.target.value.replace(/\D/g, ""))}
                      placeholder="788 123 456"
                      className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {!otpSent ? (
                  <button
                    type="button"
                    onClick={handleSendOTP}
                    disabled={loading}
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
                  >
                    {loading ? "Sending OTP..." : "Send OTP via SMS"}
                  </button>
                ) : (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Enter OTP Code
                      </label>
                      <input
                        type="text"
                        value={otp}
                        onChange={(e) => setOtp(e.target.value)}
                        placeholder="Enter 6-digit OTP"
                        maxLength={6}
                        className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 text-center text-lg tracking-widest"
                      />
                      <p className="text-xs text-gray-500 mt-1">OTP sent to {phone}</p>
                    </div>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
                    >
                      {loading ? "Verifying..." : "Verify & Login"}
                    </button>
                  </>
                )}
              </>
            ) : (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors disabled:opacity-50"
                >
                  {loading ? "Logging in..." : "Login"}
                </button>
              </>
            )}
          </form>

          <div className="mt-4 text-center text-sm text-gray-500">
            Don&apos;t have an account?{" "}
            <Link href="/auth/register" className="text-green-600 font-semibold hover:underline">
              Register here
            </Link>
          </div>
        </div>

        {/* Demo Accounts */}
        <div className="mt-6 bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-semibold text-gray-700 text-sm mb-3 flex items-center gap-2">
            <span>🎯</span> Quick Demo Access
          </h3>
          <div className="space-y-2">
            {demoAccounts.map((account) => (
              <button
                key={account.role}
                onClick={() => handleDemoLogin(account.href)}
                className="w-full flex items-center justify-between bg-gray-50 hover:bg-green-50 border border-gray-200 hover:border-green-300 rounded-xl px-4 py-2.5 text-sm transition-colors"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">
                    {account.role === "farmer" ? "👨‍🌾" :
                     account.role === "warehouse" ? "🏭" :
                     account.role === "seller" ? "🛒" :
                     account.role === "buyer" ? "👤" : "🛠️"}
                  </span>
                  <div className="text-left">
                    <div className="font-medium text-gray-800">{account.name}</div>
                    <div className="text-xs text-gray-500">{account.phone}</div>
                  </div>
                </div>
                <span className="text-green-600 text-xs font-medium">Enter →</span>
              </button>
            ))}
          </div>
        </div>

        <p className="text-center text-xs text-gray-500 mt-4">
          🇷🇼 AgriChain Rwanda — Reducing post-harvest losses
        </p>
      </div>
    </div>
  );
}
