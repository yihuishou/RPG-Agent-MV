# 4.7 Skill Placement and Invocation (Summary)

This page answers two questions: where to put a Skill, and how the Agent invokes it. For full configuration details see [4.5 Skill Configuration](skill-configuration.md); for the definition and mechanics see [4.2 Skills](skill.md).

## Summary 1: Where to put a Skill

| Desired effect | Location |
|---|---|
| Ship with the installer, available to all projects (maintainers) | Repository `config/opencode/skills/<skill-name>/`; packaged into the release factory zone |
| Local, immediate, available to all projects | Product root `.opencode/skills/<skill-name>/` (release build: `%APPDATA%\Luna RPG Agent\.opencode\skills\`) |
| Effective for a single game project only | `<game project>\.agents\skills\<skill-name>\` (`.claude\skills\` and `.opencode\skills\` are also discovered) |
| Experimental drafts (not active) | `<userDataRoot>\.opencode\logs\skills\` (the `AGENT_RPG_SKILL_OUTPUT_DIR` draft zone) |

Each Skill is a directory containing a `SKILL.md` with `name` and `description` frontmatter:

```text
<skill-name>/
├─ SKILL.md          # Required: frontmatter (name + description) + body
├─ references/       # Optional: reference documents
└─ scripts/          # Optional: helper scripts
```

Key points:

- Directory name and `name` use lowercase hyphenated identifiers; `description` is the sole trigger signal and must state the applicable scenario clearly.
- The factory zone (`config/opencode/skills/`) is mounted wholesale via the static `skills.paths` config — no registration step is needed.
- Do not hand-edit `opencode.json` under the user data root: the product rewrites it from the factory template on every launch.
- In release builds, avoid placing custom Skills in the installation directory's factory zone (requires admin rights and gets overwritten on update).

## Summary 2: How the Agent invokes a Skill

There is no explicit "call" API. Skills use a **description-match, load-on-demand** mechanism:

1. **Startup scan**: the opencode engine scans the skill zones once at startup, reading each `SKILL.md` frontmatter.
2. **Manifest injection**: only `name` and `description` enter the Agent's system prompt (`<available_skills>`); bodies do not consume context.
3. **Description trigger**: when a user task matches a `description`, the Agent reads that Skill's `SKILL.md` body plus its `references/` and `scripts/`, then follows the documented workflow.
4. **Activation timing**: the scan happens only at startup; newly added or modified Skills require a new session (or app restart) to be visible.

How to verify: start a new session and issue a task that matches a `description`; observe whether the Agent reads the corresponding Skill files (session logs live under `.opencode/logs/skills/<name>/`, grouped by date and session).

Note: product-level slash commands (such as the built-in `/plot-route`) are chat-composer shortcuts with their own registration mechanism, unrelated to Skill placement and triggering; Skills themselves can only be triggered through description matching.

## Related

- Skill configuration (full zone table, three creation methods): [4.5 Skill Configuration](skill-configuration.md)
- Skill definition and mechanics: [4.2 Skills](skill.md)
