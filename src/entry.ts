import { AgentRuntime } from "./agents/runtime.ts";
import { runCli, type CliApplication, type CliIO } from "./cli/run.ts";
import { ConsoleChannel } from "./channels/console-channel.ts";
import { getDefaultConfig } from "./config/config.ts";
import { Gateway } from "./gateway/gateway.ts";
import { SamplePlugin } from "./plugins/sample-plugin.ts";
import { EchoProvider } from "./providers/echo-provider.ts";
import { Router } from "./routing/router.ts";
import { SecurityPolicy } from "./security/policy.ts";
import { SessionStore } from "./sessions/store.ts";
import { SkillRegistry } from "./skills/registry.ts";

export interface Application extends CliApplication {
  channel: ConsoleChannel;
  runtime: AgentRuntime;
  sessions: SessionStore;
  router: Router;
  securityPolicy: SecurityPolicy;
  skills: SkillRegistry;
}

const defaultIO: CliIO = {
  write: (line) => console.log(line),
  error: (line) => console.error(line),
};

export function createApplication(write: (line: string) => void = defaultIO.write): Application {
  const config = getDefaultConfig();
  const channel = new ConsoleChannel(write);
  const sessions = new SessionStore();
  const router = new Router(config.defaultAgentId);
  const securityPolicy = new SecurityPolicy(config.toolAllowlist);
  const skills = new SkillRegistry();
  const provider = new EchoProvider();
  const runtime = new AgentRuntime({
    provider,
    router,
    sessions,
    securityPolicy,
    skills,
    plugins: [new SamplePlugin()],
  });
  const gateway = new Gateway(channel, runtime);

  return {
    config,
    channel,
    gateway,
    runtime,
    sessions,
    router,
    securityPolicy,
    skills,
  };
}

export async function main(argv: string[] = process.argv.slice(2), io: CliIO = defaultIO): Promise<number> {
  const app = createApplication(io.write);
  return runCli(argv, app, io);
}
