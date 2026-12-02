import PortfolioShowcase from "./portfolio/PortfolioShowcase";
import type { PortfolioProject } from "./portfolio/PortfolioCard";
import SectionHeader from "@/components/ui/SectionHeader";

const PROJECTS: PortfolioProject[] = [
  {
    slug: "ausbiz-mcp",
    title: "AusBiz MCP",
    year: "2026",
    category: "MCP Integration",
    stack: ["MCP", "Supabase"],
    impact: "ABN and GST checks inside Claude, in plain English.",
    problem:
      "Verifying an Australian business (ABN) or working out GST means leaving the chat for a government lookup site or a spreadsheet.",
    solution:
      "An MCP server that lets AI clients call business verification tools directly: ABN lookup, GST status check, vendor validation and a GST calculator. Supabase backs accounts and usage tracking, with a free plan of 25 calls a month and paid tiers for more.",
    result:
      "Ask Claude to check a vendor and get a short, direct answer without switching tabs.",
    fanPosition: "100% 50%",
    images: [
      "/images/ausbiz/cover.webp",
      "/images/ausbiz/install-and-trial.webp",
      "/images/ausbiz/measure-and-manage.webp",
      "/images/ausbiz/upgrade-and-scale.webp",
    ],
    links: [{ label: "Live site", href: "https://ausbiz-mcp.vercel.app/pricing" }],
  },
  {
    slug: "fimcp",
    title: "FIMCP",
    year: "2026",
    category: "AI Finance Automation",
    stack: ["Next.js", "Supabase", "MCP", "OAuth", "Claude", "OpenAI Codex"],
    impact: "A chat-based interface that connects AI clients to your finance tools.",
    problem:
      "Finance data lives in separate tools, and AI assistants cannot reach it safely or in a structured way.",
    solution:
      "A finance app built around the Model Context Protocol. A Next.js frontend and Supabase backend handle accounts, and OAuth lets Claude and other AI clients connect and ask for approval before changing anything. A fimcp run CLI command and import/export are planned.",
    result:
      "Under development. Auth, OAuth connect flow and the landing experience are in place; some features are still planned.",
    fanPosition: "85% 50%",
    images: [
      "/images/fimcp/fimcp-auth-pair.webp",
      "/images/fimcp/fimcp-hero-perspective.webp",
      "/images/fimcp/fimcp-bento.webp",
      "/images/fimcp/fimcp-oauth-lineup.webp",
    ],
  },
  {
    slug: "health-check",
    title: "Health Check",
    year: "2026",
    category: "AI Application",
    stack: ["LLM Integration", "Structured Data Processing", "AI-powered Analysis"],
    impact: "Turns raw lab report data into explanations people can understand.",
    problem:
      "Lab reports are full of numbers, units and reference ranges that most people find hard to read.",
    solution:
      "An LLM is wired into the app workflow to analyze structured health data and explain it in plain language. Users upload a report, check the extracted results, then ask questions about that one report. This project does not use RAG, embeddings or a vector database.",
    result:
      "Raw results become clear explanations, and the extracted data can be verified before any question is asked.",
    fanPosition: "8% 50%",
    images: [
      "/images/health-check/01-hero.webp",
      "/images/health-check/02-collage.webp",
      "/images/health-check/03-layered.webp",
      "/images/health-check/04-autentikasi.webp",
      "/images/health-check/05-bento-fitur.webp",
      "/images/health-check/06-keputusan-desain.webp",
    ],
  },
  {
    slug: "franneshot",
    title: "Franneshot",
    year: "2026",
    category: "SaaS",
    stack: ["Next.js", "React", "Client-side Image Processing"],
    impact: "Professional device mockups from a screenshot, right in the browser.",
    problem:
      "Making a clean device mockup usually means a design tool, or uploading screenshots to a server.",
    solution:
      "A browser-based app: upload an image, pick from 16 device frames, adjust layout with zoom and tilt, start from 8 templates, and export PNG up to 3x. Image processing runs entirely client-side.",
    result:
      "High-resolution mockups in a few clicks, and screenshots never leave the user's device.",
    fanPosition: "50% 50%",
    images: [
      "/images/franneshot/franneshot-1x.webp",
      "/images/franneshot/thumbnail.webp",
    ],
    links: [
      { label: "Live site", href: "https://franneshot.vercel.app" },
      { label: "GitHub", href: "https://github.com/haafiidzh/frameshot" },
    ],
  },
  {
    slug: "notion-property-automation",
    title: "Chat Based Notion Property Automation",
    year: "2026",
    category: "Automation Workflow",
    stack: ["NextJS","N8N", "Notion API Integration"],
    impact: "Automated property data updates and reduced manual effort.",
    problem:
      "Manual property data updates were time-consuming and prone to errors.",
    solution:
      "An automation designed to monitor Notion tickets. This workflow is triggered by a webhook integrated with a Notion API token, executing a pre-configured flow to update property data as needed.",
    result: "Property data is updated automatically, reducing manual effort and improving efficiency.",
    fanImage: "/images/Image Porto - 3.jpeg",
    fanPosition: "75% 50%",
    images: [
      "/images/Image Porto - 4.jpeg", 
      "/images/Image Porto - 1.jpeg", 
      "/images/Image Porto - 2.jpeg",
      "/images/Image Porto - 3.jpeg", 
    ],
  },
  {
    slug: "invoice-automation",
    title: "Invoice Automation",
    year: "2026",
    category: "Health platform",
    stack: ["N8N", "Telegram API Integration", "Spreadsheet API Integration"],
    impact: "Automated invoice data recording and reduced manual effort.",
    problem:
      "Manual invoice data recording was time-consuming and prone to errors.",
    solution:
      "An automation system designed to record invoice data from photo inputs. The workflow integrates with Telegram, which serves as the channel for submitting invoices. It utilizes a free AI model from Gemini (Gemini-Flash-3) for analysis, and the recorded data is subsequently saved to a spreadsheet.",
    result: "Invoice data is recorded automatically, reducing manual effort and improving efficiency. Free AI model from Gemini (Gemini-Flash-3) for analysis.",
    fanPosition: "50% 50%",
    images: ["/images/Image Porto - Invoice.jpeg"],
  },
  {
    slug: "rag-chatbot",
    title: "RAG Chatbot",
    year: "2026",
    category: "Chatbot",
    stack: ["Next.js", "FastAPI", "LLM", "Vector DB", "RAG"],
    impact: "Chat with a podcast/lecture library, every answer comes with a clickable timestamp you can jump straight to.",
    problem:
      "Student researching neural networks. Needs specific explanation from 100+ hours of lectures. Manual searching takes hours.",
    solution:
      "Type question. System finds matching segments across library. Tap timestamp, video plays from exact moment.",
    result: "Find answer in 2 minutes instead of 2 hours. No scrubbing through videos.",
    fanImage: "/images/web-portfolio-mockup_10.png",
    fanPosition: "50% 50%",
    images: [
      "/images/web-portfolio-mockup_11.png",
      "/images/web-portfolio-mockup_10.png",
    ],
  },
];

export default function Portfolio() {
  return (
    <section id="projects" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          index="02"
          eyebrow="Projects"
          title="Selected work."
          lede="Open any case study for the full problem → solution → result breakdown."
        />
        <PortfolioShowcase projects={PROJECTS} />
      </div>
    </section>
  );
}
