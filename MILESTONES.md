# llm_code_navigator — マイルストーンと小作業

<!-- BEGIN: GENERATED -->

計画基準: 2026-12-27（Asia/Tokyo） / `98ff19ceb1f74ff8c9c3328a64145b7b6d5d4f84`。
長期方針: [docs/GOAL_LONG_TERM.md](docs/GOAL_LONG_TERM.md)。実装・受入正本: [backend/app/main.py](backend/app/main.py)、[backend/app/api/router.py](backend/app/api/router.py)、`.github/workflows/ci.yml`。
専任ワーカー: [DOT.md](DOT.md)。短期計画: [ORDER.md](ORDER.md)。現在の入口: [GOAL.md](GOAL.md)。
状態はこの基準時点の観測であり、実行時に main / PR / run から再確認する。

## 構造と実行する範囲

入力はコードと文書、実行は backend（FastAPI、port 9000）と frontend（Next.js、port 3000）、
検証は `backend/tests/` の unittest と frontend jest、配達はリポ既定の commit / PR 経路、
復旧は git 履歴を正本とする。本書の範囲は文書と実コードの一致、未使用資産の整理判定であり、
新しい API や UI 機能の追加は含まない。`LOOP.md` の禁止事項を維持する。

## Plan ID と Work ID

|Plan ID|計画ノード|Work IDs|
|---|---|---|
|PLAN-001|[docs/GOAL_LONG_TERM.md](docs/GOAL_LONG_TERM.md) の Wave 1〜3、[ORDER.md](ORDER.md)|W-001（ready）、W-002、W-003、W-004（pending）|

canonical plan が適用される Work カードの `Plan Ref` はこの表の Plan ID を一つだけ指す。
該当する計画がない Work は `Plan Ref: none (<理由>)` とする。

## マイルストーン

|ID|利用者が得る能力・成果|対象WP|完了ゲート|標準作業枠|
|---|---|---|---|---|
|MS-001|起動・エンドポイント・テスト手順が文書どおりに再現でき、未使用資産の扱いが決まっている|W-001〜W-004|各 Work の Acceptance を満たし、文書と実コードの不一致が残らない|約 30 分 × 4|

依存: W-001 →（完了後に）W-002。W-003 と W-004 は W-001 の結果に依存せず独立だが、
同一実行では 1 件だけ選ぶ（[LOOP.md](LOOP.md) の 1 run = 1 改善）。
独立して進められる作業: W-003（未利用コピーの判定）と W-004（検証スクリプトの判定）は対象ファイルが重ならず並行可能。
4 枠 × 約 30 分は標準枠の単純和。外部待ち・追加修正・実走超過は別で、暦時間保証や大ゴールの残工数ではない。

## 作業カード

### Work W-001
Status: ready
Task: backend/README.md の API エンドポイント表・ルート確認手順・テスト手順を実コードと CI に合わせて是正する（実経路は router の stem prefix と main の /api から確定し、テスト手順は backend/tests を解決する形にする）。
Acceptance: 記載された全エンドポイントが実コードの経路と一致し（files_info、file_content、pmd analysis、health を含む）、テストコマンドが実際に backend/tests を指して実行可能であることが確認でき、文書内リンクに切れがない。

## W-001 の詳細

- **主旨**: 文書どおりに起動・参照・テストできない状態を解消し、コード参照 API の利用手順を信頼できるものにする。
- **Plan Ref**: PLAN-001
- **ゴール・成果物**: 是正済みの `backend/README.md`（必要に応じて `README.md` の該当箇所）。コード（経路・prefix 方式）は変更しない。
- **入力・対象**: `backend/app/api/router.py`、`backend/app/main.py`、`backend/app/api/endpoints/files.py`、`backend/app/api/endpoints/pmd.py`、`backend/tests/`、`.github/workflows/ci.yml`、`backend/README.md`、`README.md`
- **作業**: エンドポイントの実経路を確認する → README の表と手順を是正する → テストコマンドを実行して検証する。
- **完了条件（事前AC）**: 上記 Acceptance のとおり。加えて、根拠のない `/api/files_info` 形式の記載と解決しないテスト手順が残らないこと。
- **必要検証・証拠**: 是正後の再読とリンク存在確認、テストコマンドの実行結果（backend/tests の unittest）。製品 suite 全体の再実行は不要で、対象テストの実行で足りる。
- **依存・着手条件**: なし。権限・外部入力は不要。
- **担当・変更範囲**: 文書のみ（`backend/README.md`、必要最小限で `README.md`）。`LOOP.md` 本体（管理印付き）は編集しない。LOOP の「自動テストが無い」一文の陳腐化は残課題として報告し、仕様更新側で扱う。
- **待ち・失敗・再開**: テストが環境要因で実行できない場合は失敗箇所と未検証範囲を報告し、文書の是正自体は完了として残す。
- **条件付き不要の判定**: 適用対象外（常時必要）。

### Work W-002
Status: pending
Task: frontend/README.md の create-next-app テンプレート文面（app/page.tsx、Geist 等）を実レイアウト（src/app 配下）と package.json のスクリプトに合わせて是正する。
Acceptance: 記載されたディレクトリ・ファイル名・コマンドが実在し、npm install / npm run dev / npm test の手順が package.json と一致する。

## W-002 の詳細

- **主旨**: テンプレート残滓により誤った編集場所へ誘導される状態を解消する。
- **Plan Ref**: PLAN-001
- **ゴール・成果物**: 是正済みの `frontend/README.md`。
- **入力・対象**: `frontend/README.md`、`frontend/package.json`、`frontend/src/` の実構成。
- **作業**: 実構成を確認する → 文面を置き換える → リンクとコマンドを再読で確認する。
- **完了条件（事前AC）**: 上記 Acceptance のとおり。テンプレート文面の残存がないこと。
- **必要検証・証拠**: 再読とファイル存在確認。フロントのビルド実行は不要。
- **依存・着手条件**: W-001 の完了後に着手する（同一実行で 2 件目に着手しない）。
- **担当・変更範囲**: `frontend/README.md` のみ。
- **待ち・失敗・再開**: 依存なし。失敗時は不一致箇所を残課題に記録する。
- **条件付き不要の判定**: 適用対象外（常時必要）。

### Work W-003
Status: pending
Task: 未利用の backend/app/services/file_service_new.py について利用有無と差分内容を判定し、削除または維持の根拠を記録する。
Acceptance: import 参照の有無と file_service.py との差分の要約が記録され、採用する扱い（削除・維持）とその根拠が判定表として残る。

## W-003 の詳細

- **主旨**: 利用されないコピーの残存により実装の正本が曖昧になる状態を防ぐ。
- **Plan Ref**: PLAN-001
- **ゴール・成果物**: 判定表（本ファイルの W-003 記録節への追記でよい）。削除する場合はその実変更も成果物に含む。
- **入力・対象**: `backend/app/services/file_service.py`、`backend/app/services/file_service_new.py`、リポジトリ全体の import 参照。
- **作業**: 参照を検索する → 差分を要約する → 扱いを決める。参照が無いことの確認なしに削除しない。
- **完了条件（事前AC）**: 上記 Acceptance のとおり。参照がある場合は削除せず維持の根拠を記録する。
- **必要検証・証拠**: 検索結果と差分の要約。削除する場合は backend/tests の該当テスト実行。
- **依存・着手条件**: なし（W-001 と独立）。
- **担当・変更範囲**: 対象は `backend/app/services/file_service_new.py` のみ。利用中コードは変更しない。
- **待ち・失敗・再開**: 判定材料が不足する場合は未決の理由を記録して終了する。
- **条件付き不要の判定**: 参照が見つかった場合は「維持（not_needed として閉じる）」とし、根拠を記録する。

### Work W-004
Status: pending
Task: リポジトリ直下と backend 直下の検証用スクリプト群（test_e2e_integration.py、backend/test_*.py）について CI 対象範囲との位置づけを判定し、移管または維持の根拠を記録する。
Acceptance: 各スクリプトの実行可否と CI 対象外であることの確認結果が一覧化され、採用する扱い（tests への移管・維持・廃止）と根拠が記録される。

## W-004 の詳細

- **主旨**: CI の対象外にある大規模スクリプト群の位置づけを明確にし、検証資産の取り違えを防ぐ。
- **Plan Ref**: PLAN-001
- **ゴール・成果物**: 判定表（本ファイルの W-004 記録節への追記でよい）。移管する場合はその実変更も成果物に含む。
- **入力・対象**: 直下 `test_e2e_integration.py`、`backend/test_*.py`、`.github/workflows/ci.yml`、`backend/tests/`。
- **作業**: 一覧化する → 実行可否を確認する → 扱いを決める。実行に外部資源や秘密を要する場合は実行せず未検証として記録する。
- **完了条件（事前AC）**: 上記 Acceptance のとおり。
- **必要検証・証拠**: 一覧と CI 記載の照合。移管する場合は移管先テストの実行結果。
- **依存・着手条件**: なし（W-001 と独立）。
- **担当・変更範囲**: 対象スクリプト群と判定記録のみ。`backend/tests/` の既存テストは変更しない。
- **待ち・失敗・再開**: 実行環境が不足する場合は未検証範囲を明示して終了する。
- **条件付き不要の判定**: 全て維持が妥当と判定できた場合は根拠付きで閉じる。

## 完了と再計画

- 1 WP は 1 振る舞い・1 課題・1 境界。設計が成果の WP（W-003 / W-004 の判定）を除き、設計だけで実装を done にしない。
- pending / ready / in_progress / waiting / done / not_needed を区別する。done には AC と必要な配達ゲートが要る。
- 長い実走は起動と結果回収を分け、結果未取得は waiting。完了 task と有効証拠を再利用する。
- 条件付き前段が not_needed の場合の後段経路: W-003 で「維持」と判定した場合も後続 Work の状態は変えない（依存は着手順のみ）。W-002 は W-001 完了後に ready へ進める。
- 同条件比較が必要な場合の対照取得・判定 WP: 適用対象外（比較を AC に含めていない）。
- 実行時刻・commit / hash・PR・run・backend 等は実行元から取得する。欠測を 0 で埋めない。
- runtime 進捗と raw 証拠は既存の実行基盤（TAS run / PR）に置く。新しい台帳や driver を作らない。
- 追加修正片は親 WP に束縛し、目的・成果・AC・依存を保つ。無関係な backlog を増やさない。
- 目的・資源・保護制約を守り、計画変更の理由と影響する再検証を残す。
- 現在の実行波の終了条件: W-001 の Acceptance を満たし、[GOAL.md](GOAL.md) のリンクを次の ready Work へ進めるか、進める Work が無ければ待機宣言へ置き換える。

<!-- END: GENERATED -->
<!-- BEGIN: HUMAN -->
<!-- END: HUMAN -->
