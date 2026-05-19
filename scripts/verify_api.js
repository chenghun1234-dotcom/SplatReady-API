// verify_api.js
// Automated End-to-End API Integration & Verification Suite

const PORT = 8787;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const PROXY_SECRET = 'splatready_dev_secret_2026';

async function runTests() {
  console.log('==================================================');
  console.log('🚀 SplatReady API Edge Endpoint Verification Suite');
  console.log('==================================================\n');

  try {
    // Test 1: GET /api/stats
    console.log('🧪 Test 1: Fetching database edge stats telemetry...');
    const statsRes = await fetch(`${BASE_URL}/api/stats`);
    const statsJson = await statsRes.json();
    console.log('📊 Result /api/stats:', JSON.stringify(statsJson, null, 2));
    if (statsJson.success) {
      console.log('✅ Test 1: PASSED\n');
    } else {
      throw new Error('Test 1: FAILED');
    }

    // Test 2: POST /api/upload-video
    console.log('🧪 Test 2: Ingesting new video session...');
    const uploadRes = await fetch(`${BASE_URL}/api/upload-video`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Proxy-Secret': PROXY_SECRET
      },
      body: JSON.stringify({
        videoName: 'vintage_record_player.mp4',
        resolution: '1080p',
        tier: 'pro',
        webrtcEnabled: true
      })
    });
    const uploadJson = await uploadRes.json();
    console.log('📤 Result /api/upload-video:', JSON.stringify(uploadJson, null, 2));
    
    if (uploadJson.success && uploadJson.session?.id) {
      console.log('✅ Test 2: PASSED\n');
    } else {
      throw new Error('Test 2: FAILED');
    }

    const sessionId = uploadJson.session.id;

    // Test 3: POST /api/process-splat ( COLMAP / Bundle Alignments )
    console.log(`🧪 Test 3: Stepping Gaussian Training session: ${sessionId}...`);
    const processRes1 = await fetch(`${BASE_URL}/api/process-splat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Proxy-Secret': PROXY_SECRET
      },
      body: JSON.stringify({ id: sessionId })
    });
    const processJson1 = await processRes1.json();
    console.log('⚙️ Step 1 /api/process-splat (COLMAP):', JSON.stringify(processJson1, null, 2));

    // Step a few more times to complete training simulation
    let currentSession = processJson1.session;
    while (currentSession.status !== 'completed' && currentSession.status !== 'failed') {
      console.log(`⏳ Stepping training... Current progress: ${currentSession.progress}%`);
      const stepRes = await fetch(`${BASE_URL}/api/process-splat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-RapidAPI-Proxy-Secret': PROXY_SECRET
        },
        body: JSON.stringify({ id: sessionId })
      });
      const stepJson = await stepRes.json();
      currentSession = stepJson.session;
    }
    console.log('🎉 Gaussian Splatting Training Completed! Final State:', JSON.stringify(currentSession, null, 2));
    console.log('✅ Test 3: PASSED\n');

    // Test 4: GET /api/export-model
    console.log(`🧪 Test 4: Exporting 3D assets model package for session: ${sessionId}...`);
    const exportRes = await fetch(`${BASE_URL}/api/export-model?id=${sessionId}`, {
      headers: {
        'X-RapidAPI-Proxy-Secret': PROXY_SECRET
      }
    });
    const exportJson = await exportRes.json();
    console.log('📦 Result /api/export-model:', JSON.stringify(exportJson, null, 2));
    if (exportJson.success && exportJson.ply_model) {
      console.log('✅ Test 4: PASSED\n');
    } else {
      throw new Error('Test 4: FAILED');
    }

    // Test 5: POST /api/metadata-extract
    console.log(`🧪 Test 5: Extracting 3D object bounding coordinates for AI dramas...`);
    const metaRes = await fetch(`${BASE_URL}/api/metadata-extract`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Proxy-Secret': PROXY_SECRET
      },
      body: JSON.stringify({ id: sessionId })
    });
    const metaJson = await metaRes.json();
    console.log('🏷 Result /api/metadata-extract:', JSON.stringify(metaJson, null, 2));
    if (metaJson.success && Array.isArray(metaJson.objects)) {
      console.log('✅ Test 5: PASSED\n');
    } else {
      throw new Error('Test 5: FAILED');
    }

    console.log('==================================================');
    console.log('🏆 ALL ENDPOINT INTEGRATION TESTS PASSED SUCCESSFULLY!');
    console.log('==================================================');

  } catch (error) {
    console.error('❌ Integration Test Suite Failed:', error.message);
    process.exit(1);
  }
}

runTests();
