import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";
import { getSession } from "@/lib/auth";
import { ensureSeedData } from "@/lib/seed";

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await ensureSeedData();
    await connectDB();
    const services = await Service.find().sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({ services });
  } catch (error) {
    console.error("Admin services error:", error);
    return NextResponse.json(
      { error: "Failed to fetch services" },
      { status: 500 }
    );
  }
}
