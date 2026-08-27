import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/mongodb";
import Admin from "@/models/Admin";
import { createToken, setAuthCookie } from "@/lib/auth";
import { ensureSeedData } from "@/lib/seed";

export async function POST(request) {
  try {
    await ensureSeedData();
    await connectDB();

    const { email, password } = await request.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const admin = await Admin.findOne({ email: email.toLowerCase() });
    if (!admin) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    const token = await createToken({
      sub: admin._id.toString(),
      email: admin.email,
      name: admin.name,
    });
    await setAuthCookie(token);

    return NextResponse.json({
      success: true,
      admin: { email: admin.email, name: admin.name },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Login failed. Check MongoDB connection." },
      { status: 500 }
    );
  }
}
