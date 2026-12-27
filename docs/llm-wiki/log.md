# GoalDev Log

永続的決定と完了記録を追記する。各エントリに日付と検証を必ず付ける
（原則: contracts `llm-wiki-discipline` の log-is-append-with-correction）。

## 2026-09-26 — llm-wiki スキャフォールド

contracts の llm-wiki-discipline 原則に基づき `docs/llm-wiki/` を新設した。

- **Verification**: 原則 `registry/principles/llm-wiki-discipline.yaml`（contracts リポ commit 3ab5768）。

## 2026-09-26 — 親の確定（jinno確定）

relations.md の親草案を確定版へ訂正した（親: business_operation_notes）。

**Verification**: contracts registry `registry/organization/repositories/llm_code_navigator.yaml` の spec.parent と一致することを確認（contracts commit ecbc226、validate/lint 0 errors 済み）。

## 2026-12-13 — TAS repository-standard-rollout 適用

AGENTS.md（AI作業入口・共有標準への接続）、docs/GOAL.md / docs/MILESTONES.md
（初代の canonical 目標管理。Work DOCSYNC-001: PURPOSE.md の LOOP.md 転写が
loop-md:spec v2 で古く、現行 LOOP.md v3 と不一致）、docs/DOT.md（worker手順）、
REPO_ENVIRONMENT.json（contracts repo-environment）、tools/commit_guard.py +
COMMIT_GUARD.json + commit-msg hook を整備した。

- **Verification**: check_agents_wiring.py exit 0、`python3 tools/commit_guard.py --install` 成功、index 検査 0 issues、PURPOSE/LOOP 不一致は diff で確認済み。
