<?php
declare(strict_types=1);

/**
 * Zavyora Tech — Streamable HTTP MCP (Model Context Protocol) JSON-RPC 2.0 Server
 * Advertised via https://zavyoratech.com/.well-known/mcp/server-card.json
 *
 * Supports: initialize, notifications/initialized, ping, tools/list, tools/call,
 * resources/list, resources/read.
 */

header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        'name' => 'zavyoratech-mcp',
        'version' => '1.0.0',
        'protocolVersion' => '2025-06-18',
        'status' => 'ok',
        'serverCard' => 'https://zavyoratech.com/.well-known/mcp/server-card.json',
        'documentation' => 'https://zavyoratech.com/llms.txt',
    ], JSON_PRETTY_PRINT);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['jsonrpc' => '2.0', 'id' => null, 'error' => ['code' => -32600, 'message' => 'Method not allowed']]);
    exit;
}

$raw = file_get_contents('php://input');
$req = json_decode($raw ?: '', true);

if (!is_array($req) || !isset($req['method'])) {
    http_response_code(400);
    echo json_encode(['jsonrpc' => '2.0', 'id' => null, 'error' => ['code' => -32700, 'message' => 'Invalid JSON-RPC request']]);
    exit;
}

$id = $req['id'] ?? null;
$method = (string) $req['method'];
$params = is_array($req['params'] ?? null) ? $req['params'] : [];

$reply = static function ($result) use ($id): void {
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'result' => $result], JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
};

$fail = static function (int $code, string $message) use ($id): void {
    echo json_encode(['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]], JSON_UNESCAPED_SLASHES);
    exit;
};

$toolsList = [
    [
        'name' => 'get_company_info',
        'description' => 'Get verified Zavyora Tech company overview, Sargodha HQ address, email, phone, track record, and key website URLs.',
        'inputSchema' => ['type' => 'object', 'properties' => (object) []],
    ],
    [
        'name' => 'list_services',
        'description' => 'List all 6 Zavyora Tech engineering services (Web Development, App Development, Artificial Intelligence, UI/UX Design, Digital Marketing & SEO, SaaS Design & Labs).',
        'inputSchema' => [
            'type' => 'object',
            'properties' => [
                'query' => ['type' => 'string', 'description' => 'Optional keyword to filter services (e.g. ai, web, mobile, saas, seo).'],
            ],
        ],
    ],
    [
        'name' => 'list_products_and_projects',
        'description' => 'List Zavyora Tech proprietary SaaS products and featured client case studies with URLs and tech stacks.',
        'inputSchema' => ['type' => 'object', 'properties' => (object) []],
    ],
    [
        'name' => 'submit_project_inquiry',
        'description' => 'Submit a real software development project inquiry to Zavyora Tech and receive an architectural review within 24 hours.',
        'inputSchema' => [
            'type' => 'object',
            'required' => ['name', 'email', 'message'],
            'properties' => [
                'name' => ['type' => 'string', 'description' => 'Client full name'],
                'email' => ['type' => 'string', 'format' => 'email', 'description' => 'Client work email'],
                'message' => ['type' => 'string', 'description' => 'Project brief and goals'],
                'company' => ['type' => 'string', 'description' => 'Optional company name'],
                'phone' => ['type' => 'string', 'description' => 'Optional phone number'],
                'service' => ['type' => 'string', 'description' => 'Requested service category'],
                'budget' => ['type' => 'string', 'description' => 'Estimated budget range'],
            ],
        ],
    ],
    [
        'name' => 'subscribe_newsletter',
        'description' => 'Subscribe an email address to the Zavyora Tech engineering and AI newsletter.',
        'inputSchema' => [
            'type' => 'object',
            'required' => ['email'],
            'properties' => [
                'email' => ['type' => 'string', 'format' => 'email', 'description' => 'Email address to subscribe'],
            ],
        ],
    ],
];

if ($method === 'initialize') {
    $reply([
        'protocolVersion' => '2025-06-18',
        'capabilities' => [
            'tools' => ['listChanged' => false],
            'resources' => ['subscribe' => false, 'listChanged' => false],
        ],
        'serverInfo' => [
            'name' => 'zavyoratech-mcp',
            'version' => '1.0.0',
            'title' => 'Zavyora Tech MCP Server',
        ],
    ]);
}

if ($method === 'notifications/initialized') {
    http_response_code(202);
    exit;
}

if ($method === 'ping') {
    $reply((object) []);
}

if ($method === 'tools/list') {
    $reply(['tools' => $toolsList]);
}

if ($method === 'resources/list') {
    $reply([
        'resources' => [
            ['uri' => 'https://zavyoratech.com/llms.txt', 'name' => 'Zavyora Tech LLM Summary', 'mimeType' => 'text/plain'],
            ['uri' => 'https://zavyoratech.com/llms-full.txt', 'name' => 'Zavyora Tech Full Documentation', 'mimeType' => 'text/plain'],
        ],
    ]);
}

if ($method === 'resources/read') {
    $uri = (string) ($params['uri'] ?? '');
    $docRoot = dirname(__DIR__, 2);
    if ($uri === 'https://zavyoratech.com/llms.txt' && file_exists($docRoot . '/llms.txt')) {
        $reply(['contents' => [['uri' => $uri, 'mimeType' => 'text/plain', 'text' => (string) file_get_contents($docRoot . '/llms.txt')]]]);
    }
    if ($uri === 'https://zavyoratech.com/llms-full.txt' && file_exists($docRoot . '/llms-full.txt')) {
        $reply(['contents' => [['uri' => $uri, 'mimeType' => 'text/plain', 'text' => (string) file_get_contents($docRoot . '/llms-full.txt')]]]);
    }
    $fail(-32602, 'Unknown resource URI');
}

if ($method === 'tools/call') {
    $toolName = (string) ($params['name'] ?? '');
    $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];

    if ($toolName === 'get_company_info') {
        $info = [
            'name' => 'Zavyora Tech',
            'website' => 'https://zavyoratech.com',
            'email' => 'info@zavyoratech.com',
            'phone' => '+92 329 1525284',
            'address' => 'Rehman Plaza, University Road, Sargodha, Punjab, Pakistan',
            'coordinates' => ['latitude' => 32.0836, 'longitude' => 72.6711],
            'stats' => ['projectsCompleted' => '150+', 'clientSatisfaction' => '98%', 'countriesServed' => '15+', 'retentionRate' => '99.8%'],
            'pages' => [
                'home' => 'https://zavyoratech.com/',
                'about' => 'https://zavyoratech.com/about',
                'services' => 'https://zavyoratech.com/services',
                'projects' => 'https://zavyoratech.com/projects',
                'blogs' => 'https://zavyoratech.com/blogs',
                'faqs' => 'https://zavyoratech.com/faqs',
                'contact' => 'https://zavyoratech.com/contact',
            ],
        ];
        $reply(['content' => [['type' => 'text', 'text' => json_encode($info, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)]]]);
    }

    if ($toolName === 'list_services') {
        $services = [
            ['id' => 'web-dev', 'name' => 'Web Development', 'stack' => ['Next.js', 'React', 'Node.js', 'Go', 'PostgreSQL', 'GraphQL'], 'summary' => 'Sub-second full-stack web platforms and scalable cloud APIs.'],
            ['id' => 'app-dev', 'name' => 'App Development', 'stack' => ['Flutter', 'React Native', 'iOS', 'Android'], 'summary' => 'Cross-platform mobile ecosystems with offline-first sync and biometrics.'],
            ['id' => 'ai', 'name' => 'Artificial Intelligence (AI)', 'stack' => ['Python', 'PyTorch', 'FastAPI', 'Pinecone', 'LangGraph'], 'summary' => 'Custom LLMs, RAG vector search, and multi-agent workflow orchestration.'],
            ['id' => 'uiux', 'name' => 'UI/UX Design', 'stack' => ['Figma', 'Design Systems', 'Prototyping'], 'summary' => 'Human-centric interfaces, wireframing, and scalable Figma design systems.'],
            ['id' => 'marketing', 'name' => 'Digital Marketing & SEO', 'stack' => ['Technical SEO', 'GEO', 'CRO', 'Analytics'], 'summary' => 'Technical/programmatic SEO, AI search visibility, and conversion sprints.'],
            ['id' => 'saas', 'name' => 'SaaS Design & Labs', 'stack' => ['Multi-Tenant Cloud', 'Stripe Billing', 'Kubernetes'], 'summary' => 'End-to-end B2B SaaS MVP prototyping to enterprise multi-tenant scale.'],
        ];
        $q = strtolower(trim((string) ($args['query'] ?? '')));
        if ($q !== '') {
            $services = array_values(array_filter($services, static fn($s) => str_contains(strtolower(json_encode($s)), $q)));
        }
        $reply(['content' => [['type' => 'text', 'text' => json_encode($services, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)]]]);
    }

    if ($toolName === 'list_products_and_projects') {
        $catalog = [
            'saasProducts' => [
                ['name' => 'AetherFlow OS', 'url' => 'https://zavyoratech.com/products/aetherflow', 'category' => 'Multi-Cloud Kubernetes Orchestrator', 'tech' => ['Go', 'Kubernetes', 'Next.js', 'gRPC', 'eBPF']],
                ['name' => 'NeuraCortex AI', 'url' => 'https://zavyoratech.com/products/neuracortex', 'category' => 'Multi-Agent AI & RAG Engine', 'tech' => ['Python', 'PyTorch', 'FastAPI', 'Pinecone', 'LangGraph']],
                ['name' => 'VaultPay Ledger', 'url' => 'https://zavyoratech.com/products/vaultpay', 'category' => 'Fintech Payment & Billing Ledger', 'tech' => ['Rust', 'Node.js', 'PostgreSQL', 'Redis', 'Stripe', 'Kafka']],
                ['name' => 'OmniSync Studio', 'url' => 'https://zavyoratech.com/products/omnisync', 'category' => '60 FPS WebAssembly Architecture Canvas', 'tech' => ['WebAssembly', 'WebGL', 'React', 'Rust', 'WebSockets']],
            ],
            'featuredProjects' => [
                ['id' => 1, 'title' => 'Aether Cloud Platform', 'url' => 'https://zavyoratech.com/projects/1'],
                ['id' => 2, 'title' => 'NeuraFlow Agentic AI', 'url' => 'https://zavyoratech.com/projects/2'],
                ['id' => 3, 'title' => 'PulsePay FinTech Suite', 'url' => 'https://zavyoratech.com/projects/3'],
            ],
        ];
        $reply(['content' => [['type' => 'text', 'text' => json_encode($catalog, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)]]]);
    }

    if ($toolName === 'submit_project_inquiry' || $toolName === 'subscribe_newsletter') {
        require_once __DIR__ . '/smtp_mailer.php';
        $dataDir = __DIR__ . '/data';
        if (!is_dir($dataDir)) {
            @mkdir($dataDir, 0750, true);
        }

        if ($toolName === 'subscribe_newsletter') {
            $email = strtolower(trim((string) ($args['email'] ?? '')));
            if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
                $fail(-32602, 'Valid email is required');
            }
            $file = $dataDir . '/subscribers.json';
            $subs = file_exists($file) ? (json_decode((string) file_get_contents($file), true) ?: []) : [];
            $subs[] = ['email' => $email, 'timestamp' => gmdate('Y-m-d\TH:i:s\Z'), 'source' => 'mcp'];
            @file_put_contents($file, json_encode($subs, JSON_PRETTY_PRINT), LOCK_EX);
            $reply(['content' => [['type' => 'text', 'text' => "Subscribed {$email} to Zavyora Tech newsletter."]]]);
        }

        $name = trim((string) ($args['name'] ?? ''));
        $email = trim((string) ($args['email'] ?? ''));
        $message = trim((string) ($args['message'] ?? ''));
        if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') {
            $fail(-32602, 'name, valid email, and message are required');
        }
        $file = $dataDir . '/contacts.json';
        $records = file_exists($file) ? (json_decode((string) file_get_contents($file), true) ?: []) : [];
        $records[] = [
            'id' => bin2hex(random_bytes(8)),
            'timestamp' => gmdate('Y-m-d\TH:i:s\Z'),
            'source' => 'mcp',
            'name' => $name,
            'email' => $email,
            'company' => trim((string) ($args['company'] ?? '')),
            'phone' => trim((string) ($args['phone'] ?? '')),
            'service' => trim((string) ($args['service'] ?? 'General Inquiry')),
            'budget' => trim((string) ($args['budget'] ?? 'Not specified')),
            'message' => $message,
        ];
        @file_put_contents($file, json_encode($records, JSON_PRETTY_PRINT), LOCK_EX);
        $reply(['content' => [['type' => 'text', 'text' => "Project inquiry received for {$name} ({$email}). Zavyora Tech will respond within 24 hours."]]]);
    }

    $fail(-32601, 'Unknown tool: ' . $toolName);
}

$fail(-32601, 'Method not found: ' . $method);
