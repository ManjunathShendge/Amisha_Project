import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { demoBookings } from "@/db/schema";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { parentName, studentName, email, phone, studentClass, subjects, message } = body;

    if (!parentName || !studentName || !email || !phone || !studentClass || !subjects) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    const result = await db.insert(demoBookings).values({
      parentName,
      studentName,
      email,
      phone,
      studentClass,
      subjects,
      message: message || null,
    }).returning();

    return NextResponse.json({ success: true, data: result[0] }, { status: 201 });
  } catch (error) {
    console.error("Demo booking error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit booking" },
      { status: 500 }
    );
  }
}
