"use client";

import Link from "next/link";
import { useState } from "react";

interface NavbarProps {
  role?: "farmer" | "warehouse" | "seller" | "buyer" | "admin" | null;
  userName?: string;
}

const navLinks = {
  farmer: [
    { href: "/farmer", label: "Dashboard", icon: "🏠" },
    { href: "/farmer/products", label: "My Products", icon: "🌾" },
    { href: "/farmer/orders", label: "Orders", icon: "📦" },
    { href: "/farmer/warehouse", label: "Warehouse", icon: "🏭" },
  ],
  warehouse: [
    { href: "/warehouse", label: "Dashboard", icon: "🏠" },
    { href: "/warehouse/inventory", label: "Inventory", icon: "📋" },
    { href: "/warehouse/iot", label: "IoT Monitor", icon: "📡" },
    { href: "/warehouse/reports", label: "Reports", icon: "📊" },
  ],
  seller: [
    { href: "/seller", label: "Dashboard", icon: "🏠" },
    { href: "/seller/stock", label: "My Stock", icon: "🛒" },
    { href: "/seller/orders", label: "Orders", icon: "📦" },
    { href: "/marketplace", label: "Marketplace", icon: "🏪" },
  ],
  buyer: [
    { href: "/marketplace", label: "Marketplace", icon: "🏪" },
    { href: "/buyer/orders", label: "My Orders", icon: "📦" },
    { href: "/buyer/cart", label: "Cart", icon: "🛒" },
  ],
  admin: [
    { href: "/admin", label: "Dashboard", icon: "🏠" },
    { href: "/admin/users", label: "Users", icon: "👥" },
    { href: "/admin/products", label: "Products", icon: "🌾" },
    { href: "/admin/analytics", label: "Analytics", icon: "📊" },
    { href: "/admin/iot", label: "IoT Alerts", icon: "📡" },
  ],
};

export default function Navbar({ role, userName }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = role ? navLinks[role] : [];

  const roleColors = {
    farmer: "bg-green-700",
    warehouse: "bg-blue-700",
    seller: "bg-orange-600",
    buyer: "bg-purple-700",
    admin: "bg-gray-800",
  };

  const bgColor = role ? roleColors[role] : "bg-green-700";

  return (
    <nav className={`${bgColor} text-white shadow-lg sticky top-0 z-50`}>
      <div className="container-app">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="text-2xl">🌿</span>
            <span className="hidden sm:block">AgriChain Rwanda</span>
            <span className="sm:hidden">AgriChain</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-1 px-3 py-2 rounded-lg hover:bg-white/20 transition-colors text-sm font-medium"
              >
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            ))}
          </div>

          {/* User Info & Mobile Menu */}
          <div className="flex items-center gap-3">
            {userName && (
              <div className="hidden sm:flex items-center gap-2 bg-white/20 rounded-full px-3 py-1 text-sm">
                <span>👤</span>
                <span className="max-w-24 truncate">{userName}</span>
              </div>
            )}
            {role && (
              <span className="hidden sm:block text-xs bg-white/30 px-2 py-1 rounded-full capitalize">
                {role}
              </span>
            )}
            <Link
              href="/auth/login"
              className="hidden sm:block text-sm bg-white/20 hover:bg-white/30 px-3 py-1.5 rounded-lg transition-colors"
            >
              {userName ? "Logout" : "Login"}
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/20 transition-colors"
              aria-label="Toggle menu"
            >
              <div className="w-5 h-0.5 bg-white mb-1"></div>
              <div className="w-5 h-0.5 bg-white mb-1"></div>
              <div className="w-5 h-0.5 bg-white"></div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden pb-4 border-t border-white/20 mt-2 pt-2">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 px-3 py-2.5 rounded-lg hover:bg-white/20 transition-colors text-sm"
              >
                <span>{link.icon}</span>
                <span>{link.label}</span>
              </Link>
            ))}
            <div className="mt-2 pt-2 border-t border-white/20">
              <Link
                href="/auth/login"
                className="flex items-center gap-2 px-3 py-2.5 text-sm"
              >
                <span>🔐</span>
                <span>{userName ? "Logout" : "Login"}</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
