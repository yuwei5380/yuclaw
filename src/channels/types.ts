export interface InboundMessage {
  sessionId: string;
  text: string;
  channel: string;
  timestamp: string;
}

export interface OutboundMessage {
  sessionId: string;
  text: string;
  channel: string;
  timestamp: string;
  agentId: string;
}

export interface Channel {
  readonly name: string;
  createInboundMessage(text: string, sessionId?: string): InboundMessage;
  send(message: OutboundMessage): void;
}

