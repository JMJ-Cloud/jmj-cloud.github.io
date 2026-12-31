---
title: "Can Claude Code work with Oracle EBS, PL/SQL and APEX?"
name: "Claude Code for Oracle Teams"
metaTitle: "Claude Code for Oracle EBS, PL/SQL and APEX"
description: "Yes, once your custom code is in Git with written standards. How we set up Claude Code for Oracle EBS and APEX teams, with guardrails for production."
cardText: "Claude Code set up on your EBS and APEX code, with your standards and approval steps built in."
answer: "Yes. Claude Code works well on Oracle PL/SQL, E-Business Suite extensions and APEX apps once the code is in a Git repository with written standards. It does not need a database login to write code. We organize your custom code, add the standards and guardrails, and train your developers to direct it."
updated: 2026-12-29
proof:
  - value: "144"
    label: "EBS extension projects organized in one repository"
    href: "/blog/oracle-ebs-monorepo/"
  - value: "~5 min"
    label: "to write a new conversion package that took about 2 hours by hand"
    href: "/blog/oracle-ebs-monorepo/"
  - value: "1 weekend"
    label: "to a first working version of a new APEX app"
    href: "/projects/ai-plant-statistics-apex-26/"
promptHeading: "Want your Oracle team working this way?"
promptText: "Tell us how your custom code is managed today, and we will suggest a first project to set up."
order: 3
---

## Why does Claude Code struggle with Oracle code at first?

It cannot see how your team works. Custom packages sit in the database, on laptops and on shared drives, and the standards live in people's heads. Without that context, any coding assistant writes generic PL/SQL that ignores your naming, logging and deployment rules.

The fix is to put the code and the rules in one place. Our article on the [Oracle EBS monorepo](/blog/oracle-ebs-monorepo/) explains the structure in detail.

## What do you set up?

- **One repository you own**, with your custom packages, tables, views, APEX apps and REST services sorted into projects
- **Written standards** the AI reads every time: naming, logging, security, performance and the EBS 12.2 deployment steps
- **A short guide for each project** covering what it does, its objects and how data moves through it
- **APEX apps as source code**, using APEXlang on APEX 26.1, so changes can be read and reviewed
- **Training on real work**, using items from your own backlog

## What are the advantages?

| Task | By hand | With Claude Code |
|------|---------|------------------|
| New EBS table with its four deployment scripts | About 20 minutes | About 2 minutes |
| New conversion package with logging and error handling | About 2 hours | About 5 minutes |

These are writing times from our own [EBS repository](/blog/oracle-ebs-monorepo/). Review and testing still take the time they need. The other gains last longer: every change has a history, new developers can ask questions about the code, and standards are applied as the code is written.

## How do you keep it out of production?

A person approves every deployment. On a [manufacturing system](/projects/manufacturing-execution-system-apex/) we are building with Claude Code and Codex, the rules are enforced by the tools as well as written down:

- Database connections are read-only by default, and the wrapper refuses to deploy without explicit approval.
- Agents explain what would be deployed, then ask.
- Agents never see database or application passwords.
- Before a deployment, a check confirms that the live database still matches the repository.

## Do we have to use Claude Code?

No. Most of the value is in the organized repository and written standards, and other coding agents can use the same files. We use Claude Code most, and Codex on some projects.
