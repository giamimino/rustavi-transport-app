import { AzRyTransportAPIs } from "@/constants/transport-APIs";
import { busesSchema } from "@/schemas/buses.schema";
import { stopsSchema } from "@/schemas/stops.schema";

const SCHEDULE_TIMEOUT = 15_000;

export default async function FetchAzryData() {
  const apiKey = process.env.AZRY_X_API_KEY;

  if (!apiKey) {
    throw new Error("AZRY_X_API_KEY is not configured");
  }

  const AzRyBusesRes = await fetch(AzRyTransportAPIs.buses, {
    headers: {
      "x-api-key": apiKey,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });

  if (!AzRyBusesRes.ok) {
    throw new Error(`AzRy buses API error: ${AzRyBusesRes.status}`);
  }

  const AzRyBusesData = await AzRyBusesRes.json();

  const verifyAzryBusesData = await busesSchema.safeParseAsync(AzRyBusesData);

  if (!verifyAzryBusesData.success) {
    throw new Error(
      `Invalid AzRy buses data: ${verifyAzryBusesData.error.message}`,
    );
  }

  const buses = verifyAzryBusesData.data;

  const ScheduleAPIs = buses.map((bus) => ({
    id: bus.id,
    url: AzRyTransportAPIs.generateScheduleApi(bus.id),
  }));

  const ScheduleRequests = ScheduleAPIs.map(async ({ url, id }) => {
    const res = await fetch(url, {
      headers: {
        "x-api-key": apiKey,
      },
      cache: "no-store",
      signal: AbortSignal.timeout(SCHEDULE_TIMEOUT),
    });

    if (!res.ok) {
      throw new Error(`Schedule API error (${id}): HTTP ${res.status}`);
    }

    const data = await res.json();

    return { id, data };
  });

  const ScheduleResults = await Promise.allSettled(ScheduleRequests);

  const failedSchedules = ScheduleResults.filter(
    (result) => result.status === "rejected",
  );

  if (failedSchedules.length > 0) {
    throw new Error(
      `${failedSchedules.length}/${ScheduleRequests.length} schedule requests failed`,
    );
  }

  const ScheduleSuccessfulResults = ScheduleResults.filter(
    (result) => result.status === "fulfilled",
  ).map((result) => result.value);

  const scheduleMap = new Map(
    ScheduleSuccessfulResults.map(({ id, data }) => [id, data]),
  );

  const ScheduleWithBuses = Object.fromEntries(
    buses.map((bus) => [bus.shortName, scheduleMap.get(bus.id)!]),
  );

  const AzryStopsRes = await fetch(AzRyTransportAPIs.stops, {
    headers: {
      "x-api-key": apiKey,
    },
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
  });

  if (!AzryStopsRes.ok) {
    throw new Error(`AzRy stops API error: ${AzryStopsRes.status}`);
  }

  const AzryStopsData = await AzryStopsRes.json();

  const verifyAzryStopsData = await stopsSchema.safeParseAsync(AzryStopsData);

  if (!verifyAzryStopsData.success) {
    throw new Error(
      `Invalid AzRy stops data: ${verifyAzryStopsData.error.message}`,
    );
  }

  const stops = verifyAzryStopsData.data;

  return {
    buses,
    stops,
    schedules: ScheduleWithBuses,
  };
}

// const AzRyBusesRes = await fetch(AzRyTransportAPIs.buses, {
//       headers: {
//         "x-api-key": process.env.AZRY_X_API_KEY!,
//       },
//     });
//     const AzRyBusesData = await AzRyBusesRes.json();

//     const verifyAzryBusesData = await busesSchema.safeParseAsync(AzRyBusesData);

//     if (!verifyAzryBusesData.success) {
//       return errorResponse("INVALID_TYPE", "Required", 400);
//     }

//     const ScheduleAPIs = verifyAzryBusesData.data.map((bus) => ({
//       id: bus.id,
//       url: AzRyTransportAPIs.generateScheduleApi(bus.id),
//     }));

//     const ScheduleRequests = ScheduleAPIs.map(async ({ url, id }) => {
//       const res = await fetch(url, {
//         headers: {
//           "x-api-key": process.env.AZRY_X_API_KEY!,
//         },
//         cache: "no-store",
//         signal: AbortSignal.timeout(5000),
//       });

//       if (!res.ok) {
//         throw new Error(`HTTP ${res.status} from ${url}`);
//       }

//       const data = await res.json();
//       return { url, data, id };
//     });

//     const ScheduleResults = await Promise.allSettled(ScheduleRequests);

//     const failedSchedules = ScheduleResults.filter(
//       (result) => result.status === "rejected",
//     );

//     if(failedSchedules.length > 0) {
//       return errorResponse('API_FAILURE', 'Required.', 400)
//     }

//     const ScheduleSuccessfulResults = ScheduleResults.filter(
//       (
//         r,
//       ): r is PromiseFulfilledResult<{ url: string; data: any; id: string }> =>
//         r.status === "fulfilled",
//     ).map((r) => r.value);

//     const ScheduleWithBuses: Record<string, string> = {};

//     for (const bus of verifyAzryBusesData.data) {
//       const findSchedule = ScheduleSuccessfulResults.find(
//         (item) => item.id === bus.id,
//       );

//       if (!findSchedule) continue;

//       ScheduleWithBuses[bus.shortName] = findSchedule.data;
//     }

//     const AzryStopsRes = await fetch(AzRyTransportAPIs.stops, {
//       headers: {
//         "x-api-key": process.env.AZRY_X_API_KEY!,
//       },
//     });
//     const AzryStopsData = await AzryStopsRes.json();

//     const verifyAzryStopsData = await stopsSchema.safeParseAsync(AzryStopsData);

//     if (!verifyAzryStopsData.success) {
//       return errorResponse("INVALID_TYPE", "Required", 400);
//     }

//     const stops = verifyAzryBusesData.data;
