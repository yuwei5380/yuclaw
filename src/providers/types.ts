import type { SessionMessage } from "../sessions/store.ts";
import type { SkillRecord } from "../skills/registry.ts";

export interface ProviderRequest {
  agentId: string;
  message: string;
  sessionId: string;
  history: SessionMessage[];
  tools: string[];
  skill: SkillRecord | null;
}

export interface ProviderResponse {
  text: string;
  model: string;
}

export interface Provider {
  readonly name: string;
  generate(request: ProviderRequest): Promise<ProviderResponse>;
}
