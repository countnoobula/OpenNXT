import { DiscordGuildAdapter } from "../src/discord/provisioning/DiscordGuildAdapter";
import { performance } from "perf_hooks";

async function run() {
  const dummyMessages = Array.from({ length: 50 }, (_, i) => `Message ${i}`);

  const textChannel = {
    messages: {
      fetch: async () => ({ size: 0 })
    },
    send: async (msg: string) => {
      // Simulate network latency
      await new Promise(resolve => setTimeout(resolve, 10));
    }
  };

  const channel = {
    isTextBased: () => true
  };

  Object.assign(channel, textChannel);

  const guild = {
    channels: {
      fetch: async () => channel
    }
  };

  const adapter = new DiscordGuildAdapter(guild as any);

  const start = performance.now();
  await adapter.sendSeedMessages("dummy-id", dummyMessages);
  const end = performance.now();

  console.log(`Execution time: ${(end - start).toFixed(2)} ms`);
}

run().catch(console.error);
