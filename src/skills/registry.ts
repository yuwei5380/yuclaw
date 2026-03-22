export interface SkillRecord {
  id: string;
  name: string;
  description: string;
}

const builtInSkill: SkillRecord = {
  id: "echo",
  name: "Echo Skill",
  description: "Built-in skill used by the minimal runtime to describe the echo flow.",
};

export class SkillRegistry {
  private readonly skills = new Map<string, SkillRecord>();

  constructor(records: SkillRecord[] = [builtInSkill]) {
    for (const record of records) {
      this.skills.set(record.id, record);
    }
  }

  get(id: string): SkillRecord | null {
    return this.skills.get(id) ?? null;
  }

  getAll(): SkillRecord[] {
    return [...this.skills.values()];
  }
}

