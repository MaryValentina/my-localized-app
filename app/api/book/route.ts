import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { BookingData, BookingResponse } from "@/types/booking";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as BookingData;
    console.info("[POST /api/book] incoming body:", body);
    const { name, email, date, time, message } = body;

    // Validation
    if (!name || !email || !date || !time) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        name,
        email,
        date: new Date(date),
        time,
        message: message || "",
      },
    });

    console.info("[POST /api/book] created booking id=", booking.id);
    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (error) {
    console.error("[POST /api/book] Booking error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Optional: GET handler to retrieve bookings
export async function GET() {
  try {
    const bookings = await prisma.booking.findMany({
      orderBy: {
        date: "asc",
      },
    });
    return NextResponse.json(bookings);
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
