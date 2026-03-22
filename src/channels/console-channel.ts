import type { Channel, InboundMessage, OutboundMessage } from "./types.ts";

export class ConsoleChannel implements Channel {
  readonly name = "console";

  constructor(private readonly write: (line: string) => void = (line) => console.log(line)) {}

  createInboundMessage(text: string, sessionId = "console-session"): InboundMessage {
    return {
      sessionId,
      text,
      channel: this.name,
      timestamp: new Date().toISOString(),
    };
  }

  send(message: OutboundMessage): void {
    this.write(`[console:${message.sessionId}] ${message.text}`);
  }
}
