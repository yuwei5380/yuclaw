# OpenClaw Minimal

This repository is a deliberately small TypeScript project that mirrors the core OpenClaw skeleton with a runnable end-to-end flow.

It is intentionally dependency-free at runtime and uses Node 22's built-in TypeScript transform mode plus the native test runner so it can run offline.

## What It Demonstrates

- CLI entrypoints for `gateway` and `chat`
- A console-backed gateway receiving a mock inbound message
- Default agent routing
- In-memory session storage
- An echo provider
- A reply plugin that transforms outbound text
- A security policy that controls tool exposure
- A tiny built-in skill registry

## Quick Start

```bash
npm install
npm run dev -- gateway
npm run dev -- chat "hello"
npm test
```

## Commands

- `npm run dev -- gateway`
  - Starts the minimal gateway and runs a built-in demo message through the full stack.
- `npm run dev -- chat "hello"`
  - Sends a single console message through routing, provider, plugin, and session storage.
- `npm run test`
  - Runs a smoke test covering the end-to-end flow.

## Project Shape

- `src/`
  - Minimal runtime, routing, gateway, provider, session, security, plugin, and skill modules.
- `extensions/`
  - Tiny examples showing how a channel or provider extension could be exported.
- `skills/echo/SKILL.md`
  - Built-in skill description used by the registry.
- `docs/architecture.md`
  - Short architecture notes for the demo flow.
- `ui/index.html`
  - Placeholder UI surface matching the requested skeleton.

## Notes

- Runtime state is fully in memory.
- There are no sockets, databases, or external providers.
- The project is optimized for clarity over completeness.
