import type { AgentRuntime, RuntimeResult } from "../agents/runtime.ts";
import type { Channel } from "../channels/types.ts";

export class Gateway {
  constructor(
    private readonly channel: Channel,
    private readonly runtime: AgentRuntime,
  ) {}

  async handleText(text: string, sessionId = "console-session"): Promise<RuntimeResult> {
    const inbound = this.channel.createInboundMessage(text, sessionId);
    const result = await this.runtime.handleInbound(inbound);
    this.channel.send(result.outbound);
    return result;
  }

  async runDemo(message = "hello from the gateway demo", sessionId = "gateway-demo"): Promise<RuntimeResult> {
    return this.handleText(message, sessionId);
  }
}
