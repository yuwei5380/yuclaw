import type { PluginContext, ReplyPlugin } from "./types.ts";

export class SamplePlugin implements ReplyPlugin {
  readonly name = "sample-plugin";

  transform(text: string, _context: PluginContext): string {
    return `[sample-plugin] ${text}`;
  }
}
