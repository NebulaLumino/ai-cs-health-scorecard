import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";
const client = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.DEEPSEEK_API_KEY || "" });

export async function POST(req: NextRequest) {
  try {
    const { customerName, product, usageMetrics, supportTickets, npsScore, renewalDate, expansionSignals, executiveEngagement } = await req.json();
    if (!customerName?.trim() || !product?.trim()) {
      return NextResponse.json({ error: "Customer name and product are required." }, { status: 400 });
    }
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: `You are a Customer Success expert specializing in health scoring, risk analysis, and retention strategy. Generate detailed customer health scorecards with specific play recommendations.` },
        {
          role: "user",
          content: `Generate a comprehensive customer health scorecard for:

**Customer Name:** ${customerName}
**Product:** ${product}
**Usage Metrics:** ${usageMetrics || "DAU/MAU ratio, feature adoption rate, session length"}
**Support Ticket History:** ${supportTickets || "Recent tickets, severity levels, resolution time"}
**NPS Score:** ${npsScore || "Not provided"}
**Renewal Date:** ${renewalDate || "Not provided"}
**Expansion Signals:** ${expansionSignals || "Upsell candidates, new use cases, team growth"}
**Executive Engagement:** ${executiveEngagement || "Frequency of exec calls, engagement in QBRs"}

Generate a detailed scorecard including:

## Health Score Summary
Overall score: X/100 with status: 🟢 HEALTHY / 🟡 AT RISK / 🔴 CRITICAL

## Score Breakdown by Category
Provide weighted scoring:
| Category | Weight | Score | Trend |
Categories: Product Usage, Support Health, Relationship Health, Financial Health, Growth Signals

## Risk Indicators
- 🔴 Red Flags: Specific concerning signals
- 🟡 Yellow Flags: Watch list items
- 🟢 Green Signals: Positive health indicators

## Engagement Analysis
- Executive sponsor status
- QBR attendance and quality
- Champion and coach identification
- Key stakeholder map

## Recommended CS Play
Based on score:
- 🟢 EXPAND: Expansion plays, references, case studies
- 🟢 MONITOR: Maintain engagement, quarterly business reviews
- 🟡 RETAIN: Proactive outreach, relationship修复, success plans
- 🔴 INTERVENE: Executive escalation, executive sponsor call, joint success plan, identify churn signals

## QBR Conversation Starters
3-5 specific questions tailored to this customer's situation for the next QBR.

## Renewal Risk Assessment
Renewal likelihood: HIGH / MEDIUM / LOW with key factors.

Format everything clearly with ### headers and tables.`,
        },
      ],
      max_tokens: 1400,
      temperature: 0.7,
    });
    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Generation failed." }, { status: 500 });
  }
}
