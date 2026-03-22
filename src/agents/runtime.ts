import type { InboundMessage, OutboundMessage } from "../channels/types.ts";
import type { ReplyPlugin } from "../plugins/types.ts";
import type { Provider } from "../providers/types.ts";
import type { RouteSelection, Router } from "../routing/router.ts";
import type { SecurityPolicy } from "../security/policy.ts";
import type { SessionStore } from "../sessions/store.ts";
import type { SkillRecord, SkillRegistry } from "../skills/registry.ts";

export interface RuntimeDependencies {
  provider: Provider;
  router: Router;
  sessions: SessionStore;
  securityPolicy: SecurityPolicy;
  skills: SkillRegistry;
  plugins?: ReplyPlugin[];
}

export interface RuntimeResult {
  route: RouteSelection;
  outbound: OutboundMessage;
  allowedTools: string[];
  skill: SkillRecord | null;
  providerName: string;
}

export class AgentRuntime {
  private readonly plugins: ReplyPlugin[];

  constructor(private readonly deps: RuntimeDependencies) {
    this.plugins = deps.plugins ?? [];
  }

  async handleInbound(message: InboundMessage): Promise<RuntimeResult> {
    const route = this.deps.router.select(message);

    this.deps.sessions.append(message.sessionId, {
      role: "user",
      content: message.text,
      channel: message.channel,
      timestamp: message.timestamp,
    });

    const allowedTools = this.deps.securityPolicy.getAllowedTools();
    const skill = this.deps.skills.get("echo") ?? this.deps.skills.getAll()[0] ?? null;
    const providerReply = await this.deps.provider.generate({
      agentId: route.agentId,
      message: message.text,
      sessionId: message.sessionId,
      history: this.deps.sessions.get(message.sessionId),
      tools: allowedTools,
      skill,
    });

    let transformedText = providerReply.text;
    for (const plugin of this.plugins) {
      transformedText = await plugin.transform(transformedText, {
        agentId: route.agentId,
        sessionId: message.sessionId,
      });
    }

    const outbound: OutboundMessage = {
      sessionId: message.sessionId,
      text: transformedText,
      channel: message.channel,
      timestamp: new Date().toISOString(),
      agentId: route.agentId,
    };

    this.deps.sessions.append(message.sessionId, {
      role: "assistant",
      content: outbound.text,
      channel: outbound.channel,
      timestamp: outbound.timestamp,
      agentId: outbound.agentId,
    });

    return {
      route,
      outbound,
      allowedTools,
      skill,
      providerName: this.deps.provider.name,
    };
  }
}
