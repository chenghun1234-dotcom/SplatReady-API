# Implementation Plan - SplatReady API Development

SplatReady API is a cutting-edge **"Video-to-3D Gaussian Splatting Engine for AI Creators"** engineered for maximum operating-cost efficiency (targeting $0/mo infrastructure footprint). By utilizing edge-based coordination, client-side pre-processing (Wasm), decentralized WebRTC streaming, and Telegram Bot storage bridging, SplatReady avoids heavy Cloudflare R2 bandwidth and storage charges.

This plan details the technical architecture, RapidAPI integration strategies, API endpoints, and a stunning premium Sandbox Dashboard to showcase the entire ecosystem.

---

## 1. Technical Architecture & Data Flow

```mermaid
graph TD
    Client[Client-Side WASM & WebRTC] -- 1. Frame Extraction & Feature Selection --> Client
    Client -- 2. WebRTC Peer Connection (Data Broker) --> Worker[CF Worker / Hono API]
    Client -- 3. Direct Binary Video Stream --> GPU[GPU Node / RunPod Simulator]
    GPU -- 4. Extract Camera & Train GS --> GPU
    GPU -- 5. Push Result (.ply, Depth, HDRI) --> TG[Telegram Bot API / Backup Storage]
    Worker -- 6. Coordinate Session State (KV Mock) --> TG
    Client -- 7. Call /export-model / Get Viewer / Extract Meta --> Worker
```

### Architecture Highlights
1. **Stateless API & P2P Stream Coordination**: Eliminates the server's storage footprint. Raw videos are brokered via WebRTC directly to GPU training instances or handled purely in RAM, bypassing R2 storage where possible.
2. **Local-First Wasm Pre-processing**: In the client-side sandbox dashboard, a WebAssembly/WebCodecs simulation will show frame rate decimation (removing redundant/redundant blurred frames) and keypoint feature estimation, reducing payload sizes by up to 85%.
3. **Telegram Bot API Storage Bridge**: For archiving processed `.ply` models without hosting costs, the API can proxy files to Telegram's cloud storage via `sendDocument` and retrieve them using `file_id` redirects.
4. **RapidAPI Monetization Compliance**: Built-in authorization middleware validating the `X-RapidAPI-Proxy-Secret` header, standardizing rate limits, and dynamically responding based on membership tier (`Free`, `Pro`, `Ultra`).

---

## 2. API Endpoint Specification

All endpoints are built using **Hono** running on **Cloudflare Workers**.

| Endpoint | Method | Description |
| :--- | :--- | :--- |
| `GET /` | `GET` | Serves the premium, interactive glassmorphic Developer Sandbox & 3D Splat Viewer. |
| `POST /api/upload-video` | `POST` | Receives raw video or WebRTC peer connection offers, starting a stateless processing context. |
| `POST /api/process-splat` | `POST` | Triggers COLMAP pose calculations and Gaussian Splatting training. Returns training task IDs and initiates real-time SSE stream / polling. |
| `GET /api/export-model` | `GET` | Exports the trained `.ply` model, Depth Map, and environmental HDRI background packages. |
| `POST /api/metadata-extract` | `POST` | Parses the spatial layout, returning objects' 3D bounding boxes and coordinates in JSON format. |
| `GET /api/stats` | `GET` | Returns real-time edge telemetry (CPU, memory, storage saved via Telegram/P2P, active splats). |

---

## 3. High-Fidelity Glassmorphic Developer Sandbox

A premium, interactive UI served directly from the root endpoint, styled in **Vanilla CSS** with a modern space-dark palette, neon HSL glows, and high-performance animations:

*   **P2P WebRTC & WASM Simulator Panel**: Visualizes client-side optimization with a live animation of a video breaking into frame grids, analyzing features (green dots), and establishing a WebRTC channel.
*   **Real-time Gaussian Splatting Console**: A high-fidelity console window with command logs mimicking COLMAP bundle adjustments and Gaussian iteration details (PSNR increase, loss curve chart).
*   **Interactive 3D Splatting/Model Viewer**: A custom WebGL or HTML5 Canvas 3D particle renderer displaying a beautiful rotating spatial scene representing the reconstructed 3D Gaussian Splatting cloud.
*   **RapidAPI Sandbox Tester**: An API testing block where users can toggle subscription tiers (`Free`, `Pro`, `Ultra`), mock the RapidAPI Gateway secret, and see live rate limit HTTP header reactions.
*   **AI Creator Package Downloader**: Allows downloading a bundle of generated files including the `.ply` point cloud, raw Depth Map, and HDRI sphere.

---

## 4. Development Roadmap

1.  **Project Foundation**: Initialize `package.json`, `tsconfig.json`, `wrangler.toml` inside the empty workspace.
2.  **API Handler Core (`src/index.ts`)**: Implement the core Hono application, Hono CORS middleware, and RapidAPI proxy secret checks.
3.  **Endpoint Operations (`src/splatEngine.ts`)**: Design the business logic for simulated Gaussian training, Wasm pre-processing coordinate logs, Telegram storage mapping, and metadata object sizing calculations.
4.  **Stunning Dashboard UI (`src/dashboard.ts`)**: Write the premium frontend layout, featuring the 3D particle rendering viewer, WebRTC simulation canvas, and real-time logs.
5.  **OpenAPI Spec (`openapi.yaml`)**: Document all endpoints, parameter definitions, headers, and schemas ready for immediate RapidAPI marketplace registration.
6.  **Verification & Compile**: Build the code with `tsc`, verify errors, and confirm server setup.
