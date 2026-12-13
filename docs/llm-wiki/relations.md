# Repository relations
Repository: llm_code_navigator

## 階層関係（エスカレーション経路）

- 親: business_operation_notes（jinno確定 2026-09-26）
- 根拠: コード参照 API の開発支援ツール
- 出典: contracts registry `registry/organization/repositories/llm_code_navigator.yaml` の spec.parent（contracts commit ecbc226）。2026-09-26 の一括レビュー表output/repo-parent-review-2026-09-26.md（ローカル output ディレクトリ）を jinno が現状案で承認。


## tas-repository-standard

- Status: confirmed
- Relationship: 標準の提供元 / 適用対象（本repoは repository-standard-rollout の適用先）
- Responsibility: tas-repository-standard は共有リポ運用標準と commit guard runner を所有する。本repoは AGENTS.md の機構接続・COMMIT_GUARD.json・tools/commit_guard.py を維持する。
- Canonical sources: tas-repository-standard:registry/standards.yaml, tas-repository-standard:skills/repository-standard-maintenance/SKILL.md
- Change rule: 共有標準の revision が変わったら repository-standard-maintenance skill で再適用し、`python3 tools/commit_guard.py --install` を再実行する。
- Evidence: tas-repository-standard:skills/repository-standard-maintenance/SKILL.md sha256:0ffcb268114e08cef2be8177cde147399aed16afdd0bd8483eee8548fb8aeb98
- Evidence: llm_code_navigator:tools/commit_guard.py sha256:65893e41d302fa22474e89c73ba46f70d85fb639e8d66e9c9f35f8bf63219b08
