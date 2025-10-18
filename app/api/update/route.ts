import { type NextRequest, NextResponse } from "next/server";
import ShopStatus from "@/lib/models/ShopStatus";
import dbConnect from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const { date, status, reason } = await request.json();

    if (!date || !status) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    if (!["open", "closed"].includes(status)) {
      return NextResponse.json({ error: "Invalid status" }, { status: 400 });
    }

    const dateObj = new Date(date);
    dateObj.setHours(0, 0, 0, 0);

    const updated = await ShopStatus.findOneAndUpdate(
      { date: dateObj },
      { status, reason: reason || "" },
      { upsert: true, new: true }
    );

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Error updating status:", error);
    return NextResponse.json(
      { error: "Failed to update status" },
      { status: 500 }
    );
  }
}
