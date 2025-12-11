# Data & Lab Assets

## Synthetic Retail Datasets
1. **Omnichannel Transactions** – Unified POS, e-commerce, and app orders with promo metadata for uplift modeling.
2. **Planogram Image Set** – Shelf photos with bounding boxes + segmentation masks for CV labs.
3. **Footfall Time Series** – Door-counter signals enriched with weather features for scheduling labs.

## Governance Controls
- PII stripping at source with deterministic tokens for loyalty join keys.
- Dataset freshness flags stored in metadata manifest (`content/curriculum.json`).
- Lab notebooks include policy banner + logging hooks for audit.

## Lab Provisioning Flow
1. User enrolls in track via portal.
2. Platform triggers workspace template (Jupyter/VS Code in the cloud).
3. Dataset snapshot copied to user namespace with read-only baseline + writable scratch.
4. Completion badges written back to LMS via webhook.

## Tooling Stack
- **Compute**: Docker images with PyTorch, Prophet, and causal inference libs.
- **Experiment Tracking**: MLflow lightweight server per cohort.
- **Collaboration**: Git-based versioning + pull-request reviews for lab submissions.
