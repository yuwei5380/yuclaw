# Architecture

This minimal project keeps the same high-level shape as a larger agent runtime while reducing each module to one clear responsibility.

## End-to-End Flow

1. `src/index.ts` launches the CLI entrypoint.
2. `src/cli/run.ts` selects `gateway` or `chat`.
3. `src/gateway/gateway.ts` receives a console message and forwards it to the runtime.
4. `src/routing/router.ts` picks the default agent.
5. `src/sessions/store.ts` records the inbound user message.
6. `src/security/policy.ts` returns the allowed tool list.
7. `src/skills/registry.ts` returns the built-in echo skill.
8. `src/providers/echo-provider.ts` generates a simple echo response.
9. `src/plugins/sample-plugin.ts` prepends a marker to the reply.
10. `src/sessions/store.ts` records the outbound assistant message.
11. `src/channels/console-channel.ts` prints the response.

## Module Boundaries

- Gateway owns channel-facing orchestration.
- Runtime owns agent-facing orchestration.
- Router, security policy, skills, provider, and plugins are all replaceable dependencies.
- Extensions demonstrate how external packages could reuse exported SDK types.

