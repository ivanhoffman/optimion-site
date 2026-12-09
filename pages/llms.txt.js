import { SERVICE_SLUGS, SITE_URL, SERVICE_PAGES, TECHNOLOGY_CATEGORIES, servicePath } from "@/lib/site";

function buildLlmsTxt() {
  const services = SERVICE_SLUGS.map((slug) => `- ${SERVICE_PAGES[slug].h1}: ${SITE_URL}${servicePath(slug)}`).join("\n");
  const technology = TECHNOLOGY_CATEGORIES.map((category) => `- ${category.name}: ${category.systems.join(", ")}`).join("\n");
  return `# Optimion

Optimion is a custom software development company. We design and build web applications, SaaS products, customer portals, and internal tools. We also provide AI automation, ERP and CRM integrations, and business intelligence.

## Services
- Services overview: ${SITE_URL}/services
${services}

## Technology ecosystem
${technology}

## Contact
- Website: ${SITE_URL}/
- Consultation: ${SITE_URL}/#get-started
- Email: hello@optimion.us
`;
}

export default function LlmsTxt() {
  return null;
}

export function getServerSideProps({ res }) {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800");
  res.write(buildLlmsTxt());
  res.end();
  return { props: {} };
}

