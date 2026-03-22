import type { InboundMessage } from "../channels/types.ts";

export interface RouteSelection {
  agentId: string;
  reason: string;
}

export class Router {
  constructor(private readonly defaultAgentId = "default-agent") {}

  select(_message: InboundMessage): RouteSelection {
    return {
      agentId: this.defaultAgentId,
      reason: "default route",
    };
  }
}
