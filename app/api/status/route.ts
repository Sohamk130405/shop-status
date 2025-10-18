import { type NextRequest, NextResponse } from "next/server";
import ShopStatus from "@/lib/models/ShopStatus";
import dbConnect from "@/lib/db";

export async function GET(request: NextRequest) {
  try {
    await dbConnect();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const statuses = await ShopStatus.find({
      date: {
        $gte: today,
        $lt: new Date(tomorrow.getTime() + 24 * 60 * 60 * 1000),
      },
    }).sort({ date: 1 });

    const todayStatus = statuses.find(
      (s) => s.date.getTime() === today.getTime()
    ) || {
      date: today,
      status: "open",
      reason: "",
    };

    const tomorrowStatus = statuses.find(
      (s) => s.date.getTime() === tomorrow.getTime()
    ) || {
      date: tomorrow,
      status: "open",
      reason: "",
    };

    return NextResponse.json({
      today: todayStatus,
      tomorrow: tomorrowStatus,
    });
  } catch (error) {
    console.error("Error fetching status:", error);
    return NextResponse.json(
      { error: "Failed to fetch status" },
      { status: 500 }
    );
  }
}
