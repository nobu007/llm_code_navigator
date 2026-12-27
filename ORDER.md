# ORDER — llm_code_navigator 短期計画

> 大ゴール: AIによる全自動開発の実現。人間より圧倒的に効率的に。

## 1. 役割

短期の成果・優先順・制約・Plan ID の正本。長期の成果と依存は
[docs/GOAL_LONG_TERM.md](docs/GOAL_LONG_TERM.md)、Work の状態と証拠は
[docs/MILESTONES.md](docs/MILESTONES.md)、現行の指し示しは [docs/GOAL.md](docs/GOAL.md)、
作業手順は [docs/DOT.md](docs/DOT.md)。発火・停止は [AUTOMATION.md](AUTOMATION.md)、
自律 run の回収順と禁止事項は [LOOP.md](LOOP.md)。

## 2. 現在の優先順

| Plan ID | 成果 | 状態 | 根拠 |
|---|---|---|---|
| LCN-PLAN-001 | backend テストゲートが依存 installed 環境で完走する | ready（LCN-TEST-1） | TAS 実行記録 2026-12-27: `cd backend && python -m unittest discover -s tests` が `pydantic_settings` 不在で 36 件中 5 件 error。`backend/requirements.txt` は `pydantic_settings==2.7.1` を宣言済み |
| LCN-PLAN-002 | docs・README 間の不一致解消（LOOP.md の回収順） | planned | LOOP.md「実行単位」 |

## 3. 制約

- 既存目的・公開状態・driver（GitHub Actions `ci.yml`）を変更しない。
- deploy・リリース・対外送信・秘密の読み出しをしない。
- 依存のメジャー更新や複数領域横断の改変は 1 Work に混ぜない。

## 4. 受入方法

- backend: `cd backend && python -m unittest discover -s tests`（CI の "Run tests" と同じ）。
  コンテナ経由は `make ci`。
- frontend: `cd frontend && npm ci && npm run build && npm test && npm run lint`（CI と同じ）。
- 文書のみの変更は変更箇所の再読とリンク先の存在確認。
