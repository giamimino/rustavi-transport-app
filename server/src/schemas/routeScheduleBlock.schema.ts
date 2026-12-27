import z from "zod";

export const routeScheduleBlock = z.object({
  id: z.coerce.number().int().positive(),
  bus_id: z.string(),
  from_day: z.string(),
  to_day: z.string(),
  service_dates: z.array(z.string()),
});

export const partialRouteScheduleBlockSchema = routeScheduleBlock.omit({
  id: true,
});

export const partialRouteScheduleBlocksSchema = z.array(
  partialRouteScheduleBlockSchema,
);

export const routeScheduleBlocks = z.array(routeScheduleBlock);

export type routeScheduleBlockType = z.infer<typeof routeScheduleBlock>;
