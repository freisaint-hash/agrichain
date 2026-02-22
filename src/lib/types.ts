// ============================================================
// AgriChain Rwanda - Type Definitions
// ============================================================

export type UserRole = "farmer" | "warehouse" | "seller" | "buyer" | "admin";

export interface User {
  id: string;
  name: string;
  phone: string;
  email?: string;
  role: UserRole;
  district: string;
  sector?: string;
  status: "active" | "pending" | "suspended";
  createdAt: string;
}

export interface Farm {
  id: string;
  farmerId: string;
  farmerName: string;
  cropTypes: string[];
  location: string;
  district: string;
  sector: string;
  sizeHectares: number;
}

export interface Product {
  id: string;
  name: string;
  farmerId: string;
  farmerName: string;
  farmLocation: string;
  batchNumber: string;
  quantity: number; // kg
  remainingQuantity: number; // kg
  pricePerKg: number; // RWF
  harvestDate: string;
  expiryDate: string;
  status: "available" | "reserved" | "sold" | "expired" | "spoiled";
  category: "grains" | "vegetables" | "fruits" | "legumes" | "tubers";
  imageUrl?: string;
  warehouseId?: string;
  warehouseName?: string;
  temperature?: number;
  humidity?: number;
}

export interface Order {
  id: string;
  buyerId: string;
  buyerName: string;
  sellerId: string;
  sellerName: string;
  items: OrderItem[];
  totalAmount: number; // RWF
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  paymentMethod: "mtn_momo" | "airtel_money" | "cash";
  orderStatus: "placed" | "confirmed" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: string;
  deliveryAddress: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  pricePerKg: number;
  subtotal: number;
}

export interface IoTReading {
  id: string;
  warehouseId: string;
  warehouseName: string;
  temperature: number; // Celsius
  humidity: number; // %
  weight: number; // kg
  timestamp: string;
  alertTriggered: boolean;
  alertType?: "temperature" | "humidity" | "weight";
}

export interface WasteLog {
  id: string;
  productId: string;
  productName: string;
  quantity: number; // kg
  reason: "expired" | "damaged" | "temperature" | "humidity" | "other";
  date: string;
  warehouseId: string;
}

export interface DashboardSummary {
  totalStock: number;
  expiringIn3Days: number;
  totalWaste: number;
  revenue: number;
  activeFarmers: number;
  activeOrders: number;
  temperatureAlerts: number;
}

export interface Warehouse {
  id: string;
  name: string;
  managerId: string;
  location: string;
  district: string;
  capacity: number; // kg
  currentStock: number; // kg
  temperature: number;
  humidity: number;
  status: "normal" | "warning" | "critical";
}

export interface Review {
  id: string;
  buyerId: string;
  buyerName: string;
  productId: string;
  rating: number; // 1-5
  comment: string;
  date: string;
}
