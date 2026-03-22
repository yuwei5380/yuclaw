import type { Channel } from "../../src/plugin-sdk/index.ts";
import { ConsoleChannel } from "../../src/channels/console-channel.ts";

export function createEchoChannel(write?: (line: string) => void): Channel {
  return new ConsoleChannel(write);
}
