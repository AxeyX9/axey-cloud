// Mock data for Axey - ngrok-style clone

export const navLinks = [
  {
    label: "Product",
    hasDropdown: true,
    items: [
      { label: "Universal Gateway", href: "#" },
      { label: "AI Gateway", href: "#" },
      { label: "Secure Tunnels", href: "#" },
      { label: "Traffic Policy", href: "#" },
    ],
  },
  {
    label: "Solutions",
    hasDropdown: true,
    items: [
      { label: "API Gateway", href: "#" },
      { label: "Device Gateway", href: "#" },
      { label: "Site-to-Site", href: "#" },
      { label: "Webhook Testing", href: "#" },
    ],
  },
  {
    label: "Resources",
    hasDropdown: true,
    items: [
      { label: "Community", href: "#" },
      { label: "Guides", href: "#" },
      { label: "Changelog", href: "#" },
      { label: "Status", href: "#" },
    ],
  },
  { label: "Docs", href: "#" },
  { label: "Blog", href: "#" },
  { label: "Pricing", href: "#" },
  { label: "Download", href: "#" },
];

export const trustedLogos = [
  "Calendly",
  "Databricks",
  "GitHub",
  "Grafana",
  "Hugging Face",
  "Microsoft",
  "Okta",
  "OpenAI",
  "Perplexity",
  "Ramp",
  "Twilio",
  "Vercel",
  "Zoom",
  "Stripe",
  "Slack",
  "Notion",
];

export const featureCards = [
  {
    title: "Share localhost",
    description: "Put your local app on a public URL",
    color: "#4ade80",
  },
  {
    title: "API Gateway",
    description: "Deliver and secure APIs",
    color: "#60a5fa",
  },
  {
    title: "AI Gateway",
    description: "Route, secure, and transform traffic to any AI model",
    color: "#c084fc",
    isNew: true,
  },
  {
    title: "Device Gateway",
    description: "Control devices in the field",
    color: "#fb923c",
  },
  {
    title: "Site-to-Site Connectivity",
    description: "Connect to APIs and DBs in customer networks",
    color: "#f472b6",
  },
];

export const additionalLinks = [
  "Handle webhooks for production services",
  "Assign secure URLs to previews and CI tests",
  "SSH and RDP into devices in the field",
  "Access remote K8s clusters from dev",
  "Connect your local MCP server to ChatGPT and Claude",
  "Replay HTTP requests to debug webhooks faster",
];

export const trafficPolicyTabs = [
  {
    label: "Route by any request property",
    code: `on_http_request:
  # send requests with the /api path prefix to the api service
  - expressions:
      - req.url.path.startsWith('/api')
    actions:
      - type: forward-internal
        config:
          url: https://api.internal

  # route dynamically based on a header
  - actions:
      - type: forward-internal
        config:
          url: https://\${req.headers('X-Service')}.internal`,
  },
  {
    label: "Enforce OAuth in front of your apps",
    code: `on_http_request:
  - actions:
      - type: oauth
        config:
          provider: google
          scopes:
            - openid
            - email
          allowed_domains:
            - yourcompany.com`,
  },
  {
    label: "Block by IP reputation and geo",
    code: `on_http_request:
  - expressions:
      - "'proxy.anonymous' in conn.client_ip.categories"
    actions:
      - type: deny
  - expressions:
      - conn.geo.country_code in ['XX', 'YY']
    actions:
      - type: deny`,
  },
  {
    label: "Rate limit bad actors",
    code: `on_http_request:
  - actions:
      - type: rate-limit
        config:
          algorithm: sliding_window
          capacity: 100
          rate: 60s
          bucket_key:
            - conn.client_ip`,
  },
];

export const infraFeatures = [
  {
    title: "Load Balancing",
    subtitle: "Turn one URL into a smart pool of replicas",
    description:
      "Scale automatically by starting endpoints with the same URL. They self-register for load balancing. Stop them and they're out.",
  },
  {
    title: "Global Network",
    subtitle: "Accelerate traffic with smart global routing",
    description:
      "We reduce latency for your end users by routing every request across our global network to the nearest healthy replica.",
  },
  {
    title: "DDoS Protection",
    subtitle: "Protect origins from DDoS with no extra work",
    description:
      "Axey automatically blocks volumetric attacks from malicious actors before any traffic reaches your network.",
  },
  {
    title: "Any Protocol",
    subtitle: "Serve HTTP, TLS, and TCP with native support",
    description:
      "If it runs over TCP, it works on Axey. Websockets, gRPC, SSH, Postgres, MQTT, even Minecraft.",
  },
];

export const tunnelFeatures = [
  {
    title: "Environment Agnostic",
    subtitle: "Run your services in any environment",
    description:
      "Because your services are connected to Axey with secure tunnels, they can be deployed anywhere. If it listens on a port and is connected to the internet, Axey can deliver traffic to it.",
  },
  {
    title: "Zero Open Ports",
    subtitle: "Close every single inbound port",
    description:
      "Attackers can't skirt a secure tunnel to scan or attack your origin servers, which means you whittle down your surface area and remove an entire class of attack vectors.",
  },
  {
    title: "Least Privileged Access",
    subtitle: "Precise network access, not risky customer VPNs",
    description:
      "Drop the Axey agent into your customers' networks and tightly scope your access to just the APIs and databases you need. Not their whole subnet.",
  },
];

export const devExperienceCards = [
  {
    title: "Traffic Inspector",
    subtitle: "Inspect every detail of your traffic",
    description:
      "Watch the flow in real time, then dig into the headers, body, latency, response, and more for every request.",
  },
  {
    title: "Log Export",
    subtitle: "Send traffic logs to your favorite obs platform",
    description:
      "Export structured logs to Datadog, Cloudwatch, and Azure Monitor to combine with your existing telemetry.",
  },
  {
    title: "Kubernetes Operator",
    subtitle: "Use your existing Kubernetes manifests",
    description:
      "The Axey Operator uses standardized Ingress and Gateway API resources, then transforms them into endpoints and policies.",
  },
  {
    title: "APIs & Integrations",
    subtitle: "Fully programmable",
    tags: [
      "Docker Desktop app",
      "Agent SDKs",
      "Multi-platform CLI",
      "API client libraries",
      "Docker images",
      "API-first design",
      "Declarative configs",
      "Terraform provider",
    ],
  },
  {
    title: "Compliance & Security",
    subtitle: "All the boxes you need to check",
    tags: [
      "Trust Center",
      "SOC2 Type II",
      "HIPAA",
      "GDPR",
      "CCPA",
      "EU-US DPF",
      "RBAC",
      "SSO & SCIM",
      "Audit logs",
      "Data residency",
    ],
  },
];

export const testimonials = [
  {
    name: "Scott M.",
    handle: "@scottm",
    text: "Axey is so effing amazing",
    isTwitter: true,
  },
  {
    name: "Brian C.",
    handle: "@brianc",
    text: "Axey is making my life so much better.",
    isTwitter: true,
  },
  {
    name: "Ihor L.",
    title: "Director of Engineering",
    company: "Databricks",
    text: "Axey opened the door for us to rapidly onboard big enterprise customers with comprehensive security and much less operational complexity.",
    isTwitter: false,
  },
  {
    name: "Lyzi D.",
    handle: "@lyzid",
    text: "OMG life changer. I can't imagine how I lived without Axey.",
    isTwitter: true,
  },
  {
    name: "Kent C.",
    handle: "@kentcd",
    text: "Just got introduced to Axey. This thing's amazing.",
    isTwitter: true,
  },
  {
    name: "Wesley G.",
    title: "Senior Director, Engineering",
    company: "Zendesk",
    text: "Axey has been super user friendly, works seamlessly, and never gets in our way. Today, our engineers spend less time troubleshooting and more time building.",
    isTwitter: false,
  },
  {
    name: "Lorna M.",
    handle: "@lornam",
    text: "I have literally no idea how I solved many of these problems before I used Axey",
    isTwitter: true,
  },
  {
    name: "Brian K.",
    handle: "@briank",
    text: "Just used Axey for the first time. Wow, that's awesome.",
    isTwitter: true,
  },
  {
    name: "Kevin S.",
    handle: "@kevins",
    text: "I wouldn't know how to work without Axey.",
    isTwitter: true,
  },
  {
    name: "Austin C.",
    title: "Cloud Infrastructure Engineer",
    company: "Copado",
    text: "Axey continues to wow us with great APIs and automation. Establishing secure remote connectivity is fast and safe... and amazing!",
    isTwitter: false,
  },
  {
    name: "Georges",
    handle: "@georges",
    text: "Axey is so useful that I actually enjoy paying for it.",
    isTwitter: true,
  },
  {
    name: "Gajus",
    handle: "@gajus",
    text: "Holy smokes, Axey is incredible. This is going to change my workflow forever.",
    isTwitter: true,
  },
];

export const selfDogfoodCode = `on_http_request:
  # block anonymous proxies
  - expressions:
      - "'proxy.anonymous' in conn.client_ip.categories"
    actions:
      - type: deny

  # rate limit requests by IP
  - expressions:
      - "!req.url.path.startsWith('/docs')"
    actions:
      - type: rate-limit
        config:
          algorithm: sliding_window
          capacity: 12345
          rate: 60s
          bucket_key:
            - conn.client_ip

  # WAF protection
  - actions:
      - type: owasp-crs-request
        config:
          process_body: true
          on_error: continue

  # block countries for compliance
  - expressions:
      - conn.geo.country_code in ['XX', 'YY', 'ZZ']
    actions:
      - type: deny

  # hiring easter egg
  - actions:
      - type: add-headers
        config:
          headers:
            x-axey-hiring: https://axey.com/careers`;

export const footerLinks = {
  Product: [
    "Universal Gateway",
    "AI Gateway",
    "Secure Tunnels",
    "Traffic Policy",
    "Traffic Inspector",
    "Kubernetes Operator",
  ],
  Solutions: [
    "API Gateway",
    "Device Gateway",
    "Site-to-Site",
    "Webhook Testing",
    "MCP Server Hosting",
  ],
  Resources: [
    "Documentation",
    "Blog",
    "Community",
    "Guides",
    "Changelog",
    "Status",
  ],
  Company: ["About", "Careers", "Press", "Contact", "Trust Center", "Legal"],
};
