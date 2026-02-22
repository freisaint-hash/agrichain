import { NextResponse } from "next/server";
import { mockDashboardSummary, mockProducts, mockWasteLogs, mockIoTReadings, mockUsers } from "@/lib/mockData";

// GET /api/dashboard/summary - Get dashboard summary stats
export async function GET() {
  try {
    const today = new Date();
    const threeDaysFromNow = new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000);

    const expiringProducts = mockProducts.filter(p => {
      const expiry = new Date(p.expiryDate);
      return expiry > today && expiry <= threeDaysFromNow;
    });

    const expiringQuantity = expiringProducts.reduce((sum, p) => sum + p.remainingQuantity, 0);
    const totalWaste = mockWasteLogs.reduce((sum, w) => sum + w.quantity, 0);
    const activeAlerts = mockIoTReadings.filter(r => r.alertTriggered).length;
    const activeFarmers = mockUsers.filter(u => u.role === "farmer" && u.status === "active").length;

    const summary = {
      ...mockDashboardSummary,
      expiringIn3Days: expiringQuantity,
      totalWaste,
      temperatureAlerts: activeAlerts,
      activeFarmers,
      lastUpdated: new Date().toISOString(),
    };

    return NextResponse.json({
      success: true,
      data: summary,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch dashboard summary" },
      { status: 500 }
    );
  }
}
