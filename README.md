<p align="center">
  <img src="brand/github-readme-banner.png" alt="BRIK64">
</p>

# BRIK64 skills

Agent skills for BRIK64 CLI v0.1: one general skill (`brik64`) plus four discipline skills (`brik64-code`, `brik64-engineering`, `brik64-finance`, `brik64-science`).

[![docs](https://img.shields.io/badge/docs-docs.brik64.tech-1D4ED8)](https://docs.brik64.tech)
[![license](https://img.shields.io/badge/license-Apache--2.0-1D4ED8)](LICENSE)

## About this project

`brik64/skills` provides five agent skills under `skills/` — one general skill (`brik64`) plus four discipline skills (`brik64-science`, `brik64-code`, `brik64-finance`, `brik64-engineering`) — aligned to the BRIK64 CLI v0.1 command surface (`check`, `logic`, `mcp`, `telemetry`, `update`, `version`), `brik64-logic` `main` (`af2a36be`, 2026-11-29), and public documentation at [https://docs.brik64.tech](https://docs.brik64.tech).

## Skill index

| Skill | Purpose | Folder |
|---|---|---|
| `brik64` | General BRIK64 system skill covering BRIK64 CLI v0.1 install/update status, safe `docs.brik64.tech` consultation, `.pcd` authoring, monomer selection, conceptual Polymer/EVA composition, CLI validation (`brik64 check` / `logic verify`), the `brik64/brik64-logic` library, and the bundled read-only `brik64 mcp` server. | [skills/brik64/](skills/brik64/) |
| `brik64-science` | Science discipline skill deferring to `brik64`, absorbing the open reproducible-research methodology (`data/`, `logics/`, `logs/`, `reports/`, SHA-256 freeze) and covering the 4 `DRAFT` `science/laboratory` logics (`0 VALIDATED`, `4 PLANNED`). | [skills/brik64-science/](skills/brik64-science/) |
| `brik64-code` | Code / computer-science discipline skill deferring to `brik64`, covering the 5 `VALIDATED` `computer-science/data-structures` logics (`0 DRAFT`, `52 PLANNED`). | [skills/brik64-code/](skills/brik64-code/) |
| `brik64-finance` | Finance discipline skill deferring to `brik64`, documenting `finance` catalog status (`0 VALIDATED`, `0 DRAFT`, `29 PLANNED`, no `.pcd` implemented yet) and real `PLANNED` catalog slot IDs. | [skills/brik64-finance/](skills/brik64-finance/) |
| `brik64-engineering` | Engineering discipline skill deferring to `brik64`, documenting that the `engineering` catalog node has `0 VALIDATED`, `0 DRAFT`, `0 PLANNED` (`0` total logics) as of 2026-11-29. | [skills/brik64-engineering/](skills/brik64-engineering/) |

## Upcoming

The following skill group is planned only — no folder or `SKILL.md` file exists for it yet:

- **Platform skill / group** — hosted collaboration, cloud execution, and other platform features (not active in CLI v0.1).

## Dependencies

To work with the BRIK64 ecosystem alongside this repository (GitHub repositories under `github.com/brik64/*` are private until the v0.1 release):

- **BRIK64 CLI (showcase & docs):** [https://github.com/brik64/brik64](https://github.com/brik64/brik64) · [https://docs.brik64.tech/cli](https://docs.brik64.tech/cli)
- **BRIK64 Logic Library:** [https://github.com/brik64/brik64-logic](https://github.com/brik64/brik64-logic)
- **BRIK64 Agent Skills (this repository):** [https://github.com/brik64/skills](https://github.com/brik64/skills)
- **Documentation:** [https://docs.brik64.tech](https://docs.brik64.tech)

For the five skills above (`brik64` and the four discipline skills), the CLI v0.1 command surface is `brik64`: `check`, `logic`, `mcp`, `telemetry`, `update`, and `version`.

## Repo layout

```text
README.md
.gitignore
LICENSE
brand/
  github-readme-banner.png
skills/
  brik64/
    SKILL.md
    references/
      cli-and-mcp.md
      pcd-monomers-polymers.md
  brik64-science/
    SKILL.md
  brik64-code/
    SKILL.md
  brik64-finance/
    SKILL.md
  brik64-engineering/
    SKILL.md
```

## Status

Prepared for public release together with CLI v0.1; publication requires a separate decision.

Secrets, tokens, and customer data stay out of git. `.gitignore` ignores `.env*` files.

## License

Apache License 2.0. See [LICENSE](LICENSE).

Copyright 2026 BRIK64 LLC (Delaware).
