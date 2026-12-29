---
title: "How do we connect Claude or ChatGPT to Oracle E-Business Suite safely?"
name: "Secure AI Access to Oracle EBS (MCP)"
metaTitle: "MCP Server for Oracle EBS: Secure AI Access"
description: "Give the AI a short list of approved tools through an MCP server, not a database login. How sign-in, EBS responsibilities and logging fit together."
cardText: "Approved tools, company sign-in and a log of every request, instead of a database login."
answer: "Give the AI a short list of approved tools, not a database login. An MCP server sits between the assistant and E-Business Suite. It checks who is asking through your company sign-in, applies their EBS responsibilities, runs only reviewed queries, and logs every request. Start with read-only questions in one area, such as payables."
updated: 2026-12-29
proof:
  - value: "11"
    label: "AI tools in our accrual app, none of which can reach Fusion"
    href: "/projects/ai-accrual-automation-fusion-gl"
  - value: "3"
    label: "levels of control we recommend for AI actions in an ERP"
    href: "/blog/talk-to-your-erp-oic-gen3-mcp-servers"
promptHeading: "Thinking about connecting AI to EBS?"
promptText: "Tell us which questions you want answered, and we will help you decide what the AI should and should not be able to reach."
order: 4
---

## What is an MCP server?

MCP (Model Context Protocol) is an open standard that lets an AI assistant use outside tools. An MCP server publishes a list of those tools, such as "find an invoice" or "show payment holds". The assistant picks one, sends the details, and gets back a result.

For E-Business Suite, we build the tools as reviewed PL/SQL and publish them through Oracle REST Data Services (ORDS). The assistant never writes or runs its own SQL against your database.

## What makes it safe?

| Layer | What it does |
|-------|--------------|
| Sign-in | Each person signs in with the company account, through a provider such as Microsoft Entra ID |
| Permissions | Tools check the person's EBS responsibilities before returning anything |
| Approved tools | The AI can do only what the tool list allows, and new tools go through review |
| Logging | Every request is recorded with who asked and which tool ran |

## Should the AI be able to change data?

Not at first. We recommend three levels, described in Matt Paine's article on [MCP servers for Oracle ERP](/blog/talk-to-your-erp-oic-gen3-mcp-servers):

1. **Read-only questions** run without approval: statuses, balances, holds and errors.
2. **Low-risk changes** are proposed by the AI and confirmed by a person.
3. **High-risk actions** such as closing a period or posting a journal stay with a person.

## Is this different for Fusion Cloud?

The principles are the same, but the tools are different. Oracle Integration Cloud (OIC) can publish integrations as MCP tools, so a separate server is often unnecessary. The article above covers that approach.

## Does our financial data go to the AI provider?

The results of each tool call do, because the assistant needs them to answer. That makes the tool list your main control: return only the columns the question needs, and leave out anything you would not share. Your agreement with the AI provider should cover how that data is stored and used.

## Do we need MCP, or an assistant inside an app?

Use an [assistant inside your APEX app](/ai-for-oracle/apex-ai-assistant) when people already work in that app. Choose MCP when they already use Claude, ChatGPT or Copilot and want ERP answers there. The same reviewed PL/SQL can serve both.
