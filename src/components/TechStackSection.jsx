import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, animate, stagger, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, ArrowRight, ExternalLink, Cpu, Code2, Layers } from 'lucide-react';

// Official Technology Brand SVG Icons from SimpleIcons, FontAwesome & Tabler
import { 
  SiReact, 
  SiNextdotjs, 
  SiAngular,
  SiVuedotjs,
  SiTypescript, 
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTailwindcss, 
  SiBootstrap,
  SiMui,
  SiFigma,
  SiFramer,
  SiGreensock,
  SiNodedotjs, 
  SiPostgresql, 
  SiSocketdotio,
  SiExpress,
  SiMongodb,
  SiNestjs,
  SiDjango,
  SiFlask,
  SiDotnet,
  SiMysql,
  SiMariadb,
  SiPytorch, 
  SiDocker, 
  SiKubernetes, 
  SiGit, 
  SiCloudflare,
  SiFlutter,
  SiIonic,
  SiApachecordova,
  SiNativescript,
  SiKotlin,
  SiExpo,
  SiFirebase,
  SiSupabase
} from 'react-icons/si';
import { FaAws } from 'react-icons/fa';
import { 
  TbBrandReactNative, 
  TbShieldCheck, 
  TbBrandOpenai, 
  TbBrandAdobeXd, 
  TbBrandAdobeIllustrator, 
  TbVectorBezier,
  TbBrain,
  TbMessageChatbot,
  TbLanguage,
  TbRobot
} from 'react-icons/tb';

export default function TechStackSection() {
  const gridRef = useRef(null);
  const [activeTab, setActiveTab] = useState('frontend');
  const [selectedTech, setSelectedTech] = useState(null);
  const [hoveredTech, setHoveredTech] = useState(null);

  // Official Enterprise Technology Catalog with Descriptions & Key Capabilities
  const fullCatalog = [
    // Frontend
    { 
      id: "react",
      name: "React.js", 
      category: "frontend", 
      catLabel: "Component Library", 
      icon: SiReact, 
      color: "#61DAFB",
      tagline: "High-Performance Reactive UI Component Architecture",
      description: "Our primary frontend library for building highly interactive, scalable web applications with modular component lifecycles, virtual DOM performance, and extensive ecosystem support.",
      useCases: ["Single Page Applications (SPAs)", "Interactive Enterprise Dashboards", "Dynamic Real-Time Portals"]
    },
    { 
      id: "nextjs",
      name: "Next.js", 
      category: "frontend", 
      catLabel: "Full-Stack React Framework", 
      icon: SiNextdotjs, 
      color: "#FFFFFF",
      tagline: "Server-Side Rendering & Zero-Config Edge Delivery",
      description: "Industry-standard hybrid rendering framework powering production web applications with Server Components, streaming SSR, edge caching, and built-in SEO superiority.",
      useCases: ["High-Traffic Commercial Web Apps", "SEO-Driven SaaS Platforms", "Sub-Second Static & Edge Deployments"]
    },
    { 
      id: "angular",
      name: "Angular.js", 
      category: "frontend", 
      catLabel: "Enterprise MVC Framework", 
      icon: SiAngular, 
      color: "#DD0031",
      tagline: "Strict Enterprise TypeScript Architecture",
      description: "Robust, battery-included framework favored for mission-critical banking, ERP, and enterprise systems requiring two-way data binding and strict dependency injection.",
      useCases: ["Complex Enterprise Portals", "Financial & FinTech Systems", "Role-Based ERP Workflows"]
    },
    { 
      id: "vue",
      name: "Vue.js", 
      category: "frontend", 
      catLabel: "Progressive Framework", 
      icon: SiVuedotjs, 
      color: "#4FC08D",
      tagline: "Progressive, Lightweight Single-Page Framework",
      description: "Approachable and lightning-fast progressive frontend framework delivering intuitive reactivity, lightweight bundles, and seamless integration capabilities.",
      useCases: ["Fast Turnaround MVPs", "Lightweight Client Portals", "Embedded Interactive Widgets"]
    },
    { 
      id: "typescript",
      name: "TypeScript", 
      category: "frontend", 
      catLabel: "Static Type System", 
      icon: SiTypescript, 
      color: "#3178C6",
      tagline: "Strict Type Safety at Planet Scale",
      description: "Superset of JavaScript bringing compile-time type validation, eliminating runtime regressions, and enabling seamless refactoring across massive codebases.",
      useCases: ["Enterprise Micro-Frontends", "API Contract Strict Validation", "Large-Scale Multi-Repo Systems"]
    },
    { 
      id: "html5",
      name: "HTML5", 
      category: "frontend", 
      catLabel: "Semantic Markup", 
      icon: SiHtml5, 
      color: "#E34F26",
      tagline: "Accessible, Modern Web Standards Core",
      description: "The semantic backbone of the modern web, structured for accessibility (WCAG), search engine crawlers, and modern native browser APIs.",
      useCases: ["Semantic Page Skeletons", "Accessible Web Standards", "Native Media & Canvas Pipelines"]
    },
    { 
      id: "css3",
      name: "CSS3", 
      category: "frontend", 
      catLabel: "Styling & Responsive Layouts", 
      icon: SiCss, 
      color: "#1572B6",
      tagline: "Hardware-Accelerated Responsive Visuals",
      description: "Core responsive visual styling leveraging CSS Grid, Flexbox, subgrid, container queries, and native GPU-accelerated keyframe animations.",
      useCases: ["Adaptive Viewport Layouts", "Hardware-Accelerated Transitions", "Custom Fluid Typography Systems"]
    },
    { 
      id: "javascript",
      name: "JavaScript (ES6+)", 
      category: "frontend", 
      catLabel: "Core Web Scripting", 
      icon: SiJavascript, 
      color: "#F7DF1E",
      tagline: "Asynchronous High-Throughput Web Logic",
      description: "The core engine powering clientside interactivity, asynchronous event streams, microtask scheduling, and DOM manipulation algorithms.",
      useCases: ["Event-Driven Client Logic", "High-Frequency State Sync", "Browser Storage & Web Workers"]
    },
    { 
      id: "tailwind",
      name: "Tailwind CSS", 
      category: "frontend", 
      catLabel: "Utility-First CSS Framework", 
      icon: SiTailwindcss, 
      color: "#06B6D4",
      tagline: "Rapid Design Systems with Zero CSS Bloat",
      description: "Modern utility-first styling generating purist, minified production bundles, consistent design tokens, and instant theme switching.",
      useCases: ["Framer-Quality Dark Theme UI", "Consistent Design Token Systems", "High-Velocity UI Iteration"]
    },
    { 
      id: "bootstrap",
      name: "Bootstrap", 
      category: "frontend", 
      catLabel: "UI Component Framework", 
      icon: SiBootstrap, 
      color: "#7952B3",
      tagline: "Battle-Tested Responsive Grid Framework",
      description: "Reliable mobile-first component library with established flexbox grid systems, standard forms, and accessible modal patterns.",
      useCases: ["Internal Back-Office Portals", "Rapid Prototype Mockups", "Standardized Admin Consoles"]
    },
    { 
      id: "mui",
      name: "Material UI", 
      category: "frontend", 
      catLabel: "Google Material Design System", 
      icon: SiMui, 
      color: "#007FFF",
      tagline: "Google-Grade Comprehensive React Component Kit",
      description: "Enterprise-ready component library adhering to Google's Material Design guidelines, complete with sophisticated data tables and theme engines.",
      useCases: ["SaaS Operations Dashboards", "Complex Filtering Data Grids", "Enterprise Workflow Interfaces"]
    },
    { 
      id: "figma",
      name: "Figma", 
      category: "frontend", 
      catLabel: "Collaborative UI/UX Platform", 
      icon: SiFigma, 
      color: "#F24E1E",
      tagline: "Pixel-Perfect Product Design & Prototyping",
      description: "Real-time collaborative interface design platform where our designers engineer component tokens, clickable wireframes, and design systems.",
      useCases: ["End-to-End User Experience Flows", "Reusable Component Libraries", "High-Fidelity Interactive Wireframes"]
    },
    { 
      id: "adobexd",
      name: "Adobe XD", 
      category: "frontend", 
      catLabel: "Vector UI/UX Suite", 
      icon: TbBrandAdobeXd, 
      color: "#FF61F6",
      tagline: "Vector Prototyping & Motion Interaction",
      description: "Dedicated UI/UX design suite crafted for rapid artboard transitions, auto-animate micro-interactions, and visual user testing.",
      useCases: ["Mobile Screen Transitions", "Client Pitch Visuals", "Design Specification Handover"]
    },
    { 
      id: "framer",
      name: "Framer Motion", 
      category: "frontend", 
      catLabel: "Spring Physics Engine", 
      icon: SiFramer, 
      color: "#0055FF",
      tagline: "Production-Grade Declarative Motion & Gestures",
      description: "Premier React motion library delivering realistic spring physics, layout animations, drag gestures, and GPU-composited buttery transitions.",
      useCases: ["Smooth Interactive Micro-Feedback", "Shared Layout State Animations", "Complex Gesture Interfaces"]
    },
    { 
      id: "gsap",
      name: "GSAP", 
      category: "frontend", 
      catLabel: "High-Performance Animation", 
      icon: SiGreensock, 
      color: "#88CE02",
      tagline: "Unmatched 60fps Scroll & Timeline Choreography",
      description: "The gold standard for complex timeline choreography, SVG path manipulation, and scroll-driven interactive digital experiences.",
      useCases: ["Award-Winning Visual Showcases", "ScrollTrigger Interactive Stories", "Complex Vector Morphing Animations"]
    },

    // Backend & DB
    { 
      id: "backend-nextjs",
      name: "Next.js API", 
      category: "backend", 
      catLabel: "Edge API & Serverless", 
      icon: SiNextdotjs, 
      color: "#FFFFFF",
      tagline: "Serverless Route Handlers with Edge Runtime",
      description: "Unified backend API routes deployed serverless globally, offering automatic edge caching, low-latency cold starts, and seamless frontend integration.",
      useCases: ["Edge Authenticated Routes", "Bespoke SaaS Micro-APIs", "Server-Side Data Aggregation"]
    },
    { 
      id: "nodejs",
      name: "Node.js", 
      category: "backend", 
      catLabel: "Event-Driven JS Runtime", 
      icon: SiNodedotjs, 
      color: "#5FA04E",
      tagline: "Non-Blocking Asynchronous Microservices",
      description: "High-throughput V8 JavaScript runtime built on asynchronous event loops, ideal for streaming data pipelines, real-time chats, and high-concurrency microservices.",
      useCases: ["High-Concurrency REST/GraphQL APIs", "Event-Driven Message Workers", "Real-Time WebSocket Servers"]
    },
    { 
      id: "postgresql",
      name: "PostgreSQL", 
      category: "backend", 
      catLabel: "Object-Relational ACID Database", 
      icon: SiPostgresql, 
      color: "#4169E1",
      tagline: "The World's Most Advanced Relational Database",
      description: "Rock-solid ACID compliant SQL database featuring advanced JSONB queries, foreign table wrappers, full-text search, and horizontal read scaling.",
      useCases: ["Mission-Critical Financial Ledgers", "Complex Relational Schemas", "Vector Embeddings Storage (pgvector)"]
    },
    { 
      id: "socketio",
      name: "Socket.io", 
      category: "backend", 
      catLabel: "Real-Time Bidirectional Event Engine", 
      icon: SiSocketdotio, 
      color: "#FFFFFF",
      tagline: "Ultra-Low Latency WebSocket Communication",
      description: "Cross-browser WebSocket abstraction facilitating bidirectional event streaming, room partitioning, and instant automatic HTTP fallback.",
      useCases: ["Live Collaborative Whiteboards", "Real-Time In-App Chat Systems", "Instant Live Notification Delivery"]
    },
    { 
      id: "express",
      name: "Express.js", 
      category: "backend", 
      catLabel: "Minimalist Node.js Framework", 
      icon: SiExpress, 
      color: "#EEEEEE",
      tagline: "Fast, Unopinionated HTTP Middleware Pipeline",
      description: "Ultra-lightweight web framework providing clean middleware chaining, routing controllers, and frictionless microservice deployments.",
      useCases: ["Lightweight Custom REST Backends", "Reverse Proxies & API Gateways", "Authentication Middleware Services"]
    },
    { 
      id: "mongodb",
      name: "MongoDB", 
      category: "backend", 
      catLabel: "Document-Oriented NoSQL", 
      icon: SiMongodb, 
      color: "#47A248",
      tagline: "Flexible JSON Schema for Rapid Iteration",
      description: "Distributed NoSQL document database providing dynamic schemas, horizontal sharding, and high-throughput read/write operations.",
      useCases: ["Product Catalogs & CMS Stores", "Event Log Aggregation", "Rapid MVP Iteration Schemas"]
    },
    { 
      id: "nestjs",
      name: "Nest.js", 
      category: "backend", 
      catLabel: "Enterprise TypeScript Framework", 
      icon: SiNestjs, 
      color: "#E0234E",
      tagline: "Modular Architecture Inspired by Angular",
      description: "Progressive Node.js framework combining strict TypeScript, dependency injection, and clean architecture for enterprise-grade backend systems.",
      useCases: ["Scalable Enterprise Backends", "Microservices with gRPC / RabbitMQ", "Large-Scale Multi-Team API Systems"]
    },
    { 
      id: "django",
      name: "Django", 
      category: "backend", 
      catLabel: "Batteries-Included Python Framework", 
      icon: SiDjango, 
      color: "#092E20",
      tagline: "The Web Framework for Perfectionists with Deadlines",
      description: "High-level Python web framework providing built-in ORM, admin dashboards, CSRF protection, and effortless integration with AI models.",
      useCases: ["AI-Integrated Web Applications", "Secure Fintech Admin Consoles", "Rapid SaaS MVP Production"]
    },
    { 
      id: "flask",
      name: "Flask", 
      category: "backend", 
      catLabel: "Lightweight Python Microframework", 
      icon: SiFlask, 
      color: "#FFFFFF",
      tagline: "Microframework Built for Machine Learning APIs",
      description: "Minimalist Python framework perfect for wrapping machine learning models, deploying containerized microservices, and serving custom inference endpoints.",
      useCases: ["ML & AI Model Inference Endpoints", "Microservice Task Handlers", "Lightweight Python Micro-APIs"]
    },
    { 
      id: "dotnet",
      name: ".NET Core", 
      category: "backend", 
      catLabel: "Enterprise C# Platform", 
      icon: SiDotnet, 
      color: "#512BD4",
      tagline: "Blazing Fast High-Throughput Compiled APIs",
      description: "Cross-platform, open-source enterprise runtime delivering world-class benchmark throughput, strict static typing, and robust memory management.",
      useCases: ["High-Frequency Transaction Processing", "Enterprise Multi-Tenant SaaS", "Mission-Critical Corporate Systems"]
    },
    { 
      id: "mysql",
      name: "MySQL", 
      category: "backend", 
      catLabel: "Relational SQL Database", 
      icon: SiMysql, 
      color: "#4479A1",
      tagline: "Proven, High-Performance Relational Storage",
      description: "Ubiquitous, battle-tested open-source relational database engine optimized for transactional consistency, read replicas, and indexing.",
      useCases: ["E-Commerce Transactional Systems", "Content Management Platforms", "Standard Relational Operations"]
    },
    { 
      id: "mariadb",
      name: "MariaDB", 
      category: "backend", 
      catLabel: "High-Performance Relational SQL", 
      icon: SiMariadb, 
      color: "#C0765A",
      tagline: "Optimized Community-Driven SQL Engine",
      description: "Enhanced fork of MySQL featuring advanced thread pooling, modern storage engines like Aria, and seamless high-availability clustering.",
      useCases: ["High-Concurrency Relational Systems", "Clustered Multi-Master DBs", "Drop-In MySQL Optimizations"]
    },

    // Mobile / App Development
    { 
      id: "react-native",
      name: "React Native", 
      category: "mobile", 
      catLabel: "Cross-Platform Framework", 
      icon: TbBrandReactNative, 
      color: "#61DAFB",
      tagline: "Native iOS & Android Apps from One React Base",
      description: "Meta's flagship mobile framework compiling to native Swift/Kotlin views, offering near 60fps performance and code sharing across iOS and Android.",
      useCases: ["Fintech Mobile Wallets", "Consumer Marketplace Apps", "Cross-Platform SaaS Clients"]
    },
    { 
      id: "flutter",
      name: "Flutter", 
      category: "mobile", 
      catLabel: "Google Native UI Toolkit", 
      icon: SiFlutter, 
      color: "#02569B",
      tagline: "Pixel-Perfect Skia/Impeller Rendered Mobile Apps",
      description: "Google's UI toolkit compiling directly to machine ARM code, delivering 120fps fluid visual rendering without native bridge overhead.",
      useCases: ["Custom Branded Mobile Experiences", "Cross-Platform Desktop & Mobile", "Hardware-Intensive Mobile Apps"]
    },
    { 
      id: "dotnet-maui",
      name: ".NET MAUI", 
      category: "mobile", 
      catLabel: "Multi-Platform App UI", 
      icon: SiDotnet, 
      color: "#512BD4",
      tagline: "Unified C# Framework for Mobile & Desktop",
      description: "Evolution of Xamarin providing a unified codebase for creating modern native client apps across Windows, macOS, Android, and iOS.",
      useCases: ["Cross-Platform Desktop & Mobile Suites", "Enterprise Field Worker Apps", "Internal Corporate Tooling"]
    },
    { 
      id: "ionic",
      name: "Ionic", 
      category: "mobile", 
      catLabel: "Hybrid Mobile Framework", 
      icon: SiIonic, 
      color: "#3880FF",
      tagline: "Web Technologies Packaging for Native App Stores",
      description: "Comprehensive UI library that packages web applications into native iOS and Android shells with full access to device hardware plugins.",
      useCases: ["Fast Web-to-App Porting", "Content-Heavy Mobile Apps", "Budget-Conscious Mobile Deployments"]
    },
    { 
      id: "cordova",
      name: "Apache Cordova", 
      category: "mobile", 
      catLabel: "Native Bridge Wrapper", 
      icon: SiApachecordova, 
      color: "#E8E8E8",
      tagline: "Native Device Access via JavaScript APIs",
      description: "Standard mobile application development platform allowing web developers to wrap HTML/JS applications and access camera, GPS, and storage.",
      useCases: ["Legacy Mobile Wrappers", "Hybrid Enterprise Utilities", "Lightweight Cross-Platform Tools"]
    },
    { 
      id: "nativescript",
      name: "NativeScript", 
      category: "mobile", 
      catLabel: "Direct Native API Access", 
      icon: SiNativescript, 
      color: "#3655FF",
      tagline: "100% Direct Native API Access with JavaScript",
      description: "Enables direct access to native iOS and Android APIs without third-party wrappers, producing authentic native mobile behavior.",
      useCases: ["Deep Native Hardware Integration", "Native SDK Incorporations", "Custom High-Performance Mobile Apps"]
    },
    { 
      id: "kotlin-multiplatform",
      name: "Kotlin Multiplatform", 
      category: "mobile", 
      catLabel: "Shared Business Logic", 
      icon: SiKotlin, 
      color: "#7F52FF",
      tagline: "Share Business Logic, Retain 100% Native UIs",
      description: "JetBrains technology allowing teams to share data layers, networking, and state management while writing fully native Jetpack Compose & SwiftUI.",
      useCases: ["Mission-Critical Banking Apps", "Shared Offline-First Architecture", "Native Performance Without Duplicate Code"]
    },
    { 
      id: "expo",
      name: "Expo", 
      category: "mobile", 
      catLabel: "React Native Toolchain", 
      icon: SiExpo, 
      color: "#FFFFFF",
      tagline: "Rapid Mobile Development & OTA Updates",
      description: "Production-grade toolchain for React Native offering instant over-the-air (OTA) updates, universal native modules, and simplified deployment pipelines.",
      useCases: ["Fast Iteration Mobile Launches", "OTA Bugfix Deployments", "Streamlined App Store Builds"]
    },
    { 
      id: "firebase",
      name: "Firebase", 
      category: "mobile", 
      catLabel: "Mobile Backend-as-a-Service", 
      icon: SiFirebase, 
      color: "#FFCA28",
      tagline: "Real-Time Database, Auth & Push Notifications",
      description: "Google's cloud platform providing instant authentication, Firestore real-time synchronization, Cloud Messaging (FCM), and crash reporting.",
      useCases: ["Instant User Authentication", "Push Notification Campaigns", "Serverless Real-Time Data Sync"]
    },
    { 
      id: "supabase",
      name: "Supabase", 
      category: "mobile", 
      catLabel: "Open-Source Firebase Alternative", 
      icon: SiSupabase, 
      color: "#3ECF8E",
      tagline: "Postgres BaaS with Row-Level Security",
      description: "Open-source backend built on PostgreSQL, auto-generating instant REST/GraphQL APIs, real-time change subscriptions, and file storage.",
      useCases: ["Open-Source Scalable BaaS", "Row-Level Security Mobile Apps", "Relational Data Mobile Storage"]
    },
    { 
      id: "aws-amplify",
      name: "AWS Amplify", 
      category: "mobile", 
      catLabel: "Enterprise Cloud Backend", 
      icon: FaAws, 
      color: "#FF9900",
      tagline: "Scalable AWS Backend for Mobile & Web",
      description: "Set of purpose-built tools and features that lets frontend and mobile developers quickly configure cloud backends backed by DynamoDB and Cognito.",
      useCases: ["Enterprise Cloud Mobile Backends", "AWS Cognito Authentication", "GraphQL Sync with AWS AppSync"]
    },

    // UI/UX Design
    { 
      id: "uiux-adobexd",
      name: "Adobe XD", 
      category: "uiux", 
      catLabel: "UX Architecture", 
      icon: TbBrandAdobeXd, 
      color: "#FF61F6",
      tagline: "Interactive Prototyping & Flow Simulation",
      description: "Industry-proven vector design tool for crafting responsive web layouts, interactive micro-animations, and client journey walkthroughs.",
      useCases: ["Interactive Client Walkthroughs", "Multi-Artboard UX Flow Mapping", "Animated Transition Simulations"]
    },
    { 
      id: "illustrator",
      name: "Illustrator", 
      category: "uiux", 
      catLabel: "Vector Graphics Suite", 
      icon: TbBrandAdobeIllustrator, 
      color: "#FF9A00",
      tagline: "Precision Vector Iconography & Brand Assets",
      description: "The worldwide standard for precision vector graphics, creating bespoke branding, custom SVG iconography, and high-fidelity product graphics.",
      useCases: ["Custom Brand Identity Guidelines", "Scalable SVG Icons & Badges", "Product Graphic Illustration"]
    },
    { 
      id: "figma-design",
      name: "Figma Design", 
      category: "uiux", 
      catLabel: "Design System & UI", 
      icon: SiFigma, 
      color: "#F24E1E",
      tagline: "Comprehensive Multi-Brand Design Systems",
      description: "Cloud-native design workspace uniting UX designers and developers with auto-layout, design tokens, interactive components, and real-time collaboration.",
      useCases: ["Full Design System Management", "Responsive UI Component Sets", "Frictionless Developer Handoff"]
    },
    { 
      id: "prototyping",
      name: "Prototyping", 
      category: "uiux", 
      catLabel: "User Flow & Wireframing", 
      icon: TbVectorBezier, 
      color: "#00E5FF",
      tagline: "Validating Products Before Writing Code",
      description: "Rapid low-to-high fidelity interactive wireframes testing usability, information hierarchy, and user conversion paths to mitigate development risks.",
      useCases: ["Usability & Click-Through Testing", "Information Architecture Mapping", "Early Product Stakeholder Alignment"]
    },

    // AI & ML
    { 
      id: "machine-learning",
      name: "Machine Learning", 
      category: "ai", 
      catLabel: "Predictive Models", 
      icon: TbBrain, 
      color: "#00E5FF",
      tagline: "Custom Supervised & Unsupervised Algorithms",
      description: "Bespoke mathematical models trained on proprietary business datasets to predict customer churn, identify trends, and automate decision-making.",
      useCases: ["Predictive Churn & Sales Analytics", "Automated Fraud Detection", "Personalized Recommendation Engines"]
    },
    { 
      id: "deep-learning",
      name: "Deep Learning", 
      category: "ai", 
      catLabel: "Neural Architectures", 
      icon: SiPytorch, 
      color: "#EE4C2C",
      tagline: "Multi-Layered CNNs, Transformers & GANs",
      description: "Multi-layer artificial neural networks solving high-dimensional problems in computer vision, speech recognition, and complex pattern discovery.",
      useCases: ["Computer Vision & Object Tracking", "Speech-to-Text Synthesizers", "Multi-Layer Pattern Classification"]
    },
    { 
      id: "generative-ai",
      name: "Generative AI", 
      category: "ai", 
      catLabel: "LLMs & Multi-Modal", 
      icon: TbBrandOpenai, 
      color: "#10A37F",
      tagline: "Enterprise Domain-Tuned LLMs & RAG Pipelines",
      description: "Integrating frontier LLMs with Retrieval-Augmented Generation (RAG) and private vector embeddings to deliver intelligent context-aware applications.",
      useCases: ["Private Knowledge Base Assistants", "Automated Content & Code Synthesizers", "Document Intelligence & Extraction"]
    },
    { 
      id: "ai-chatbots",
      name: "AI Chatbots", 
      category: "ai", 
      catLabel: "Conversational Agents", 
      icon: TbMessageChatbot, 
      color: "#8B5CF6",
      tagline: "Multi-Turn Context-Aware Support Engines",
      description: "Intelligent conversational agents connected to CRM databases, delivering natural 24/7 client support and autonomous lead qualification.",
      useCases: ["24/7 Autonomous Customer Service", "Lead Qualification & Ingestion", "Interactive Voice & Text Assistants"]
    },
    { 
      id: "nlp",
      name: "NLP", 
      category: "ai", 
      catLabel: "Natural Language Processing", 
      icon: TbLanguage, 
      color: "#F59E0B",
      tagline: "Semantic Understanding, Sentiment & Parsing",
      description: "Linguistic computing pipelines analyzing customer reviews, classifying multilingual intent, extracting entities, and summarizing dense reports.",
      useCases: ["Entity Extraction & Classification", "Customer Sentiment Monitoring", "Multilingual Document Summarization"]
    },
    { 
      id: "ai-automation",
      name: "AI Automation", 
      category: "ai", 
      catLabel: "Autonomous Workflows", 
      icon: TbRobot, 
      color: "#00A7E1",
      tagline: "End-to-End Self-Governing Operations",
      description: "Connecting autonomous AI agents to internal APIs and workflows to eliminate repetitive human data entry, reconciliation, and administrative overhead.",
      useCases: ["Autonomous Invoice & Data Ingestion", "Intelligent Triage & Routing", "Multi-Agent System Orchestration"]
    },

    // Cloud & DevOps
    { 
      id: "docker",
      name: "Docker", 
      category: "cloud", 
      catLabel: "Containerization", 
      icon: SiDocker, 
      color: "#2496ED",
      tagline: "Immutable Environments Across All Stages",
      description: "Lightweight Linux containerization guaranteeing identical execution across development, staging, and production cloud clusters.",
      useCases: ["Microservice Isolation", "Frictionless Local Dev Environments", "High-Density Cloud Resource Packing"]
    },
    { 
      id: "aws-cloud",
      name: "AWS Cloud", 
      category: "cloud", 
      catLabel: "Enterprise Cloud Infra", 
      icon: FaAws, 
      color: "#FF9900",
      tagline: "Resilient Global Distributed Infrastructure",
      description: "Full AWS ecosystem management utilizing ECS/EKS, Lambda, S3, RDS, CloudFront, and VPC peering for zero-downtime scalability.",
      useCases: ["Auto-Scaling Application Clusters", "Global Content Delivery Networks", "Multi-Region Disaster Recovery"]
    },
    { 
      id: "kubernetes",
      name: "Kubernetes (K8s)", 
      category: "cloud", 
      catLabel: "Container Orchestration", 
      icon: SiKubernetes, 
      color: "#326CE5",
      tagline: "Self-Healing Container Clusters at Scale",
      description: "Automated container deployment, horizontal pod auto-scaling, rolling blue-green updates, and self-healing cluster orchestration.",
      useCases: ["High-Traffic Pod Auto-Scaling", "Zero-Downtime Blue/Green Deployments", "Multi-Cloud Workload Portability"]
    },
    { 
      id: "git-cicd",
      name: "Git CI/CD", 
      category: "cloud", 
      catLabel: "Automated DevOps Pipeline", 
      icon: SiGit, 
      color: "#F05032",
      tagline: "Continuous Integration & Automated Testing",
      description: "Automated GitHub Actions and GitLab CI pipelines executing linting, unit tests, security scans, and instant staging preview deployments.",
      useCases: ["Automated Pull Request Testing", "One-Click Production Deploys", "Security Vulnerability Auditing"]
    },
    { 
      id: "cloudflare",
      name: "Cloudflare Edge", 
      category: "cloud", 
      catLabel: "Global Edge Network & DDoS", 
      icon: SiCloudflare, 
      color: "#F38020",
      tagline: "Sub-10ms Global Edge Caching & Security",
      description: "Edge network shielding web infrastructure from DDoS attacks, providing SSL termination, web application firewalls (WAF), and edge workers.",
      useCases: ["Terabit-Scale DDoS Mitigation", "Sub-10ms Edge Asset Caching", "Serverless Edge Computing (Workers)"]
    },
    { 
      id: "secops",
      name: "SecOps Zero-Trust", 
      category: "cloud", 
      catLabel: "Cybersecurity & Compliance", 
      icon: TbShieldCheck, 
      color: "#10B981",
      tagline: "Enterprise Zero-Trust Architecture",
      description: "Enforcing least-privilege IAM roles, end-to-end data encryption in transit & at rest, continuous secret rotation, and SOC-2 alignment.",
      useCases: ["Zero-Trust Network Access (ZTNA)", "Automated Secret & Key Rotation", "SOC-2 / GDPR Infrastructure Hardening"]
    },
  ];

  const categories = [
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend & DB' },
    { id: 'mobile', label: 'App Development' },
    { id: 'uiux', label: 'UI/UX Design' },
    { id: 'ai', label: 'AI & ML' },
    { id: 'cloud', label: 'Cloud & DevOps' },
  ];

  // Filter technologies by active tab
  const activeTechs = useMemo(() => {
    return fullCatalog.filter(t => t.category === activeTab);
  }, [activeTab]);

  // Set default selected tech whenever category tab changes
  useEffect(() => {
    if (activeTechs.length > 0) {
      setSelectedTech(activeTechs[0]);
    }
  }, [activeTab]);

  // Animate grid cells on tab switch
  useEffect(() => {
    if (!gridRef.current) return;
    const cells = gridRef.current.querySelectorAll('.stagger-cell');

    animate(
      cells,
      { opacity: [0, 1], scale: [0.75, 1] },
      {
        duration: 0.4,
        delay: stagger(0.02, { from: 'start' }),
        ease: [0.16, 1, 0.3, 1],
      }
    );
  }, [activeTab]);

  // Displayed item is hovered item, or clicked/selected item
  const displayTech = hoveredTech || selectedTech || activeTechs[0] || fullCatalog[0];
  const DisplayIcon = displayTech ? displayTech.icon : Cpu;

  return (
    <section id="technologies" className="relative z-10 w-full px-[2%] py-24 flex flex-col items-center justify-center overflow-hidden border-t border-slate-900/80">
      
      {/* Background Ambience Glow */}
      <div className="absolute left-[10%] top-[20%] w-[550px] h-[550px] bg-[#00A7E1]/10 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute right-[10%] bottom-[20%] w-[550px] h-[550px] bg-indigo-600/10 rounded-full blur-[180px] pointer-events-none" />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="flex flex-col items-center text-center mb-10 select-none"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00A7E1]/10 border border-[#00A7E1]/30 text-[#00A7E1] text-xs font-mono uppercase tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>TECH ECOSYSTEM</span>
        </div>

        <h2 className="font-varino text-[26px] sm:text-[38px] lg:text-[52px] alright-title-gradient uppercase tracking-wide mb-4">
          TECHNOLOGIES WE USE
        </h2>
        <p className="text-[14px] sm:text-[16px] text-slate-300 font-light max-w-2xl leading-relaxed">
          We leverage battle-tested stacks, cloud-native frameworks, and production-grade software architectures.
        </p>
      </motion.div>

      {/* Category Pills Navigation Tabs */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex flex-wrap items-center justify-center gap-2.5 mb-10 z-10"
      >
        {categories.map((cat) => {
          const isActive = activeTab === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveTab(cat.id);
                setHoveredTech(null);
              }}
              className={`relative px-4 sm:px-5 py-2 rounded-full text-xs font-mono tracking-wider transition-all duration-200 cursor-pointer select-none ${
                isActive
                  ? 'text-white font-bold'
                  : 'text-slate-300 hover:text-white bg-slate-900/60 border border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTechTab"
                  className="absolute inset-0 rounded-full bg-[#00A7E1] shadow-[0_0_20px_rgba(0,167,225,0.6)] border border-white/40 overflow-hidden"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                >
                  <div className="absolute top-0 left-0 right-0 h-[48%] bg-gradient-to-b from-white/40 to-transparent pointer-events-none rounded-t-full" />
                </motion.div>
              )}
              <span className="relative z-10">{cat.label}</span>
            </button>
          );
        })}
      </motion.div>

      {/* TWO-COLUMN INTERACTIVE SHOWCASE CONTAINER */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* LEFT COLUMN: Interactive Technology Grid Card */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-[32px] glassy-card border border-slate-800/80 backdrop-blur-2xl shadow-2xl flex flex-col justify-between">
          <div>
            {/* Ambient Top Bar */}
            <div className="w-full flex items-center justify-between mb-6 pb-4 border-b border-slate-800/70 text-[11px] font-mono text-slate-400 tracking-wider">
              <span className="flex items-center gap-2 text-[#00A7E1]">
                <span className="w-2 h-2 rounded-full bg-[#00A7E1] animate-ping" />
                STACK MATRIX // {categories.find(c => c.id === activeTab)?.label}
              </span>
              <span className="text-slate-500 font-semibold tracking-wider">
                {activeTechs.length} NODES
              </span>
            </div>

            {/* Grid of Technology Nodes */}
            <div
              ref={gridRef}
              key={activeTab}
              className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3 sm:gap-4 my-2"
            >
              {activeTechs.map((item) => {
                const isSelected = selectedTech?.id === item.id;
                const isHovered = hoveredTech?.id === item.id;
                const IconComp = item.icon;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelectedTech(item);
                      setHoveredTech(null);
                    }}
                    onMouseEnter={() => setHoveredTech(item)}
                    onMouseLeave={() => setHoveredTech(null)}
                    aria-label={`Select ${item.name}`}
                    className={`stagger-cell group relative flex flex-col items-center justify-center p-3.5 sm:p-4 rounded-2xl transition-all duration-200 outline-none cursor-pointer overflow-hidden text-center aspect-square ${
                      isSelected
                        ? 'bg-[#00A7E1]/20 border-2 border-[#00A7E1] shadow-[0_0_25px_rgba(0,167,225,0.4)] scale-105 z-10'
                        : isHovered
                        ? 'bg-slate-900 border border-[#00A7E1]/70 shadow-[0_0_18px_rgba(0,167,225,0.25)] scale-105 z-10'
                        : 'bg-slate-900/50 border border-slate-800/70 hover:border-slate-700 hover:bg-slate-800/60'
                    }`}
                  >
                    {/* Node Active Radial Highlight */}
                    {isSelected && (
                      <div 
                        className="absolute inset-0 rounded-2xl pointer-events-none opacity-20"
                        style={{ backgroundColor: item.color }}
                      />
                    )}

                    {/* Node Icon */}
                    <IconComp
                      className="w-6 h-6 sm:w-7 sm:h-7 mb-1.5 transition-transform group-hover:scale-110"
                      style={{
                        color: isSelected || isHovered ? item.color : '#94a3b8',
                        filter: isSelected || isHovered ? `drop-shadow(0 0 10px ${item.color}80)` : 'none'
                      }}
                    />

                    {/* Node Short Label */}
                    <span 
                      className="text-[10px] sm:text-[11px] font-medium tracking-tight line-clamp-1 transition-colors"
                      style={{ color: isSelected || isHovered ? '#ffffff' : '#94a3b8' }}
                    >
                      {item.name}
                    </span>

                    {/* Ambient Glow Glass Lens */}
                    {(isSelected || isHovered) && (
                      <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent pointer-events-none rounded-2xl" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Helper Micro-copy */}
          <div className="mt-6 pt-4 border-t border-slate-800/70 flex items-center justify-between text-xs font-mono text-slate-500">
            <span>&bull; Click or hover any icon to preview details</span>
            <span className="text-[#00A7E1] font-medium hidden sm:inline">LIVE INSPECTOR</span>
          </div>
        </div>

        {/* RIGHT COLUMN: Real-Time Dedicated Technology Details Inspector Card */}
        <div className="lg:col-span-6 p-6 sm:p-8 rounded-[32px] glassy-card border border-slate-800/80 backdrop-blur-2xl shadow-2xl flex flex-col justify-between relative overflow-hidden">
          
          {/* Ambient Corner Glow matched to active technology color */}
          <div 
            className="absolute top-0 right-0 w-64 h-64 rounded-full blur-[100px] pointer-events-none opacity-20 transition-all duration-500"
            style={{ backgroundColor: displayTech.color }}
          />

          <AnimatePresence mode="wait">
            <motion.div
              key={displayTech.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="relative z-10 flex flex-col"
            >
              {/* Header: Brand Icon, Name, Category Pill */}
              <div className="flex items-center gap-4 mb-6">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center p-3.5 border transition-all duration-300 shadow-xl shrink-0"
                  style={{
                    backgroundColor: `${displayTech.color}15`,
                    borderColor: `${displayTech.color}50`,
                    boxShadow: `0 0 25px ${displayTech.color}25`
                  }}
                >
                  <DisplayIcon 
                    className="w-full h-full"
                    style={{ color: displayTech.color }}
                  />
                </div>

                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-1">
                    <span 
                      className="text-[10px] sm:text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: displayTech.color,
                        borderColor: `${displayTech.color}40`,
                        backgroundColor: `${displayTech.color}10`
                      }}
                    >
                      {displayTech.catLabel}
                    </span>
                    <span className="text-slate-500 text-[11px] font-mono hidden sm:inline">&bull; Enterprise Grade</span>
                  </div>

                  <h3 className="font-varino text-xl sm:text-2xl text-white tracking-wide">
                    {displayTech.name}
                  </h3>
                </div>
              </div>

              {/* Tagline / Architectural Role */}
              <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800/80 mb-6">
                <span className="text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00A7E1]" />
                  {displayTech.tagline}
                </span>
              </div>

              {/* Main Technical Overview Description */}
              <p className="text-sm sm:text-[15px] text-slate-300 font-light leading-relaxed mb-6">
                {displayTech.description}
              </p>

              {/* Core Use Cases / Production Applications */}
              <div className="mb-6">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
                  <Layers className="w-3.5 h-3.5 text-[#00A7E1]" />
                  KEY PRODUCTION APPLICATIONS
                </h4>
                <div className="flex flex-col gap-2.5">
                  {displayTech.useCases.map((useCase, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-3 text-xs sm:text-sm text-slate-300 font-light"
                    >
                      <CheckCircle2 
                        className="w-4 h-4 shrink-0" 
                        style={{ color: displayTech.color }}
                      />
                      <span>{useCase}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Card Footer with Ready Indicator */}
          <div className="relative z-10 pt-4 border-t border-slate-800/70 flex items-center justify-between text-xs font-mono">
            <span className="text-slate-500 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              STATUS: PRODUCTION DEPLOYED
            </span>
            <span 
              className="font-bold tracking-wider"
              style={{ color: displayTech.color }}
            >
              {displayTech.name} READY
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}
