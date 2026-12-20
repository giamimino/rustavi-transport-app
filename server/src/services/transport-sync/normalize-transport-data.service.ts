import { busType } from "@/schemas/buses.schema";
import {
  partialRouteScheduleBlocksSchema,
  routeScheduleBlocks,
  routeScheduleBlockType,
} from "@/schemas/routeScheduleBlock.schema";
import {
  scheduleStopTimes,
  scheduleStopTimeType,
} from "@/schemas/scheduleStopTimes.schema";
import { stopType } from "@/schemas/stops.schema";
import { generate12DigitId } from "@/utils/generateIDs";

export default function NormalizeTransportData({
  buses,
  schedules,
  stops,
}: {
  buses: busType[];
  schedules: any;
  stops: stopType[];
}) {
  // normalizing bus data
  const normalizedBusesData = buses;

  // normalizing stops data

  const normalizedStopsData = stops;

  // normalizing schedules data

  // route schedule blocks

  const RouteScheduleBlocksDataMap = new Map<number, routeScheduleBlockType>();
  const ScheduleStopTimesDataMap = new Map<number, scheduleStopTimeType>();

  for (const bus of buses) {
    const schedule = schedules[bus.shortName];
    if (!schedule) continue;
    const bus_id = bus.id;

    for (const variant of schedule) {
      const id = generate12DigitId();

      RouteScheduleBlocksDataMap.set(id, {
        id,
        bus_id,
        from_day: variant.fromDay,
        to_day: variant.toDay,
        service_dates: variant.serviceDates,
      });

      for (const stop of variant.stops) {
        const stopId = generate12DigitId();

        ScheduleStopTimesDataMap.set(stopId, {
          id: stopId,
          schedule_block_id: id,
          stop_id: stop.id,
          stop_name: stop.name,
          position: stop.position,
          arrival_times: stop.arrivalTimes,
        });
      }
    }
  }

  const verifyRouteScheduleBlocksData = routeScheduleBlocks.safeParse(
    Array.from(RouteScheduleBlocksDataMap.values()),
  );

  if (!verifyRouteScheduleBlocksData.success) {
    throw new Error(
      `Invalid AzRy route schedule blocks data: ${verifyRouteScheduleBlocksData.error.message}`,
    );
  }

  const RouteScheduleBlocks = verifyRouteScheduleBlocksData.data;

  // schedule stop times

  const verifyScheduleStopTimesData = scheduleStopTimes.safeParse(
    Array.from(ScheduleStopTimesDataMap.values()),
  );

  if (!verifyScheduleStopTimesData.success) {
    throw new Error(
      `Invalid AzRy Schedule stop times data: ${verifyScheduleStopTimesData.error.message}`,
    );
  }

  const ScheduleStopTimes = verifyScheduleStopTimesData.data;

  return {
    buses: normalizedBusesData,
    stops: normalizedStopsData,
    schedules: { scheduleStops: ScheduleStopTimes, scheduleBlocks: RouteScheduleBlocks },
  };
}
