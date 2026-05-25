import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email, subject, message } = await request.json();
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message required" }, { status: 400 });
    }
    return NextResponse.json({ success: true, message: "Message received. We'll get back to you." });
  } catch {
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
