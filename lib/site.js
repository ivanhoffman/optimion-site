export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://optimion.us").replace(/\/$/, "");
export const BOOKING_URL =
  "https://cal.com/optimion/30min?embed=true&theme=dark&backgroundColor=transparent&primaryColor=22d3ee&textColor=e5e7eb&layout=month_view";

export const CONTACT = {
  phone: "+1-954-543-0779",
  phoneDisplay: "(954) 543-0779",
  email: "hello@optimion.us",
};

export const SERVICE_SLUGS = [
  "custom-business-software",
  "business-systems-automation",
  "business-central-integration",
  "ai-automation",
  "power-bi-business-intelligence",
  "crm-automation",
  "api-integrations",
];

export const SERVICES = [
  {
    slug: "custom-business-software",
    name: "Custom Software Development",
    short: "Launch a SaaS product, give customers a self-service portal, or build a web app for your team.",
  },
  {
    slug: "business-systems-automation",
    name: "Business Systems Automation",
    short: "Connect CRM, ERP, finance, inventory, reporting, and operations so information moves without duplicate entry.",
  },
  {
    slug: "business-central-integration",
    name: "Microsoft Dynamics 365 Business Central",
    short: "Automate Microsoft Dynamics 365 Business Central with APIs, Power Automate, Power BI, and AL extensions.",
  },
  {
    slug: "ai-automation",
    name: "AI & Workflow Automation",
    short: "Put document extraction, classification, routing, and structured AI inside real operational workflows.",
  },
  {
    slug: "power-bi-business-intelligence",
    name: "Power BI & Business Intelligence",
    short: "Build trustworthy operational dashboards for inventory, purchasing, profitability, fulfillment, and finance.",
  },
  {
    slug: "crm-automation",
    name: "CRM Automation & Integration",
    short: "Design cleaner intake, routing, lifecycle automation, field mapping, integrations, and reporting across leading CRMs.",
  },
  {
    slug: "api-integrations",
    name: "Systems & API Integration",
    short: "Connect software through REST APIs, OAuth, webhooks, scheduled syncs, middleware, and custom connectors.",
  },
];

export const TECHNOLOGY_CATEGORIES = [
  {
    name: "Software Development",
    systems: ["React", "Next.js", "Node.js", "PostgreSQL", "REST APIs", "Azure"],
  },
  {
    name: "ERP & Operations",
    systems: ["Microsoft Dynamics 365 Business Central", "Odoo", "Logiwa WMS", "Katana", "Coupa"],
  },
  {
    name: "CRM & Revenue",
    systems: ["Zoho CRM", "HubSpot", "Salesforce", "Pipedrive", "Airtable"],
  },
  {
    name: "Microsoft & Automation",
    systems: ["Power Automate", "Azure", "SharePoint", "OneDrive", "Outlook", "Microsoft Teams"],
  },
  {
    name: "Data & Business Intelligence",
    systems: ["Power BI", "PostgreSQL", "OData", "ODBC", "GA4", "Segment"],
  },
  {
    name: "Accounting & Finance",
    systems: ["QuickBooks", "Xero", "Zoho Books", "Business Central", "Coupa", "Stripe", "PayPal", "Square"],
  },
  {
    name: "Integration & Workflow",
    systems: ["Power Automate", "Zapier", "Make", "n8n", "Zoho Flow", "REST APIs", "Webhooks", "OAuth"],
  },
  {
    name: "Commerce & Customer Systems",
    systems: ["Shopify", "WooCommerce", "BigCommerce", "Magento / Adobe Commerce", "WordPress", "Webflow", "Jotform", "Twilio", "WhatsApp API", "ManyChat", "MailerLite", "Zendesk", "Freshdesk"],
  },
  {
    name: "Collaboration & Operations",
    systems: ["Monday.com", "ClickUp", "Trello", "Asana", "Slack", "Calendly", "Zoom", "Notion"],
  },
];

export const TESTIMONIALS = [
  {
    quote: "Optimion rebuilt our CRM and automations in weeks. Our team finally trusts the data—and bookings went up immediately.",
    name: "Domini S.",
    role: "CEO",
    industry: "Professional Services",
  },
  {
    quote: "The integrations just work. Dashboards show exactly what we need and our follow-ups run 24/7 without babysitting.",
    name: "Ryan M.",
    role: "Founder",
    industry: "E-Commerce",
  },
  {
    quote: "We replaced spreadsheets with reliable automations. Technicians get the right jobs and customers get instant updates.",
    name: "Kayla P.",
    role: "CEO",
    industry: "Pest Control",
  },
  {
    quote: "From leads to signed contracts—every handoff is automated. It’s cut our admin time by half.",
    name: "Miguel A.",
    role: "Founder",
    industry: "Roofing",
  },
  {
    quote: "Pipeline, showings, and follow-ups live in one place now. Our agents move faster and close more.",
    name: "Priya N.",
    role: "CEO",
    industry: "Real Estate",
  },
  {
    quote: "Production runs are scheduled automatically and the shop floor stays in sync. Huge step up for ops.",
    name: "Owen K.",
    role: "Founder",
    industry: "Manufacturing",
  },
];

const commonFaq = {
  existingSoftware: {
    question: "Can you work with the software we already use?",
    answer:
      "Yes. Optimion normally starts with the current stack, maps how information should move, and then uses native automation, APIs, middleware, or custom code to connect it. Replacing a platform is recommended only when the existing system cannot support the required process.",
  },
  noNativeIntegration: {
    question: "What if our software does not have a native integration?",
    answer:
      "We inspect its API, webhook, export, database, and authentication options. Depending on the system, we can build a custom connector, use scheduled synchronization, or create a controlled import/export workflow with logging and error handling.",
  },
};

export const SERVICE_PAGES = {
  "business-systems-automation": {
    eyebrow: "AI • Automation • ERP/CRM • Business Intelligence",
    h1: "Business Systems Automation & Integration",
    metaTitle: "Business Systems Automation & Integration | Optimion",
    description:
      "Connect CRM, ERP, finance, inventory and reporting with practical automation, API integrations, Power Automate, AI workflows and operational dashboards.",
    lead:
      "Connect your CRM, ERP, finance, reporting, and operations tools so data moves automatically and your team stops doing repetitive work by hand.",
    intro:
      "Optimion builds API integrations, Power Automate workflows, AI-enabled processes, and operational dashboards around the systems your business already uses.",
    categories: ["CRM", "ERP", "Accounting", "Inventory", "E-commerce", "Microsoft 365", "Reporting", "AI", "APIs"],
    problemsTitle: "Problems we automate",
    problems: [
      "Moving information manually between systems",
      "CRM and ERP synchronization",
      "Purchase-order and approval workflows",
      "Vendor and customer follow-up",
      "Invoice, email, and document processing",
      "Inventory and operational reporting",
      "Spreadsheet-driven back-office processes",
      "AI-assisted administrative work",
    ],
    systems: ["Business Central", "Power Automate", "Power BI", "Zoho", "HubSpot", "Salesforce", "Odoo", "QuickBooks", "Shopify", "SharePoint", "REST APIs", "Webhooks"],
    capabilities: [
      "Map the current process, system owners, handoffs, and exception paths",
      "Design reliable data movement with validation, retries, and traceability",
      "Automate repetitive approvals, notifications, document work, and updates",
      "Surface operational status through dashboards and structured records",
      "Roll out in focused stages without replacing the entire software stack",
    ],
    fit: ["Teams entering the same data into multiple applications", "Organizations with disconnected CRM, ERP, accounting, or inventory tools", "Operations still coordinated through shared spreadsheets and email", "Businesses seeking practical AI automation inside existing workflows"],
    faqs: [
      { question: "Can you connect our CRM and ERP?", answer: "Yes. We map the records and lifecycle events that must stay aligned, then implement the connection through supported APIs, webhooks, middleware, or a custom integration. The design includes duplicate handling, field ownership, validation, and failure reporting." },
      { question: "Can you replace spreadsheet-based business processes?", answer: "Yes. We first preserve the useful logic in the spreadsheet, then move the process into a controlled workflow, database, dashboard, or internal application with clearer ownership and fewer version conflicts." },
      commonFaq.existingSoftware,
      commonFaq.noNativeIntegration,
    ],
    related: ["ai-automation", "api-integrations", "custom-business-software"],
  },
  "business-central-integration": {
    eyebrow: "Microsoft ERP engineering",
    h1: "Microsoft Dynamics 365 Business Central Automation & Integration",
    metaTitle: "Business Central Automation & Integration | Optimion",
    description:
      "Business Central automation, APIs, Power Automate, Power BI, AL extensions, purchasing, inventory, sales-order and Microsoft 365 workflow integration.",
    lead:
      "Extend Business Central beyond core ERP transactions with reliable automations, operational guardrails, integrations, and decision-ready reporting.",
    intro:
      "Optimion works across Business Central APIs, custom endpoints, Power Automate, Power BI, AL extensions, SharePoint, Outlook, and Teams to improve the processes surrounding ERP data.",
    categories: ["Purchasing", "Inventory", "Sales orders", "Finance", "Power BI", "Power Automate", "AL", "Microsoft 365"],
    problemsTitle: "Business Central work we handle",
    problems: ["Purchase-order and vendor follow-up workflows", "Sales-order handoffs and customer statements", "Custom API endpoints and external system synchronization", "Inventory warnings and purchasing guardrails", "SharePoint and Microsoft 365 document workflows", "Power BI models using Business Central and Value Entry data", "Approval, notification, and exception processes", "Operational reporting across ERP entities"],
    systems: ["Dynamics 365 Business Central", "AL", "Power Automate", "Power BI", "DAX", "Power Query", "OData", "REST APIs", "SharePoint", "Outlook", "Teams", "Azure"],
    capabilities: ["Trace the operational process to the relevant Business Central entities", "Choose the right extension point: API, event, Power Automate, reporting model, or AL", "Keep guardrails separate from core posting logic where possible", "Validate data grain, permissions, error paths, and posting implications", "Document and hand off the solution for ongoing support"],
    fit: ["Business Central teams with manual work around purchasing, sales, finance, or inventory", "Organizations integrating Business Central with CRM, procurement, commerce, or Microsoft 365", "Operations that need custom controls without changing core posting behavior", "Management teams that need trustworthy ERP reporting"],
    faqs: [
      { question: "Can you automate Microsoft Dynamics 365 Business Central?", answer: "Yes. Depending on the process, we use standard APIs, custom endpoints, Power Automate, AL extensions, Power BI, or Microsoft 365 services. The implementation is selected around transaction risk, maintainability, and the required timing." },
      { question: "Can you automate purchase orders and vendor follow-up?", answer: "Yes. Work can include PO status tracking, vendor email intake, expected-receipt updates, approval routing, exception queues, and Power BI purchasing views." },
      { question: "Do you build Business Central AL extensions?", answer: "Yes. Verified work includes warning-only purchasing and sales-order guardrails. Extensions are designed around a focused business rule and tested so they do not unnecessarily interfere with core posting logic." },
      commonFaq.noNativeIntegration,
    ],
    related: ["business-systems-automation", "power-bi-business-intelligence", "api-integrations"],
  },
  "ai-automation": {
    eyebrow: "Practical AI inside real workflows",
    h1: "AI Automation for Business Processes",
    metaTitle: "AI Workflow Automation for Business Processes | Optimion",
    description:
      "Practical AI automation for business email, document extraction, vendor follow-up, contract analysis, task creation, classification and ERP/CRM workflows.",
    lead:
      "Use AI to read, classify, and structure business information—then move the result through a controlled workflow your team can review and trust.",
    intro:
      "Optimion integrates AI with Power Automate, ERP, CRM, SharePoint, Outlook, and Teams. The goal is a dependable operating process, not a novelty chatbot.",
    categories: ["Email", "Documents", "Extraction", "Classification", "ERP", "CRM", "SharePoint", "Teams", "Approvals"],
    problemsTitle: "AI processes we build",
    problems: ["Extracting structured data from incoming email and PDFs", "Matching document details to ERP or CRM records", "Contract analysis and renewal reminders", "Email-to-task and email-to-case processing", "Classification, routing, and exception handling", "Vendor follow-up and expected-date workflows", "Human review for low-confidence or sensitive decisions", "Structured AI output for downstream automation"],
    systems: ["Power Automate", "Azure AI document technologies", "OpenAI structured extraction", "Business Central", "SharePoint", "Outlook", "Teams", "CRM systems", "REST APIs"],
    capabilities: ["Define the exact fields, confidence thresholds, and review conditions", "Separate extraction from business-rule decisions and system updates", "Use structured outputs that downstream systems can validate", "Design exception queues, audit trails, and human approval points", "Monitor prompts, mappings, and workflow failures after launch"],
    fit: ["Teams manually reading repeatable business documents", "Operations that receive high volumes of structured or semi-structured email", "Processes where AI output must update ERP, CRM, or SharePoint", "Businesses that need practical AI without replacing their current stack"],
    faqs: [
      { question: "Can AI process incoming emails and business documents?", answer: "Yes. A workflow can collect message text and attachments, extract defined fields, validate the result, route uncertain cases for review, and update the relevant ERP, CRM, SharePoint, or task system." },
      { question: "How do you keep AI automation reliable?", answer: "We constrain outputs to a defined schema, validate required fields, preserve source references, add confidence or exception rules, and keep a human approval step where an automated decision would create unacceptable risk." },
      { question: "Can AI work with Business Central or our CRM?", answer: "Yes. AI handles the unstructured input; APIs and workflow tools handle the controlled record lookup, matching, and update steps." },
      commonFaq.existingSoftware,
    ],
    related: ["business-systems-automation", "business-central-integration", "custom-business-software"],
  },
  "power-bi-business-intelligence": {
    eyebrow: "Operational analytics and data modeling",
    h1: "Power BI & Business Intelligence",
    metaTitle: "Power BI & Business Intelligence Consulting | Optimion",
    description:
      "Power BI dashboards and data models for Business Central, Odoo, inventory, purchasing, profitability, fulfillment, finance and operational KPIs.",
    lead:
      "Turn ERP and operational data into decision-ready dashboards with defensible measures, clear definitions, and drill-through to the business detail.",
    intro:
      "Optimion builds Power BI models for inventory, purchasing, profitability, fulfillment, finance, support operations, and management reporting using DAX, Power Query, and well-defined data grains.",
    categories: ["Inventory", "Purchasing", "Profitability", "Fulfillment", "Finance", "Support", "ERP data", "Management KPIs"],
    problemsTitle: "Reporting problems we solve",
    problems: ["Manually assembled weekly and monthly reports", "Conflicting KPI definitions across departments", "Inventory movement and working-capital visibility", "Purchase-order risk and vendor follow-up priority", "Invoice, item, vendor, and salesperson profitability", "Business Central and Odoo/PostgreSQL reporting", "Fulfillment and sales-order performance", "Row-level access and management reporting"],
    systems: ["Power BI", "DAX", "Power Query", "Business Central", "Odoo", "PostgreSQL", "OData", "ODBC", "Zendesk", "SharePoint"],
    capabilities: ["Define the business decision and grain before building visuals", "Model dimensions and facts so measures aggregate correctly", "Document KPI definitions and time-window logic", "Reconcile totals to the operational source", "Design focused dashboards, filters, drill-through, refresh, and access"],
    fit: ["Leaders spending too much time assembling operational reports", "Teams that do not trust their current dashboards", "Business Central or Odoo users needing cross-functional reporting", "Organizations analyzing large item, invoice, order, or support datasets"],
    faqs: [
      { question: "Can you build Power BI dashboards from Business Central or Odoo?", answer: "Yes. Work includes source connection, Power Query shaping, dimensional modeling, DAX measures, reconciliation, refresh design, and the report experience. For Business Central, we also work with OData, APIs, and Value Entry data where needed." },
      { question: "Can you report on inventory and purchasing?", answer: "Yes. Verified work includes inventory velocity, top stocked items, purchase-order health, daily sales-order reporting, drop-ship fulfillment, and invoice profitability." },
      { question: "Do you support row-level security?", answer: "Yes, where the reporting audience and data model require it. Access rules are designed alongside the semantic model and tested with representative roles." },
      commonFaq.existingSoftware,
    ],
    related: ["business-central-integration", "business-systems-automation", "api-integrations"],
  },
  "crm-automation": {
    eyebrow: "CRM architecture, intake, and lifecycle workflows",
    h1: "CRM Automation & Integration",
    metaTitle: "CRM Automation & Integration | Optimion",
    description:
      "CRM automation and integration for Zoho, HubSpot, Salesforce and Pipedrive: intake, routing, field mapping, lifecycle workflows and system synchronization.",
    lead:
      "Build a CRM process that captures clean information, assigns ownership, advances work consistently, and connects with the rest of the business stack.",
    intro:
      "Optimion designs CRM intake, field mapping, routing, workflow rules, lifecycle automation, reporting, and CRM-to-ERP or accounting integrations without positioning the CRM as the entire operating system.",
    categories: ["Zoho", "HubSpot", "Salesforce", "Pipedrive", "Lead intake", "Routing", "Lifecycle", "Reporting", "Integration"],
    problemsTitle: "CRM problems we solve",
    problems: ["Inconsistent lead or customer intake", "Manual owner assignment and handoffs", "Booking and form data that never reaches CRM cleanly", "Duplicate or incomplete records", "Lifecycle stages that do not reflect the real process", "CRM data disconnected from ERP or accounting", "Follow-up rules that depend on individual memory", "Reporting that lacks reliable field definitions"],
    systems: ["Zoho CRM", "Zoho Bookings", "Zoho Forms", "Zoho Flow", "HubSpot", "Salesforce", "Pipedrive", "Power Automate", "REST APIs", "Webhooks"],
    capabilities: ["Map intake sources, field ownership, stages, and handoffs", "Standardize field and attachment mapping", "Automate routing, status changes, reminders, and notifications", "Connect CRM records with ERP, finance, booking, or support systems", "Test duplicate handling and report on workflow exceptions"],
    fit: ["Sales or service teams manually sorting new inquiries", "Organizations with unreliable CRM data or unclear ownership", "Businesses connecting booking, forms, ERP, or accounting to CRM", "Teams needing lifecycle automation grounded in their actual process"],
    faqs: [
      { question: "Which CRM platforms do you work with?", answer: "Optimion has experience with Zoho CRM, HubSpot, Salesforce, and Pipedrive, as well as booking, form, email, and integration tools around those platforms." },
      { question: "Can you connect our CRM and ERP?", answer: "Yes. We define which system owns each field and business event, then design a synchronization pattern that handles mapping, duplicates, errors, and timing." },
      { question: "Can you automate CRM lead routing and follow-up?", answer: "Yes. Verified work includes booking-to-CRM intake, form mapping, owner assignment, lead-status workflows, notifications, and follow-up automation." },
      commonFaq.noNativeIntegration,
    ],
    related: ["business-systems-automation", "api-integrations", "ai-automation"],
  },
  "api-integrations": {
    eyebrow: "Custom connections when native integrations fall short",
    h1: "API & Systems Integration",
    metaTitle: "API & Systems Integration Services | Optimion",
    description:
      "Connect business software with REST APIs, OAuth, webhooks, custom connectors, scheduled synchronization, Power Automate, Make, Zapier and n8n.",
    lead:
      "Connect software that does not communicate through reliable APIs, webhooks, middleware, scheduled synchronization, and custom integration logic.",
    intro:
      "Optimion handles the mapping, authentication, duplicate behavior, retries, logging, and operational ownership required to make integrations dependable after the happy-path demo.",
    categories: ["REST APIs", "OAuth", "Webhooks", "Scheduled sync", "Power Automate", "Make", "Zapier", "n8n", "Custom connectors"],
    problemsTitle: "Integration work we handle",
    problems: ["CRM, ERP, accounting, and commerce synchronization", "Systems with APIs but no useful native connector", "Event-driven updates through webhooks", "Scheduled imports, exports, and reconciliations", "OAuth and token lifecycle implementation", "Field transformation and identifier mapping", "Duplicate detection and idempotent updates", "Retries, logging, alerts, and exception queues"],
    systems: ["REST APIs", "Webhooks", "OAuth", "Power Automate", "Make", "Zapier", "n8n", "Zoho Flow", "Business Central APIs", "Custom middleware"],
    capabilities: ["Document source and destination objects, identifiers, and field ownership", "Choose event-driven, scheduled, or hybrid synchronization", "Implement authentication without exposing credentials to the client", "Make writes idempotent and failures observable", "Test rate limits, retries, partial failures, and reconciliation"],
    fit: ["Businesses whose systems do not have a suitable native connector", "Teams moving information through CSV files or copy-and-paste", "Organizations needing custom Business Central, CRM, or commerce connections", "Workflows that require predictable error handling and auditability"],
    faqs: [
      commonFaq.noNativeIntegration,
      { question: "Do you work with webhooks and OAuth?", answer: "Yes. Integrations can use webhook-driven events, OAuth authorization flows, token refresh, signed requests, and scheduled polling depending on the platform's supported model." },
      { question: "How do you prevent duplicate records?", answer: "We define stable external identifiers, use idempotent create-or-update patterns, persist mapping keys when needed, and test retry behavior so the same event does not create repeated records." },
      { question: "Can you use Power Automate, Make, Zapier, or n8n?", answer: "Yes. The choice depends on the systems, required control, expected volume, internal ownership, and error-handling needs. Custom code is used when a workflow tool cannot meet those requirements cleanly." },
    ],
    related: ["business-systems-automation", "business-central-integration", "crm-automation"],
  },
  "custom-business-software": {
    eyebrow: "Web applications, SaaS products, and portals",
    h1: "Custom Software Development",
    metaTitle: "Custom Software Development for Web Apps & SaaS | Optimion",
    description: "Optimion designs, builds, and supports custom web applications, SaaS platforms, client portals, and internal tools from prototype to production.",
    lead: "Bring us a product idea or a process your team has outgrown. We’ll design the screens, build the software, and help you launch it.",
    intro: "We start with one task a user needs to finish. For a customer portal, that might mean requesting a quote, approving it, and tracking the order. We prototype that experience with you before building the database, permissions, and integrations behind it.",
    categories: ["Web apps", "SaaS platforms", "Customer portals", "Internal tools", "UX design", "Backend development", "APIs"],
    problemsTitle: "What we can build for you",
    problems: ["Subscription platforms with separate customer accounts and billing", "Client portals for quotes, documents, and order tracking", "Scheduling apps for dispatchers and field teams", "Custom websites with booking and account management", "Inventory tools for purchasing and warehouse staff", "Approval workflows with role-based access and an audit history", "Reporting dashboards that let managers investigate individual orders", "AI document review tools that flag uncertain details for a person to check"],
    systems: ["React", "Next.js", "Node.js", "PostgreSQL", "REST APIs", "Azure", "Business Central", "Power BI"],
    capabilities: ["Identify users, map their tasks, and agree on what the first release needs to do.", "Prototype the key screens and plan the database, access rules, and integrations.", "Build each workflow and test it with real scenarios, including errors and edge cases.", "Deploy the application, train your team, and document how to operate it.", "Review performance and user feedback to prioritize fixes and new features."],
    fit: ["Founders testing a product idea with a first release", "Businesses giving customers self-service access to orders or documents", "Teams replacing spreadsheets and email chains with a shared application", "Companies extending an existing platform with new features"],
    faqs: [
      { question: "Can you start with a prototype or MVP?", answer: "Yes. We can prototype the main screens first, then build a minimum viable product around the tasks your first users need to complete. Their feedback helps guide the next release." },
      { question: "What determines the cost and timeline?", answer: "The main factors are the number of workflows, user roles, integrations, and data migration needs. We review these with you and separate launch requirements from features that can wait." },
      { question: "Can you extend an existing application?", answer: "Yes. We review the code, hosting, and available APIs before recommending how to add features or connect the application to your ERP or CRM." },
      { question: "What happens after launch?", answer: "We can provide monitoring, maintenance, bug fixes, and ongoing feature development. We agree on support responsibilities and priorities with you before launch." },
    ],
    related: ["business-systems-automation", "api-integrations", "ai-automation"],
  },
};

export function servicePath(slug) {
  return `/services/${slug}`;
}

export function absoluteUrl(path = "/") {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
