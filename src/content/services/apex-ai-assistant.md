---
title: "Can you add an AI chat assistant to an Oracle APEX app?"
name: "AI Assistants for Oracle APEX"
metaTitle: "Add an AI Chat Assistant to Oracle APEX"
description: "Yes. See how an AI assistant inside an Oracle APEX app answers questions from live ERP data, stays read-only, and is tested before users see it."
cardText: "A chat assistant inside your app that answers from live ERP data and links to the report behind the answer."
answer: "Yes. An AI assistant can sit inside an Oracle APEX app you already use and answer plain-English questions from live ERP data. We build it on read-only tools you approve and your existing access rules, so people see only what they are allowed to see. We test it against a written question set before release."
updated: 2026-12-29
proof:
  - value: "4.8 sec"
    label: "median answer time in a plant statistics app"
    href: "/projects/ai-plant-statistics-apex-26/"
  - value: "108"
    label: "questions in that assistant's test set"
    href: "/projects/ai-plant-statistics-apex-26/"
  - value: "9"
    label: "read-only data tools, and no free-form database access"
    href: "/projects/ai-plant-statistics-apex-26/"
promptHeading: "What do your users keep asking for?"
promptText: "Tell us about the app and the questions people ask, and we will show you what an assistant could answer."
order: 1
---

## What can users ask it?

Anything the approved tools cover. In the [plant statistics app](/projects/ai-plant-statistics-apex-26/) we built for a manufacturer with more than 40 plants, people ask questions such as:

- What did this plant produce last month?
- Which plants had the best on-time delivery?
- Which jobs were most late?
- How is this figure worked out, and how current is it?

Each answer names the period and plants it used and ends with a link to the matching report. Four reports in the same app also have AI search, so a user can type "plants under budget, worst first" and see the report filter itself.

## How do you stop it making up numbers?

The AI model does not calculate the figures. It calls a reviewed PL/SQL function, and that function returns the number.

- **Fixed calculations:** In our [accrual automation project](/projects/ai-accrual-automation-fusion-gl/), agreed rules work out every amount. The assistant explains the result and prepares changes for a person to confirm.
- **A test set:** We write down the questions users will ask, the right answers, and the questions it should refuse. The plant statistics assistant is scored against 108 of them.
- **A model chosen by measurement:** On the same numeric questions, one Claude model answered 41 of 41 correctly and a smaller one 33 of 41. We used the first for the assistant.
- **An honest "I don't know":** When it cannot answer, it says so and offers to log the question for the team.

## What stays under your control?

| Concern | How we handle it |
|---------|------------------|
| Who can see what | The assistant applies the access rules of the person asking |
| Changes to data | Read-only by default. Any change needs a person to confirm it |
| Sensitive fields | Withheld from the AI model, such as customer names in the plant app |
| Audit | Every question and tool call is logged and can be reviewed |
| Cost | Model calls can be logged with their cost and held to a monthly cap |
| Turning it off | One application setting switches the AI off |

## Which version of APEX do we need?

The assistants described here run on APEX 26.1, which has AI agents and a chat window built in. If you are on an earlier release, we look at your version first and tell you whether to upgrade or take another route.

The model is a setting, not part of the application. We use Claude, and you can change models without rebuilding the app.

## What is a good first project?

Pick one app with a clear set of data and users who already ask for reports. That is enough to define the tools, write the test questions and prove the answers before you decide on anything larger.
