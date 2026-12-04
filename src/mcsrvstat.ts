import { z } from "zod";

const userSchema = z.object({
  name: z.string(),
  uuid: z.string(),
});

const statusSchema = z.discriminatedUnion("online", [
  z.object({
    online: z.literal(true),
    players: z.object({
      online: z.number(),
      max: z.number(),
      list: z.array(userSchema).optional(),
    }),
  }),
  z.object({
    online: z.literal(false),
  }),
]);

export type MinecraftStatus = z.infer<typeof statusSchema>;

export const fetchMinecraftStatus = async (
  ip: string,
): Promise<MinecraftStatus> => {
  const response = await fetch(
    `https://api.mcsrvstat.us/3/${encodeURIComponent(ip)}`,
  );

  if (!response.ok) {
    throw new Error(`mcsrvstat returned ${response.status}`);
  }

  return statusSchema.parse(await response.json());
};
