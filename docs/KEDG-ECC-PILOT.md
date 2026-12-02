# KEDG ECC engineering pilot

Status: proposed integration; ECC is not installed by this document.

## Scope
Use an isolated local checkout of this branch, with no production credentials. Preserve the live website, portfolio demos (especially Aureon Motors), navigation, forms, videos, and black/gold/royal-blue/white identity. No automatic merge or production deployment.

## Setup gate
Review the official release and package integrity at https://github.com/affaan-m/ECC before executing third-party code. Check Node.js (18+), Git and the chosen coding agent. For Claude Code, check version 2.1+; use one installation method only. Prefer project-local scope and review hooks and permissions before enabling. Do not grant broad repository or secret access. Use the free open-source package; no paid plan without approval.

## Pilot workflow
1. Record baseline and plan a small change in a disposable test project.
2. Test, implement, independently review and verify.
3. Check mobile/tablet/desktop layout, keyboard accessibility, navigation, media, forms (without sending real submissions), console errors, and secret exposure.
4. Record findings and rollback instructions. Security scans are supplementary, not proof of security.
5. Require human approval before merging or publishing. Keep demo sites unchanged.

## Success measures
Record time spent, defects discovered, regressions, and review effort compared with the existing workflow. Adopt only capabilities with demonstrated value. No claims of installation, passing tests, or client outcomes without evidence.
