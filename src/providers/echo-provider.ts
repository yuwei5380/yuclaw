import type { Provider, ProviderRequest, ProviderResponse } from "./types.ts";

export class EchoProvider implements Provider {
  readonly name = "echo-provider";

  async generate(request: ProviderRequest): Promise<ProviderResponse> {
    return {
      text: `Echo(${request.agentId}): ${request.message}`,
      model: "echo-minimal",
    };
  }
}
