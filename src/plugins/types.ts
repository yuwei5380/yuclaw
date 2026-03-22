export interface PluginContext {
  agentId: string;
  sessionId: string;
}

export interface ReplyPlugin {
  readonly name: string;
  transform(text: string, context: PluginContext): Promise<string> | string;
}

