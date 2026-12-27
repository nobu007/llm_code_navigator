# AGENTS.md — llm_code_navigator AI作業入口

## 最初に読むもの

- [PURPOSE.md](PURPOSE.md) — 目的・非目標・成功条件
- [LOOP.md](LOOP.md) — 自律改善ループ（bounded task）
- [AUTOMATION.md](AUTOMATION.md) — 発火と Kill Switch
- [docs/GOAL.md](docs/GOAL.md) / [docs/MILESTONES.md](docs/MILESTONES.md) — 現行の目標と Work
- 作業手順: [docs/DOT.md](docs/DOT.md)

## 共通運用の仕組みへの接続

- このリポジトリは TAS 登録対象であり、共有リポ運用標準 tas-repository-standard
  の標準カタログ（`registry/standards.yaml`）に従う。ルールは複製せず機構へ接続する。
- 共通標準の変更・適用は `repository-standard-maintenance` skill 経由で行う。
- commit 時の静的検査は `tools/commit_guard.py`（設定: `COMMIT_GUARD.json`）。
  インストール: `python3 tools/commit_guard.py --install`。
