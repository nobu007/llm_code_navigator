# DOT — llm_code_navigator ワーカー指示

作業開始時に [PURPOSE.md](../PURPOSE.md)、[GOAL.md](GOAL.md)、[MILESTONES.md](MILESTONES.md) を読む。
現行 Work の手順だけをここに置く（他の Work の手順は着手時に追加する）。

## 現行 Work: LCN-TEST-1（backend テストゲートの完走）

対象: `backend/app/` と `backend/tests/`。触るのは原因に直接関係するファイルだけ。

1. 隔離環境を用意する（リポジトリ外の一時ディレクトリ。`.venv/` は `.gitignore` 済みだが commit しない）。

   ```bash
   python3 -m venv /tmp/lcn-venv
   /tmp/lcn-venv/bin/pip install -r backend/requirements.txt
   ```

2. テストゲートを実行する。

   ```bash
   cd backend && /tmp/lcn-venv/bin/python -m unittest discover -s tests
   ```

3. 最初の失敗（import error またはテスト失敗）を 1 件だけ特定し、製品コードかテストを最小修正する。
   修正のたびに同じコマンドを再実行する。
4. 完走したら、実行出力（テスト件数と結果）を報告に含め、[MILESTONES.md](MILESTONES.md) の
   LCN-TEST-1 を done にし、[GOAL.md](GOAL.md) の Next Action を次の Work に進める。
5. 実行できない場合は MILESTONES に blocked と理由・解除条件を記録する。

## 検証

- backend: `cd backend && python -m unittest discover -s tests`（CI の "Run tests" と同一）。
- コンテナ経由: `make ci`。
- frontend を触った場合: `cd frontend && npm ci && npm run build && npm test && npm run lint`。
- 文書のみの変更: 変更箇所の再読とリンク先の存在確認。

## 安全境界

- deploy・リリース・対外送信・秘密の読み出しをしない。
- main へ直接 push しない。force-push・履歴改変をしない。
- 依存の追加・更新は Work が明示した場合だけ行う。
- commit 前に `python3 tools/commit_guard.py` で入口ファイルの欠落を確認できる。

## 引き渡し

- 変更は専用ブランチに commit し、TAS の通常 PR 経路で非 draft PR にして引き渡す。merge は TAS の担当。
