import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-green-700 text-white shadow-lg sticky top-0 z-50">
        <div className="container-app">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2 font-bold text-xl">
              <span className="text-2xl">🌿</span>
              <span>AgriChain Rwanda</span>
            </div>
            <div className="hidden md:flex items-center gap-4 text-sm">
              <a href="#features" className="hover:text-green-200 transition-colors">Features</a>
              <a href="#roles" className="hover:text-green-200 transition-colors">Who It&apos;s For</a>
              <a href="#iot" className="hover:text-green-200 transition-colors">IoT</a>
              <Link href="/auth/login" className="bg-white text-green-700 font-semibold px-4 py-2 rounded-lg hover:bg-green-50 transition-colors">
                Login
              </Link>
              <Link href="/auth/register" className="bg-green-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-green-400 transition-colors">
                Register
              </Link>
            </div>
            <div className="md:hidden flex gap-2">
              <Link href="/auth/login" className="bg-white text-green-700 text-sm font-semibold px-3 py-1.5 rounded-lg">Login</Link>
              <Link href="/auth/register" className="bg-green-500 text-white text-sm font-semibold px-3 py-1.5 rounded-lg">Register</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-700 via-green-600 to-green-800 text-white py-20 px-4 relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-9xl">🌾</div>
          <div className="absolute top-20 right-20 text-8xl">🥬</div>
          <div className="absolute bottom-10 left-1/4 text-7xl">🥔</div>
          <div className="absolute bottom-20 right-1/3 text-8xl">🌽</div>
        </div>

        <div className="container-app relative z-10">
          <div className="max-w-3xl">
            {/* Rwanda flag colors accent */}
            <div className="flex gap-1 mb-6">
              <div className="h-1 w-16 bg-blue-400 rounded"></div>
              <div className="h-1 w-16 bg-yellow-400 rounded"></div>
              <div className="h-1 w-16 bg-green-300 rounded"></div>
            </div>

            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm mb-6">
              <span>🇷🇼</span>
              <span>Made for Rwanda&apos;s Agricultural Ecosystem</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Smart Food Supply
              <span className="block text-yellow-300">Chain Management</span>
            </h1>

            <p className="text-xl text-green-100 mb-8 max-w-2xl leading-relaxed">
              Connecting smallholder farmers, warehouses, sellers, and buyers across Rwanda.
              Reduce post-harvest losses with real-time IoT monitoring and seamless mobile money payments.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link
                href="/auth/register"
                className="bg-yellow-400 text-green-900 font-bold px-8 py-4 rounded-xl hover:bg-yellow-300 transition-colors text-lg shadow-lg"
              >
                Get Started Free →
              </Link>
              <Link
                href="/marketplace"
                className="bg-white/20 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/30 transition-colors text-lg border border-white/30"
              >
                Browse Marketplace
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { value: "48+", label: "Active Farmers" },
                { value: "3", label: "Warehouses" },
                { value: "67,750 kg", label: "Total Stock" },
                { value: "0%", label: "Data Loss" },
              ].map((stat) => (
                <div key={stat.label} className="bg-white/15 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold text-yellow-300">{stat.value}</div>
                  <div className="text-xs text-green-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="container-app">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything You Need to Manage Food Supply
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From farm to table — track every step of your produce journey with our comprehensive platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: "📡",
                title: "IoT Monitoring",
                desc: "Real-time temperature & humidity tracking using DHT22 sensors. Get SMS alerts when conditions exceed safe ranges.",
                color: "bg-blue-50 border-blue-200",
                iconBg: "bg-blue-100",
              },
              {
                icon: "🌾",
                title: "Farm to Market Traceability",
                desc: "Every product is tracked from harvest date, farm location, to final sale. Full transparency for buyers.",
                color: "bg-green-50 border-green-200",
                iconBg: "bg-green-100",
              },
              {
                icon: "📱",
                title: "Mobile Money Payments",
                desc: "Integrated MTN Mobile Money & Airtel Money for seamless transactions. No bank account needed.",
                color: "bg-yellow-50 border-yellow-200",
                iconBg: "bg-yellow-100",
              },
              {
                icon: "⚠️",
                title: "Waste Reduction Alerts",
                desc: "Automatic alerts for products expiring in 3 days. Reduce post-harvest losses with proactive management.",
                color: "bg-orange-50 border-orange-200",
                iconBg: "bg-orange-100",
              },
              {
                icon: "📊",
                title: "Analytics Dashboard",
                desc: "Track revenue, stock levels, waste logs, and temperature history. Make data-driven decisions.",
                color: "bg-purple-50 border-purple-200",
                iconBg: "bg-purple-100",
              },
              {
                icon: "🤝",
                title: "Cooperative Support",
                desc: "Designed for cooperatives and aggregators. Manage multiple farmers and bulk orders efficiently.",
                color: "bg-teal-50 border-teal-200",
                iconBg: "bg-teal-100",
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className={`${feature.color} border rounded-xl p-6 card-hover`}
              >
                <div className={`${feature.iconBg} w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* User Roles Section */}
      <section id="roles" className="py-20 bg-white">
        <div className="container-app">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Built for Every Role in the Chain
            </h2>
            <p className="text-gray-600">One platform, five roles — everyone connected.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                role: "Farmer",
                icon: "👨‍🌾",
                color: "bg-green-600",
                features: ["Register products", "Track deliveries", "View warehouse temps", "Accept bulk orders"],
                href: "/farmer",
              },
              {
                role: "Warehouse",
                icon: "🏭",
                color: "bg-blue-600",
                features: ["IoT monitoring", "Batch management", "Spoilage tracking", "PDF reports"],
                href: "/warehouse",
              },
              {
                role: "Seller",
                icon: "🛒",
                color: "bg-orange-500",
                features: ["Order from warehouse", "Manage stock", "Set retail prices", "Track expiry"],
                href: "/seller",
              },
              {
                role: "Buyer",
                icon: "👤",
                color: "bg-purple-600",
                features: ["Browse marketplace", "View farm origin", "Mobile money pay", "Rate products"],
                href: "/marketplace",
              },
              {
                role: "Admin",
                icon: "🛠️",
                color: "bg-gray-700",
                features: ["Approve users", "Monitor waste", "View analytics", "Manage alerts"],
                href: "/admin",
              },
            ].map((role) => (
              <Link
                key={role.role}
                href={role.href}
                className="group border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className={`${role.color} text-white p-4 text-center`}>
                  <div className="text-4xl mb-2">{role.icon}</div>
                  <div className="font-bold text-lg">{role.role}</div>
                </div>
                <div className="p-4">
                  <ul className="space-y-1">
                    {role.features.map((f) => (
                      <li key={f} className="text-xs text-gray-600 flex items-center gap-1">
                        <span className="text-green-500">✓</span> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 text-xs text-green-600 font-medium group-hover:underline">
                    Go to {role.role} →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* IoT Section */}
      <section id="iot" className="py-20 bg-gradient-to-br from-blue-900 to-blue-700 text-white">
        <div className="container-app">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-2 text-sm mb-6">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                <span>Live IoT Monitoring</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Smart Warehouse Monitoring with IoT
              </h2>
              <p className="text-blue-200 mb-8 leading-relaxed">
                Using DHT22 sensors, load cells, and ESP32/Raspberry Pi devices connected via GSM (SIM800L)
                for rural areas without WiFi. Data sent via MQTT or HTTP API.
              </p>
              <div className="space-y-4">
                {[
                  { icon: "🌡️", title: "Temperature Monitoring", desc: "Real-time alerts when temp exceeds safe range" },
                  { icon: "💧", title: "Humidity Control", desc: "Prevent mold and spoilage with humidity tracking" },
                  { icon: "⚖️", title: "Weight Sensors", desc: "Automatic stock updates via load cell readings" },
                  { icon: "📲", title: "SMS Alerts", desc: "Instant SMS to warehouse manager via GSM module" },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-3">
                    <div className="bg-white/20 rounded-lg p-2 text-xl flex-shrink-0">{item.icon}</div>
                    <div>
                      <div className="font-semibold">{item.title}</div>
                      <div className="text-blue-200 text-sm">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* IoT Dashboard Preview */}
            <div className="bg-white/10 rounded-2xl p-6 border border-white/20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold">Kigali Central Cold Storage</h3>
                <span className="bg-green-400 text-green-900 text-xs font-bold px-2 py-1 rounded-full">NORMAL</span>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <div className="text-3xl font-bold text-blue-300">8.2°C</div>
                  <div className="text-xs text-blue-200">Temperature</div>
                  <div className="text-xs text-green-300 mt-1">✓ Safe (0-15°C)</div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <div className="text-3xl font-bold text-cyan-300">65%</div>
                  <div className="text-xs text-blue-200">Humidity</div>
                  <div className="text-xs text-green-300 mt-1">✓ Safe (50-75%)</div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <div className="text-3xl font-bold text-yellow-300">32.4t</div>
                  <div className="text-xs text-blue-200">Stock Weight</div>
                  <div className="text-xs text-blue-200 mt-1">of 50t capacity</div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 text-center">
                  <div className="text-3xl font-bold text-green-300">0</div>
                  <div className="text-xs text-blue-200">Active Alerts</div>
                  <div className="text-xs text-green-300 mt-1">✓ All clear</div>
                </div>
              </div>

              {/* Mini chart */}
              <div className="bg-white/10 rounded-xl p-3">
                <div className="text-xs text-blue-200 mb-2">Temperature (last 6h)</div>
                <div className="flex items-end gap-1 h-12">
                  {[9.1, 8.8, 8.5, 8.3, 8.2, 8.2].map((temp, i) => (
                    <div
                      key={i}
                      className="flex-1 bg-blue-400 rounded-t opacity-80"
                      style={{ height: `${((temp - 6) / 6) * 100}%` }}
                      title={`${temp}°C`}
                    ></div>
                  ))}
                </div>
              </div>

              <Link
                href="/warehouse/iot"
                className="mt-4 block text-center bg-white/20 hover:bg-white/30 rounded-xl py-2 text-sm font-medium transition-colors"
              >
                View Full IoT Dashboard →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Rwanda Districts Coverage */}
      <section className="py-16 bg-green-50">
        <div className="container-app">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Covering All 30 Districts of Rwanda
            </h2>
            <p className="text-gray-600">From Musanze to Nyagatare, we connect farmers across the country.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {["Musanze", "Nyagatare", "Kigali", "Huye", "Rubavu", "Rwamagana", "Kayonza", "Bugesera", "Muhanga", "Karongi"].map((district) => (
              <span key={district} className="bg-white border border-green-200 text-green-700 text-sm px-3 py-1.5 rounded-full font-medium">
                📍 {district}
              </span>
            ))}
            <span className="bg-green-100 border border-green-300 text-green-800 text-sm px-3 py-1.5 rounded-full font-medium">
              +20 more districts
            </span>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-700 text-white">
        <div className="container-app text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Rwanda&apos;s Food Supply Chain?
          </h2>
          <p className="text-green-200 text-lg mb-8 max-w-2xl mx-auto">
            Join hundreds of farmers, warehouses, and sellers already using AgriChain Rwanda.
            Register today — it&apos;s free for farmers.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/auth/register"
              className="bg-yellow-400 text-green-900 font-bold px-10 py-4 rounded-xl hover:bg-yellow-300 transition-colors text-lg shadow-lg"
            >
              Register as Farmer 👨‍🌾
            </Link>
            <Link
              href="/marketplace"
              className="bg-white/20 text-white font-semibold px-10 py-4 rounded-xl hover:bg-white/30 transition-colors text-lg border border-white/30"
            >
              Shop Fresh Produce 🛒
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container-app">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 text-white font-bold text-lg mb-3">
                <span>🌿</span> AgriChain Rwanda
              </div>
              <p className="text-sm leading-relaxed">
                Smart Food Supply Chain Management System for Rwanda&apos;s agricultural ecosystem.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/farmer" className="hover:text-white transition-colors">Farmer Portal</Link></li>
                <li><Link href="/warehouse" className="hover:text-white transition-colors">Warehouse Manager</Link></li>
                <li><Link href="/seller" className="hover:text-white transition-colors">Seller Dashboard</Link></li>
                <li><Link href="/marketplace" className="hover:text-white transition-colors">Marketplace</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Technology</h4>
              <ul className="space-y-2 text-sm">
                <li>IoT Sensors (DHT22)</li>
                <li>ESP32 / Raspberry Pi</li>
                <li>GSM SIM800L</li>
                <li>MQTT / REST API</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-3">Payments</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-yellow-400 rounded-full"></span>
                  MTN Mobile Money
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-red-400 rounded-full"></span>
                  Airtel Money Rwanda
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 text-center text-sm">
            <p>© 2024 AgriChain Rwanda. Built to reduce post-harvest losses in Rwanda. 🇷🇼</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
