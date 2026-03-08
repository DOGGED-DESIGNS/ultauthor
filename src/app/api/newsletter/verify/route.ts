// /app/api/newsletter/verify/route.ts
import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db/connect";

export async function GET(req: NextRequest) {
  const subscriberId = req.nextUrl.searchParams.get("subscriberId");

  try {
    if (subscriberId) {
      // Only mark as verified if not already verified
      await db.subscriber.updateMany({
        where: { id: subscriberId, verified: false },
        data: { verified: true },
      });
    }
  } catch (err) {
    console.error("Error verifying subscriber:", err);
  }

  // 204 No Content → invisible, minimal, satisfies HTTP
  return new Response(null, { status: 204 });
}
