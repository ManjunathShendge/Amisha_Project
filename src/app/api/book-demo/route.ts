import { NextRequest, NextResponse } from "next/server";

const GOOGLE_SCRIPT_URL = process.env.GOOGLE_SCRIPT_URL!;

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

    const scriptRes = await fetch(GOOGLE_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        parentName,
        studentName,
        email,
        phone,
        studentClass,
        subjects,
        message: message || "",
        formType: "demo",
      }),
    });

    const scriptData = await scriptRes.json();

    if (!scriptData.success) {
      return NextResponse.json(
        { success: false, error: scriptData.error || "Failed to submit booking" },
        { status: 500 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: {
          parentName,
          studentName,
          email,
          phone,
          studentClass,
          subjects,
          message: message || null,
        },
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Demo booking error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Failed to submit booking" },
      { status: 500 }
    );
  }
}