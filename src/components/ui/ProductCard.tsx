import type { Product } from "@/lib/types";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
  showActions?: boolean;
  onAddToCart?: (product: Product) => void;
}

function getFreshnessStatus(expiryDate: string): { label: string; color: string; days: number } {
  const today = new Date();
  const expiry = new Date(expiryDate);
  const diffMs = expiry.getTime() - today.getTime();
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays <= 0) return { label: "Expired", color: "badge-danger", days: diffDays };
  if (diffDays <= 3) return { label: `Expires in ${diffDays}d`, color: "badge-danger", days: diffDays };
  if (diffDays <= 7) return { label: `${diffDays} days left`, color: "badge-warning", days: diffDays };
  return { label: "Fresh", color: "badge-fresh", days: diffDays };
}

const categoryEmoji: Record<string, string> = {
  grains: "🌽",
  vegetables: "🥬",
  fruits: "🍎",
  legumes: "🫘",
  tubers: "🥔",
};

export default function ProductCard({ product, showActions = true, onAddToCart }: ProductCardProps) {
  const freshness = getFreshnessStatus(product.expiryDate);

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden card-hover shadow-sm">
      {/* Product Image / Category Banner */}
      <div className="bg-gradient-to-br from-green-100 to-green-200 h-32 flex items-center justify-center relative">
        <span className="text-6xl">{categoryEmoji[product.category] || "🌾"}</span>
        <div className="absolute top-2 right-2">
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${freshness.color}`}>
            {freshness.label}
          </span>
        </div>
        {product.temperature !== undefined && (
          <div className="absolute bottom-2 left-2 bg-white/80 rounded-full px-2 py-0.5 text-xs flex items-center gap-1">
            <span>🌡️</span>
            <span>{product.temperature}°C</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-bold text-gray-900 text-lg leading-tight">{product.name}</h3>
          <span className="text-green-700 font-bold text-sm whitespace-nowrap ml-2">
            {product.pricePerKg.toLocaleString()} RWF/kg
          </span>
        </div>

        {/* Farm Origin */}
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
          <span>📍</span>
          <span>{product.farmLocation}</span>
        </div>

        {/* Farmer */}
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
          <span>👨‍🌾</span>
          <span>{product.farmerName}</span>
        </div>

        {/* Stock & Dates */}
        <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
          <div className="bg-gray-50 rounded-lg p-2">
            <div className="text-gray-500">Available</div>
            <div className="font-semibold text-gray-800">{product.remainingQuantity.toLocaleString()} kg</div>
          </div>
          <div className="bg-gray-50 rounded-lg p-2">
            <div className="text-gray-500">Harvested</div>
            <div className="font-semibold text-gray-800">{new Date(product.harvestDate).toLocaleDateString("en-RW", { day: "numeric", month: "short" })}</div>
          </div>
        </div>

        {/* Batch Number */}
        <div className="text-xs text-gray-400 mb-3">
          Batch: {product.batchNumber}
        </div>

        {/* Warehouse */}
        {product.warehouseName && (
          <div className="flex items-center gap-1 text-xs text-blue-600 mb-3">
            <span>🏭</span>
            <span>{product.warehouseName}</span>
          </div>
        )}

        {/* Actions */}
        {showActions && (
          <div className="flex gap-2">
            <button
              onClick={() => onAddToCart?.(product)}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm font-medium py-2 px-3 rounded-lg transition-colors"
            >
              Add to Cart
            </button>
            <Link
              href={`/marketplace/${product.id}`}
              className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Details
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
