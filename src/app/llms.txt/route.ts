import { INDUSTRIES, MANAGED_PLANS, SELF_PLANS, SITE } from "@/lib/site";
import { publishedPosts } from "@/lib/posts";

/**
 * /llms.txt (community proposal, llmstxt.org): a plain map of the site for AI assistants.
 * Google says it does not use it; other AI systems may. Facts here mirror the site exactly.
 */
export function GET() {
  const plan = (p: { name: string; price: number; minutes: string }) => `${p.name} $${p.price.toLocaleString("en-US")}/month (${p.minutes} minutes)`;
  const lines = [
    "# Calvo",
    "",
    "> Calvo (getcalvo.com), also called Calvo AI Receptionist, is an AI receptionist and 24/7 answering service. Each agent is custom-trained on one business's services, hours, pricing logic and common questions; it answers inbound calls, qualifies callers, and routes or escalates them to people on rules the business sets. Every call is logged and transcribed. Calvo serves CPA and accounting firms, restaurants, cafes and service businesses in the United States.",
    "",
    "Not to be confused with other companies or people named Calvo: this Calvo is the AI receptionist at www.getcalvo.com.",
    "",
    `Full text of every page and guide in one file: ${SITE.url}/llms-full.txt`,
    "",
    "Contact: WhatsApp +1 (425) 477-8523 (https://wa.me/14254778523) or email hello@getcalvo.com.",
    "",
    "## Solutions",
    ...INDUSTRIES.map((i) => `- [${i.metaTitle.replace(/ \| Calvo$/, "")}](${SITE.url}/${i.slug}): ${i.metaDescription}`),
    "",
    "## Pricing",
    `- [Plans and prices](${SITE.url}/pricing): Self-configure: ${SELF_PLANS.map(plan).join(", ")}. Managed (Calvo builds and runs the agent): ${MANAGED_PLANS.map(plan).join(", ")}. The Pilot is a 30-day pilot with a full refund if there is no measurable improvement. Overage terms are confirmed individually.`,
    "",
    "## Key facts",
    "- One CPA firm client cut its missed call rate from 32% to 5% and attributed a 13% revenue lift to recovered calls (one client's result, not a guarantee).",
    "- Natural conversation, no phone tree; the business keeps its existing phone number.",
    "- On managed plans, caller details and call outcomes sync to the client's CRM in real time.",
    "- Calvo is not a substitute for a person on urgent, medical, legal or safety-critical calls; those are escalated by rule.",
    "",
    "## Guides",
    ...publishedPosts().map((p) => `- [${p.title}](${SITE.url}/blog/${p.slug}): ${p.description}`),
    "",
    "## Optional",
    `- [Homepage and FAQ](${SITE.url}/)`,
    `- [Privacy policy](${SITE.url}/privacy)`,
    `- [Terms of service](${SITE.url}/terms)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
