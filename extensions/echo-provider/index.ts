import type { Provider } from "../../src/plugin-sdk/index.ts";
import { EchoProvider } from "../../src/providers/echo-provider.ts";

export function createEchoProvider(): Provider {
  return new EchoProvider();
}
