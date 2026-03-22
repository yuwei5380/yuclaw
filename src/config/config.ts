export interface AppConfig {
  defaultAgentId: string;
  defaultSessionId: string;
  demoMessage: string;
  toolAllowlist: string[];
}

export function getDefaultConfig(): AppConfig {
  return {
    defaultAgentId: "default-agent",
    defaultSessionId: "console-session",
    demoMessage: "hello from the gateway demo",
    toolAllowlist: ["echo.lookup"],
  };
}

