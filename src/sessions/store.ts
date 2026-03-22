export interface SessionMessage {
  role: "user" | "assistant";
  content: string;
  channel: string;
  timestamp: string;
  agentId?: string;
}

export class SessionStore {
  private readonly sessions = new Map<string, SessionMessage[]>();

  append(sessionId: string, message: SessionMessage): void {
    const current = this.sessions.get(sessionId) ?? [];
    current.push(message);
    this.sessions.set(sessionId, current);
  }

  get(sessionId: string): SessionMessage[] {
    return [...(this.sessions.get(sessionId) ?? [])];
  }
}

