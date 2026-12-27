import { errorResponse, successResponse } from "@/lib/api/response";
import { sql } from "@/lib/db";
import {
  routeScheduleBlocks,
  routeScheduleBlockType,
} from "@/schemas/routeScheduleBlock.schema";
import {
  scheduleStopTimes,
  scheduleStopTimeType,
} from "@/schemas/scheduleStopTimes.schema";
import { NextResponse } from "next/server";

const TYPES = ["blocks", "stop_times"];

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const { type } = Object.fromEntries(url.searchParams);

    if (!TYPES.includes(type)) {
      return errorResponse("BAD_REQUEST", "required", 400);
    }

    if (type === "blocks") {
      const res = await sql.query(`SELECT * FROM route_schedule_blocks`);

      const check = routeScheduleBlocks.safeParse(res);

      if (!check.success) {
        return errorResponse("INVALID_TYPE", "required", 400);
      }

      const data = check.data;

      return successResponse<routeScheduleBlockType[]>(data, 200);
    } else if (type === "stop_times") {
      const res = await sql.query(`SELECT * FROM schedule_stop_times`);

      const check = scheduleStopTimes.safeParse(res);

      if (!check.success) {
        return errorResponse("INVALID_TYPE", "required", 400);
      }

      const data = check.data;

      return successResponse<scheduleStopTimeType[]>(data, 200);
    }
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, message: "" }, { status: 500 });
  }
}
