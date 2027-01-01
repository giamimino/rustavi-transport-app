import { errorResponse, successResponse } from "@/lib/api/response";
import { sql } from "@/lib/db";
import { busesSchema } from "@/schemas/buses.schema";
import { routeScheduleBlocks } from "@/schemas/routeScheduleBlock.schema";
import { scheduleStopTimes } from "@/schemas/scheduleStopTimes.schema";
import { stopsSchema } from "@/schemas/stops.schema";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const busesRes = await sql.query(`SELECT * FROM buses`);

    const busesCheck = busesSchema.safeParse(busesRes);

    if (!busesCheck.success) {
      return errorResponse("INVALID_TYPE", "required", 400);
    }

    const busesData = busesCheck.data;

    const scheduleBlocks = await sql.query(
      `SELECT * FROM route_schedule_blocks`,
    );

    const scheduleBlocksCheck = routeScheduleBlocks.safeParse(scheduleBlocks);

    if (!scheduleBlocksCheck.success) {
      return errorResponse("INVALID_TYPE", "required", 400);
    }

    const scheduleBlocksData = scheduleBlocksCheck.data;

    const scheduleTimes = await sql.query(`SELECT * FROM schedule_stop_times`);

    const scheduleTimesCheck = scheduleStopTimes.safeParse(scheduleTimes);

    if (!scheduleTimesCheck.success) {
      return errorResponse("INVALID_TYPE", "required", 400);
    }

    const scheduleTimesData = scheduleTimesCheck.data;

    const stopsRes = await sql.query(`SELECT * FROM stops`);

    const stopsCheck = stopsSchema.safeParse(stopsRes);

    if (!stopsCheck.success) {
      return errorResponse("INVALID_TYPE", "required", 400);
    }

    const stopsData = stopsCheck.data;

    return successResponse(
      {
        stops: stopsData,
        buses: busesData,
        schedule: {
          blocks: scheduleBlocksData,
          stop_times: scheduleTimesData,
        },
      },
      200,
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json({ ok: false, message: "" }, { status: 500 });
  }
}
