# SplatReady API - Developer Easy Installation Guide
> **"Video-to-3D Edge Gaussian Splatting Engine for AI Creators"**

Welcome to the **SplatReady API** setup manual. This document guides you through setting up a local development sandbox and deploying your own serverless Edge API on Cloudflare Workers in less than 5 minutes.

---

## 📋 1. Prerequisites (사전 준비물)

Ensure you have the following installed on your machine:
*   **Node.js**: Version 18.0.0 or higher.
*   **Cloudflare Account**: A free Cloudflare account is completely sufficient for edge orchestration.

---

## 💻 2. Local Installation & Launch (로컬 설치 및 구동)

Follow these simple commands to boot up the interactive sandbox and 3D Splatting viewer locally:

### Step 1: Install Dependencies
Navigate into your project folder and install the necessary dependencies:
```bash
npm install
```

### Step 2: Launch the Development Server
Start the local Wrangler edge server:
```bash
npm run dev
```
*   Your local edge gateway is now active at: **`http://localhost:8787`**
*   Open your browser and explore the stunning glassmorphic dashboard!

### Step 3: Seed Completed 3D Demo Models (Highly Recommended)
While your local server is running, open a new terminal window and trigger the administrative seed to pre-populate finished 3D meshes and spatial coordinate metadata:

*   **For Windows PowerShell / Command Prompt:**
    ```powershell
    curl.exe -X POST http://127.0.0.1:8787/api/admin/seed -H "Authorization: Bearer splatready_admin_super_secret"
    ```
*   **For Mac / Linux Terminal:**
    ```bash
    curl -X POST http://127.0.0.1:8787/api/admin/seed \
      -H "Authorization: Bearer splatready_admin_super_secret"
    ```
*Refresh your browser to view the rotating 3D Gaussian Splat particle clouds!*

---

## ⛅️ 3. Production Deployment (실서버 5분 배포 가이드)

To host your own public instance of the SplatReady API on Cloudflare's global edge network, execute the following commands:

### Step 1: Authenticate with Cloudflare
Log in to your Cloudflare account via your command line:
```bash
npx wrangler login
```

### Step 2: Create a Cloudflare KV Storage Namespace
Create the production database state namespace for your edge task tracking:
```bash
npx wrangler kv:namespace create SPLAT_SESSIONS
```
Copy the generated `id` from your terminal output and update your **[`wrangler.toml`](file:///c:/Users/wpbb1/AndroidStudioProjects/SplatReady%20API/wrangler.toml)** file under:
```toml
[[kv_namespaces]]
binding = "SPLAT_SESSIONS"
id = "YOUR_GENERATED_PRODUCTION_ID"
```

### Step 3: Inject Secure Variables
Upload your private marketplace authentication keys to Cloudflare's encrypted vaults:
```bash
# 1. Upload RapidAPI Proxy Secret
npx wrangler secret put RAPIDAPI_PROXY_SECRET

# 2. Upload Admin Seeding Key
npx wrangler secret put ADMIN_SECRET
```

### Step 4: Live Deploy
Build the typescript assets and deploy to Cloudflare:
```bash
npm run deploy
```
*Your live API domain URL will be printed in your terminal (e.g. `https://splatready-api.yourname.workers.dev`).*

---

## 🛰 4. Immediate Test Verification (API 구동 상태 확인)

Verify your live server's health status with these test requests:

### 📊 Check Telemetry Stats
```bash
curl -s https://your-worker-subdomain.workers.dev/api/stats
```
*Expected JSON Output:*
```json
{
  "success": true,
  "telemetry": {
    "total_sessions": 2,
    "active_completed_splats": 2,
    "bandwidth_saved_gb": 0.65,
    "server_storage_bytes": 0,
    "gpu_cluster_nodes": "active_ready"
  }
}
```
*(Notice that edge storage stays at `0 Bytes` representing our zero-cost stateless architecture!)*
