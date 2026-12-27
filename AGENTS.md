# AGENTS.md — llm_code_navigator 作業入口

コードのファイル情報・内容を参照する API（FastAPI バックエンド）と Next.js フロントエンドからなる
コードナビゲーションツール。目的と非目標は [PURPOSE.md](PURPOSE.md)、発火と停止は
[AUTOMATION.md](AUTOMATION.md)、自律 run の手順と禁止事項は [LOOP.md](LOOP.md) が正本。

## 作業開始時に読むもの

1. [PURPOSE.md](PURPOSE.md) — 目的・禁止事項
2. [docs/GOAL.md](docs/GOAL.md) — 現行の Active Goal と Next Action
3. [docs/MILESTONES.md](docs/MILESTONES.md) — Work の状態と受入条件
4. [docs/DOT.md](docs/DOT.md) — 現行 Work の進め方・検証コマンド・安全境界
5. [ORDER.md](ORDER.md) — 短期計画と Plan ID（長期は [docs/GOAL_LONG_TERM.md](docs/GOAL_LONG_TERM.md)）

## 共通運用の仕組みへの接続

- 共通運用標準は `tas-repository-standard` の `registry/standards.yaml` が正本。共有標準の改定・適用は
  `repository-standard-maintenance` スキルの手順に従う（共有ルールを本リポへ複製しない）。

## 検証と公開

- 検証コマンドは [docs/DOT.md](docs/DOT.md) と `.github/workflows/ci.yml` が正本。
- 変更の公開は TAS の通常 PR 経路（専用ブランチ → 非 draft PR → TAS の merge 担当）で行う。
  main への直接 push、force-push、履歴改変、deploy・リリース・対外送信は禁止。
- commit 時は `tools/commit_guard.py` が `COMMIT_GUARD.json` の宣言的ルールで入口ファイルの欠落を検出する。
