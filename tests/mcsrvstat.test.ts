import { expect, test } from "vitest";
import { fetchMinecraftStatus } from "../src/mcsrvstat.js";

test("fetchMinecraftStatus", async () => {
  const _ = await fetchMinecraftStatus("hypixel.net");
});

test("fetchMinecraftStatus offline", async () => {
  const status = await fetchMinecraftStatus("example.invalid");
  expect(status.online).toBe(false);
});
