import z from "zod";

export const busSchema = z.object({
  id: z.string(),
  short_name: z.string(),
  long_name: z.string(),
  color: z.string(),
  mode: z.string(),
});

export const BusesSchema = z.array(busSchema);

export type busType = z.infer<typeof busSchema>;
