import { NextRequest, NextResponse } from "next/server";

const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL!;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 },
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 },
      );
    }

    const scriptRes = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        email,
        phone: phone || "",
        subject,
        message,
      }),
    });

    const scriptData = await scriptRes.json();

    if (!scriptData.success) {
      return NextResponse.json(
        {
          success: false,
          error: scriptData.error || "Failed to submit message",
        },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: { name, email, phone: phone || null, subject, message },
      },
      { status: 201 },
    );
  } catch (error: any) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to submit message" },
      { status: 500 },
    );
  }
}
