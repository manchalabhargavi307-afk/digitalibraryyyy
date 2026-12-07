// Complete structured data for Cloud Computing Subject (22CS102014)
// 5 Full Syllabus Modules, 6 Hands-On Lab Guides, and YAML/Architecture Sandbox Presets

export const cloudModulesData = [
  {
    id: 1,
    title: 'Module 1: Cloud Fundamentals & Virtualization',
    courseCode: '22CS102014',
    subject: 'Cloud Computing',
    html: `<h3>CLOUD COMPUTING (22CS102014)</h3>
<h3>Module 1: Cloud Fundamentals &amp; Virtualization</h3>
<h3>1. NIST Definition &amp; 5 Essential Characteristics</h3>
<p>Cloud computing is a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources (networks, servers, storage, applications, and services) that can be rapidly provisioned and released with minimal management effort.</p>
<ul>
  <li><strong>On-Demand Self-Service:</strong> Provision compute and storage automatically without human interaction with the provider.</li>
  <li><strong>Broad Network Access:</strong> Capabilities are available over the network via standard mechanisms (browsers, APIs, CLIs).</li>
  <li><strong>Resource Pooling:</strong> Multi-tenant physical and virtual resources are dynamically assigned according to consumer demand.</li>
  <li><strong>Rapid Elasticity:</strong> Capabilities can scale outward and inward rapidly—often automatically—commensurate with load.</li>
  <li><strong>Measured Service:</strong> Resource usage is metered (pay-per-use) for transparency to both provider and consumer.</li>
</ul>

<h3>2. Service Models: IaaS, PaaS, SaaS</h3>
<table>
  <thead>
    <tr><th>Model</th><th>Provider Manages</th><th>Customer Manages</th><th>Examples</th></tr>
  </thead>
  <tbody>
    <tr><td><strong>IaaS</strong></td><td>Physical servers, networking, virtualization</td><td>OS, runtime, middleware, apps, data</td><td>AWS EC2, Azure VMs, GCE</td></tr>
    <tr><td><strong>PaaS</strong></td><td>Infrastructure + OS + runtime + scaling</td><td>Application code &amp; data configuration</td><td>Azure App Service, AWS Elastic Beanstalk, Cloud Run</td></tr>
    <tr><td><strong>SaaS</strong></td><td>Entire application stack end-to-end</td><td>User access, settings, and business data</td><td>Google Workspace, Microsoft 365, Salesforce</td></tr>
  </tbody>
</table>

<h3>3. Deployment Topologies</h3>
<ul>
  <li><strong>Public Cloud:</strong> Shared multi-tenant infrastructure owned by a cloud provider (AWS, Azure, GCP).</li>
  <li><strong>Private Cloud:</strong> Dedicated infrastructure for a single organization (on-premises OpenStack/VMware or hosted VPC).</li>
  <li><strong>Hybrid Cloud:</strong> Interconnected private and public clouds enabling workload portability and cloud bursting.</li>
  <li><strong>Multi-Cloud:</strong> Strategically distributing workloads across two or more public cloud providers to avoid lock-in and increase resilience.</li>
</ul>

<h3>4. Virtualization &amp; Hypervisors</h3>
<p>Virtualization decouples operating systems from physical hardware using a Virtual Machine Monitor (Hypervisor).</p>
<ul>
  <li><strong>Type-1 (Bare-Metal) Hypervisors:</strong> Run directly on host hardware for near-native performance (KVM, VMware ESXi, Microsoft Hyper-V, AWS Nitro).</li>
  <li><strong>Type-2 (Hosted) Hypervisors:</strong> Run on top of a host operating system, ideal for local development (VirtualBox, VMware Workstation).</li>
  <li><strong>Hardware-Assisted Virtualization:</strong> Intel VT-x and AMD-V CPU extensions eliminate binary translation overhead.</li>
  <li><strong>VMs vs. Containers:</strong> VMs virtualize full hardware and run a separate guest OS kernel per instance; containers share the host Linux kernel using <code>namespaces</code> (isolation) and <code>cgroups</code> (resource limits).</li>
</ul>`
  },
  {
    id: 2,
    title: 'Module 2: AWS & Azure Core Services',
    courseCode: '22CS102014',
    subject: 'Cloud Computing',
    html: `<h3>CLOUD COMPUTING (22CS102014)</h3>
<h3>Module 2: AWS &amp; Azure Core Services</h3>
<h3>1. Global Infrastructure</h3>
<p>Major clouds organize infrastructure into <strong>Regions</strong> (geographically isolated areas) containing multiple <strong>Availability Zones (AZs)</strong>—independent data centers with redundant power, cooling, and low-latency fiber interconnects—plus <strong>Edge Locations</strong> for CDN caching.</p>

<h3>2. Core Service Mapping (AWS vs. Azure)</h3>
<table>
  <thead>
    <tr><th>Category</th><th>Amazon Web Services (AWS)</th><th>Microsoft Azure</th><th>Primary Use Case</th></tr>
  </thead>
  <tbody>
    <tr><td>Compute (VMs)</td><td>Amazon EC2</td><td>Azure Virtual Machines</td><td>Custom OS &amp; persistent workloads</td></tr>
    <tr><td>Object Storage</td><td>Amazon S3</td><td>Azure Blob Storage</td><td>Datasets, backups, static web assets</td></tr>
    <tr><td>Block Storage</td><td>Amazon EBS</td><td>Azure Managed Disks</td><td>Low-latency volumes attached to VMs</td></tr>
    <tr><td>Virtual Network</td><td>Amazon VPC</td><td>Azure Virtual Network (VNet)</td><td>Isolated CIDR subnets &amp; routing</td></tr>
    <tr><td>Relational DB</td><td>Amazon RDS / Aurora</td><td>Azure SQL / PostgreSQL Flexible</td><td>Managed ACID databases with backups</td></tr>
    <tr><td>NoSQL DB</td><td>Amazon DynamoDB</td><td>Azure Cosmos DB</td><td>Single-digit ms key-value &amp; document scale</td></tr>
  </tbody>
</table>

<h3>3. Virtual Private Cloud (VPC) Networking</h3>
<ul>
  <li><strong>CIDR Blocks:</strong> Define private IPv4 ranges (e.g., <code>10.0.0.0/16</code> yielding 65,536 IPs) partitioned into public and private subnets across AZs.</li>
  <li><strong>Internet Gateway (IGW) &amp; NAT Gateway:</strong> Public subnets route <code>0.0.0.0/0</code> to an IGW; private subnets use a NAT Gateway for outbound updates without exposing inbound public IPs.</li>
  <li><strong>Security Groups vs. NACLs:</strong> Security Groups are stateful instance-level firewalls (allow rules only); Network ACLs are stateless subnet-level filters supporting both allow and deny rules.</li>
</ul>

<h3>4. Load Balancing &amp; Auto Scaling</h3>
<p><strong>Application Load Balancers (Layer 7)</strong> route HTTP/HTTPS traffic by host or path across healthy targets in multiple AZs. <strong>Auto Scaling Groups (AWS)</strong> and <strong>VM Scale Sets (Azure)</strong> automatically launch or terminate instances based on CPU utilization, request count, or queue depth.</p>`
  },
  {
    id: 3,
    title: 'Module 3: Containerization with Docker',
    courseCode: '22CS102014',
    subject: 'Cloud Computing',
    html: `<h3>CLOUD COMPUTING (22CS102014)</h3>
<h3>Module 3: Containerization with Docker</h3>
<h3>1. Why Containers?</h3>
<p>Containers package application code, runtime, system libraries, and configuration into an immutable, portable OCI image—eliminating "works on my machine" drift between development, staging, and production.</p>

<h3>2. Docker Architecture</h3>
<ul>
  <li><strong>Docker Engine (dockerd):</strong> Background daemon managing images, containers, networks, and volumes via a REST API.</li>
  <li><strong>Images &amp; Union Filesystem (OverlayFS):</strong> Images consist of read-only cached layers created by Dockerfile instructions. Running a container adds a thin writable layer on top.</li>
  <li><strong>Registries:</strong> Central artifact stores such as Docker Hub, Amazon ECR, Azure ACR, and GitHub Container Registry (GHCR).</li>
</ul>

<h3>3. Writing Production Dockerfiles</h3>
<ul>
  <li><strong>Multi-Stage Builds:</strong> Compile assets or install build dependencies in a builder stage, then copy only runtime artifacts into a minimal <code>slim</code>, <code>alpine</code>, or <code>distroless</code> final image.</li>
  <li><strong>Layer Caching:</strong> Copy dependency manifests (<code>requirements.txt</code> / <code>package.json</code>) and install packages before copying application source code.</li>
  <li><strong>Non-Root Execution:</strong> Create and switch to a dedicated <code>USER</code> to reduce container breakout impact.</li>
  <li><strong>Healthchecks:</strong> Define <code>HEALTHCHECK</code> probes so orchestrators can detect hung processes.</li>
</ul>

<h3>4. Docker Compose &amp; Persistence</h3>
<p><strong>Docker Compose</strong> defines multi-container local stacks (e.g., frontend, API, PostgreSQL, Redis) in a single declarative <code>compose.yaml</code> file with isolated bridge networks and named persistent volumes so database state survives container restarts.</p>`
  },
  {
    id: 4,
    title: 'Module 4: Kubernetes Orchestration',
    courseCode: '22CS102014',
    subject: 'Cloud Computing',
    html: `<h3>CLOUD COMPUTING (22CS102014)</h3>
<h3>Module 4: Kubernetes Orchestration</h3>
<h3>1. Control Plane vs. Worker Nodes</h3>
<p>Kubernetes (K8s) is a declarative container orchestrator that continuously reconciles actual cluster state against desired state defined in YAML manifests.</p>
<ul>
  <li><strong>Control Plane:</strong> <code>kube-apiserver</code> (REST front-end), <code>etcd</code> (distributed key-value cluster store), <code>kube-scheduler</code> (places pods on nodes), and <code>kube-controller-manager</code> (reconciliation loops).</li>
  <li><strong>Worker Nodes:</strong> <code>kubelet</code> (node agent), <code>kube-proxy</code> (network routing/iptables), and a CRI container runtime (<code>containerd</code> or <code>CRI-O</code>).</li>
</ul>

<h3>2. Core Kubernetes Objects</h3>
<ul>
  <li><strong>Pod:</strong> Smallest deployable unit; one or more tightly coupled containers sharing a network IP and storage volumes.</li>
  <li><strong>Deployment:</strong> Manages ReplicaSets for stateless apps, supporting zero-downtime rolling updates and instant rollbacks.</li>
  <li><strong>Service:</strong> Stable virtual IP and DNS name (<code>ClusterIP</code>, <code>NodePort</code>, <code>LoadBalancer</code>) fronting ephemeral pod IPs via label selectors.</li>
  <li><strong>Ingress:</strong> Layer-7 HTTP/HTTPS router handling TLS termination, virtual hosts, and path-based routing.</li>
  <li><strong>ConfigMap &amp; Secret:</strong> Decouple non-sensitive configuration and base64/KMS-encrypted credentials from container images.</li>
</ul>

<h3>3. Self-Healing &amp; Autoscaling</h3>
<p>Liveness probes restart deadlocked containers, readiness probes prevent traffic from hitting unready pods, and <strong>HorizontalPodAutoscaler (HPA)</strong> scales pod replica counts dynamically based on CPU/memory or custom Prometheus metrics.</p>`
  },
  {
    id: 5,
    title: 'Module 5: Serverless & Cloud Security',
    courseCode: '22CS102014',
    subject: 'Cloud Computing',
    html: `<h3>CLOUD COMPUTING (22CS102014)</h3>
<h3>Module 5: Serverless &amp; Cloud Security</h3>
<h3>1. Serverless &amp; Event-Driven Architectures</h3>
<p>Serverless platforms (AWS Lambda, Azure Functions, Google Cloud Functions) abstract away server provisioning, OS patching, and idle capacity—billing strictly by invocation count and execution duration (GB-seconds).</p>
<ul>
  <li><strong>Event Triggers:</strong> HTTP requests (API Gateway), object uploads (S3/Blob), queue messages (SQS/Service Bus), and scheduled crons (EventBridge).</li>
  <li><strong>Cold Starts vs. Warm Containers:</strong> Mitigate cold-start latency using lean runtimes, small deployment bundles, or provisioned concurrency for latency-critical APIs.</li>
  <li><strong>Infrastructure as Code (IaC):</strong> Terraform, AWS SAM, and CloudFormation version-control cloud resources for repeatable, auditable deployments.</li>
</ul>

<h3>2. Cloud Security &amp; Shared Responsibility</h3>
<p>Cloud providers secure the <em>security of the cloud</em> (physical data centers, hardware, hypervisors), while customers secure <em>security in the cloud</em> (IAM policies, network firewalls, encryption, application code).</p>
<ul>
  <li><strong>Principle of Least Privilege (IAM):</strong> Grant narrow action and resource scopes; prefer short-lived OIDC/STS tokens over static long-lived access keys.</li>
  <li><strong>Encryption Everywhere:</strong> TLS 1.3 in transit and AES-256 KMS-managed encryption at rest for object stores, volumes, and databases.</li>
  <li><strong>Zero-Trust Networking:</strong> Default-deny Kubernetes <code>NetworkPolicy</code> and VPC Security Groups restricting east-west lateral movement.</li>
  <li><strong>Observability &amp; FinOps:</strong> Centralize logs, metrics, and distributed traces (OpenTelemetry/CloudWatch) alongside budget alerts and right-sizing policies.</li>
</ul>`
  }
];

export const cloudLabsData = [
  {
    id: 'cc1',
    moduleId: 2,
    expNumber: 1,
    partIndex: 0,
    partLetter: 'a',
    language: 'shell',
    fileName: 'lab1_cloud_cli.sh',
    title: 'AWS & Azure CLI VPC, Storage & Resource Provisioning',
    aim: 'To provision an isolated cloud virtual network, object storage bucket with encryption, and verify resource state using AWS CLI and Azure CLI commands.',
    coreConcepts: [
      'Declarative vs imperative cloud CLI provisioning',
      'VPC CIDR allocation (10.0.0.0/16) and public/private subnetting',
      'Server-side encryption (SSE-S3 / AES-256) and public-access blocking',
      'Tagging strategies for FinOps cost allocation'
    ],
    syntax: 'aws ec2 create-vpc --cidr-block 10.0.0.0/16\naws s3api create-bucket --bucket <name> --region ap-south-1\naz group create --name <rg> --location centralindia',
    html: '<h3>Aim</h3><p>Provision a cloud VPC, subnet, and encrypted object storage bucket using standard AWS CLI and Azure CLI workflows.</p><h3>Procedure</h3><ol><li>Define region and naming environment variables.</li><li>Create a VPC with CIDR <code>10.0.0.0/16</code> and attach a public subnet <code>10.0.1.0/24</code>.</li><li>Create an encrypted S3 bucket with public access blocked.</li><li>Create an equivalent Azure Resource Group and Storage Account.</li></ol>',
    initialCode: `#!/usr/bin/env bash
# Lab 1: AWS & Azure Core Resource Provisioning
set -euo pipefail

REGION="ap-south-1"
BUCKET_NAME="mbu-ds-cloud-lab-2026"

# 1. AWS: Create VPC and Public Subnet
VPC_ID=$(aws ec2 create-vpc \\
  --cidr-block 10.0.0.0/16 \\
  --tag-specifications 'ResourceType=vpc,Tags=[{Key=Name,Value=mbu-lab-vpc},{Key=Env,Value=dev}]' \\
  --query 'Vpc.VpcId' --output text)

SUBNET_ID=$(aws ec2 create-subnet \\
  --vpc-id "$VPC_ID" \\
  --cidr-block 10.0.1.0/24 \\
  --availability-zone "\${REGION}a" \\
  --query 'Subnet.SubnetId' --output text)

# 2. AWS: Create Encrypted S3 Bucket & Block Public Access
aws s3api create-bucket \\
  --bucket "$BUCKET_NAME" \\
  --region "$REGION" \\
  --create-bucket-configuration LocationConstraint="$REGION"

aws s3api put-public-access-block \\
  --bucket "$BUCKET_NAME" \\
  --public-access-block-configuration BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true

# 3. Azure Equivalent: Resource Group + Storage Account
az group create --name mbu-cloud-rg --location centralindia
az storage account create \\
  --name mbucloudlab2026 \\
  --resource-group mbu-cloud-rg \\
  --sku Standard_LRS \\
  --min-tls-version TLS1_2

echo "Provisioned VPC=$VPC_ID Subnet=$SUBNET_ID Bucket=$BUCKET_NAME"
`,
    expectedOutput: `VPC created: vpc-0a91f4c82b1e3d709 (10.0.0.0/16) [Env=dev]
Subnet created: subnet-04f8c19e2d7b3a112 (10.0.1.0/24 in ap-south-1a)
S3 Bucket created: s3://mbu-ds-cloud-lab-2026 (Public Access: BLOCKED, SSE: AES256)
Azure Resource Group: mbu-cloud-rg [provisioningState: Succeeded]
Azure Storage Account: mbucloudlab2026 (Standard_LRS, TLS1_2)
Provisioned VPC=vpc-0a91f4c82b1e3d709 Subnet=subnet-04f8c19e2d7b3a112 Bucket=mbu-ds-cloud-lab-2026`,
    tags: ['AWS CLI', 'Azure CLI', 'VPC', 'S3', 'Networking']
  },
  {
    id: 'cc2',
    moduleId: 3,
    expNumber: 2,
    partIndex: 0,
    partLetter: 'a',
    language: 'dockerfile',
    fileName: 'Dockerfile',
    title: 'Multi-Stage Production Dockerfile for Python API',
    aim: 'To author a secure, slim, multi-stage Dockerfile for a FastAPI microservice with layer caching, non-root user execution, and a container healthcheck.',
    coreConcepts: [
      'Multi-stage builds (AS builder) to strip compilers from final image',
      'Dependency caching by copying requirements.txt before source code',
      'Least-privilege non-root USER inside container runtime',
      'Container HEALTHCHECK instruction for orchestrator probes'
    ],
    syntax: 'FROM python:3.12-slim AS builder\nCOPY --from=builder /wheels /wheels\nUSER appuser\nHEALTHCHECK CMD curl -f http://localhost:8000/health',
    html: '<h3>Aim</h3><p>Build a hardened, minimal multi-stage Docker image for a Python FastAPI service.</p><h3>Procedure</h3><ol><li>Define a <code>builder</code> stage to compile Python wheels.</li><li>Create a clean <code>python:3.12-slim</code> runtime stage.</li><li>Install wheels without cache and drop root privileges via <code>USER appuser</code>.</li><li>Expose port 8000 and add a <code>HEALTHCHECK</code> and <code>CMD</code>.</li></ol>',
    initialCode: `# Lab 2: Multi-Stage Production Dockerfile
# Stage 1: Build dependencies into wheels
FROM python:3.12-slim AS builder

WORKDIR /build
COPY requirements.txt .
RUN pip wheel --no-cache-dir --wheel-dir /wheels -r requirements.txt

# Stage 2: Minimal hardened runtime image
FROM python:3.12-slim AS runtime

ENV PYTHONDONTWRITEBYTECODE=1 \\
    PYTHONUNBUFFERED=1

RUN groupadd -r appgroup && useradd -r -g appgroup appuser
WORKDIR /app

COPY --from=builder /wheels /wheels
RUN pip install --no-cache-dir /wheels/* && rm -rf /wheels

COPY --chown=appuser:appgroup ./app ./app

USER appuser
EXPOSE 8000

HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \\
  CMD python -c "import urllib.request; urllib.request.urlopen('http://127.0.0.1:8000/health')" || exit 1

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
`,
    expectedOutput: `[+] Building 18.4s (14/14) FINISHED
 => [builder 1/3] FROM docker.io/library/python:3.12-slim
 => [builder 3/3] RUN pip wheel --no-cache-dir --wheel-dir /wheels -r requirements.txt
 => [runtime 4/6] COPY --from=builder /wheels /wheels
 => [runtime 6/6] USER appuser
 => exporting to image: mbu-ml-api:v1.0 (Size: 142MB — 68% smaller than single-stage)
STATUS: Up 12 seconds (healthy) | Running as UID 999 (appuser)`,
    tags: ['Docker', 'Multi-Stage', 'Security', 'FastAPI', 'Containers']
  },
  {
    id: 'cc3',
    moduleId: 3,
    expNumber: 3,
    partIndex: 0,
    partLetter: 'a',
    language: 'yaml',
    fileName: 'compose.yaml',
    title: 'Docker Compose Multi-Container Stack (API + Postgres + Redis)',
    aim: 'To orchestrate a multi-tier local cloud stack using Docker Compose with isolated bridge networks, health-gated startup ordering, and persistent named volumes.',
    coreConcepts: [
      'Service-to-service DNS resolution over user-defined bridge networks',
      'depends_on with condition: service_healthy for reliable startup',
      'Named volumes for stateful database durability',
      'Resource limits and environment variable injection'
    ],
    syntax: 'services:\n  api:\n    depends_on:\n      db:\n        condition: service_healthy\nvolumes:\n  pgdata:',
    html: '<h3>Aim</h3><p>Define a 3-service Docker Compose stack linking an API backend, PostgreSQL database, and Redis cache.</p><h3>Procedure</h3><ol><li>Configure <code>api</code>, <code>db</code>, and <code>cache</code> services under a shared <code>app-net</code> bridge network.</li><li>Attach a named <code>pgdata</code> volume to PostgreSQL.</li><li>Add a <code>pg_isready</code> healthcheck and gate API startup on DB readiness.</li></ol>',
    initialCode: `# Lab 3: Docker Compose Multi-Tier Cloud Stack
services:
  api:
    image: mbu-ml-api:v1.0
    container_name: ds-api
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: postgresql://postgres:secret@db:5432/analytics
      REDIS_URL: redis://cache:6379/0
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_started
    networks:
      - app-net
    restart: unless-stopped

  db:
    image: postgres:16-alpine
    container_name: ds-postgres
    environment:
      POSTGRES_DB: analytics
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: secret
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d analytics"]
      interval: 10s
      timeout: 5s
      retries: 5
    networks:
      - app-net

  cache:
    image: redis:7-alpine
    container_name: ds-redis
    command: ["redis-server", "--appendonly", "yes"]
    volumes:
      - redisdata:/data
    networks:
      - app-net

networks:
  app-net:
    driver: bridge

volumes:
  pgdata:
  redisdata:
`,
    expectedOutput: `[+] Running 4/4
 ✔ Network cloud_app-net   Created  0.1s
 ✔ Container ds-postgres   Healthy  4.2s
 ✔ Container ds-redis      Started  0.6s
 ✔ Container ds-api        Started  4.8s
API listening on http://localhost:8000 (DB: connected, Redis: connected)`,
    tags: ['Docker Compose', 'YAML', 'PostgreSQL', 'Redis', 'Microservices']
  },
  {
    id: 'cc4',
    moduleId: 4,
    expNumber: 4,
    partIndex: 0,
    partLetter: 'a',
    language: 'yaml',
    fileName: 'k8s-deployment-hpa.yaml',
    title: 'Kubernetes Deployment, Service & Horizontal Pod Autoscaler',
    aim: 'To deploy a resilient multi-replica application on Kubernetes with resource requests/limits, readiness/liveness probes, a ClusterIP Service, and CPU-driven HorizontalPodAutoscaler.',
    coreConcepts: [
      'Declarative Kubernetes Deployment & RollingUpdate strategy',
      'Container CPU/memory requests & limits for scheduler bin-packing',
      'Readiness & Liveness HTTP probes for zero-downtime self-healing',
      'HorizontalPodAutoscaler (autoscaling/v2) scaling between min/max replicas'
    ],
    syntax: 'apiVersion: apps/v1\nkind: Deployment\n---\napiVersion: v1\nkind: Service\n---\napiVersion: autoscaling/v2\nkind: HorizontalPodAutoscaler',
    html: '<h3>Aim</h3><p>Write a complete Kubernetes manifest bundle containing a Deployment, Service, and HorizontalPodAutoscaler (HPA).</p><h3>Procedure</h3><ol><li>Configure a 3-replica Deployment with <code>RollingUpdate</code> and resource requests/limits.</li><li>Add HTTP readiness and liveness probes on <code>/health</code>.</li><li>Expose pods internally via a <code>ClusterIP</code> Service on port 80.</li><li>Attach an HPA targeting 70% CPU utilization (min 3, max 10 pods).</li></ol>',
    initialCode: `# Lab 4: Kubernetes Deployment + Service + HPA
apiVersion: apps/v1
kind: Deployment
metadata:
  name: analytics-api
  namespace: production
  labels:
    app: analytics-api
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxUnavailable: 0
      maxSurge: 1
  selector:
    matchLabels:
      app: analytics-api
  template:
    metadata:
      labels:
        app: analytics-api
    spec:
      containers:
        - name: api
          image: ghcr.io/mbu/analytics-api:2.1.0
          ports:
            - containerPort: 8000
          resources:
            requests:
              cpu: "250m"
              memory: "256Mi"
            limits:
              cpu: "500m"
              memory: "512Mi"
          readinessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 5
            periodSeconds: 10
          livenessProbe:
            httpGet:
              path: /health
              port: 8000
            initialDelaySeconds: 15
            periodSeconds: 20
---
apiVersion: v1
kind: Service
metadata:
  name: analytics-api-svc
  namespace: production
spec:
  type: ClusterIP
  selector:
    app: analytics-api
  ports:
    - protocol: TCP
      port: 80
      targetPort: 8000
---
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: analytics-api-hpa
  namespace: production
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: analytics-api
  minReplicas: 3
  maxReplicas: 10
  metrics:
    - type: Resource
      resource:
        name: cpu
        target:
          type: Utilization
          averageUtilization: 70
`,
    expectedOutput: `deployment.apps/analytics-api created
service/analytics-api-svc created
horizontalpodautoscaler.autoscaling/analytics-api-hpa created

NAME                READY   UP-TO-DATE   AVAILABLE   AGE
analytics-api       3/3     3            3           18s

NAME                REFERENCE                  TARGETS   MINPODS   MAXPODS   REPLICAS
analytics-api-hpa   Deployment/analytics-api   24%/70%   3         10        3`,
    tags: ['Kubernetes', 'YAML', 'Deployment', 'HPA', 'Autoscaling']
  },
  {
    id: 'cc5',
    moduleId: 5,
    expNumber: 5,
    partIndex: 0,
    partLetter: 'a',
    language: 'yaml',
    fileName: 'serverless-sam.yaml',
    title: 'Serverless AWS SAM Template (Lambda + API Gateway + S3 Trigger)',
    aim: 'To define an event-driven serverless data ingestion pipeline using AWS SAM YAML with a Python Lambda function, HTTP API trigger, S3 upload event, and scoped IAM policy.',
    coreConcepts: [
      'Infrastructure as Code (IaC) with AWS SAM / CloudFormation',
      'Event-driven FaaS execution (API Gateway + S3 ObjectCreated)',
      'Memory, timeout, and ARM64 (Graviton) cost optimization',
      'Scoped serverless IAM policy templates (S3ReadPolicy)'
    ],
    syntax: 'AWSTemplateFormatVersion: "2010-09-09"\nTransform: AWS::Serverless-2016-10-31\nResources:\n  IngestFunction:\n    Type: AWS::Serverless::Function',
    html: '<h3>Aim</h3><p>Create an AWS SAM Infrastructure-as-Code template that triggers a Python 3.12 Lambda function from both an HTTP endpoint and S3 CSV uploads.</p><h3>Procedure</h3><ol><li>Declare the <code>AWS::Serverless-2016-10-31</code> transform.</li><li>Define an encrypted <code>DataDropBucket</code> S3 resource.</li><li>Configure <code>DataIngestFunction</code> on ARM64 with API Gateway and S3 triggers.</li><li>Attach a least-privilege <code>S3ReadPolicy</code> for the bucket.</li></ol>',
    initialCode: `# Lab 5: AWS SAM Serverless Event Pipeline
AWSTemplateFormatVersion: '2010-09-09'
Transform: AWS::Serverless-2016-10-31
Description: Serverless CSV Data Validation & Ingestion Pipeline

Globals:
  Function:
    Runtime: python3.12
    Architectures:
      - arm64
    Timeout: 30
    MemorySize: 256

Resources:
  DataDropBucket:
    Type: AWS::S3::Bucket
    Properties:
      BucketEncryption:
        ServerSideEncryptionConfiguration:
          - ServerSideEncryptionByDefault:
              SSEAlgorithm: AES256
      PublicAccessBlockConfiguration:
        BlockPublicAcls: true
        BlockPublicPolicy: true
        IgnorePublicAcls: true
        RestrictPublicBuckets: true

  DataIngestFunction:
    Type: AWS::Serverless::Function
    Properties:
      Handler: handler.process_dataset
      CodeUri: src/ingest/
      Policies:
        - S3ReadPolicy:
            BucketName: !Ref DataDropBucket
      Environment:
        Variables:
          LOG_LEVEL: INFO
          STAGE: prod
      Events:
        CsvUpload:
          Type: S3
          Properties:
            Bucket: !Ref DataDropBucket
            Events: s3:ObjectCreated:*
            Filter:
              S3Key:
                Rules:
                  - Name: suffix
                    Value: .csv
        HealthEndpoint:
          Type: HttpApi
          Properties:
            Path: /ingest/status
            Method: GET

Outputs:
  ApiEndpoint:
    Description: HTTP API endpoint URL
    Value: !Sub "https://\${ServerlessHttpApi}.execute-api.\${AWS::Region}.amazonaws.com/ingest/status"
`,
    expectedOutput: `sam validate --lint
template.yaml is a valid SAM Template

CloudFormation outputs from deployed stack:
------------------------------------------------------------------
Key           ApiEndpoint
Value         https://a1b2c3d4e5.execute-api.ap-south-1.amazonaws.com/ingest/status
------------------------------------------------------------------
Successfully created/updated stack - mbu-serverless-ingest`,
    tags: ['Serverless', 'AWS SAM', 'Lambda', 'IaC', 'YAML']
  },
  {
    id: 'cc6',
    moduleId: 5,
    expNumber: 6,
    partIndex: 0,
    partLetter: 'a',
    language: 'yaml',
    fileName: 'zero-trust-security.yaml',
    title: 'Zero-Trust Kubernetes NetworkPolicy & Scoped IAM Guardrails',
    aim: 'To enforce zero-trust east-west traffic isolation inside a Kubernetes namespace using default-deny and explicit allow NetworkPolicies.',
    coreConcepts: [
      'Zero-Trust micro-segmentation (default deny all ingress/egress)',
      'PodSelector & NamespaceSelector label-based firewall rules',
      'Restricting database port 5432 strictly to API backend pods',
      'Preventing lateral movement after a pod compromise'
    ],
    syntax: 'apiVersion: networking.k8s.io/v1\nkind: NetworkPolicy\nspec:\n  podSelector: {}\n  policyTypes: [Ingress, Egress]',
    html: '<h3>Aim</h3><p>Implement Zero-Trust micro-segmentation in Kubernetes so only authorized <code>analytics-api</code> pods can reach the PostgreSQL database on TCP port 5432.</p><h3>Procedure</h3><ol><li>Apply a namespace-wide <code>default-deny-all</code> NetworkPolicy.</li><li>Create an <code>allow-api-to-postgres</code> policy targeting pods with label <code>role: database</code>.</li><li>Permit TCP port 5432 ingress exclusively from pods labeled <code>app: analytics-api</code>.</li></ol>',
    initialCode: `# Lab 6: Zero-Trust Kubernetes NetworkPolicy
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: default-deny-all
  namespace: production
spec:
  podSelector: {}
  policyTypes:
    - Ingress
    - Egress
---
apiVersion: networking.k8s.io/v1
kind: NetworkPolicy
metadata:
  name: allow-api-to-postgres
  namespace: production
spec:
  podSelector:
    matchLabels:
      role: database
  policyTypes:
    - Ingress
  ingress:
    - from:
        - podSelector:
            matchLabels:
              app: analytics-api
      ports:
        - protocol: TCP
          port: 5432
`,
    expectedOutput: `networkpolicy.networking.k8s.io/default-deny-all created
networkpolicy.networking.k8s.io/allow-api-to-postgres created

Connectivity verification:
✔ analytics-api -> postgres:5432   ALLOWED (matched allow-api-to-postgres)
✖ public-web    -> postgres:5432   DENIED  (blocked by default-deny-all)
✖ debug-pod     -> postgres:5432   DENIED  (blocked by default-deny-all)`,
    tags: ['Cloud Security', 'Zero-Trust', 'NetworkPolicy', 'Kubernetes', 'YAML']
  }
];

export const cloudSandboxPresets = [
  {
    id: 'preset-k8s',
    label: 'Kubernetes Microservice + HPA',
    language: 'yaml',
    fileName: 'architecture-k8s.yaml',
    code: cloudLabsData[3].initialCode
  },
  {
    id: 'preset-compose',
    label: 'Docker Compose 3-Tier Stack',
    language: 'yaml',
    fileName: 'compose.yaml',
    code: cloudLabsData[2].initialCode
  },
  {
    id: 'preset-dockerfile',
    label: 'Hardened Multi-Stage Dockerfile',
    language: 'dockerfile',
    fileName: 'Dockerfile',
    code: cloudLabsData[1].initialCode
  },
  {
    id: 'preset-serverless',
    label: 'AWS SAM Serverless Pipeline',
    language: 'yaml',
    fileName: 'serverless-sam.yaml',
    code: cloudLabsData[4].initialCode
  },
  {
    id: 'preset-zerotrust',
    label: 'Zero-Trust NetworkPolicy',
    language: 'yaml',
    fileName: 'zero-trust-security.yaml',
    code: cloudLabsData[5].initialCode
  }
];

export const getCloudLabById = (labId) => {
  if (!labId) return cloudLabsData[0];
  const found = cloudLabsData.find(
    (l) => l.id.toLowerCase() === String(labId).toLowerCase()
  );
  return found || cloudLabsData[0];
};
