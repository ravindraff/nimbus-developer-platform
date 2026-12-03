# Nimbus Developer Platform

Enterprise Developer Platform — Capstone Project

A monorepo containing the frontend portals, backend microservices, infrastructure, contracts, and monitoring configuration for the Nimbus internal developer platform.

---

## Project Structure

```
nimbus-developer-platform/
├── apps/
│   ├── developer-portal/     # React + TypeScript developer-facing portal
│   └── admin-portal/         # Admin portal
├── services/
│   ├── application-registry/ # Node.js + Koa — application registry service
│   ├── service-catalog/      # Java + Spring Boot — service catalog
│   ├── deployment-service/   # Go + gRPC — deployment orchestration
│   ├── monitoring-service/   # Python — platform monitoring
│   ├── incident-service/     # Incident management service
│   └── legacy-integration/   # Legacy system integration layer
├── contracts/
│   ├── api-v3/               # REST API contracts (OpenAPI v3)
│   ├── grpc/                 # Protobuf definitions
│   └── thrift/               # Thrift IDL definitions
├── infrastructure/
│   ├── docker/               # Dockerfiles and compose configs
│   ├── kubernetes/           # K8s manifests
│   ├── terraform/            # Infrastructure as Code
│   └── haproxy/              # Load balancer configuration
├── monitoring/
│   ├── datadog/              # Datadog dashboards and monitors
│   ├── chronosphere/         # Chronosphere metrics config
│   └── opsgenie/             # OpsGenie alert routing
├── packages/
│   └── shared/               # Shared packages across apps/services
└── tests/
    ├── e2e/                  # End-to-end tests
    └── integration/          # Integration tests
```

---

## Phase 1 — Environment Setup

### Step 1: Install Visual Studio Code

Our primary development environment.

1. Download [VS Code](https://code.visualstudio.com/)
2. Select **Windows User Installer** and run it
3. During installation, enable:
   - Add to PATH
   - Add "Open with Code" action
   - Register Code as an editor
4. Open VS Code and verify it launches

### Step 2: Install Node.js

Node.js 24 LTS is recommended — stable LTS line with broad ecosystem compatibility, supported by Vite.

**Option A — Using nvm-windows (recommended for version management):**

1. Download and run `nvm-setup.exe` from [nvm-windows releases](https://github.com/coreybutler/nvm-windows/releases)
2. Close and reopen PowerShell, then run:

```powershell
nvm version
nvm install 24.22.3
nvm use 24.22.3
```

3. Verify:

```powershell
node -v   # Expected: v24.22.3
npm -v
```

**Option B — Official installer:** Download from [nodejs.org](https://nodejs.org/)

### Step 3: Install Git

**Option A — winget:**

```powershell
winget install --id Git.Git -e --source winget
```

**Option B:** Download from [git-scm.com](https://git-scm.com/download/win)

Close and reopen your terminal, then verify and configure:

```bash
git --version

git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
git config --global core.autocrlf true
```

> Use the same email associated with your GitHub account to link commits.

### Step 4: Configure VS Code Extensions

Open VS Code and press `Ctrl + Shift + X` to install:

| Extension | Purpose | Required |
|---|---|---|
| ESLint | Identifies JS/TS code issues | Yes |
| Prettier | Automatic code formatting | Yes |
| GitLens | Git history and code changes | Recommended |
| GitHub Copilot | AI coding assistance | Optional |
| Thunder Client | API testing inside VS Code | Optional |

---

## Phase 2 — Create the Monorepo

### Why a Monorepo?

A monorepo keeps multiple applications and services in one Git repository instead of separate repos:

- React frontend
- Node.js, Python, Java, Go backends
- Shared packages and API contracts
- Infrastructure configurations

### Step 5: Create Project Directory

```powershell
cd $HOME\Documents
mkdir nimbus-developer-platform
cd nimbus-developer-platform
code .
```

### Step 6: Initialize Git

```bash
git init
git branch -M main
```

### Step 7: Create Monorepo Folders

```powershell
$folders = @(
    "apps", "apps/developer-portal", "apps/admin-portal",
    "services", "services/application-registry", "services/service-catalog",
    "services/deployment-service", "services/monitoring-service",
    "services/incident-service", "services/legacy-integration",
    "packages", "packages/shared",
    "contracts", "contracts/grpc", "contracts/thrift", "contracts/api-v3",
    "infrastructure", "infrastructure/docker", "infrastructure/kubernetes",
    "infrastructure/terraform", "infrastructure/haproxy",
    "tests", "tests/e2e", "tests/integration",
    "monitoring", "monitoring/datadog", "monitoring/chronosphere", "monitoring/opsgenie",
    ".circleci", "docs"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Force -Path $folder
}
```

| Folder | Responsibility |
|---|---|
| `apps` | Frontend applications |
| `services` | Backend microservices |
| `packages` | Shared code |
| `contracts` | API and service definitions |
| `infrastructure` | Deployment configurations |
| `tests` | Automated testing |
| `monitoring` | Observability configuration |
| `docs` | Technical documentation |

### Step 8: Initialize Root package.json

```bash
npm init -y
```

Replace the generated `package.json` with:

```json
{
  "name": "nimbus-developer-platform",
  "version": "1.0.0",
  "private": true,
  "description": "Enterprise Developer Platform - Capstone Project",
  "workspaces": [
    "apps/*",
    "services/*",
    "packages/*"
  ],
  "scripts": {
    "dev:web": "npm run dev --workspace @nimbus/developer-portal",
    "build:web": "npm run build --workspace @nimbus/developer-portal",
    "test:web": "npm run test --workspace @nimbus/developer-portal"
  }
}
```

> `private: true` prevents accidental publishing to npm. `workspaces` links packages across the monorepo.

---

## Phase 3 — Create React Application

### Step 9: Scaffold with Vite

From the repository root:

```bash
npm create vite@latest apps/developer-portal -- --template react-ts
```

Open `apps/developer-portal/package.json` and set the package name:

```json
"name": "@nimbus/developer-portal"
```

Then install all dependencies from the root:

```bash
npm install
```

### Step 10: Project File Overview

```
apps/developer-portal/
├── public/
├── src/
│   ├── assets/
│   ├── App.tsx        # Main React component
│   ├── App.css        # Component styling
│   ├── index.css      # Global styling
│   └── main.tsx       # Application entry point
├── index.html
├── package.json
├── vite.config.ts
└── tsconfig.json
```

Render flow:

```
index.html → main.tsx → App.tsx → Developer Portal UI
```

---

## Getting Started

Install all dependencies from the root:

```bash
npm install
```

### Developer Portal

```bash
# Start dev server
npm run dev:web

# Build for production
npm run build:web

# Run tests
npm run test:web
```

Open [http://localhost:5173](http://localhost:5173) after starting the dev server.

Expected dashboard:
- Nimbus Developer Platform header
- Applications: 0 | Microservices: 4 | Deployments: 0 | Active Incidents: 0
- Four platform services with technology and status

---

## Apps

### Developer Portal (`apps/developer-portal`)

React 19 + TypeScript + Vite application. Provides a unified dashboard to manage applications, microservices, deployments, and platform health.

**Stack:** React, TypeScript, Vite, ESLint

---

## Services

| Service | Technology | Status |
|---|---|---|
| Application Registry | Node.js + Koa | In Progress |
| Service Catalog | Java + Spring Boot | Planned |
| Deployment Service | Go + gRPC | Planned |
| Monitoring Service | Python | Planned |
| Incident Service | — | Planned |
| Legacy Integration | — | Planned |

---

## Contracts

- `api-v3/` — OpenAPI v3 REST specifications
- `grpc/` — Protobuf definitions for gRPC services
- `thrift/` — Apache Thrift IDL definitions

---

## Infrastructure

- Docker — container images and local compose setup
- Kubernetes — deployment manifests and Helm charts
- Terraform — cloud infrastructure provisioning
- HAProxy — load balancer and routing rules

---

## Monitoring

- Datadog — APM, dashboards, and alerting
- Chronosphere — metrics and observability
- OpsGenie — on-call and incident routing

---

## CI/CD

CI pipeline configuration is located in `.circleci/`.

---

## Git Workflow

```bash
# Check status
git status

# Stage all changes
git add .

# Commit
git commit -m "Day 1: Initialize Nimbus monorepo and React portal"

# View history
git log --oneline
```

### Push to GitHub (Optional)

1. Create a new repository at [github.com/new](https://github.com/new) named `nimbus-developer-platform`
2. Do not initialize with a README (you already have one)
3. Run:

```bash
git remote add origin https://github.com/YOUR_USERNAME/nimbus-developer-platform.git
git push -u origin main
```

---

## License

Private — All rights reserved.
