import type { AppConfig } from "../config/config.ts";
import type { Gateway } from "../gateway/gateway.ts";

export interface CliApplication {
  config: AppConfig;
  gateway: Gateway;
}

export interface CliIO {
  write: (line: string) => void;
  error: (line: string) => void;
}

export async function runCli(
  args: string[],
  app: CliApplication,
  io: CliIO = {
    write: (line) => console.log(line),
    error: (line) => console.error(line),
  },
): Promise<number> {
  const [command, ...rest] = args;

  if (!command) {
    io.write("Usage: npm run dev -- <gateway|chat \"message\">");
    return 0;
  }

  if (command === "gateway") {
    await app.gateway.runDemo(app.config.demoMessage, "gateway-demo");
    return 0;
  }

  if (command === "chat") {
    const message = rest.join(" ").trim();

    if (!message) {
      io.error("Usage: npm run dev -- chat \"message\"");
      return 1;
    }

    await app.gateway.handleText(message, app.config.defaultSessionId);
    return 0;
  }

  io.error(`Unknown command: ${command}`);
  return 1;
}
