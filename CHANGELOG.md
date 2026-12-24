# Changelog

All notable changes to this project are recorded here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses [semantic versioning](https://semver.org/).

Version numbers cover three things that can break separately: the spec format (`version` in a spec), the player, and the skill's instructions. A change that makes existing specs invalid is a major version.

## [Unreleased]

### Changed

- README screenshots retaken with the current player, and two added: the `ddd-aggregate` example, and large text with the monospace font.

## [0.4.0] - 2026-12-24

Every spec that was valid stays valid. The player is unchanged, so its header still says 0.3.0.

### Added

- `references/code-structure.md`, section 6: domain-driven design. What each building block becomes in an explainer, the path to follow, and what such explainers most often get wrong. Facts from Eric Evans and Vaughn Vernon.
- A fourth example, `ddd-aggregate`: a purchase order that enforces its limit, and a budget that follows through a domain event.
- Two eval cases, `ddd-aggregate` and `ddd-codebase` (a small codebase in `evals/sources/library`), a trigger prompt in each list, the checks `zone_matches`, `fail_matches` and `step_label_matches`, and `--match` for trigger runs.

### Fixed

- Eval runner: a case can copy a folder into the working directory, `validate && build` in one command counts as the right order, a codebase explainer may list source files as its sources, and a trigger run counts a reply that names the skill.

## [0.3.0] - 2026-12-24

Every spec that was valid stays valid.

### Added

- `references/code-structure.md`: a guide to code that reads as what it does (data, model, state, actions, view; actions named in the user's words; rules a script can check), and how to show one action travelling through it as an explainer.
- Text size (S, M, L) and a monospace font in the player's header. The panels and the timeline make room for larger text, and on a phone the scene grows with it. Only fonts already on the reader's computer are used, so the file still loads nothing.
- An examples page on GitHub Pages, https://otistruong.github.io/visualize-anything/, showing the three built examples one at a time. Its source is `site/index.html`; `.github/workflows/pages.yml` publishes it with the examples to the `gh-pages` branch on every push to `main` that changes them.

### Changed

- The reader's theme is remembered in the browser, with the text size and font, and set before the first paint. Switching back to the system's own theme follows the system again.
- Shorter steps: `desc` is one to three short sentences, and the validator warns above 300 characters (was 480). Specs stay valid, but `--strict` can now fail on a long `desc`.
- `references/method.md`: cut what the title, fields and tables already show, and how to choose an explainer's `title` and `id`.

### Fixed

- A long field name in the inspector wraps instead of running into its value.

## [0.2.0] - 2026-11-15

A backward-compatible feature release: every spec that was valid stays valid and opens looking as it did.

### Added

- Two views of one scene in the player: the 3D view and a flat 2D plan seen from above, in which actors are tiles with an icon for their shape, zones are rectangles, links are lines and each label is placed under, beside or above its tile, wherever it covers least.
- A 2D / 3D switch in the play bar and the `V` key. The turn between the views is animated, can be reversed half way, and is instant when the system asks for reduced motion. Tokens, failure marks, status chips and labels work in both views, also while a token is moving.
- The reader's choice of view is remembered per explainer in the browser, where storage is available. `#view=2d` or `#view=3d` in the address opens a view directly.
- An optional top-level `view` in the spec (`"2d"` or `"3d"`, default `"3d"`) that sets the view an explainer opens in. The OAuth example now opens in the 2D plan.
- The validator accepts `view` and warns about overlapping tiles, labels and zone names in the 2D plan as well as in the 3D view.
- `references/method.md`: when the plan teaches better (topology, containment) and when 3D does (layers, height that means something).
- An eval case, `default-view`, with a fixture, and a `spec_view` check for the runner.
- `scripts/check-docs.mjs` checks that the geometry block shared by the player and the validator is identical in both.

### Changed

- The scene geometry (projection, shape sizes and the plan's label placement) is now one block of code kept identical in `assets/player.html` and `scripts/validate.mjs`.
- `SKILL.md`, `references/spec.md`, the README and the screenshots describe and show both views.

## [0.1.0] - 2026-11-11

First release.

### Added

- The `visualize-anything` skill: `SKILL.md` with a six-step workflow, `references/spec.md` (the spec format) and `references/method.md` (how to model a subject).
- `assets/player.html`: a single-file, dependency-free player with a 2.5D scene, an animated token per step, a sequence timeline, an inspector (fields, payload, state tables, notes), status chips, distinct failure steps, playback controls, keyboard shortcuts, light and dark themes, and a phone layout.
- `scripts/validate.mjs` and `scripts/build.mjs` (Node 18 or later, no dependencies).
- Three example specs with built HTML: TCP three-way handshake, OAuth 2.0 authorization code flow with PKCE, hash map collision resolution.
- Adapters generated by `scripts/sync.mjs`: a Claude Code plugin and marketplace manifest, a portable root `plugin.json`, an `AGENTS.md` snippet and a Copilot prompt file.
- Evals: trigger prompts, behaviour cases with machine-checkable assertions, an offline checker and an opt-in live runner.
- A release workflow: pushing a version tag publishes a GitHub release with the skill folder as a ZIP for upload to the Claude apps.
- CI that validates and rebuilds the examples, checks the adapters are in sync and runs the offline evals.
