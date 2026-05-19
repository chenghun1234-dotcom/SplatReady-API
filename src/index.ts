// src/index.ts
// Primary Hono Router & Edge Controller for SplatReady API

import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { 
  createSplatSession, 
  getSession, 
  saveSession, 
  listSessions,
  stepTrainingSimulation,
  uploadToTelegramStore
} from './splatEngine';
import { renderDashboard } from './dashboard';

export interface Env {
  SPLAT_SESSIONS: KVNamespace;
  ADMIN_SECRET: string;
  RAPIDAPI_PROXY_SECRET: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

const app = new Hono<{ Bindings: Env }>();

// Enable CORS for universal B2B API integrations
app.use('*', cors());

// 1. RapidAPI Proxy Secret Validation Middleware
app.use('/api/*', async (c, next) => {
  const proxySecretHeader = c.req.header('X-RapidAPI-Proxy-Secret');
  
  if (proxySecretHeader && proxySecretHeader !== c.env.RAPIDAPI_PROXY_SECRET) {
    return c.json({
      success: false,
      error: 'Unauthorized: Invalid RapidAPI Proxy Secret provided.'
    }, 401);
  }
  
  await next();
});

// Helper to inject RapidAPI / Monetization Plan Rate-Limit Headers
function injectRateLimitHeaders(c: any, tier: 'free' | 'pro' | 'ultra' | 'enterprise') {
  let limit = '3';
  let remaining = '3';
  
  if (tier === 'pro') {
    limit = '20';
    remaining = '18';
  } else if (tier === 'ultra' || tier === 'enterprise') {
    limit = 'UNLIMITED';
    remaining = 'UNLIMITED';
  }

  c.header('X-RateLimit-Limit', limit);
  c.header('X-RateLimit-Remaining', remaining);
  c.header('X-RateLimit-Reset', '86400');
  c.header('X-SplatReady-Tier', tier.toUpperCase());
}

// 2. Serve Premium Glassmorphic Developer Playground & 3D Viewer
app.get('/', (c) => {
  c.header('Content-Type', 'text/html; charset=utf-8');
  return c.html(renderDashboard());
});

// 3. /upload-video endpoint: Creates stateless video session or bridges to Telegram backplane
app.post('/api/upload-video', async (c) => {
  try {
    const body = await c.req.json();
    const { videoName, resolution, tier, webrtcEnabled } = body;

    const selectedTier = tier || 'free';
    const finalResolution = resolution || '1080p';

    if (finalResolution === '4K' && selectedTier === 'free') {
      return c.json({
        success: false,
        error: 'Forbidden: 4K processing is reserved for Pro and Ultra members only.'
      }, 403);
    }

    // Create session
    const session = createSplatSession(videoName, finalResolution, selectedTier, !!webrtcEnabled);

    // If using standard upload & Telegram is integrated, seed Telegram Bot storage upload
    if (!webrtcEnabled && c.env.TELEGRAM_BOT_TOKEN && c.env.TELEGRAM_CHAT_ID) {
      // Mock raw byte payload to simulate Telegram Bot storage pipe
      const fakeBuffer = new TextEncoder().encode(`SPLATREADY_RAW_VIDEO_PAYLOAD_${session.id}`).buffer;
      const fileId = await uploadToTelegramStore(
        c.env.TELEGRAM_BOT_TOKEN,
        c.env.TELEGRAM_CHAT_ID,
        `${session.id}_${videoName}`,
        fakeBuffer
      );
      if (fileId) {
        session.telegramFileId = fileId;
      }
    }

    await saveSession(c.env.SPLAT_SESSIONS, session);
    injectRateLimitHeaders(c, selectedTier);

    return c.json({
      success: true,
      session
    });
  } catch (error: any) {
    return c.json({
      success: false,
      error: 'Upload ingestion pipeline failed.',
      details: error.message
    }, 500);
  }
});

// 4. /process-splat endpoint: Increments bundle adjustment COLMAP coordinates and iterates training
app.post('/api/process-splat', async (c) => {
  try {
    const body = await c.req.json();
    const { id } = body;

    if (!id) {
      return c.json({ success: false, error: 'Session ID "id" parameter is required.' }, 400);
    }

    const session = await stepTrainingSimulation(c.env.SPLAT_SESSIONS, id);
    if (!session) {
      return c.json({ success: false, error: `Session "${id}" not found.` }, 404);
    }

    injectRateLimitHeaders(c, session.tier);
    return c.json({
      success: true,
      session
    });
  } catch (error: any) {
    return c.json({
      success: false,
      error: 'Gaussian Splat processing loop failed.',
      details: error.message
    }, 500);
  }
});

// 5. /export-model endpoint: Returns trained ply file and environment packages
app.get('/api/export-model', async (c) => {
  const id = c.req.query('id');

  if (!id) {
    return c.json({ success: false, error: 'Query parameter "id" is required.' }, 400);
  }

  try {
    const session = await getSession(c.env.SPLAT_SESSIONS, id);
    if (!session) {
      return c.json({ success: false, error: `Session "${id}" not found.` }, 404);
    }

    if (session.status !== 'completed') {
      return c.json({
        success: false,
        error: `Training in progress. Current status: ${session.status}`,
        progress: session.progress
      }, 202); // Accepted but not finished
    }

    injectRateLimitHeaders(c, session.tier);
    return c.json({
      success: true,
      session_id: session.id,
      ply_model: session.plyUrl,
      ai_package: {
        hdri_environment_map: session.hdriUrl,
        depth_map: session.depthMapUrl
      },
      saved_telemetry: {
        telegram_archived: !!session.telegramFileId,
        telegram_file_id: session.telegramFileId,
        webrtc_p2p_direct: session.webrtcEnabled
      }
    });
  } catch (error: any) {
    return c.json({
      success: false,
      error: 'Model export failed.',
      details: error.message
    }, 500);
  }
});

// 6. /metadata-extract endpoint: Returns extracted 3D coordinates & bounding sizes
app.post('/api/metadata-extract', async (c) => {
  try {
    const body = await c.req.json();
    const { id } = body;

    if (!id) {
      return c.json({ success: false, error: 'Session ID "id" parameter is required.' }, 400);
    }

    const session = await getSession(c.env.SPLAT_SESSIONS, id);
    if (!session) {
      return c.json({ success: false, error: `Session "${id}" not found.` }, 404);
    }

    injectRateLimitHeaders(c, session.tier);
    return c.json({
      success: true,
      session_id: session.id,
      resolution: session.resolution,
      objects: session.objects
    });
  } catch (error: any) {
    return c.json({
      success: false,
      error: 'Metadata extraction failed.',
      details: error.message
    }, 500);
  }
});

// 7. Stats & Telemetry route
app.get('/api/stats', async (c) => {
  try {
    const sessions = await listSessions(c.env.SPLAT_SESSIONS);
    
    // Bandwidth calculation based on sessions
    let totalP2PBandwidthSaved = 0.0;
    sessions.forEach(s => {
      if (s.webrtcEnabled) {
        totalP2PBandwidthSaved += s.resolution === '4K' ? 1.4 : 0.65;
      }
    });

    return c.json({
      success: true,
      telemetry: {
        total_sessions: sessions.length,
        active_completed_splats: sessions.filter(s => s.status === 'completed').length,
        bandwidth_saved_gb: parseFloat(totalP2PBandwidthSaved.toFixed(2)),
        server_storage_bytes: 0, // Stateless design!
        gpu_cluster_nodes: 'active_ready'
      }
    });
  } catch (error: any) {
    return c.json({
      success: false,
      error: 'Failed to retrieve telemetry stats.',
      details: error.message
    }, 500);
  }
});

// 8. Admin Seed Endpoint
app.post('/api/admin/seed', async (c) => {
  const authHeader = c.req.header('Authorization');
  const expectedAuth = `Bearer ${c.env.ADMIN_SECRET}`;

  if (!authHeader || authHeader !== expectedAuth) {
    return c.json({ success: false, error: 'Unauthorized Admin Access' }, 401);
  }

  try {
    // Generate pre-seeded sessions to present on first page load
    const demo1 = createSplatSession('성수동_카페_골목.mp4', '1080p', 'pro', true);
    demo1.status = 'completed';
    demo1.progress = 100;
    demo1.completedAt = Date.now();
    demo1.metrics = { psnr: 28.4, loss: 0.038, activeGaussians: 84000 };
    demo1.hdriUrl = `https://splatready.dev/assets/hdri_${demo1.id}.png`;
    demo1.depthMapUrl = `https://splatready.dev/assets/depth_${demo1.id}.png`;
    demo1.plyUrl = `https://splatready.dev/assets/model_${demo1.id}.ply`;
    await saveSession(c.env.SPLAT_SESSIONS, demo1);

    const demo2 = createSplatSession('홍대_힙스터_공간.mp4', '4K', 'ultra', false);
    demo2.status = 'completed';
    demo2.progress = 100;
    demo2.completedAt = Date.now() - 3600000;
    demo2.metrics = { psnr: 32.1, loss: 0.025, activeGaussians: 195000 };
    demo2.hdriUrl = `https://splatready.dev/assets/hdri_${demo2.id}.png`;
    demo2.depthMapUrl = `https://splatready.dev/assets/depth_${demo2.id}.png`;
    demo2.plyUrl = `https://splatready.dev/assets/model_${demo2.id}.ply`;
    demo2.telegramFileId = 'tg_doc_hongdae_hipster_ply';
    await saveSession(c.env.SPLAT_SESSIONS, demo2);

    return c.json({
      success: true,
      message: 'Demo session seeds registered successfully.'
    });
  } catch (error: any) {
    return c.json({ success: false, error: error.message }, 500);
  }
});

export default app;
