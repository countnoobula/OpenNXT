import { GuildProvisioner } from "../src/discord/provisioning/GuildProvisioner";
import { SqliteStore } from "../src/persistence/SqliteStore";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

class FakeProvisioningAdapterDelay {
  roles = new Map<string, { id: string; name: string }>();
  categories = new Map<string, { id: string; name: string; parentId: null; kind: "category" }>();
  channels = new Map<string, { id: string; name: string; parentId: string | null; kind: "text" }>();
  messages = new Map<string, string[]>();

  async ensureRole(name: string) {
    await new Promise(r => setTimeout(r, 10)); // 10ms delay
    const existing = this.roles.get(name);
    if (existing) {
      return existing;
    }
    const created = { id: `role-${this.roles.size + 1}`, name };
    this.roles.set(name, created);
    return created;
  }

  async ensureCategory(name: string) {
    await new Promise(r => setTimeout(r, 10)); // 10ms delay
    const existing = this.categories.get(name);
    if (existing) {
      return existing;
    }
    const created = { id: `category-${this.categories.size + 1}`, name, parentId: null, kind: "category" as const };
    this.categories.set(name, created);
    return created;
  }

  async ensureTextChannel(input: { name: string; parentId: string }) {
    await new Promise(r => setTimeout(r, 10)); // 10ms delay
    const existing = this.channels.get(input.name);
    if (existing) {
      return existing;
    }
    const created = {
      id: `channel-${this.channels.size + 1}`,
      name: input.name,
      parentId: input.parentId,
      kind: "text" as const
    };
    this.channels.set(input.name, created);
    return created;
  }

  async sendSeedMessages(channelId: string, messages: string[]) {
    await new Promise(r => setTimeout(r, 10)); // 10ms delay
    if (this.messages.has(channelId)) {
      return;
    }
    this.messages.set(channelId, [...messages]);
  }
}

async function run() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "opennxt-provisioner-"));
  const store = new SqliteStore(path.join(root, "bot.sqlite"));
  const adapter = new FakeProvisioningAdapterDelay();
  const provisioner = new GuildProvisioner(adapter as any, store);

  const start = performance.now();
  await provisioner.scaffold();
  const end = performance.now();

  console.log(`Scaffold took ${(end - start).toFixed(2)} ms`);

  store.close();
  fs.rmSync(root, { recursive: true, force: true });
}

run().catch(console.error);
