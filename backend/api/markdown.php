<?php
declare(strict_types=1);

/**
 * Zavyora Tech — Markdown Content Negotiation Endpoint
 * Triggered automatically when an AI agent sends `Accept: text/markdown`
 * to any page on https://zavyoratech.com/ (via .htaccess rewrite).
 */

header('Vary: Accept');
header('Link: <https://zavyoratech.com/llms.txt>; rel="describedby"; type="text/plain", <https://zavyoratech.com/sitemap.xml>; rel="sitemap"; type="application/xml", <https://zavyoratech.com/.well-known/mcp/server-card.json>; rel="mcp-server-card"; type="application/json"');

$rawPath = trim((string) ($_GET['path'] ?? ''), '/');
$path = strtolower($rawPath);

$pages = [
    '' => <<<'MD'
# Zavyora Tech — Software Engineering, AI & Cloud Architecture Studio

> Enterprise software studio headquartered at Rehman Plaza, University Road, Sargodha, Pakistan, serving startups and enterprises across 15+ countries.

Zavyora Tech designs and engineers resilient web applications, native mobile platforms, custom multi-agent AI & RAG pipelines, and proprietary B2B SaaS systems with 100% client intellectual property ownership.

## Core Services

- **Web Development:** High-performance Next.js and React full-stack web platforms, headless frontends, Core Web Vitals optimization, and scalable cloud APIs.
- **Mobile App Development:** Cross-platform iOS and Android apps built with Flutter and React Native, offline-first real-time sync, and biometrics.
- **Artificial Intelligence (AI):** Custom LLMs, enterprise fine-tuning, RAG vector search pipelines (Pinecone, LangGraph, PyTorch), and autonomous multi-agent workflows.
- **UI/UX Design:** User research, wireframing, Figma design systems, and interactive motion prototypes.
- **Digital Marketing & SEO:** Technical SEO, Generative Engine Optimization (GEO), conversion rate optimization (CRO), and analytics.
- **SaaS Design & Labs:** Multi-tenant B2B cloud architecture, automated metered Stripe billing, and workspace portals.

## Proprietary SaaS Products

- [AetherFlow OS](https://zavyoratech.com/products/aetherflow): Multi-cloud Kubernetes orchestrator with automated AWS/GCP failover and zero-trust mTLS mesh.
- [NeuraCortex AI](https://zavyoratech.com/products/neuracortex): Multi-agent cognitive automation engine with hybrid RAG vector pipelines and air-gapped LLM deployment.
- [VaultPay Ledger](https://zavyoratech.com/products/vaultpay): Immutable double-entry payment ledger and metered billing engine with multi-gateway routing.
- [OmniSync Studio](https://zavyoratech.com/products/omnisync): 60 FPS collaborative WebAssembly & WebGL architecture canvas with Terraform/Kubernetes export.

## Key Links

- [About Us](https://zavyoratech.com/about)
- [Services](https://zavyoratech.com/services)
- [Work & Products](https://zavyoratech.com/projects)
- [Engineering Blogs](https://zavyoratech.com/blogs)
- [FAQs](https://zavyoratech.com/faqs)
- [Contact Us](https://zavyoratech.com/contact)
- [Privacy Policy](https://zavyoratech.com/privacy-policy)
- [Terms & Conditions](https://zavyoratech.com/terms-and-conditions)
- [LLMs Map](https://zavyoratech.com/llms.txt)
- [MCP Server Card](https://zavyoratech.com/.well-known/mcp/server-card.json)

## Direct Contact

- **Email:** info@zavyoratech.com
- **Phone:** +92 329 1525284
- **Address:** Rehman Plaza, University Road, Sargodha, Punjab, Pakistan
MD,

    'about' => <<<'MD'
# About Zavyora Tech

> Full-stack software engineering, artificial intelligence, and cloud architecture studio delivering scalable digital ecosystems worldwide.

## Track Record

- **150+** Projects Completed
- **98%** Happy Clients
- **15+** Countries Served
- **99.8%** Client Retention Rate

## Mission & Delivery

Zavyora Tech partners with ambitious startups and enterprises to replace legacy bottlenecks with resilient, maintainable web, mobile, AI, and cloud platforms. Every client receives 100% source code and intellectual property ownership, 2-week Agile sprint demos, and direct communication with principal architects.

- **Headquarters:** Rehman Plaza, University Road, Sargodha, Punjab, Pakistan
- **Email:** info@zavyoratech.com
- **Phone:** +92 329 1525284
- [Start a Project](https://zavyoratech.com/contact)
MD,

    'services' => <<<'MD'
# Services — Zavyora Tech

1. **Web Development:** Next.js, React, Node.js, Go, GraphQL, PostgreSQL, Redis — sub-second Core Web Vitals and high-concurrency APIs.
2. **Mobile App Development:** Flutter & React Native unified codebases for iOS and Android with offline-first sync and biometrics.
3. **Artificial Intelligence (AI):** Custom LLM fine-tuning, RAG vector pipelines, LangGraph multi-agent workflows, and private AI deployments.
4. **UI/UX Design:** User research, Figma design systems, and interactive high-fidelity prototypes.
5. **Digital Marketing & SEO:** Technical & programmatic SEO, CRO sprints, and full-funnel growth analytics.
6. **SaaS Design & Labs:** Multi-tenant isolation, Stripe metered billing, and enterprise workspace portals.

- [Request a Proposal](https://zavyoratech.com/contact)
MD,

    'projects' => <<<'MD'
# Work & Proprietary SaaS Products — Zavyora Tech

## Proprietary SaaS Products

- [AetherFlow OS](https://zavyoratech.com/products/aetherflow) — Multi-Cloud Kubernetes Orchestrator (Go, Kubernetes, Next.js, gRPC, eBPF)
- [NeuraCortex AI](https://zavyoratech.com/products/neuracortex) — Enterprise Multi-Agent Cognitive Automation Engine (Python, PyTorch, FastAPI, Pinecone, LangGraph)
- [VaultPay Ledger](https://zavyoratech.com/products/vaultpay) — Distributed Payment & Metered Billing Engine (Rust, Node.js, PostgreSQL, Redis, Stripe, Kafka)
- [OmniSync Studio](https://zavyoratech.com/products/omnisync) — 60 FPS WebAssembly & WebGL Architecture Canvas (WebAssembly, WebGL, React, Rust, WebSockets)

## Featured Client Case Studies

- [Aether Cloud Platform](https://zavyoratech.com/projects/1) — Enterprise SaaS & Cloud Infrastructure
- [NeuraFlow Agentic AI](https://zavyoratech.com/projects/2) — Cognitive Multi-Agent AI & Vector RAG
- [PulsePay FinTech Suite](https://zavyoratech.com/projects/3) — Cross-Platform Biometric Mobile Payments
MD,

    'blogs' => <<<'MD'
# Zavyora Tech Engineering Blogs

Deep dives into agentic AI architectures, cloud-native Kubernetes orchestrations, fintech infrastructure, and WebAssembly engineering.

- [Building Production-Ready Multi-Agent AI Systems](https://zavyoratech.com/blogs/ai-agents-production-2025)
- [Zero-Downtime Multi-Cloud Kubernetes Failover Patterns](https://zavyoratech.com/blogs/zero-downtime-kubernetes-failover)
MD,

    'faqs' => <<<'MD'
# Frequently Asked Questions — Zavyora Tech

- **What engagement models do you offer?** Dedicated Project Squads, Fixed-Scope Milestones (for MVPs), and Time & Materials / Staff Augmentation.
- **Who owns the Intellectual Property (IP) and source code?** Clients retain 100% full ownership of all source code, designs, architecture blueprints, and credentials upon handover.
- **Can you modernize our legacy codebase?** Yes — we conduct technical audits, incremental microservices/Next.js refactoring, and zero-downtime migrations.
- **What is your delivery rhythm?** Strict 2-week Agile sprints with CI/CD staging deployments, Jira/Linear tracking, and sprint demos.
- **How do you ensure security?** OWASP Top 10, SAST, AES-256 & TLS 1.3 encryption, RBAC, and SOC-2 / GDPR aligned AWS & GCP infrastructure.
- **How fast can we kick off?** 5–10 business days for dedicated teams; 48–72 hours for staff augmentation.
MD,

    'contact' => <<<'MD'
# Contact Zavyora Tech

Ready to build or scale your digital product? Receive an architectural review and project proposal within 24 hours.

- **Email:** info@zavyoratech.com
- **Phone / Sales Desk:** +92 329 1525284
- **Headquarters:** Rehman Plaza, University Road, Sargodha, Punjab, Pakistan (32.0836° N, 72.6711° E)
- **API Intake Endpoint:** `POST https://zavyoratech.com/api/contact.php` (JSON: `name`, `email`, `message`, optional `company`, `phone`, `service`, `budget`)
- **MCP Endpoint:** `POST https://zavyoratech.com/api/mcp.php` (`submit_project_inquiry` tool)
MD,

    'privacy-policy' => <<<'MD'
# Privacy Policy — Zavyora Tech

Zavyora Tech respects client confidentiality and data privacy. All project briefs, source code, and contact details are protected under strict NDAs, AES-256/TLS 1.3 encryption, and GDPR-aligned handling. For privacy inquiries email info@zavyoratech.com.
MD,

    'terms-and-conditions' => <<<'MD'
# Terms & Conditions — Zavyora Tech

All custom client deliverables and source code transfer 100% to the client upon milestone settlement, governed by mutually signed Master Services Agreements (MSA) and Statements of Work (SOW). For legal inquiries email info@zavyoratech.com.
MD,
];

// Match dynamic detail routes cleanly too
if (!isset($pages[$path])) {
    if (preg_match('#^(projects/[0-9]+|products/[a-z0-9-]+|blogs/[a-z0-9-]+)$#', $path)) {
        $markdown = "# Zavyora Tech — " . ucwords(str_replace(['/', '-'], [' • ', ' '], $path)) . "\n\n"
            . "Canonical URL: https://zavyoratech.com/{$path}\n\n"
            . "For complete technical specifications and project discovery, see https://zavyoratech.com/llms-full.txt or contact info@zavyoratech.com.\n";
    } else {
        http_response_code(404);
        header('Content-Type: text/markdown; charset=utf-8');
        echo "# 404 — Not Found\n\nThe requested path `/{$rawPath}` does not exist on https://zavyoratech.com.\n\nSee [llms.txt](https://zavyoratech.com/llms.txt) or [sitemap.xml](https://zavyoratech.com/sitemap.xml) for valid pages.\n";
        exit;
    }
} else {
    $markdown = $pages[$path];
}

http_response_code(200);
header('Content-Type: text/markdown; charset=utf-8');
header('X-Markdown-Tokens: ' . (string) ceil(strlen($markdown) / 4));
echo $markdown;
