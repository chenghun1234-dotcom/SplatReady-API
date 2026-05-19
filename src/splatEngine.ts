// src/splatEngine.ts
// Core simulation engine and coordinator for SplatReady API

export interface SplatSession {
  id: string;
  videoName: string;
  duration: number; // seconds
  resolution: string;
  framesCount: number;
  status: 'uploaded' | 'colmap_processing' | 'training' | 'completed' | 'failed';
  progress: number;
  metrics: {
    psnr: number;
    loss: number;
    activeGaussians: number;
  };
  tier: 'free' | 'pro' | 'ultra' | 'enterprise';
  webrtcEnabled: boolean;
  telegramFileId: string | null;
  createdAt: number;
  completedAt: number | null;
  objects: Array<{
    id: string;
    label: string;
    confidence: number;
    box: [number, number, number, number, number, number]; // x, y, z, dx, dy, dz
    size: [number, number, number]; // width, height, depth in meters
  }>;
  hdriUrl?: string;
  depthMapUrl?: string;
  plyUrl?: string;
}

// Global in-memory backup state if KV is missing or in local development
const inMemorySessions: Map<string, SplatSession> = new Map();

/**
 * Generate high-fidelity deterministic session states
 */
export function createSplatSession(
  videoName: string,
  resolution: string,
  tier: 'free' | 'pro' | 'ultra' | 'enterprise',
  webrtcEnabled = false
): SplatSession {
  const sessionId = `splat_${Math.random().toString(36).substring(2, 11)}`;
  const framesCount = resolution === '4K' ? 360 : 180;
  
  const newSession: SplatSession = {
    id: sessionId,
    videoName: videoName || 'unnamed_clip.mp4',
    duration: 15.4,
    resolution,
    framesCount,
    status: 'uploaded',
    progress: 0,
    metrics: {
      psnr: 0.0,
      loss: 1.0,
      activeGaussians: 0
    },
    tier,
    webrtcEnabled,
    telegramFileId: webrtcEnabled ? null : `tg_doc_${Math.random().toString(36).substring(2, 15)}`,
    createdAt: Date.now(),
    completedAt: null,
    objects: generateMock3DObjects(videoName)
  };

  inMemorySessions.set(sessionId, newSession);
  return newSession;
}

/**
 * Retrieve session state (Checks KV first, then in-memory)
 */
export async function getSession(kv: any, id: string): Promise<SplatSession | null> {
  if (kv) {
    const data = await kv.get(id);
    if (data) {
      try {
        return JSON.parse(data) as SplatSession;
      } catch {
        // Fallback
      }
    }
  }
  return inMemorySessions.get(id) || null;
}

/**
 * Save session state (Updates both KV and in-memory cache)
 */
export async function saveSession(kv: any, session: SplatSession): Promise<void> {
  inMemorySessions.set(session.id, session);
  if (kv) {
    await kv.put(session.id, JSON.stringify(session));
  }
}

/**
 * Retrieve all active / historical sessions
 */
export async function listSessions(kv: any): Promise<SplatSession[]> {
  const sessions: SplatSession[] = Array.from(inMemorySessions.values());
  if (kv) {
    try {
      const list = await kv.list();
      for (const key of list.keys) {
        const val = await kv.get(key.name);
        if (val) {
          const parsed = JSON.parse(val);
          if (!sessions.some(s => s.id === parsed.id)) {
            sessions.push(parsed);
          }
        }
      }
    } catch {
      // Ignore
    }
  }
  return sessions.sort((a, b) => b.createdAt - a.createdAt);
}

/**
 * Deterministic bounding box generator based on video name
 */
export function generateMock3DObjects(videoName: string): SplatSession['objects'] {
  const lower = videoName.toLowerCase();
  const objects: SplatSession['objects'] = [];

  // Default spatial anchor point
  objects.push({
    id: 'obj_anchor',
    label: 'Spatial Origin Anchor',
    confidence: 0.99,
    box: [0.0, 0.0, 0.0, 0.1, 0.1, 0.1],
    size: [0.1, 0.1, 0.1]
  });

  if (lower.includes('room') || lower.includes('cafe') || lower.includes('interior')) {
    objects.push({
      id: 'obj_desk',
      label: 'Vintage Coffee Table',
      confidence: 0.94,
      box: [0.24, -0.45, 0.12, 1.2, 0.8, 0.55],
      size: [1.2, 0.8, 0.55]
    });
    objects.push({
      id: 'obj_chair',
      label: 'Mid-Century Lounge Chair',
      confidence: 0.89,
      box: [-0.65, -0.2, 0.35, 0.75, 0.75, 0.95],
      size: [0.75, 0.75, 0.95]
    });
    objects.push({
      id: 'obj_light',
      label: 'Warm Retro Pendant Light',
      confidence: 0.87,
      box: [0.05, 1.5, -0.1, 0.4, 0.4, 0.6],
      size: [0.4, 0.4, 0.6]
    });
  } else if (lower.includes('street') || lower.includes('exterior') || lower.includes('alley')) {
    objects.push({
      id: 'obj_lamp',
      label: 'Neo-Classic Street Lamp',
      confidence: 0.96,
      box: [1.4, 1.2, -0.5, 0.35, 0.35, 3.2],
      size: [0.35, 0.35, 3.2]
    });
    objects.push({
      id: 'obj_bench',
      label: 'Cast Iron Park Bench',
      confidence: 0.91,
      box: [-1.1, -0.6, 0.4, 1.8, 0.65, 0.85],
      size: [1.8, 0.65, 0.85]
    });
    objects.push({
      id: 'obj_sign',
      label: 'Vibrant Acrylic Storefront Sign',
      confidence: 0.85,
      box: [0.0, 2.1, -1.8, 2.4, 0.15, 0.65],
      size: [2.4, 0.15, 0.65]
    });
  } else {
    // Standard Creator Assets
    objects.push({
      id: 'obj_subject',
      label: 'Primary Character Portrait Mesh',
      confidence: 0.95,
      box: [0.05, -0.1, 0.25, 0.65, 0.65, 1.75],
      size: [0.65, 0.65, 1.75]
    });
    objects.push({
      id: 'obj_backdrop',
      label: 'Studio Matte Background Panel',
      confidence: 0.91,
      box: [0.0, 0.0, -1.5, 3.0, 0.1, 2.2],
      size: [3.0, 0.1, 2.2]
    });
  }

  return objects;
}

/**
 * Triggers simulated step-by-step training updates (COLMAP & Gaussian Splatting)
 * In a real environment, this triggers a webhook call or sends a task to a message queue.
 */
export async function stepTrainingSimulation(kv: any, id: string): Promise<SplatSession | null> {
  const session = await getSession(kv, id);
  if (!session) return null;

  if (session.status === 'completed' || session.status === 'failed') {
    return session;
  }

  const durationMultiplier = session.tier === 'ultra' ? 1.8 : session.tier === 'pro' ? 1.3 : 0.8;

  if (session.status === 'uploaded') {
    session.status = 'colmap_processing';
    session.progress = 15;
    session.metrics.loss = 0.92;
  } else if (session.status === 'colmap_processing') {
    session.status = 'training';
    session.progress = 40;
    session.metrics.psnr = 14.5;
    session.metrics.loss = 0.45;
    session.metrics.activeGaussians = 12500;
  } else if (session.status === 'training') {
    const nextProgress = session.progress + Math.floor(15 * durationMultiplier);
    if (nextProgress >= 95) {
      session.status = 'completed';
      session.progress = 100;
      session.completedAt = Date.now();
      session.metrics.psnr = session.resolution === '4K' ? 31.4 : 27.6;
      session.metrics.loss = 0.04;
      session.metrics.activeGaussians = session.resolution === '4K' ? 185000 : 92000;
      
      // Seed premium resources
      session.hdriUrl = `https://splatready.dev/assets/hdri_${session.id}.png`;
      session.depthMapUrl = `https://splatready.dev/assets/depth_${session.id}.png`;
      session.plyUrl = `https://splatready.dev/assets/model_${session.id}.ply`;
    } else {
      session.progress = nextProgress;
      session.metrics.psnr = parseFloat((14.5 + (session.progress / 100) * 12).toFixed(1));
      session.metrics.loss = parseFloat((0.45 - (session.progress / 100) * 0.4).toFixed(3));
      session.metrics.activeGaussians = Math.floor(12500 + (session.progress / 100) * 80000);
    }
  }

  await saveSession(kv, session);
  return session;
}

/**
 * Handle Telegram Bot API upload integration.
 * In production, it executes an HTTP POST to: https://api.telegram.org/bot<TOKEN>/sendDocument
 */
export async function uploadToTelegramStore(
  botToken: string,
  chatId: string,
  fileName: string,
  fileBuffer: ArrayBuffer
): Promise<string | null> {
  if (!botToken || !chatId) {
    // Return a mocked file ID representing decentralized storage
    return `tg_doc_fallback_${Math.random().toString(36).substring(2, 12)}`;
  }

  try {
    const formData = new FormData();
    formData.append('chat_id', chatId);
    const blob = new Blob([fileBuffer], { type: 'application/octet-stream' });
    formData.append('document', blob, fileName);

    const response = await fetch(`https://api.telegram.org/bot${botToken}/sendDocument`, {
      method: 'POST',
      body: formData
    });

    if (response.ok) {
      const json = await response.json() as any;
      if (json.ok && json.result?.document?.file_id) {
        return json.result.document.file_id;
      }
    }
  } catch {
    // Ignore error, fallback below
  }
  return `tg_doc_fallback_${Math.random().toString(36).substring(2, 12)}`;
}
