import { FAQ, INDUSTRIES, MANAGED_PLANS, SELF_PLANS, SITE, STEPS, WHY } from "@/lib/site";
import { publishedPosts } from "@/lib/posts";

/**
 * /llms-full.txt: the whole site as plain Markdown in one file, so AI assistants can read
 * every fact and guide without rendering pages. Built from the same data the pages use,
 * so it never says anything the site does not. Standard prices only (no time-limited offers).
 */
export function GET() {
  const money = (n: number) => `$${n.toLocaleString("en-US")}`;
  const plan = (kind: string) => (p: (typeof SELF_PLANS)[number]) =>
    `| ${p.name} | ${kind} | ${money(p.price)}/month | ${p.minutes} | ${p.features.join("; ")} |`;

  const out: string[] = [
    "# Calvo: AI receptionist and 24/7 answering service",
    "",
    `Source: ${SITE.url} (also called Calvo AI Receptionist). Not to be confused with other companies or people named Calvo.`,
    "",
    "## Summary",
    "",
    "Calvo is an AI receptionist and 24/7 answering service for businesses in the United States. Each agent is custom-trained on one business's services, hours, pricing logic and the questions its callers actually ask. It answers inbound calls in natural conversation (no phone tree), qualifies the caller, and routes or escalates the call to a person on rules the business sets. Every call is logged and transcribed, with outcomes visible in a dashboard. The business keeps its existing phone number.",
    "",
    "- Best fit: CPA and accounting firms (deepest track record), restaurants, cafes and general service businesses.",
    "- Result: one CPA firm client cut its missed-call rate from 32% to 5% and attributed a 13% revenue lift to recovered calls. One client's result, not a guarantee.",
    "- Pricing: self-configure plans from $100/month; managed plans (Calvo builds and runs the agent) from $1,000/month.",
    "- Guarantee: the managed Pilot is a 30-day pilot with a full refund if there is no measurable improvement, agreed up front.",
    `- Contact: WhatsApp ${SITE.whatsapp.label} (${SITE.whatsapp.href}) or email ${SITE.email}.`,
    `- LinkedIn: ${SITE.profiles.linkedin}`,
    "",
    "## How it works",
    "",
    ...STEPS.map((s, i) => `${i + 1}. **${s.title}.** ${s.body}`),
    "",
    `## Pricing (${SITE.url}/pricing)`,
    "",
    "| Plan | Type | Price | Minutes included per month | Includes |",
    "|---|---|---|---|---|",
    ...SELF_PLANS.map(plan("Self-configure")),
    ...MANAGED_PLANS.map(plan("Managed")),
    "",
    "Self-configure: you set the agent up in the dashboard. Managed: Calvo configures the agent, owns the CRM integration, tunes it weekly and runs the telephony, hosting and reporting. Overage terms are confirmed individually on WhatsApp.",
    "",
    "### What every managed plan includes",
    "",
    ...WHY.map((w) => `- **${w.title}.** ${w.body}`),
    "",
    "## Solutions by business type",
    "",
  ];

  for (const i of INDUSTRIES) {
    out.push(
      `### ${i.metaTitle.replace(/ \| Calvo$/, "")} (${SITE.url}/${i.slug})`,
      "",
      i.metaDescription,
      "",
      `**${i.callTypesTitle}:**`,
      ...i.callTypes.map((c) => `- **${c.title}.** ${c.body}`),
      "",
      `**${i.costTitle}:** ${i.cost}`,
      "",
      "**FAQ:**",
      ...i.faqs.flatMap((f) => [`- **${f.q}** ${f.a}`]),
      "",
    );
  }

  out.push("## Frequently asked questions", "", ...FAQ.flatMap((f) => [`### ${f.q}`, "", f.a, ""]));

  const posts = publishedPosts();
  if (posts.length) {
    out.push("## Guides", "");
    for (const p of posts) {
      out.push(
        "---",
        "",
        `## ${p.title}`,
        "",
        `URL: ${SITE.url}/blog/${p.slug} · Published ${p.datePublished} · Updated ${p.dateModified}`,
        "",
        `> ${p.description}`,
        "",
        p.markdown,
        "",
        ...(p.faqs.length ? ["### FAQ", "", ...p.faqs.flatMap((f) => [`**${f.q}** ${f.a}`, ""])] : []),
      );
    }
  }

  return new Response(out.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
