// Preview-only Cloud Tuning & Camera Sync via Firebase Auth (Google Sign-In) + Firestore Enterprise.
// Lazily loads Firebase v11 ESM only in browser preview/sandbox mode so headless sim & offline play never fail.

import { normalizeTuning } from './sim/tuning.mjs';

const FIREBASE_CONFIG = Object.freeze({
  apiKey: 'AIzaSyAtoeOM1dO3NK2WJ6mXF1EcbVe8Gy8YoWY',
  appId: '1:392609368487:web:9d6d80aaf1d106b5aece82',
  authDomain: 'tribal-voyager-vtpdm.firebaseapp.com',
  messagingSenderId: '392609368487',
  projectId: 'tribal-voyager-vtpdm',
  storageBucket: 'tribal-voyager-vtpdm.firebasestorage.app',
  firestoreDatabaseId: 'football-tuner-db',
});

const FB_CDN = 'https://www.gstatic.com/firebasejs/11.6.0';
const COLLECTION = 'tuner_configs';

let sdkPromise = null;
let sdkCtx = null;

function clampNum(v, lo, hi, fallback) {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(lo, Math.min(hi, n)) : fallback;
}

export function normalizeCameraForCloud(raw) {
  const mode = raw?.mode === 'broadcast' ? 'broadcast' : 'parallel';
  return {
    schemaVer: 2,
    mode,
    height: Math.round(clampNum(raw?.height, 0, 20, 10)),
    zoom: Math.round(clampNum(raw?.zoom, 0, 20, 11)),
    trackSpeed: Math.round(clampNum(raw?.trackSpeed, 0, 20, 8)),
    shake: Boolean(raw?.shake),
    playerScale: Number(clampNum(raw?.playerScale, 0.95, 1.35, 1.14).toFixed(2)),
    ballScale: Number(clampNum(raw?.ballScale, 1.0, 2.2, 1.18).toFixed(2)),
  };
}

async function loadFirebaseSdk() {
  if (sdkCtx) return sdkCtx;
  if (!sdkPromise) {
    sdkPromise = (async () => {
      const [appMod, authMod, fsMod] = await Promise.all([
        import(/* @vite-ignore */ `${FB_CDN}/firebase-app.js`),
        import(/* @vite-ignore */ `${FB_CDN}/firebase-auth.js`),
        import(/* @vite-ignore */ `${FB_CDN}/firebase-firestore.js`),
      ]);
      const app = appMod.getApps().length ? appMod.getApp() : appMod.initializeApp(FIREBASE_CONFIG);
      const auth = authMod.getAuth(app);
      const db = fsMod.getFirestore(app, FIREBASE_CONFIG.firestoreDatabaseId);
      sdkCtx = { app, auth, db, authMod, fsMod };
      return sdkCtx;
    })().catch(err => {
      sdkPromise = null;
      throw err;
    });
  }
  return sdkPromise;
}

function logFirestoreError(auth, error, operationType, path) {
  const u = auth?.currentUser;
  const info = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    authInfo: {
      userId: u?.uid ?? null,
      email: u?.email ?? null,
      emailVerified: u?.emailVerified ?? null,
      isAnonymous: u?.isAnonymous ?? null,
      tenantId: u?.tenantId ?? null,
      providerInfo: u?.providerData?.map(p => ({ providerId: p.providerId, email: p.email })) || [],
    },
  };
  console.error('Firestore Error:', JSON.stringify(info));
  return info;
}

export async function initCloudTunerSync({ onState } = {}) {
  try {
    const ctx = await loadFirebaseSdk();
    const { auth, db, authMod, fsMod } = ctx;
    authMod.onAuthStateChanged(auth, async user => {
      if (!user) {
        onState?.({ signedIn: false, user: null, config: null });
        return;
      }
      const docPath = `${COLLECTION}/${user.uid}`;
      try {
        const ref = fsMod.doc(db, COLLECTION, user.uid);
        const snap = await fsMod.getDoc(ref);
        const data = snap.exists() ? snap.data() : null;
        onState?.({ signedIn: true, user, config: data });
      } catch (err) {
        logFirestoreError(auth, err, 'get', docPath);
        onState?.({ signedIn: true, user, config: null, error: err });
      }
    });
    return true;
  } catch (err) {
    console.warn('Cloud tuner SDK unavailable (offline fallback active):', err);
    onState?.({ signedIn: false, offline: true, error: err });
    return false;
  }
}

export async function saveCloudTunerConfig({ tuning, camera, preset = 'peak_mci_ars', label = 'V1.1 预览调参' }) {
  // Firebase Auth authorizes localhost (not 127.0.0.1)
  if (typeof window !== 'undefined' && window.location?.hostname === '127.0.0.1') {
    const u = new URL(window.location.href);
    u.hostname = 'localhost';
    window.location.replace(u.toString());
    return { redirected: true };
  }
  const ctx = await loadFirebaseSdk();
  const { auth, db, authMod, fsMod } = ctx;

  let user = auth.currentUser;
  if (!user) {
    const provider = new authMod.GoogleAuthProvider();
    const cred = await authMod.signInWithPopup(auth, provider);
    user = cred.user;
  }
  if (!user?.uid) throw new Error('Google 登录未完成，请重试');

  const docPath = `${COLLECTION}/${user.uid}`;
  const ref = fsMod.doc(db, COLLECTION, user.uid);
  const normTuning = normalizeTuning(tuning);
  const normCamera = normalizeCameraForCloud(camera);
  const safePreset = String(preset || 'peak_mci_ars').slice(0, 64);
  const safeLabel = String(label || 'V1.1 预览调参').slice(0, 120);
  const nowMs = Date.now();

  try {
    const existing = await fsMod.getDoc(ref);
    if (existing.exists()) {
      const prev = existing.data();
      await fsMod.setDoc(ref, {
        ownerId: user.uid,
        preset: safePreset,
        label: safeLabel,
        tuning: normTuning,
        camera: normCamera,
        updatedAtMs: nowMs,
        createdAt: prev.createdAt || fsMod.serverTimestamp(),
        updatedAt: fsMod.serverTimestamp(),
      });
    } else {
      await fsMod.setDoc(ref, {
        ownerId: user.uid,
        preset: safePreset,
        label: safeLabel,
        tuning: normTuning,
        camera: normCamera,
        updatedAtMs: nowMs,
        createdAt: fsMod.serverTimestamp(),
        updatedAt: fsMod.serverTimestamp(),
      });
    }
    return { ok: true, uid: user.uid, email: user.email || '', updatedAtMs: nowMs, tuning: normTuning, camera: normCamera };
  } catch (err) {
    logFirestoreError(auth, err, 'write', docPath);
    throw err;
  }
}
