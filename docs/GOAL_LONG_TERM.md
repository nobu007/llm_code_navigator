# GOAL_LONG_TERM — llm_code_navigator 長期計画

リポジトリの目的（[PURPOSE.md](../PURPOSE.md)）と実際に観測できる証拠から導いた成果の順序。
短期の優先順と Plan ID は [ORDER.md](../ORDER.md)、Work の状態は [MILESTONES.md](MILESTONES.md)。

## 成果

### L1: コード参照 API の信頼性

`/api/files_info` と `/api/file_content` が、宣言済み依存だけで動く環境で期待どおりに応答する。

- 依存: なし。
- 証拠: `backend/app/api/endpoints/files.py`、`backend/app/api/router.py`、`backend/requirements.txt`、
  `.github/workflows/ci.yml` の "Run tests"。
- 現状: TAS ステージテスト（2026-12-27）は依存不在で import error となり、suite の合否は未確定。
- 改定条件: suite が緑になり、その出力が記録された時点で L2 を次に進める。

### L2: フロントエンドのビルド・テスト・lint の維持

Next.js フロントエンドが CI の `npm ci` → `npm run build` → `npm test` → `npm run lint` を通る状態を保つ。

- 依存: L1 のテストゲートが緑であること（同じ CI job の前段）。
- 証拠: `.github/workflows/ci.yml`、`frontend/package.json`、`frontend/package-lock.json`。
- 改定条件: CI の frontend 段階が継続して失敗する場合のみ着手する。

### L3: 文書と実装の整合

README・backend/README・LOOP.md と実装・CI の不一致がない。

- 依存: なし（L1 と並行可）。
- 証拠: [LOOP.md](../LOOP.md) の回収順、`backend/README.md` のテストコマンド表記。
- 改定条件: 不一致が 0 件になった時点で Maintenance 扱いへ下げる。

## 非目標

- deploy・リリース・対外送信（本リポジトリの LOOP.md で禁止）。
- 依存のメジャー更新や大規模リファクタ。
- 目的やdriver（GitHub Actions `ci.yml`）の変更。

## 改定の原則

- 新しい成果は、観測した証拠と受入条件を [MILESTONES.md](MILESTONES.md) に置いてから追加する。
- 完了した成果は削除せず、証拠とともに残す。
