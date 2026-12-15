import { errorResponse } from "@/lib/api/response";
import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const secret = process.env.CRON_SECRET;

    if (!secret) {
      return errorResponse(
        "SERVER_CONFIGURATION_ERROR",
        "Server configuration error.",
        500,
      );
    }

    const authorization = req.headers.get("x-cron-secret");

    const expected = Buffer.from(`Bearer ${secret}`);
    const received = Buffer.from(authorization ?? "");

    const isAuthorized =
      expected.length === received.length &&
      timingSafeEqual(expected, received);

    if (!isAuthorized) {
      return errorResponse("UNAUTHORIZED", "Unauthorized.", 401);
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, message: "" }, { status: 500 });
  }
}
