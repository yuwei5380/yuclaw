export class SecurityPolicy {
  constructor(private readonly allowlist: string[] = ["echo.lookup"]) {}

  getAllowedTools(): string[] {
    return [...this.allowlist];
  }

  canExposeTool(toolName: string): boolean {
    return this.allowlist.includes(toolName);
  }
}

