import z from "zod";

export const scheduleStopTime = z.object({
  id: z.coerce.number().int().positive(),
  schedule_block_id: z.coerce.number().int().positive(),
  stop_id: z.string(),
  stop_name: z.string(),
  position: z.number(),
  arrival_times: z.string(),
});

export const scheduleStopTimes = z.array(scheduleStopTime);

export type scheduleStopTimeType = z.infer<typeof scheduleStopTime>;
