# MILESTONES — llm_code_navigator

Work 状態と証拠の正本。ポインタは [GOAL.md](GOAL.md) の Next Action。

### Work DOCSYNC-001
Status: ready
Task: PURPOSE.md「Autonomous Intent」セクションの LOOP.md 機械転写を現行の loop-md:spec v3 版へ同期する（見出しレベルの `####`→`##` 修正と「doc-bloat回復」セクション追加）。
Acceptance: PURPOSE.md の転写セクションが LOOP.md 本文と一致すること。検証は PURPOSE.md から `awk '/^### LOOP.md/,0'` で転写を抽出し `diff` を取って差分ゼロになること。
