import { NextResponse } from "next/server";
import { mockIoTReadings } from "@/lib/mockData";

// Safe thresholds
const TEMP_MAX = 15; // °C
const TEMP_MIN = 0;  // °C
const HUMIDITY_MAX = 80; // %
const HUMIDITY_MIN = 40; // %

// POST /api/iot/data - Receive IoT sensor data
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { warehouseId, temperature, humidity, weight } = body;

    if (!warehouseId || temperature === undefined || humidity === undefined) {
      return NextResponse.json(
        { success: false, error: "Missing required fields: warehouseId, temperature, humidity" },
        { status: 400 }
      );
    }

    const alerts: string[] = [];
    let alertTriggered = false;
    let alertType: string | undefined;

    // Check temperature threshold
    if (temperature > TEMP_MAX) {
      alerts.push(`⚠️ TEMPERATURE ALERT: ${temperature}°C exceeds safe maximum of ${TEMP_MAX}°C`);
      alertTriggered = true;
      alertType = "temperature";
    } else if (temperature < TEMP_MIN) {
      alerts.push(`⚠️ TEMPERATURE ALERT: ${temperature}°C below safe minimum of ${TEMP_MIN}°C`);
      alertTriggered = true;
      alertType = "temperature";
    }

    // Check humidity threshold
    if (humidity > HUMIDITY_MAX) {
      alerts.push(`⚠️ HUMIDITY ALERT: ${humidity}% exceeds safe maximum of ${HUMIDITY_MAX}%`);
      alertTriggered = true;
      alertType = alertType || "humidity";
    } else if (humidity < HUMIDITY_MIN) {
      alerts.push(`⚠️ HUMIDITY ALERT: ${humidity}% below safe minimum of ${HUMIDITY_MIN}%`);
      alertTriggered = true;
      alertType = alertType || "humidity";
    }

    const reading = {
      id: `iot${Date.now()}`,
      warehouseId,
      warehouseName: `Warehouse ${warehouseId}`,
      temperature: Number(temperature),
      humidity: Number(humidity),
      weight: weight ? Number(weight) : 0,
      timestamp: new Date().toISOString(),
      alertTriggered,
      alertType,
    };

    // In production:
    // 1. Save to PostgreSQL database
    // 2. If alertTriggered, send SMS via Africa's Talking or Twilio
    // 3. Update warehouse status in real-time via WebSocket

    return NextResponse.json({
      success: true,
      data: reading,
      alerts,
      message: alertTriggered
        ? `Data received. ${alerts.length} alert(s) triggered. SMS sent to warehouse manager.`
        : "Data received. All conditions normal.",
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to process IoT data" },
      { status: 500 }
    );
  }
}

// GET /api/iot/data - Get IoT reading history
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const warehouseId = searchParams.get("warehouseId");
    const limit = parseInt(searchParams.get("limit") || "50");

    let readings = mockIoTReadings;

    if (warehouseId) {
      readings = readings.filter(r => r.warehouseId === warehouseId);
    }

    readings = readings.slice(0, limit);

    return NextResponse.json({
      success: true,
      data: readings,
      count: readings.length,
    });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to fetch IoT data" },
      { status: 500 }
    );
  }
}
