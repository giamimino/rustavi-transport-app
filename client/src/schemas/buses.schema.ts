import { z } from 'zod';

export const busSchema = z.object({
  id: z.string(),
  shortName: z.string(),
  longName: z.string(),
  color: z.string(),
  mode: z.string(),
});

export const busesSchema = z.array(busSchema);

export type busType = z.infer<typeof busSchema>;
