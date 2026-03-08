import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";
import { db } from "@/db/connect";

const SUCCESS_REDIRECT = `${process.env.NEXT_PUBLIC_SITE_URL}/unsubscribe/success`;

export async function GET(req: NextRequest) {
  const subscriberId = req.nextUrl.searchParams.get("subscriberId");

  try {
    if (subscriberId) {
      // Delete the subscriber from the database
      await db.subscriber.deleteMany({
        where: {
          id: subscriberId,
        },
      });
    }

    // Trust-first UX: always show success page
    return NextResponse.redirect(SUCCESS_REDIRECT);
  } catch (error) {
    console.error("Unsubscribe/delete error:", error);

    // Even if DB/network fails → still show success
    return NextResponse.redirect(SUCCESS_REDIRECT);
  }
}
