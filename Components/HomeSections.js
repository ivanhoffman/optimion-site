import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Bot,
  Braces,
  Check,
  Database,
  Network,
  Workflow,
} from "lucide-react";
import ConsultationButton from "@/Components/ConsultationButton";
import { SERVICES, servicePath } from "@/lib/site";

const serviceIcons = [Workflow, Database, Bot, BarChart3, Network, Braces];

export function HomeServices() {
  return (
    <section id="services" className="section-fade scroll-mt-20 px-6 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="section-kicker">What we build</p>
          <h2 className="section-title">Custom software development</h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-300">We design the screens people use, build the systems behind them, and support your application after launch.</p>
        </div>
        <Link href={servicePath("custom-business-software")} scroll className="group mt-10 block rounded-2xl border border-cyan-300/25 bg-gradient-to-br from-cyan-400/10 via-white/[0.03] to-pink-400/10 p-6 transition hover:border-cyan-300/60 md:p-9">
          <div className="grid gap-7 md:grid-cols-3">
            {[
              ["Web apps & SaaS", "Launch a product with customer accounts, subscriptions, and a dashboard for each workspace."],
              ["Customer portals", "Let customers approve quotes, upload documents, and track orders without calling your team."],
              ["Internal tools", "Give staff one place to schedule jobs, assign work, and follow up on exceptions."],
            ].map(([title, detail]) => (
              <div key={title}>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 leading-relaxed text-gray-300">{detail}</p>
              </div>
            ))}
          </div>
          <span className="mt-7 inline-flex items-center gap-2 font-medium text-cyan-300">Explore software development <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" /></span>
        </Link>
        <h2 className="mt-14 text-2xl font-semibold text-white">Integrations, automation, and analytics</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {SERVICES.filter((service) => service.slug !== "custom-business-software").map((service, index) => {
            const Icon = serviceIcons[index];
            return (
              <article key={service.slug} className="surface-card group p-6 transition hover:-translate-y-1 hover:border-white/20">
                <Icon className="h-6 w-6 text-cyan-300" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-semibold text-white">{service.name}</h3>
                <p className="mt-3 leading-relaxed text-gray-400">{service.short}</p>
                <Link href={servicePath(service.slug)} scroll className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-white">
                  Explore {service.name} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function ConnectedSystems() {
  const useCases = [
    "Customer sign-in", "Live inventory checks", "Account-specific pricing", "Quote approvals",
    "Order history", "Shipment tracking", "Email notifications", "Sales reporting",
  ];
  return (
    <section id="systems" className="scroll-mt-20 border-y border-white/10 px-6 py-20 md:px-16 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-2 lg:items-start">
        <div>
          <p className="section-kicker">Example application</p>
          <h2 className="section-title">A customer portal for repeat orders</h2>
          <p className="mt-6 text-lg leading-relaxed text-gray-300">Imagine a distributor whose customers call to check stock, reorder parts, and ask about deliveries. A portal connected to the existing ERP lets customers handle all three in one place.</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {useCases.map((item) => <li key={item} className="flex gap-3 text-sm leading-relaxed text-gray-300"><Check className="mt-0.5 h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />{item}</li>)}
          </ul>
        </div>
        <div className="surface-card overflow-hidden p-6 md:p-8">
          <p className="section-kicker">Inside the portal</p>
          <h3 className="text-2xl font-semibold text-white">From reorder to delivery</h3>
          <div className="mt-7 space-y-3">
            {["A buyer selects a previous order.", "The portal checks current stock and pricing.", "The buyer adjusts quantities and confirms the order.", "The ERP sends the order to the warehouse.", "The buyer receives a tracking link when it ships."].map((item, index) => (
              <div key={item} className="flex items-center gap-4 rounded-xl border border-white/10 bg-black/20 p-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-cyan-500/20 to-pink-500/20 text-xs font-semibold text-white">0{index + 1}</span>
                <span className="text-sm text-gray-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ImplementationProcess() {
  const steps = [
    ["Define the first release", "Meet the people who will use the software and choose the most important tasks to support at launch."],
    ["Prototype the experience", "Walk through the screens together and refine the design before development begins."],
    ["Build and test", "Develop the interface, database, and APIs. Test full workflows with your team as each feature takes shape."],
    ["Launch and improve", "Deploy the application, train users, and plan updates based on feedback and performance."],
  ];
  return (
    <section id="approach" className="scroll-mt-20 border-y border-white/10 px-6 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <p className="section-kicker">How we work</p>
          <h2 className="section-title">From first idea to launch</h2>
        </div>
        <ol className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map(([title, text], index) => (
            <li key={title} className="surface-card p-6">
              <span className="text-sm font-semibold text-cyan-300">0{index + 1}</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-relaxed text-gray-400">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function EngineeringPrinciples() {
  const principles = [
    ["Systems-first architecture", "Understand systems of record, ownership, data flow, and operational process before adding automation."],
    ["Reliability by design", "Build validation, exception handling, logging, retry behavior, and human review into critical workflows."],
    ["Integrate before replacing", "Use the software an organization already owns whenever it can reliably support the required process."],
    ["Built for ownership", "Deliver systems that can be documented, monitored, maintained, and extended instead of fragile one-off automations."],
  ];
  return (
    <section id="principles" className="scroll-mt-20 px-6 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-4xl">
          <p className="section-kicker">Engineering principles</p>
          <h2 className="section-title">Built for operational complexity.</h2>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-300">Optimion designs systems around how data, transactions, exceptions, and teams actually move through an organization.</p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {principles.map(([title, description], index) => (
            <article key={title} className="surface-card p-6 md:p-7">
              <span className="text-xs font-semibold text-cyan-300">0{index + 1}</span>
              <h3 className="mt-4 text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-relaxed text-gray-400">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export const HOME_FAQS = [
  ["What kinds of software do you develop?", "We build customer-facing web applications, SaaS products, custom websites, and internal business tools. Examples include booking systems, client portals, and applications for managing jobs and inventory."],
  ["Can you help us scope a first release?", "Yes. Bring an idea, a sketch, or a workflow you want to improve. We’ll identify the core tasks, prototype the screens, and outline the development work needed for launch."],
  ["Can you connect our CRM and ERP?", "Yes. We define field ownership, record identifiers, lifecycle events, timing, duplicate behavior, and error handling before implementing the connection through supported APIs, webhooks, middleware, or custom code."],
  ["Can you automate Microsoft Dynamics 365 Business Central?", "Yes. Optimion works with Business Central APIs, Power Automate, Power BI, AL extensions, purchasing, sales orders, inventory, SharePoint, and Microsoft 365 workflows."],
  ["Can you automate purchase orders and vendor follow-up?", "Yes. Verified work includes vendor email and PDF intake, PO matching, expected-receipt updates, SharePoint case tracking, and purchasing analytics."],
  ["Can you build Power BI dashboards from Business Central or Odoo?", "Yes. Work includes source connection, Power Query, data modeling, DAX, reconciliation, refresh, access, and operational dashboard design."],
  ["Can AI process incoming emails and business documents?", "Yes. AI can extract and classify defined information while a controlled workflow validates the result, routes uncertain cases, and updates ERP, CRM, SharePoint, or task systems."],
  ["Can you work with the software we already use?", "Usually, yes. Optimion starts with the current stack and uses native automation, APIs, middleware, or custom software around it. Replacement is recommended only when the existing platform cannot support the process."],
  ["What if our software has no native integration?", "We inspect its API, webhook, export, database, and authentication options, then choose a custom connector, scheduled sync, or controlled file workflow with logging and failure handling."],
];

export function HomeFAQ() {
  return (
    <section id="faq" className="scroll-mt-20 border-y border-white/10 px-6 py-20 md:px-16 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <p className="section-kicker">Frequently asked questions</p>
          <h2 className="section-title">Software development and integration FAQs</h2>
        </div>
        <div className="space-y-3">
          {HOME_FAQS.map(([question, answer]) => (
            <details key={question} className="rounded-xl border border-white/10 bg-white/[0.03] p-5 open:bg-white/[0.05]">
              <summary className="cursor-pointer list-none pr-8 font-medium text-white marker:hidden">{question}</summary>
              <p className="mt-4 leading-relaxed text-gray-400">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA() {
  return (
    <section id="get-started" className="scroll-mt-20 px-6 py-20 md:px-16 md:py-28">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 p-7 md:p-12">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="section-kicker">Start a project</p>
            <h2 className="max-w-4xl text-3xl font-semibold leading-tight text-white md:text-5xl">What would you like to build?</h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-300">Tell us about your idea, who will use it, and what they need to do. We&apos;ll help you decide what to build first.</p>
          </div>
          <ConsultationButton place="homepage_final" />
        </div>
      </div>
    </section>
  );
}
