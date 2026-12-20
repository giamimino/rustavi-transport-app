import { errorResponse } from "@/lib/api/response";
import FetchAzryData from "@/services/transport-sync/fetch-azry-data.service";
import NormalizeTransportData from "@/services/transport-sync/normalize-transport-data.service";
import { SyncTransportData } from "@/services/transport-sync/sync-transport.service";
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

    console.time("fetch");
    const AzRyTransportData = await FetchAzryData();
    console.timeEnd("fetch");

    console.time("normalized");
    const NormalizedTransportData = NormalizeTransportData({
      schedules: AzRyTransportData.schedules,
      stops: AzRyTransportData.stops,
      buses: AzRyTransportData.buses,
    });
    console.timeEnd("normalized");

    if (!NormalizeTransportData) throw new Error("");

    console.time("sync");
    await SyncTransportData(NormalizedTransportData);
    console.timeEnd("sync");

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, message: "" }, { status: 500 });
  }
}

const d = {
  name: "NeonDbError",
  severity: "ERROR",
  code: "42601",
  position: "31",
  file: "scan.l",
  line: "1236",
  routine: "scanner_yyerror",
};
