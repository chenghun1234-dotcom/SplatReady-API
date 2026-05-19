// src/dashboard.ts
// Stunning, Glassmorphic Interactive Developer Sandbox & 3D Gaussian Splatting Viewer

export function renderDashboard(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SplatReady API | Video-to-3D Edge Gaussian Splatting Engine</title>
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet">
    
    <!-- Lucide Icons -->
    <script src="https://unpkg.com/lucide@latest"></script>

    <style>
        :root {
            --bg-color: #030712;
            --card-bg: rgba(17, 24, 39, 0.45);
            --card-border: rgba(255, 255, 255, 0.08);
            --primary: #3b82f6;
            --primary-glow: rgba(59, 130, 246, 0.35);
            --accent: #8b5cf6;
            --accent-glow: rgba(139, 92, 246, 0.35);
            --success: #10b981;
            --success-glow: rgba(16, 185, 129, 0.25);
            --danger: #ef4444;
            --danger-glow: rgba(239, 68, 68, 0.25);
            --warning: #f59e0b;
            --warning-glow: rgba(245, 158, 11, 0.25);
            --text-main: #f3f4f6;
            --text-muted: #9ca3af;
            --glass-blur: blur(20px);
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: 'Inter', sans-serif;
            background-color: var(--bg-color);
            color: var(--text-main);
            min-height: 100vh;
            overflow-x: hidden;
            background-image: 
                radial-gradient(circle at 5% 15%, rgba(59, 130, 246, 0.12) 0%, transparent 45%),
                radial-gradient(circle at 95% 85%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 50% 50%, rgba(17, 24, 39, 0.6) 0%, #030712 100%);
            background-attachment: fixed;
        }

        .container {
            max-width: 1440px;
            margin: 0 auto;
            padding: 2.5rem 1.5rem;
        }

        /* HEADER DESIGN */
        header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 2.5rem;
            padding-bottom: 1.5rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .logo-group {
            display: flex;
            align-items: center;
            gap: 0.85rem;
        }

        .logo-box {
            background: linear-gradient(135deg, var(--primary), var(--accent));
            width: 44px;
            height: 44px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 0 25px var(--primary-glow);
            border: 1px solid rgba(255, 255, 255, 0.2);
            animation: float 4s ease-in-out infinite;
        }

        @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(-5px); }
            100% { transform: translateY(0px); }
        }

        .logo-text h1 {
            font-family: 'Outfit', sans-serif;
            font-size: 1.7rem;
            font-weight: 800;
            letter-spacing: -0.5px;
            background: linear-gradient(to right, #ffffff, #93c5fd, #c084fc);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .logo-text p {
            font-size: 0.75rem;
            color: var(--text-muted);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1.8px;
        }

        .header-status {
            display: flex;
            align-items: center;
            gap: 0.75rem;
        }

        .edge-badge {
            background: rgba(16, 185, 129, 0.1);
            border: 1px solid rgba(16, 185, 129, 0.25);
            color: var(--success);
            padding: 0.45rem 1rem;
            border-radius: 9999px;
            font-size: 0.8rem;
            font-weight: 600;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            box-shadow: 0 0 15px rgba(16, 185, 129, 0.15);
        }

        .edge-dot {
            width: 8px;
            height: 8px;
            background-color: var(--success);
            border-radius: 50%;
            animation: pulse-dot 1.8s infinite;
        }

        @keyframes pulse-dot {
            0% { transform: scale(0.9); opacity: 0.6; }
            50% { transform: scale(1.3); opacity: 1; box-shadow: 0 0 10px var(--success); }
            100% { transform: scale(0.9); opacity: 0.6; }
        }

        /* GRID TELEMETRY CARDS */
        .telemetry-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 1.5rem;
            margin-bottom: 2.5rem;
        }

        .glass-card {
            background: var(--card-bg);
            backdrop-filter: var(--glass-blur);
            -webkit-backdrop-filter: var(--glass-blur);
            border: 1px solid var(--card-border);
            border-radius: 16px;
            padding: 1.5rem;
            box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.35);
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
        }

        .glass-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: -50%;
            width: 100%;
            height: 100%;
            background: linear-gradient(
                to right,
                transparent,
                rgba(255, 255, 255, 0.02),
                transparent
            );
            transform: skewX(-25deg);
            transition: 0.75s;
            pointer-events: none;
        }

        .glass-card:hover::before {
            left: 125%;
        }

        .glass-card:hover {
            border-color: rgba(255, 255, 255, 0.14);
            box-shadow: 0 12px 40px 0 rgba(59, 130, 246, 0.06);
            transform: translateY(-2px);
        }

        .tele-card {
            display: flex;
            align-items: center;
            gap: 1.2rem;
        }

        .tele-icon {
            width: 48px;
            height: 48px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.3rem;
            border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .tele-primary { background: rgba(59, 130, 246, 0.1); color: var(--primary); border-color: rgba(59, 130, 246, 0.2); }
        .tele-accent { background: rgba(139, 92, 246, 0.1); color: var(--accent); border-color: rgba(139, 92, 246, 0.2); }
        .tele-success { background: rgba(16, 185, 129, 0.1); color: var(--success); border-color: rgba(16, 185, 129, 0.2); }
        .tele-warning { background: rgba(245, 158, 11, 0.1); color: var(--warning); border-color: rgba(245, 158, 11, 0.2); }

        .tele-details h3 {
            font-size: 0.75rem;
            color: var(--text-muted);
            text-transform: uppercase;
            letter-spacing: 0.8px;
            margin-bottom: 0.2rem;
        }

        .tele-details p {
            font-family: 'Outfit', sans-serif;
            font-size: 1.6rem;
            font-weight: 700;
        }

        /* MAIN TWO-COLUMN SPLIT */
        .workspace-split {
            display: grid;
            grid-template-columns: 1.1fr 0.9fr;
            gap: 2rem;
            margin-bottom: 2.5rem;
            align-items: start;
        }

        @media (max-width: 1024px) {
            .workspace-split {
                grid-template-columns: 1fr;
            }
        }

        h2.panel-title {
            font-family: 'Outfit', sans-serif;
            font-size: 1.3rem;
            font-weight: 700;
            margin-bottom: 1.5rem;
            display: flex;
            align-items: center;
            gap: 0.6rem;
        }

        /* TABS */
        .tab-bar {
            display: flex;
            gap: 0.5rem;
            background: rgba(3, 7, 18, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 0.3rem;
            border-radius: 10px;
            margin-bottom: 1.5rem;
        }

        .tab-btn {
            flex: 1;
            padding: 0.6rem;
            background: transparent;
            border: none;
            border-radius: 8px;
            color: var(--text-muted);
            font-weight: 600;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.4rem;
        }

        .tab-btn.active {
            background: rgba(17, 24, 39, 0.9);
            color: white;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.08);
        }

        /* INTERACTIVE WASM VIDEO OPTIMIZATION PANEL */
        .wasm-stage {
            background: rgba(3, 7, 18, 0.6);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 12px;
            padding: 1rem;
            margin-bottom: 1.5rem;
            position: relative;
            overflow: hidden;
            min-height: 200px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }

        .wasm-canvas {
            width: 100%;
            height: 160px;
            background: #090d16;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.04);
            position: relative;
        }

        .wasm-grid-overlay {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            display: grid;
            grid-template-columns: repeat(6, 1fr);
            grid-template-rows: repeat(3, 1fr);
            gap: 1px;
            pointer-events: none;
        }

        .wasm-grid-cell {
            border: 1px dashed rgba(59, 130, 246, 0.08);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 0.6rem;
            color: rgba(59, 130, 246, 0.3);
            font-family: 'Fira Code', monospace;
        }

        /* FORM CONTROLS */
        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 1rem;
            margin-bottom: 1rem;
        }

        .input-group {
            margin-bottom: 1.2rem;
        }

        label {
            display: block;
            font-size: 0.8rem;
            font-weight: 600;
            color: var(--text-muted);
            margin-bottom: 0.5rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        input[type="text"], select, textarea {
            width: 100%;
            background: rgba(3, 7, 18, 0.8);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 8px;
            padding: 0.75rem 1rem;
            color: white;
            font-family: inherit;
            font-size: 0.95rem;
            transition: all 0.25s ease;
        }

        input[type="text"]:focus, select:focus, textarea:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 12px var(--primary-glow);
            background: #090d16;
        }

        .btn-action {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            background: linear-gradient(135deg, var(--primary), var(--accent));
            color: white;
            border: none;
            border-radius: 8px;
            padding: 0.8rem 1.5rem;
            font-weight: 600;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.25s ease;
            box-shadow: 0 4px 20px rgba(59, 130, 246, 0.3);
            width: 100%;
        }

        .btn-action:hover {
            transform: translateY(-1.5px);
            box-shadow: 0 6px 25px rgba(139, 92, 246, 0.4);
            opacity: 0.95;
        }

        .btn-action:active {
            transform: translateY(1px);
        }

        /* 3D PARTICLE RENDERER CANVAS */
        .viewer-container {
            width: 100%;
            height: 380px;
            background: #02050a;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.05);
            position: relative;
            overflow: hidden;
            box-shadow: inset 0 0 35px rgba(0, 0, 0, 0.9);
            margin-bottom: 1.5rem;
        }

        .viewer-canvas {
            width: 100%;
            height: 100%;
            display: block;
            cursor: grab;
        }

        .viewer-canvas:active {
            cursor: grabbing;
        }

        .viewer-overlay {
            position: absolute;
            top: 1rem;
            left: 1rem;
            pointer-events: none;
            font-family: 'Fira Code', monospace;
            font-size: 0.75rem;
            background: rgba(3, 7, 18, 0.75);
            padding: 0.5rem 0.8rem;
            border-radius: 6px;
            border: 1px solid rgba(255, 255, 255, 0.05);
            backdrop-filter: blur(4px);
            color: #38bdf8;
            display: flex;
            flex-direction: column;
            gap: 0.2rem;
        }

        .viewer-controls {
            position: absolute;
            bottom: 1rem;
            right: 1rem;
            display: flex;
            gap: 0.5rem;
            background: rgba(3, 7, 18, 0.7);
            padding: 0.4rem;
            border-radius: 8px;
            border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .viewer-btn {
            background: rgba(255, 255, 255, 0.04);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 4px;
            color: white;
            width: 28px;
            height: 28px;
            display: flex;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.2s;
        }

        .viewer-btn:hover {
            background: var(--primary-glow);
            border-color: var(--primary);
        }

        /* LIVE LOGGER / CONSOLE OUT */
        .console-container {
            display: flex;
            flex-direction: column;
            height: 380px;
            background: rgba(6, 8, 20, 0.95);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 25px rgba(0, 0, 0, 0.4);
        }

        .console-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: rgba(10, 12, 26, 0.95);
            border-bottom: 1px solid rgba(255, 255, 255, 0.05);
            padding: 0.6rem 1rem;
            font-family: 'Fira Code', monospace;
            font-size: 0.75rem;
            color: var(--text-muted);
        }

        .console-dots {
            display: flex;
            gap: 6px;
        }

        .console-dot {
            width: 10px;
            height: 10px;
            border-radius: 50%;
        }
        .dot-red { background: var(--danger); }
        .dot-yellow { background: var(--warning); }
        .dot-green { background: var(--success); }

        .console-body {
            flex: 1;
            padding: 1rem;
            font-family: 'Fira Code', monospace;
            font-size: 0.8rem;
            line-height: 1.45;
            overflow-y: auto;
            color: #38bdf8;
            box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.8);
        }

        .console-log {
            margin-bottom: 0.6rem;
            border-left: 2px solid var(--primary);
            padding-left: 0.6rem;
            animation: console-fade 0.3s ease;
        }

        .console-log.success { border-color: var(--success); color: #34d399; }
        .console-log.warning { border-color: var(--warning); color: #fbbf24; }
        .console-log.accent { border-color: var(--accent); color: #c084fc; }
        .console-log.info { border-color: var(--primary); color: #38bdf8; }

        @keyframes console-fade {
            from { opacity: 0; transform: translateY(4px); }
            to { opacity: 1; transform: translateY(0); }
        }

        /* RAPIDAPI TESTING BOX */
        .api-playground {
            margin-top: 2rem;
        }

        .api-meta-row {
            display: flex;
            justify-content: space-between;
            align-items: center;
            background: rgba(3, 7, 18, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 8px;
            padding: 0.75rem 1rem;
            margin-bottom: 1.2rem;
            font-size: 0.85rem;
        }

        .header-item {
            display: flex;
            flex-direction: column;
            gap: 0.15rem;
        }

        .header-key {
            color: var(--text-muted);
            font-size: 0.7rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .header-val {
            font-family: 'Fira Code', monospace;
            color: #38bdf8;
        }

        /* DYNAMIC OBJECTS 3D TABULAR COORDINATES */
        .metadata-section {
            margin-top: 2.5rem;
        }

        .meta-table-box {
            width: 100%;
            overflow-x: auto;
            border-radius: 12px;
            border: 1px solid rgba(255, 255, 255, 0.06);
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
            background: rgba(17, 24, 39, 0.15);
        }

        table {
            width: 100%;
            border-collapse: collapse;
            text-align: left;
            font-size: 0.85rem;
        }

        th {
            background: rgba(17, 24, 39, 0.85);
            padding: 0.85rem 1rem;
            font-weight: 600;
            color: white;
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        td {
            padding: 0.85rem 1rem;
            border-bottom: 1px solid rgba(255, 255, 255, 0.04);
            color: var(--text-main);
            font-family: 'Fira Code', monospace;
        }

        tr:hover td {
            background: rgba(255, 255, 255, 0.02);
        }

        .conf-badge {
            background: rgba(16, 185, 129, 0.1);
            border: 1px solid rgba(16, 185, 129, 0.25);
            color: var(--success);
            padding: 0.2rem 0.5rem;
            border-radius: 4px;
            font-weight: 600;
        }

        /* POPUP OR DRAWER FOR ASSET DOWNLOADS */
        .download-box {
            display: flex;
            gap: 0.75rem;
            margin-top: 1.25rem;
        }

        .btn-download {
            flex: 1;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0.4rem;
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.08);
            border-radius: 8px;
            padding: 0.6rem 1rem;
            font-size: 0.85rem;
            font-weight: 600;
            color: white;
            cursor: pointer;
            transition: all 0.2s;
        }

        .btn-download:hover {
            background: rgba(255, 255, 255, 0.1);
            border-color: rgba(255, 255, 255, 0.2);
        }
    </style>
</head>
<body>
    <div class="container">
        
        <!-- HEADER -->
        <header>
            <div class="logo-group">
                <div class="logo-box">
                    <i data-lucide="layers" style="color: white; width: 22px; height: 22px;"></i>
                </div>
                <div class="logo-text">
                    <h1>SplatReady API</h1>
                    <p>Video-to-3D Edge Gaussian Splatting Engine</p>
                </div>
            </div>
            
            <div class="header-status">
                <div class="edge-badge">
                    <div class="edge-dot"></div>
                    Stateless Cloudflare Edge Engine Active
                </div>
            </div>
        </header>

        <!-- TELEMETRY STATS -->
        <div class="telemetry-grid">
            <div class="glass-card tele-card">
                <div class="tele-icon tele-primary">
                    <i data-lucide="scan-face"></i>
                </div>
                <div class="tele-details">
                    <h3>Active Splats</h3>
                    <p id="stat-active">0</p>
                </div>
            </div>

            <div class="glass-card tele-card">
                <div class="tele-icon tele-accent">
                    <i data-lucide="hard-drive"></i>
                </div>
                <div class="tele-details">
                    <h3>P2P / Telegram Bandwidth Saved</h3>
                    <p id="stat-saved">0.0 GB</p>
                </div>
            </div>

            <div class="glass-card tele-card">
                <div class="tele-icon tele-success">
                    <i data-lucide="database"></i>
                </div>
                <div class="tele-details">
                    <h3>Server Storage footprint</h3>
                    <p>0.00 MB</p>
                </div>
            </div>

            <div class="glass-card tele-card">
                <div class="tele-icon tele-warning">
                    <i data-lucide="cpu"></i>
                </div>
                <div class="tele-details">
                    <h3>GPU Worker Pool</h3>
                    <p>Auto-Scale (Spot)</p>
                </div>
            </div>
        </div>

        <!-- MAIN SPLIT WORKSPACE -->
        <div class="workspace-split">
            
            <!-- LEFT WORKSPACE: SANDBOX RUNNER & VIEWER -->
            <div>
                
                <div class="glass-card" style="margin-bottom: 2rem;">
                    <h2 class="panel-title">
                        <i data-lucide="terminal" style="color: var(--primary)"></i>
                        Gaussian Splat API Playground
                    </h2>

                    <div class="tab-bar">
                        <button class="tab-btn active" id="tab-webrtc" onclick="switchTab('webrtc')">
                            <i data-lucide="zap"></i> WebRTC / Wasm (P2P Stream)
                        </button>
                        <button class="tab-btn" id="tab-standard" onclick="switchTab('standard')">
                            <i data-lucide="upload-cloud"></i> Standard / Telegram Backup
                        </button>
                    </div>

                    <!-- WebRTC P2P Wasm panel -->
                    <div id="panel-webrtc">
                        <div class="wasm-stage">
                            <div class="wasm-canvas" id="wasm-video-canvas">
                                <div class="wasm-grid-overlay" id="wasm-grid"></div>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="input-group">
                                <label for="webrtc-file">Select Video Source</label>
                                <select id="webrtc-file" onchange="resetWasmSimulation()">
                                    <option value="성수동_카페_골목.mp4">성수동_카페_골목.mp4 (15.4s)</option>
                                    <option value="홍대_힙스터_공간.mp4">홍대_힙스터_공간.mp4 (12.1s)</option>
                                    <option value="제주도_민박_인테리어.mp4">제주도_민박_인테리어.mp4 (18.2s)</option>
                                </select>
                            </div>
                            <div class="input-group">
                                <label for="webrtc-resolution">Wasm Downscale</label>
                                <select id="webrtc-resolution">
                                    <option value="1080p">Optimize 1080p (Fast)</option>
                                    <option value="4K">High-Fi 4K (Requires Standard Plan)</option>
                                </select>
                            </div>
                        </div>

                        <button class="btn-action" id="btn-webrtc" onclick="startWasmP2PSimulation()">
                            <i data-lucide="play-circle"></i> Optimize & Stream via WebRTC
                        </button>
                    </div>

                    <!-- Standard Upload with Telegram Storage Backup -->
                    <div id="panel-standard" style="display: none;">
                        <div class="form-row">
                            <div class="input-group" style="grid-column: span 2;">
                                <label for="standard-file-input">Select Video File</label>
                                <input type="text" id="standard-file-input" value="cafe_interior_seoul.mov" placeholder="e.g. video.mp4">
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="input-group">
                                <label for="standard-resolution">Resolution Target</label>
                                <select id="standard-resolution">
                                    <option value="1080p">Standard 1080p</option>
                                    <option value="4K">Raw 4K Resolution</option>
                                </select>
                            </div>
                            <div class="input-group">
                                <label for="tg-backup">Telegram Archiving Backup</label>
                                <select id="tg-backup">
                                    <option value="enabled">Enabled (Storage cost $0)</option>
                                    <option value="disabled">Disabled (Temporary local memory)</option>
                                </select>
                            </div>
                        </div>

                        <button class="btn-action" onclick="startStandardUpload()">
                            <i data-lucide="upload"></i> Upload & Start Cloud Training
                        </button>
                    </div>

                    <!-- RapidAPI Subscription & Secret Simulators -->
                    <div class="api-playground">
                        <h3 style="font-size: 0.9rem; font-weight: 700; margin-bottom: 0.8rem; text-transform: uppercase; letter-spacing: 0.5px;">RapidAPI Integration Configuration</h3>
                        
                        <div class="form-row">
                            <div class="input-group">
                                <label for="api-tier">RapidAPI Plan Subscription</label>
                                <select id="api-tier" onchange="updateApiPlayground()">
                                    <option value="free">Free Plan (Limit: 3/mo, Watermark)</option>
                                    <option value="pro">Pro Plan ($29/mo, 1080p, Commercial)</option>
                                    <option value="ultra">Ultra Plan ($99/mo, 4K priority, Fast)</option>
                                </select>
                            </div>
                            <div class="input-group">
                                <label for="api-secret">X-RapidAPI-Proxy-Secret</label>
                                <input type="text" id="api-secret" value="splatready_dev_secret_2026" oninput="updateApiPlayground()">
                            </div>
                        </div>

                        <div class="api-meta-row">
                            <div class="header-item">
                                <span class="header-key">RateLimit-Limit</span>
                                <span class="header-val" id="rl-limit">3</span>
                            </div>
                            <div class="header-item">
                                <span class="header-key">RateLimit-Remaining</span>
                                <span class="header-val" id="rl-remaining">3</span>
                            </div>
                            <div class="header-item">
                                <span class="header-key">X-Watermark</span>
                                <span class="header-val" id="rl-watermark">YES</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- 3D GAUSSIAN SPLATTING PARTICLE VIEWER -->
                <div class="glass-card">
                    <h2 class="panel-title">
                        <i data-lucide="eye" style="color: var(--accent)"></i>
                        Interactive 3D Gaussian Splatting Viewer
                    </h2>
                    
                    <div class="viewer-container">
                        <canvas class="viewer-canvas" id="canvas-3d"></canvas>
                        
                        <div class="viewer-overlay">
                            <span>SplatReady Renderer v2.1</span>
                            <span id="viewer-status">Status: No Model Loaded</span>
                            <span id="viewer-gaussians">Active Gaussians: 0</span>
                        </div>

                        <div class="viewer-controls">
                            <button class="viewer-btn" title="Rotate Left" onclick="rotateLeft()"><i data-lucide="rotate-ccw" style="width: 14px; height: 14px;"></i></button>
                            <button class="viewer-btn" title="Rotate Right" onclick="rotateRight()"><i data-lucide="rotate-cw" style="width: 14px; height: 14px;"></i></button>
                            <button class="viewer-btn" title="Zoom In" onclick="zoomIn()"><i data-lucide="zoom-in" style="width: 14px; height: 14px;"></i></button>
                            <button class="viewer-btn" title="Zoom Out" onclick="zoomOut()"><i data-lucide="zoom-out" style="width: 14px; height: 14px;"></i></button>
                        </div>
                    </div>

                    <div class="download-box" id="download-panel" style="display: none;">
                        <button class="btn-download" onclick="triggerDownload('.ply')">
                            <i data-lucide="download"></i> Download Trained .PLY Model
                        </button>
                        <button class="btn-download" onclick="triggerDownload('depth')">
                            <i data-lucide="image"></i> Stable Diffusion Depth Map
                        </button>
                        <button class="btn-download" onclick="triggerDownload('hdri')">
                            <i data-lucide="globe"></i> Environmental HDRI
                        </button>
                    </div>
                </div>
            </div>

            <!-- RIGHT WORKSPACE: LIVE TELEMETRY LOGS & JSON METADATA -->
            <div>
                <div class="console-container">
                    <div class="console-header">
                        <div class="console-dots">
                            <div class="console-dot dot-red"></div>
                            <div class="console-dot dot-yellow"></div>
                            <div class="console-dot dot-green"></div>
                        </div>
                        <span>splatready_edge_console.sh</span>
                        <i data-lucide="terminal" style="width: 14px; height: 14px;"></i>
                    </div>

                    <div class="console-body" id="console-logs">
                        <div class="console-log info">SplatReady API Gateway initialized on Cloudflare Workers edge.</div>
                        <div class="console-log info">Wasm pre-processing libraries loaded via WebAssembly thread pooling.</div>
                        <div class="console-log info">GPU Worker Pool: Active and polling for job tasks.</div>
                        <div class="console-log warning">No active video uploads detected. Awaiting client ingestion...</div>
                    </div>
                </div>

                <!-- METADATA 3D BOX COORDINATES -->
                <div class="glass-card metadata-section">
                    <h2 class="panel-title">
                        <i data-lucide="box" style="color: var(--success)"></i>
                        /metadata-extract: 3D Object Coordinate Triggers
                    </h2>
                    
                    <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.25rem; line-height: 1.4;">
                        AI Drama background generation. Automatically extracts bounding boxes, depths, and 3D positions of objects in front of the camera, ready for 3D engine placement.
                    </p>

                    <div class="meta-table-box">
                        <table>
                            <thead>
                                <tr>
                                    <th>Object Label</th>
                                    <th>3D Position (X, Y, Z)</th>
                                    <th>Scale (W, H, D)</th>
                                    <th>Conf</th>
                                </tr>
                            </thead>
                            <tbody id="objects-table-body">
                                <tr>
                                    <td colspan="4" style="text-align: center; color: var(--text-muted); padding: 2rem;">
                                        No model processed yet. Start training to extract spatial structures.
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

        </div>
    </div>

    <!-- MAIN CLIENT LOGIC -->
    <script>
        lucide.createIcons();

        let activeTab = 'webrtc';
        let currentSessionId = null;
        let isSimulationRunning = false;
        let wasmTimer = null;
        let trainingTimer = null;
        let totalBandwidthSaved = 0.0;
        let activeSplatsCount = 0;
        
        // 3D Engine Variables
        let canvas3D = document.getElementById('canvas-3d');
        let ctx3D = canvas3D.getContext('2d');
        let points3D = [];
        let zoomFactor = 1.0;
        let angleX = 0.2;
        let angleY = 0.5;
        let animationFrame3D = null;
        let isDragging = false;
        let previousMousePosition = { x: 0, y: 0 };

        // Initialize 3D Canvas
        function resizeCanvas() {
            canvas3D.width = canvas3D.offsetWidth;
            canvas3D.height = canvas3D.offsetHeight;
            render3DScene();
        }
        window.addEventListener('resize', resizeCanvas);
        setTimeout(resizeCanvas, 200);

        // Switch workspace tabs
        function switchTab(tab) {
            activeTab = tab;
            document.getElementById('tab-webrtc').classList.toggle('active', tab === 'webrtc');
            document.getElementById('tab-standard').classList.toggle('active', tab === 'standard');
            document.getElementById('panel-webrtc').style.display = tab === 'webrtc' ? 'block' : 'none';
            document.getElementById('panel-standard').style.display = tab === 'standard' ? 'block' : 'none';
            addLog(\`Switched input model to \${tab === 'webrtc' ? 'Local-First WebRTC P2P Stream' : 'Standard API Upload with Telegram Cloud Storage'}\`, 'info');
        }

        // Add visual logs to console
        function addLog(text, type = 'info') {
            const consoleBody = document.getElementById('console-logs');
            const entry = document.createElement('div');
            entry.className = \`console-log \${type}\`;
            entry.innerHTML = \`[\${new Date().toLocaleTimeString()}] \${text}\`;
            consoleBody.appendChild(entry);
            consoleBody.scrollTop = consoleBody.scrollHeight;
        }

        // WebRTC Wasm Optimization Simulation (Visual animation on canvas)
        let frameIndex = 0;
        let particlesCount = 0;
        let featurePoints = [];

        function resetWasmSimulation() {
            const canvas = document.getElementById('wasm-video-canvas');
            const grid = document.getElementById('wasm-grid');
            grid.innerHTML = '';
            
            // Re-generate cells
            for(let i=0; i<18; i++) {
                const cell = document.createElement('div');
                cell.className = 'wasm-grid-cell';
                cell.innerText = \`F-\${i}\`;
                grid.appendChild(cell);
            }
        }
        resetWasmSimulation();

        function startWasmP2PSimulation() {
            if (isSimulationRunning) return;
            
            // Validate Secret before starting simulation
            const secretInput = document.getElementById('api-secret').value;
            if (secretInput !== 'splatready_dev_secret_2026') {
                addLog('HTTP 401 Authorization Error: Invalid X-RapidAPI-Proxy-Secret header.', 'danger');
                alert('Unauthorized: Invalid RapidAPI Proxy Secret. Check config in playground.');
                return;
            }

            isSimulationRunning = true;
            document.getElementById('btn-webrtc').disabled = true;
            document.getElementById('btn-webrtc').innerHTML = '<i data-lucide="loader" class="animate-spin"></i> Processing local Wasm frames...';
            lucide.createIcons();

            const selectedVideo = document.getElementById('webrtc-file').value;
            const resolution = document.getElementById('webrtc-resolution').value;
            const tier = document.getElementById('api-tier').value;

            if (resolution === '4K' && tier === 'free') {
                addLog('HTTP 403 Forbidden: 4K Source Resolution is not supported on the Free tier.', 'warning');
                alert('Ultra or Pro tier subscription is required for 4K processing.');
                isSimulationRunning = false;
                document.getElementById('btn-webrtc').disabled = false;
                document.getElementById('btn-webrtc').innerHTML = '<i data-lucide="play-circle"></i> Optimize & Stream via WebRTC';
                lucide.createIcons();
                return;
            }

            addLog(\`Initializing Wasm pre-processing thread for local optimizing \${selectedVideo}\`, 'accent');
            addLog('Wasm: Splitting video track using WebCodecs into raw frames.', 'info');
            
            // Animate grid cell frame decimation
            let cellIndex = 0;
            const cells = document.querySelectorAll('.wasm-grid-cell');
            
            wasmTimer = setInterval(() => {
                if (cellIndex < cells.length) {
                    const cell = cells[cellIndex];
                    // Random frame selection / drop decision
                    const isKeyFrame = Math.random() > 0.4;
                    if (isKeyFrame) {
                        cell.style.background = 'rgba(16, 185, 129, 0.2)';
                        cell.style.borderColor = 'var(--success)';
                        cell.style.color = '#fff';
                        cell.innerText = 'KEY';
                        addLog(\`Wasm: Frame \${cellIndex} selected. Features extracted.\`, 'info');
                    } else {
                        cell.style.background = 'rgba(239, 68, 68, 0.15)';
                        cell.style.borderColor = 'var(--danger)';
                        cell.style.color = 'rgba(255,255,255,0.4)';
                        cell.innerText = 'DROP';
                        addLog(\`Wasm: Frame \${cellIndex} blur detected. Discarding to save bandwidth.\`, 'warning');
                    }
                    cellIndex++;
                } else {
                    clearInterval(wasmTimer);
                    triggerWebRTCConnection(selectedVideo, resolution, tier);
                }
            }, 250);
        }

        async function triggerWebRTCConnection(videoName, resolution, tier) {
            addLog('Wasm Frame Decimation completed. Payload size optimized: -83.5% saved.', 'success');
            addLog('WebRTC: Opening peer channel with GPU spot training node.', 'info');
            
            const response = await fetch('/api/upload-video', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-RapidAPI-Proxy-Secret': document.getElementById('api-secret').value
                },
                body: JSON.stringify({
                    videoName: videoName,
                    resolution: resolution,
                    tier: tier,
                    webrtcEnabled: true
                })
            });
            const data = await response.json();
            
            if (data.success) {
                currentSessionId = data.session.id;
                totalBandwidthSaved += resolution === '4K' ? 1.4 : 0.65;
                document.getElementById('stat-saved').innerText = \`\${totalBandwidthSaved.toFixed(2)} GB\`;

                addLog(\`WebRTC Connection Established. Bypassed Cloudflare R2 storage directly to GPU RAM.\`, 'success');
                addLog(\`WebRTC Data Channel streaming optimized features... session: \${currentSessionId}\`, 'info');
                
                // Start Hono splat training
                startSplatTraining();
            } else {
                addLog(\`Failed to upload video stream: \${data.error}\`, 'danger');
                resetState();
            }
        }

        async function startStandardUpload() {
            if (isSimulationRunning) return;

            const secretInput = document.getElementById('api-secret').value;
            if (secretInput !== 'splatready_dev_secret_2026') {
                addLog('HTTP 401 Authorization Error: Invalid X-RapidAPI-Proxy-Secret header.', 'danger');
                alert('Unauthorized: Invalid API secret.');
                return;
            }

            isSimulationRunning = true;
            const videoName = document.getElementById('standard-file-input').value;
            const resolution = document.getElementById('standard-resolution').value;
            const tier = document.getElementById('api-tier').value;

            if (resolution === '4K' && tier === 'free') {
                addLog('HTTP 403 Forbidden: 4K Source Resolution is not supported on the Free tier.', 'warning');
                alert('Ultra or Pro tier subscription is required for 4K.');
                isSimulationRunning = false;
                return;
            }

            addLog(\`Ingesting standard video file: \${videoName} (\${resolution})\`, 'accent');
            addLog('Uploading raw video binary chunk (Proxying via Cloudflare Worker)...', 'info');

            const response = await fetch('/api/upload-video', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-RapidAPI-Proxy-Secret': document.getElementById('api-secret').value
                },
                body: JSON.stringify({
                    videoName: videoName,
                    resolution: resolution,
                    tier: tier,
                    webrtcEnabled: false
                })
            });
            const data = await response.json();
            
            if (data.success) {
                currentSessionId = data.session.id;
                addLog('Video upload complete. Storage bypass fallback triggered: Telegram Bot storage archiving initialized.', 'info');
                addLog(\`Video securely stored under Telegram document link: \${data.session.telegramFileId}\`, 'success');
                startSplatTraining();
            } else {
                addLog(\`Failed: \${data.error}\`, 'danger');
                resetState();
            }
        }

        function startSplatTraining() {
            addLog(\`API Route: /process-splat triggered. Starting bundle adjustments.\`, 'accent');
            addLog('COLMAP: Running Structure from Motion (SfM)... matching feature points.', 'info');
            
            // Poll training endpoints
            let step = 0;
            trainingTimer = setInterval(async () => {
                const response = await fetch('/api/process-splat', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'X-RapidAPI-Proxy-Secret': document.getElementById('api-secret').value
                    },
                    body: JSON.stringify({ id: currentSessionId })
                });
                const data = await response.json();
                
                if (data.success) {
                    const s = data.session;
                    
                    if (s.status === 'colmap_processing') {
                        addLog(\`SfM Camera Alignment in progress: \${s.progress}% aligned.\`, 'info');
                    } else if (s.status === 'training') {
                        addLog(\`Gaussian Splatting Training: Progress: \${s.progress}%, Iterations: \${s.metrics.activeGaussians} particles, PSNR: \${s.metrics.psnr}dB, Loss: \${s.metrics.loss}\`, 'info');
                        
                        // Seed viewer particles progressively
                        generate3DPoints(s.metrics.activeGaussians, s.resolution);
                    } else if (s.status === 'completed') {
                        clearInterval(trainingTimer);
                        addLog(\`Gaussian Splatting Completed successfully! Output package created.\`, 'success');
                        addLog(\`Trained Model Size: \${s.metrics.activeGaussians} Gaussians. Peak PSNR: \${s.metrics.psnr}dB.\`, 'accent');
                        
                        activeSplatsCount++;
                        document.getElementById('stat-active').innerText = activeSplatsCount;
                        
                        // Show download button
                        document.getElementById('download-panel').style.display = 'flex';
                        document.getElementById('viewer-status').innerText = 'Status: Completed Splat Model';
                        document.getElementById('viewer-gaussians').innerText = \`Active Gaussians: \${s.metrics.activeGaussians}\`;

                        // Load metadata
                        loadObjectMetadata(s.objects);
                        
                        resetState();
                    }
                } else {
                    clearInterval(trainingTimer);
                    addLog(\`Training pipeline error: \${data.error}\`, 'danger');
                    resetState();
                }
            }, 1000);
        }

        function resetState() {
            isSimulationRunning = false;
            document.getElementById('btn-webrtc').disabled = false;
            document.getElementById('btn-webrtc').innerHTML = '<i data-lucide="play-circle"></i> Optimize & Stream via WebRTC';
            lucide.createIcons();
            resetWasmSimulation();
        }

        // Populate object metadata table
        function loadObjectMetadata(objects) {
            const tbody = document.getElementById('objects-table-body');
            tbody.innerHTML = '';

            objects.forEach(obj => {
                const tr = document.createElement('tr');
                tr.innerHTML = \`
                    <td><span style="color: #c084fc; font-weight:600;">\${obj.label}</span></td>
                    <td>X:\${obj.box[0].toFixed(2)}, Y:\${obj.box[1].toFixed(2)}, Z:\${obj.box[2].toFixed(2)}</td>
                    <td>\${obj.size[0].toFixed(2)}m x \${obj.size[1].toFixed(2)}m x \${obj.size[2].toFixed(2)}m</td>
                    <td><span class="conf-badge">\${Math.round(obj.confidence * 100)}%</span></td>
                \`;
                tbody.appendChild(tr);
            });
        }

        // RapidAPI Headers telemetry updates
        function updateApiPlayground() {
            const tier = document.getElementById('api-tier').value;
            const secret = document.getElementById('api-secret').value;
            
            const limitVal = document.getElementById('rl-limit');
            const remainingVal = document.getElementById('rl-remaining');
            const watermarkVal = document.getElementById('rl-watermark');

            if (tier === 'free') {
                limitVal.innerText = '3';
                remainingVal.innerText = '3';
                watermarkVal.innerText = 'YES';
            } else if (tier === 'pro') {
                limitVal.innerText = '20';
                remainingVal.innerText = '20';
                watermarkVal.innerText = 'NO';
            } else if (tier === 'ultra') {
                limitVal.innerText = 'UNLIMITED';
                remainingVal.innerText = 'UNLIMITED';
                watermarkVal.innerText = 'NO';
            }
        }
        updateApiPlayground();

        // 3D particle generation & rendering
        function generate3DPoints(count, resolution) {
            points3D = [];
            const colorPalette = [
                { r: 59, g: 130, b: 246 },  // Neon blue
                { r: 139, g: 92, b: 246 },  // Accent Purple
                { r: 236, g: 72, b: 153 },  // Pink
                { r: 16, g: 185, b: 129 }   // Green
            ];

            // Render a structured point cloud (representing a vintage room scene or street alley)
            const targetCount = Math.min(count / 150, 450); // limit browser points for smooth particle rendering
            
            for (let i = 0; i < targetCount; i++) {
                // Generate shapes representing walls, a desk, a floor grid, and glowing spheres
                let x, y, z;
                const r = Math.random();
                
                if (r < 0.3) {
                    // Desk shape
                    x = (Math.random() - 0.5) * 1.5;
                    y = -0.5 + (Math.random() - 0.5) * 0.4;
                    z = (Math.random() - 0.5) * 1.0;
                } else if (r < 0.6) {
                    // Backwall panel
                    x = (Math.random() - 0.5) * 3.0;
                    y = (Math.random() - 0.5) * 2.0;
                    z = -1.2;
                } else {
                    // Floating Gaussians / particles around the anchor
                    x = (Math.random() - 0.5) * 2.5;
                    y = (Math.random() - 0.5) * 2.5;
                    z = (Math.random() - 0.5) * 2.5;
                }

                const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
                
                points3D.push({
                    x, y, z,
                    r: color.r,
                    g: color.g,
                    b: color.b,
                    size: Math.random() * 4 + 1
                });
            }

            if (!animationFrame3D) {
                render3DScene();
            }
        }

        // Canvas 3D particle orthographic projection
        function render3DScene() {
            ctx3D.fillStyle = '#02050a';
            ctx3D.fillRect(0, 0, canvas3D.width, canvas3D.height);

            const centerX = canvas3D.width / 2;
            const centerY = canvas3D.height / 2;
            const scale = Math.min(canvas3D.width, canvas3D.height) * 0.3 * zoomFactor;

            // Rotate and draw points
            const cosX = Math.cos(angleX);
            const sinX = Math.sin(angleX);
            const cosY = Math.cos(angleY);
            const sinY = Math.sin(angleY);

            // Sort points by rotated Z to get correct drawing depth (painter algorithm)
            const rotatedPoints = points3D.map(p => {
                // Y rotation
                let x1 = p.x * cosY - p.z * sinY;
                let z1 = p.x * sinY + p.z * cosY;
                // X rotation
                let y2 = p.y * cosX - z1 * sinX;
                let z2 = p.y * sinX + z1 * cosX;

                return {
                    px: centerX + x1 * scale,
                    py: centerY + y2 * scale,
                    pz: z2,
                    p
                };
            });

            rotatedPoints.sort((a, b) => b.pz - a.pz);

            rotatedPoints.forEach(rp => {
                // Add soft alpha based on depth
                const depthAlpha = Math.max(0.1, Math.min(1.0, (rp.pz + 2) / 4));
                
                ctx3D.beginPath();
                ctx3D.arc(rp.px, rp.py, rp.p.size * zoomFactor, 0, 2 * Math.PI);
                ctx3D.fillStyle = \`rgba(\${rp.p.r}, \${rp.p.g}, \${rp.p.b}, \${depthAlpha})\`;
                ctx3D.fill();
            });

            // Draw interactive spatial bounding boxes
            if (points3D.length > 0) {
                ctx3D.strokeStyle = 'rgba(16, 185, 129, 0.4)';
                ctx3D.lineWidth = 1;
                ctx3D.strokeRect(centerX - 0.7 * scale, centerY - 0.7 * scale, 1.4 * scale, 1.4 * scale);
            }

            angleY += 0.003; // Auto slow-spin
            animationFrame3D = requestAnimationFrame(render3DScene);
        }

        // Drag-to-rotate canvas controls
        canvas3D.addEventListener('mousedown', (e) => {
            isDragging = true;
            previousMousePosition = { x: e.clientX, y: e.clientY };
        });

        window.addEventListener('mouseup', () => {
            isDragging = false;
        });

        canvas3D.addEventListener('mousemove', (e) => {
            if (!isDragging) return;
            const deltaX = e.clientX - previousMousePosition.x;
            const deltaY = e.clientY - previousMousePosition.y;

            angleY += deltaX * 0.01;
            angleX += deltaY * 0.01;

            previousMousePosition = { x: e.clientX, y: e.clientY };
        });

        // 3D Actions
        function rotateLeft() { angleY -= 0.3; }
        function rotateRight() { angleY += 0.3; }
        function zoomIn() { zoomFactor = Math.min(3.0, zoomFactor + 0.15); }
        function zoomOut() { zoomFactor = Math.max(0.3, zoomFactor - 0.15); }

        function triggerDownload(type) {
            addLog(\`Starting download package: splatready_render_\${currentSessionId || 'free'}.\${type === '.ply' ? 'ply' : 'png'}\`, 'success');
            
            // Trigger browser download simulation
            const link = document.createElement('a');
            link.href = '#';
            alert(\`Creator asset download successfully triggered! Generated SplatReady AI background asset package exported: \${type}\`);
        }
    </script>
</body>
</html>`;
}
