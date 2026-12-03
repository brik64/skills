<p align="center">
  <img src="brand/github-readme-banner.png" alt="BRIK64">
</p>

# Skills for BRIK64

Agent skills for BRIK64 CLI v0.1.4: one general skill (`brik64`) plus four discipline skills (`brik64-code`, `brik64-engineering`, `brik64-finance`, `brik64-science`).

[![docs](https://img.shields.io/badge/docs-docs.brik64.tech-1D4ED8)](https://docs.brik64.tech)
[![license](https://img.shields.io/badge/license-Apache--2.0-1D4ED8)](LICENSE)

## About this project

`brik64/skills` provides five agent skills under `skills/` — one general skill (`brik64`) plus four discipline skills (`brik64-science`, `brik64-code`, `brik64-finance`, `brik64-engineering`) — aligned to the BRIK64 CLI v0.1.4 command surface (`check`, `init`, `audit`, `blueprint`, `logic`, `mcp`, `telemetry`, `update`, `version`, `help`), `brik64-logic` `main` (`af2a36be`, 2026-11-29), and public documentation at [https://docs.brik64.tech](https://docs.brik64.tech).

## Skill index

| Skill | Purpose | Folder |
|---|---|---|
| `brik64` | General BRIK64 system skill covering BRIK64 CLI v0.1.4 install, hosted check, project audit (`brik64 init`, `brik64 blueprint`, `brik64 audit`), `docs.brik64.tech`, `.pcd` authoring, monomer selection, conceptual Polymer/EVA composition, the `brik64/brik64-logic` library, and the read-only `brik64 mcp` server. | [skills/brik64/](skills/brik64/) |
| `brik64-science` | Science discipline skill deferring to `brik64`, absorbing the open reproducible-research methodology (`data/`, `logics/`, `logs/`, `reports/`, SHA-256 freeze) and covering the 4 `DRAFT` `science/laboratory` logics (`0 VALIDATED`, `4 PLANNED`). | [skills/brik64-science/](skills/brik64-science/) |
| `brik64-code` | Code / computer-science discipline skill deferring to `brik64`, covering the 5 `VALIDATED` `computer-science/data-structures` logics (`0 DRAFT`, `52 PLANNED`). | [skills/brik64-code/](skills/brik64-code/) |
| `brik64-finance` | Finance discipline skill deferring to `brik64`, documenting `finance` catalog status (`0 VALIDATED`, `0 DRAFT`, `29 PLANNED`, no `.pcd` implemented yet) and real `PLANNED` catalog slot IDs. | [skills/brik64-finance/](skills/brik64-finance/) |
| `brik64-engineering` | Engineering discipline skill deferring to `brik64`, documenting that the `engineering` catalog node has `0 VALIDATED`, `0 DRAFT`, `0 PLANNED` (`0` total logics) as of 2026-11-29. | [skills/brik64-engineering/](skills/brik64-engineering/) |

## Upcoming

The following skill group is planned only — no folder or `SKILL.md` file exists for it yet:

- **Platform skill / group** — hosted collaboration and other platform features beyond the hosted check engine (not active in BRIK64 CLI v0.1.4).

## Dependencies

- **BRIK64 CLI:** [https://github.com/brik64/brik64#readme](https://github.com/brik64/brik64#readme) · [https://docs.brik64.tech](https://docs.brik64.tech)
- **BRIK64 Logic Library:** [https://github.com/brik64/brik64-logic#readme](https://github.com/brik64/brik64-logic#readme)
- **BRIK64 Agent Skills (this repository):** [https://github.com/brik64/skills#readme](https://github.com/brik64/skills#readme)
- **Documentation:** [https://docs.brik64.tech](https://docs.brik64.tech)

Install (Linux/macOS): `curl -fsSL https://dl.brik64.tech/install.sh | bash`. Windows: `irm https://raw.githubusercontent.com/brik64/brik64/main/install/install.ps1 | iex`. Official v0.1.4 builds include a built-in key, so `check` and `audit` work with no setup; `BRIK64_CHECK_KEY` overrides it. Signed release builds install with `install.sh` / `install.ps1`. There is no public npm package. Verify with `brik64 version --json` and continue unless `engine.key_source` is `none`.

For the five skills above, the BRIK64 CLI v0.1.4 command surface is `check`, `init`, `audit`, `blueprint`, `logic`, `mcp`, `telemetry`, `update`, `version`, and `help`.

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

## Changelog

0.1.4 — Closed .pcd circuits end with a concrete OUTPUT statement and use arithmetic operators. Signed GitHub release builds install with install.sh / install.ps1. No public npm package.

0.1.3 — Built-in key: check and audit work without setup; BRIK64_CHECK_KEY overrides it.

0.1.2 — Add `brik64 init`, `brik64 audit`, `brik64 blueprint`. Hosted engine by default with `BRIK64_CHECK_KEY`. Removed local engine.

## Status

Aligned to BRIK64 CLI v0.1.4.

Secrets, tokens, and customer data stay out of git. `.gitignore` ignores `.env*` files.

## License

Apache License 2.0. See [LICENSE](LICENSE).

Copyright 2026 BRIK64 LLC (Delaware).
