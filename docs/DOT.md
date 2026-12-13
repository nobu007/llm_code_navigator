# DOT — llm_code_navigator worker手順

現在の worker への作業手引き。目的は [PURPOSE.md](../PURPOSE.md)、継続ループは
[LOOP.md](../LOOP.md)、発火と停止は [AUTOMATION.md](../AUTOMATION.md)、
現行の目標と Work は [GOAL.md](GOAL.md) / [MILESTONES.md](MILESTONES.md)。

## 対象範囲

- LOOP.md の bounded 改善（docs・README 間の不一致、リンク切れ、誤字）。1 run 1 改善。
- コード変更は backend（FastAPI）/ frontend（Next.js）に限る。

## 利用可能コマンド

- バックエンドテスト: `cd backend && python -m unittest discover -s tests`
  （`pip install -r backend/requirements.txt` 済みであること、Python 3.10）
- フロントエンド: `cd frontend && npm ci && npm test && npm run lint`（Node 22）
- 起動 / 停止: `docker compose up` / `docker compose down`（[README.md](../README.md)）

## 検証

- 文書変更: 変更箇所の再読 + リンク先の存在確認。
- コード変更: 上記テスト + PR 上の CI（[.github/workflows/ci.yml](../.github/workflows/ci.yml)）。

## 安全境界

- LOOP.md の禁止事項（push・deploy・秘密の扱い・1 run 2 改善）を守る。
- commit は `tools/commit_guard.py`（設定: [COMMIT_GUARD.json](../COMMIT_GUARD.json)）が
  静的検査する。rule 変更は COMMIT_GUARD.json を編集後
  `python3 tools/commit_guard.py --install` を再実行する。

## 受入と引き継ぎ

- 変更は commit 後、非draft PR（base: main）で公開し、既存 TAS 着地担当へ渡す。
  即時 merge は依頼が明示した場合のみ。
- 完了・中断は MILESTONES の該当 Work 状態を更新し、意味ある変更は
  [docs/llm-wiki/log.md](llm-wiki/log.md) に記録する。
