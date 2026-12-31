import { z } from 'zod';

export const stopSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  lat: z.number(),
  lon: z.number(),
  vehicleMode: z.string(),
});

export const stopsSchema = z.array(stopSchema);

export type stopType = z.infer<typeof stopSchema>;
