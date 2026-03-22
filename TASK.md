Create a minimal runnable TypeScript project that mirrors the core skeleton of the OpenClaw repository, but with the smallest practical implementation for each module.

Goals:
1. Keep it small, understandable, and runnable.
2. Use a single package TypeScript project.
3. Every core module should have a minimal implementation, not just empty folders.
4. The project should demonstrate one end-to-end flow:
   - CLI starts gateway
   - gateway accepts a mock inbound message from a console channel
   - routing selects a default agent
   - session store records messages
   - provider generates a response (simple echo provider is fine)
   - plugin can transform the reply
   - security policy is consulted before tool exposure
   - skill registry returns a tiny built-in skill description
5. Provide clear README instructions.

Desired project skeleton (keep it minimal, but real):
- package.json
- tsconfig.json
- README.md
- docs/architecture.md
- src/index.ts
- src/entry.ts
- src/cli/run.ts
- src/config/config.ts
- src/gateway/gateway.ts
- src/agents/runtime.ts
- src/channels/types.ts
- src/channels/console-channel.ts
- src/providers/types.ts
- src/providers/echo-provider.ts
- src/sessions/store.ts
- src/routing/router.ts
- src/security/policy.ts
- src/plugins/types.ts
- src/plugins/sample-plugin.ts
- src/plugin-sdk/index.ts
- src/skills/registry.ts
- skills/echo/SKILL.md
- extensions/echo-channel/index.ts
- extensions/echo-provider/index.ts
- ui/index.html
- apps/macos/README.md
- apps/ios/README.md
- apps/android/README.md
- test/smoke.test.ts

Implementation notes:
- Use only a few dependencies. Prefer TypeScript + tsx + vitest.
- Keep runtime simple: in-memory session store, no real sockets.
- CLI command examples:
  - npm run dev -- gateway
  - npm run dev -- chat "hello"
- "gateway" command can run a built-in demo flow.
- "chat <message>" should execute one end-to-end request and print the reply.
- Sample plugin should prepend a marker to outbound replies.
- Security policy can simply expose an allowlist array.
- Skill registry can return one built-in skill record.
- plugin-sdk should export core types for channels/providers/plugins.
- extensions directory can show how a channel/provider extension would be shaped in a minimal way.
- apps/ui only need minimal placeholders/README, but should match the skeleton.

Please generate the full project, make sure imports are valid, and run tests / a quick demo if possible. Keep the code concise and readable.
