import assert from "node:assert/strict";
import { describe, test } from "node:test";

import { runCli } from "../src/cli/run.ts";
import { createApplication } from "../src/entry.ts";

describe("openclaw minimal smoke flow", () => {
  test("runs one end-to-end chat request", async () => {
    const output: string[] = [];
    const app = createApplication((line) => output.push(line));
    const result = await app.gateway.handleText("hello", "test-session");
    const storedMessages = app.sessions.get("test-session");

    assert.equal(result.route.agentId, "default-agent");
    assert.equal(result.route.reason, "default route");
    assert.deepEqual(result.allowedTools, ["echo.lookup"]);
    assert.equal(app.securityPolicy.canExposeTool("echo.lookup"), true);
    assert.equal(result.skill?.id, "echo");
    assert.equal(result.providerName, "echo-provider");
    assert.equal(result.outbound.text, "[sample-plugin] Echo(default-agent): hello");
    assert.equal(storedMessages.length, 2);
    assert.equal(storedMessages[0]?.content, "hello");
    assert.equal(storedMessages[1]?.content, result.outbound.text);
    assert.match(output[0] ?? "", new RegExp(result.outbound.text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")));
  });

  test("supports the chat CLI command", async () => {
    const output: string[] = [];
    const errors: string[] = [];
    const app = createApplication((line) => output.push(line));
    const exitCode = await runCli(["chat", "hello from cli"], app, {
      write: (line) => output.push(line),
      error: (line) => errors.push(line),
    });

    assert.equal(exitCode, 0);
    assert.deepEqual(errors, []);
    assert.match(output.at(-1) ?? "", /\[sample-plugin\] Echo\(default-agent\): hello from cli/);
  });
});
