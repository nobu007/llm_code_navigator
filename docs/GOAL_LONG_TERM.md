# llm_code_navigator — 全体計画（長期計画）

<!-- BEGIN: GENERATED -->

計画確認日: 2026-12-27（Asia/Tokyo）。基準: `98ff19ceb1f74ff8c9c3328a64145b7b6d5d4f84`。
文書の役割: 本書は全体計画（長期計画）の正本。短期計画は [ORDER.md](../ORDER.md)、
現在の実行入口は [GOAL.md](../GOAL.md)、作業と受入条件は [MILESTONES.md](../MILESTONES.md)、
専任ワーカー（Dot）の指示は [DOT.md](../DOT.md)、リポ目的と自律ループは
[PURPOSE.md](../PURPOSE.md) と [LOOP.md](../LOOP.md) が正本。

## 目的と変更してはいけない条件

- 目的: Python コードベースのファイル情報と内容を参照する API（FastAPI）を
  Next.js フロントとともに提供し、LLM や開発者が対象コードを正確に参照できる
  コードナビゲーション基盤を維持する。（出典: `README.md`、`backend/app/api/endpoints/`）
- 最終的な成果と判定範囲: 利用者が `docker compose up` で backend（port 9000）と
  frontend（port 3000）を起動し、`GET /files/files_info`、`GET /files/file_content/{path}`、
  `GET /pmd/analysis/{path}`、`GET /health` を含む実在の API を文書どおりに使える状態。
  判定は backend / frontend の実装・テスト・CI（`.github/workflows/ci.yml`）・文書の一致で行う。
- 保護制約・資源・権限: `LOOP.md` の禁止事項（push・force-push・履歴改変・deploy・
  秘密の取り扱い・1 run 1 改善）を維持する。本書は `LOOP.md` や既存 driver を
  置き換えない。作業枠は約 30 分単位を既定とし、1 run は 15〜30 分を目安とする（`LOOP.md`）。
- 他担当/外部システムとの責務境界: 親は `business_operation_notes`（jinno 確定
  2026-09-26、出典: `docs/llm-wiki/relations.md`）。本リポはコード参照 API の開発支援ツールであり、
  上流の事業ゴールや開始可否（enabled / paused、global pause、host / budget gate）は
  本書で変更・迂回しない。

## 事業ゴールと計画IDの対応

|Plan ID|Business ID|Goal ID@Revision|Business Activity ID|許可済みTask/Receipt Ref|対象範囲|計画ノード|
|---|---|---|---|---|---|---|
|PLAN-001|none（Task Packet に事業参照なし）|none|none|none|`README.md`, `backend/README.md`, `frontend/README.md`, `backend/app/`, `frontend/src/`, `backend/tests/`|文書と実コードの一致、未使用コードと検証資産の位置づけ（[MILESTONES.md](../MILESTONES.md)）|

事業参照（`business_id` / `goal_id@revision` / `business_activity_id`）は今回の
Task Packet に提供されていないため `none` とし、リポの既存目的（`PURPOSE.md` / `LOOP.md`）から
作業を続ける。事業ゴールを創作せず、非公開 ID や事業本文を追跡文書へ複製しない。
Plan ID はリポ内で一意に発行し、文言・commit・再試行で変更しない。
この表の ID 列が計画キー（`repository ID + Plan ID`、事業 ID は未提供のためキーに入れない）。
別台帳や内容 hash は作らない。HEAD、日付、説明文、Work 状態はキーに含めない。
当該計画を再評価する条件: 上流 ID・revision・承認状態の変化、所有者による目的・制約の変更、
受入完了または失敗、計画スコープ内の新証拠が前提を崩す場合、共通契約変更、
リンク欠落・重複の検出。計画キーと受入証拠が有効でスコープ内に差分がなければ全体を再分析しない。

## 全体構造と現在地

|実際の経路/責務|コード・契約|実装/受入/運転の状態|証拠と観測日|残る原因|
|---|---|---|---|---|
|コード参照 API（ファイル一覧・内容取得）|`backend/app/api/endpoints/files.py`、`backend/app/services/file_service.py`|実装済み（限定受入: CI の unittest）|2026-12-27 観測: ルータは `backend/app/api/router.py` が stem 単位で prefix 付与し `backend/app/main.py` が `/api` を付けるため実経路は `/api/files/files_info`、`/api/files/file_content/{full_path:path}`。`backend/README.md` の記載（`/api/files_info`）と不一致|文書のエンドポイント表が実経路とずれている（W-001）|
|静的解析 API（PMD）|`backend/app/api/endpoints/pmd.py`、`backend/app/services/pmd_service.py`|実装済み|2026-12-27 観測: 実経路は `/api/pmd/analysis/{full_path:path}`。`backend/README.md` に未記載|文書への追記漏れ（W-001）|
|ヘルスチェックとアプリ起動|`backend/app/main.py`（`GET /health`、uvicorn port 9000）、`docker-compose.yml`|実装済み・運転確認は未実施|2026-12-27 観測: compose は backend `9000:9000`、frontend `3000:3000`。`backend/README.md` の port 9000 記載は一致|`/health` が文書に未記載（W-001）|
|フロントエンド表示|Next.js 14（`frontend/src/app/`、`frontend/package.json`）|実装済み|2026-12-27 観測: `frontend/README.md` は create-next-app テンプレート文面（`app/page.tsx`、Geist）のままで実レイアウト（`src/app`）と不一致|テンプレート残滓の整理（W-002）|
|自動テストと CI|`backend/tests/`（6 ファイル、test メソッド計 101 件）、`frontend` jest、`.github/workflows/ci.yml`|実装済み（CI 実行結果は本確認範囲外）|2026-12-27 観測: CI は `cd backend && python -m unittest discover -s tests` を実行。一方 `LOOP.md` は「自動テストが無い」と記載し、`backend/README.md` のテスト手順は `-s backend/tests` で backend ディレクトリからでは解決しない|文書と CI の手順不一致（W-001）。LOOP の陳腐化した一文は次回 spec 更新時に是正候補として扱い、本書では事実として記録する|
|サービス実装の重複|`backend/app/services/file_service.py`（利用中）と `file_service_new.py`（未利用）|証拠不足（未利用コピーの残存）|2026-12-27 観測: `file_service_new` への import は無く、両ファイルは相違する。利用側は `backend/app/api/endpoints/files.py` が `file_service` を import|不要コピーの扱いが未決定（W-003）|
|検証用スクリプト資産|リポジトリ直下 `test_e2e_integration.py`（約 38KB）、`backend/test_*.py` 8 件（最大約 125KB）|証拠不足（CI 対象外の位置づけ不明）|2026-12-27 観測: CI は `backend/tests/` のみを実行し、これらは対象外|資産の位置づけ・移管要否が未決定（W-004）|

設計文書や PR の存在だけで実装・live 受入が完了したとしない。他担当の進行中作業を重複発行しない。

## 以前の計画から変える判断

|以前の前提・順序|最新の事実|維持/変更/後回し/終了|理由・影響先|
|---|---|---|---|
|長期計画・短期計画・Work の正本は未整備（`docs/GOAL_LONG_TERM.md`、`ORDER.md`、`MILESTONES.md`、`GOAL.md`、`DOT.md` が存在しない）|2026-12-27 観測で全て欠落を確認。本整備で [ORDER.md](../ORDER.md) の Plan ID から [MILESTONES.md](../MILESTONES.md) の Work、`GOAL.md` の ready 指示、[DOT.md](../DOT.md) の対象 Work ID までを一貫させる|変更|欠落した正本を新規作成する。既存の `PURPOSE.md` / `LOOP.md` / `docs/llm-wiki/` は維持し、内容を複製しない|
|「自動テストが無い」（`LOOP.md` の検証手順の前提）|`backend/tests/` 6 ファイル・101 test メソッド、frontend jest、CI が実在する（2026-12-27 観測）|変更（事実の記録として）|本書と `backend/README.md` の手順を CI 実態に合わせる。`LOOP.md` 本体（管理印付き）は仕様更新の権限が無く手動編集しないため、是正は W-001 の残課題として記録する|
|エンドポイントは `/api/files_info` 等（`backend/README.md` の記載）|実経路は `/api/files/files_info` 等（router の prefix 付与方式、2026-12-27 観測）|変更|W-001 で文書を実コードに合わせる。コード側の経路変更は行わない|

古い成功・失敗はその候補/条件の記録として保持する。現在の仕様・実績へ付け替えない。

## 到達状態から逆算した段階

|段階|利用者が得る成果|必要な証拠|未達原因・依存|次の実行波に進む条件|
|---|---|---|---|---|
|PLAN-001 / Wave 1: 文書と実態の一致|起動・エンドポイント・テスト手順が文書どおりに再現できる|W-001 の受入（文書の経路・手順が実コードと一致し、テスト手順が実際に解決する）|backend README の不一致（W-001 ready）|W-001 完了後、W-002 以降へ進む|
|PLAN-001 / Wave 2: 未使用資産の整理判定|未利用サービスコピーと検証スクリプト群の扱いが決まっている|W-003 / W-004 の判定記録（削除・移管・維持の根拠）|利用有無と CI 対象範囲の未確定|判定に基づいて最小の文書・コード変更を行う|
|PLAN-001 / Wave 3: 運転確認|compose 起動で backend / frontend が応答する|起動手順の実走記録（`/health` 応答等）|Wave 1 の文書是正が前提|文書が信頼できる状態で実走する|

現在の実行波は [MILESTONES.md](../MILESTONES.md) に約 30 分単位で定義する。
遠い段階の実装詳細は、入力・必要性が確定した時に分割する。
目的・保護条件以外の計画を変えるときは理由、影響する依存、再検証範囲を残す。

<!-- END: GENERATED -->
<!-- BEGIN: HUMAN -->
<!-- END: HUMAN -->
