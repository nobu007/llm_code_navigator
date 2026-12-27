# llm_code_navigator — 短期計画

全体計画（長期計画）は [docs/GOAL_LONG_TERM.md](docs/GOAL_LONG_TERM.md)。本書は
短期計画として、全体計画のどの到達点へ進むか、直近の成果、順序、制約、Plan ID を示す。
Work の受入条件は [MILESTONES.md](MILESTONES.md) へリンクする。
現在の実行入口は [GOAL.md](GOAL.md)、専任ワーカー（Dot）の指示は [DOT.md](DOT.md) が正本。
リポ目的と自律ループは [PURPOSE.md](PURPOSE.md) と [LOOP.md](LOOP.md) が正本であり、
本書はそれらを置き換えない。

## 計画IDと事業参照

|Plan ID|計画ノード|事業参照|対象範囲|マイルストーン|
|---|---|---|---|---|
|PLAN-001|文書と実態の一致、未使用資産の整理判定（[docs/GOAL_LONG_TERM.md](docs/GOAL_LONG_TERM.md)）|none|`README.md`, `backend/README.md`, `frontend/README.md`, `backend/app/`, `frontend/src/`, `backend/tests/`, 検証用スクリプト群|MS-001|

事業参照は `none`（この Task Packet に `business_id` / `goal_id@revision` /
`business_activity_id` が提供されていない）。事業ゴールは上流の正本が所有し、
本書はリポ固有の出口条件と優先度だけを保持する。非公開の事業本文・ID は追跡文書へ複製しない。
Plan ID は全体計画 [docs/GOAL_LONG_TERM.md](docs/GOAL_LONG_TERM.md) の段階表と一意に対応し、
文言・commit・再試行で変更しない。`Plan ID + 事業参照 + GOAL の Work ID + MILESTONES の状態と Plan Ref + DOT の対象ID` が計画キーであり、
HEAD・日付・説明文はキーに含めない。
再評価は、上流 ID・承認状態の変化、所有者による目的・制約の変更、受入完了または失敗、
対象範囲内の新証拠、リンク欠落・重複の検出のいずれかに限る。
それ以外は既存計画を再利用し、影響する計画ノードと依存 Work だけを更新する。

## 現在の短期状況

- 進む到達点: PLAN-001 / Wave 1。まず [MILESTONES.md](MILESTONES.md) の W-001（ready）を実行し、
  `backend/README.md` のエンドポイント・テスト手順を実コードと CI に合わせる。
  現在の実行入口は [GOAL.md](GOAL.md) の `Next Action` が正本。
- 直近の成果と受入区分: 全体計画「全体構造と現在地」（2026-12-27 観測）を参照。
  新しい観測があれば全体計画側だけを更新し、本書で複製しない。
- 順序と制約: 約 30 分単位の作業カードは [MILESTONES.md](MILESTONES.md)、
  専任ワーカーの自己ループ指示書は [DOT.md](DOT.md)。
  `LOOP.md` の禁止事項（push・deploy・秘密の取り扱い・1 run 1 改善）を維持する。
  repo の enabled / paused、global pause、host / budget gate は変更・迂回しない。
- 事業参照がない理由: Task Packet に許可済み事業参照が提供されていないため、
  リポの既存目的（[PURPOSE.md](PURPOSE.md)）から作業を続ける。事業ゴールを創作しない。
