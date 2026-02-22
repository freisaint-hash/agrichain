import { NextResponse } from "next/server";
import { mockOrders } from "@/lib/mockData";

// GET /api/orders - List orders
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const buyerId = searchParams.get("buyerId");
    const sellerId = searchParams.get("sellerId");
    const status = searchParams.get("status");

    let orders = mockOrders;

    if (buyerId) orders = orders.filter(o => o.buyerId === buyerId);
    if (sellerId) orders = orders.filter(o => o.sellerId === sellerId);
    if (status) orders = orders.filter(o => o.orderStatus === status);

    return NextResponse.json({
      success: true,
      data: orders,
      count: orders.length,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch orders" },
      { status: 500 }
    );
  }
}

// POST /api/orders - Create new order
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { buyerId, sellerId, items, paymentMethod, deliveryAddress } = body;

    if (!buyerId || !sellerId || !items || !items.length) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: buyerId, sellerId, items" },
        { status: 400 }
      );
    }

    const totalAmount = items.reduce(
      (sum: number, item: { quantity: number; pricePerKg: number }) =>
        sum + item.quantity * item.pricePerKg,
      0
    );

    const newOrder = {
      id: `ord${Date.now()}`,
      buyerId,
      buyerName: "Demo Buyer",
      sellerId,
      sellerName: "Demo Seller",
      items,
      totalAmount,
      paymentStatus: "pending" as const,
      paymentMethod: paymentMethod || "mtn_momo",
      orderStatus: "placed" as const,
      createdAt: new Date().toISOString().split("T")[0],
      deliveryAddress: deliveryAddress || "Kigali, Rwanda",
    };

    // In production: trigger Mobile Money payment request here
    // MTN MoMo API: POST /collection/v1_0/requesttopay
    // Airtel Money API: POST /merchant/v1/payments/

    return NextResponse.json({
      success: true,
      data: newOrder,
      message: "Order placed successfully. Payment request sent.",
      paymentInstructions: `Please approve the ${paymentMethod === "mtn_momo" ? "MTN Mobile Money" : "Airtel Money"} payment request on your phone.`,
    }, { status: 201 });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to create order" },
      { status: 500 }
    );
  }
}
