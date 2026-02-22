import { NextResponse } from "next/server";
import { mockProducts } from "@/lib/mockData";

// GET /api/products - List all products
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const district = searchParams.get("district");
    const status = searchParams.get("status") || "available";

    let products = mockProducts;

    if (category && category !== "all") {
      products = products.filter(p => p.category === category);
    }

    if (district && district !== "all") {
      products = products.filter(p => p.farmLocation.includes(district));
    }

    if (status) {
      products = products.filter(p => p.status === status);
    }

    return NextResponse.json({
      success: true,
      data: products,
      count: products.length,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch products" },
      { status: 500 }
    );
  }
}

// POST /api/products - Create new product
export async function POST(request: Request) {
  try {
    const body = await request.json();

    const { name, farmerId, quantity, pricePerKg, harvestDate, shelfLifeDays, category } = body;

    if (!name || !farmerId || !quantity || !pricePerKg || !harvestDate) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: name, farmerId, quantity, pricePerKg, harvestDate" },
        { status: 400 }
      );
    }

    const expiryDate = new Date(harvestDate);
    expiryDate.setDate(expiryDate.getDate() + (shelfLifeDays || 14));

    const newProduct = {
      id: `p${Date.now()}`,
      name,
      farmerId,
      farmerName: "Demo Farmer",
      farmLocation: "Rwanda",
      batchNumber: `BATCH-${new Date().getFullYear()}-${Math.floor(Math.random() * 1000).toString().padStart(3, "0")}`,
      quantity: Number(quantity),
      remainingQuantity: Number(quantity),
      pricePerKg: Number(pricePerKg),
      harvestDate,
      expiryDate: expiryDate.toISOString().split("T")[0],
      status: "available" as const,
      category: category || "vegetables",
    };

    return NextResponse.json({
      success: true,
      data: newProduct,
      message: "Product created successfully",
    }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to create product" },
      { status: 500 }
    );
  }
}
