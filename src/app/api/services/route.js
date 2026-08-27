import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { connectDB } from "@/lib/mongodb";
import Service from "@/models/Service";
import { getSession } from "@/lib/auth";
import { ensureSeedData } from "@/lib/seed";

export async function GET() {
  try {
    await ensureSeedData();
    await connectDB();
    const services = await Service.find({ active: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return NextResponse.json({ services });
  } catch (error) {
    console.error("Get services error:", error);
    return NextResponse.json(
      { error: "Failed to fetch services", services: [] },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const body = await request.json();
    const { title, description, price, image, features, order, active } = body;

    if (!title || !description) {
      return NextResponse.json(
        { error: "Title and description are required" },
        { status: 400 }
      );
    }

    const service = await Service.create({
      title,
      description,
      price: price || "",
      image: image || "",
      features: Array.isArray(features)
        ? features
        : typeof features === "string"
          ? features
              .split(",")
              .map((f) => f.trim())
              .filter(Boolean)
          : [],
      order: Number(order) || 0,
      active: active !== false,
    });

    revalidatePath("/");
    return NextResponse.json({ service }, { status: 201 });
  } catch (error) {
    console.error("Create service error:", error);
    return NextResponse.json(
      { error: "Failed to create service" },
      { status: 500 }
    );
  }
}
