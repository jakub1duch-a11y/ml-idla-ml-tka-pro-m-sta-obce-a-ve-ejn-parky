#!/usr/bin/env python3
from pathlib import Path


def validate_skill(skill_path, *, require_technical_data=True):
    skill_path = Path(skill_path).resolve()
    if not skill_path.exists() or not skill_path.is_dir():
        return False, f"Skill folder is missing: {skill_path}"

    skill_md = skill_path / "SKILL.md"
    if not skill_md.exists():
        return False, "SKILL.md is required"

    text = skill_md.read_text(encoding="utf-8").strip()
    if len(text) < 120:
        return False, "SKILL.md is too short"
    if "# " not in text:
        return False, "SKILL.md must contain a top-level title"
    if require_technical_data and (
        "use null when unknown" not in text.lower() or "do not infer" not in text.lower()
    ):
        return False, "SKILL.md must include the technical-data rule: use null when unknown / do not infer"

    if require_technical_data:
        return True, "Skill structure and mandatory technical-data safeguards are valid"

    lines = text.splitlines()
    end = next((index for index, line in enumerate(lines[1:], 1) if line == "---"), None)
    if lines[0] != "---" or end is None:
        return False, "SKILL.md must start with YAML frontmatter"
    keys = {line.partition(":")[0] for line in lines[1:end] if line and not line[0].isspace()}
    if not {"name", "description"} <= keys:
        return False, "Skill frontmatter must include name and description"
    return True, "Basic skill structure and frontmatter keys are valid"
