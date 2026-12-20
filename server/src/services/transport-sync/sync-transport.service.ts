import { sql } from "@/lib/db";
import { busType } from "@/schemas/buses.schema";
import { routeScheduleBlockType } from "@/schemas/routeScheduleBlock.schema";
import { scheduleStopTimeType } from "@/schemas/scheduleStopTimes.schema";
import { stopType } from "@/schemas/stops.schema";

export async function SyncTransportData(data: {
  buses: busType[];
  stops: stopType[];
  schedules: {
    scheduleBlocks: routeScheduleBlockType[];
    scheduleStops: scheduleStopTimeType[];
  };
}) {
  try {
    await sql.query("BEGIN");

    await sql.query(
      "TRUNCATE TABLE schedule_stop_times, buses, route_schedule_blocks, stops RESTART IDENTITY CASCADE",
    );

    // bus

    await sql.query(
      `
      INSERT INTO buses (id, "shortName", "longName", color, mode)
      SELECT id, "shortName", "longName", color, mode
      FROM jsonb_to_recordset($1::jsonb)
      AS x(
        id TEXT,
        "shortName" TEXT,
        "longName" TEXT,
        color TEXT,
        mode TEXT
      )
    `,
      [JSON.stringify(data.buses)],
    );
    // stops

    await sql.query(
      `
      INSERT INTO stops (id, code, name, lat, lon, "vehicleMode")
      SELECT id, code, name, lat, lon, "vehicleMode"
      FROM jsonb_to_recordset($1::jsonb)
      AS x(
        id TEXT,
        code TEXT,
        name TEXT,
        lat DOUBLE PRECISION,
        lon DOUBLE PRECISION,
        "vehicleMode" TEXT
      )
    `,
      [JSON.stringify(data.stops)],
    );
    // schedule blocks

    await sql.query(
      `
      INSERT INTO route_schedule_blocks (id, bus_id, from_day, to_day, service_dates)
      SELECT id, bus_id, from_day, to_day, service_dates
      FROM jsonb_to_recordset($1::jsonb)
      AS x(
        id BIGINT,
        bus_id TEXT,
        from_day TEXT,
        to_day TEXT,
        service_dates TEXT[]
      )
    `,
      [JSON.stringify(data.schedules.scheduleBlocks)],
    );
    // schedule stops

    await sql.query(
      `
      INSERT INTO schedule_stop_times (id, schedule_block_id, stop_id, stop_name, position, arrival_times)
      SELECT id, schedule_block_id, stop_id, stop_name, position, arrival_times
      FROM jsonb_to_recordset($1::jsonb)
      AS x(
        id BIGINT,
        schedule_block_id BIGINT,
        stop_id TEXT,
        stop_name TEXT,
        position INT,
        arrival_times TEXT
      )
    `,
      [JSON.stringify(data.schedules.scheduleStops)],
    );

    // cron log

    await sql.query(
      `INSERT INTO cron_logs (job_name, status) VALUES ($1, $2)`,
      ["sync_transport_data", "success"],
    );

    await sql.query("COMMIT");
  } catch (err) {
    await sql.query("ROLLBACK");
    console.log(err);

    await sql.query(
      `INSERT INTO cron_logs (job_name, status, error) VALUES ($1, $2, $3)`,
      ["sync_transport_data", "failed", JSON.stringify(err)],
    );
  }
}
