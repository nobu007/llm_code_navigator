# MILESTONES — llm_code_navigator

[長期計画](GOAL_LONG_TERM.md)を実行に分解する。短期の優先順は [ORDER.md](../ORDER.md)、
現行の指し示しは [GOAL.md](GOAL.md)、作業手順は [DOT.md](DOT.md)。

## LCN-PLAN-001: backend テストゲートの完走

Outcome: `backend/requirements.txt` を入れた環境で backend テストスイートが error なく完走し、リポジトリのテストゲートが緑になる。

Acceptance: LCN-TEST-1 の Acceptance を満たし、実行出力を本書に記録する。

Status: ready

Dependencies: なし。

### Work LCN-TEST-1
Status: ready
Task: backend/requirements.txt をインストールした隔離 venv で `cd backend && python -m unittest discover -s tests` を実行し、最初に出る失敗（import error またはテスト失敗）を製品コードかテストの最小修正で解消する。
Acceptance: backend/requirements.txt のみを入れた venv で `cd backend && python -m unittest discover -s tests` が exit 0 で完走し、実行出力（テスト件数と結果）と修正差分を報告に含む。環境を用意できず実行できない場合は blocked として理由と解除条件を記録する。

## 根拠

- TAS 実行記録（2026-12-27、2 件）: ステージテストが `ModuleNotFoundError: No module named 'pydantic_settings'` で失敗し、36 tests 中 5 errors。実行環境に依存が入っていないことが原因で、製品コード側の失敗原因は未確定。
- `backend/requirements.txt`: `pydantic_settings==2.7.1` を宣言済み。
- `.github/workflows/ci.yml`: `pip install -r backend/requirements.txt` の後に同じテストコマンドを実行する。
- したがって「宣言済み依存で suite が完走するか」は未解決の問いであり、LCN-TEST-1 がそれを解消する。

## LCN-PLAN-002: docs・README 間の不一致解消

Outcome: LOOP.md の回収順（数値・日付・リンクの不一致、リンク切れ、誤字）に沿って文書間の不一致が 1 件ずつ解消される。

Status: planned（GOAL の Next Action には置かない。着手時に別の Work として起票する）
