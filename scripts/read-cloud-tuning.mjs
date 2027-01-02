#!/usr/bin/env node
// Reads the user's latest saved preview tuning & camera configuration directly from
// Google Cloud Firestore Enterprise (database: football-tuner-db) using gcloud ADC/access token.
// Zero copy-paste required: any simulation script can import or invoke this CLI!

import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

function decodeFirestoreValue(v) {
  if (!v || typeof v !== 'object') return null;
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return Number(v.doubleValue);
  if ('booleanValue' in v) return Boolean(v.booleanValue);
  if ('timestampValue' in v) return v.timestampValue;
  if ('nullValue' in v) return null;
  if ('arrayValue' in v) return (v.arrayValue.values || []).map(decodeFirestoreValue);
  if ('mapValue' in v) {
    const out = {};
    for (const [k, val] of Object.entries(v.mapValue.fields || {})) {
      out[k] = decodeFirestoreValue(val);
    }
    return out;
  }
  return null;
}

export async function fetchLatestCloudTuning(rootDir = process.cwd()) {
  const cfgPath = path.join(rootDir, 'firebase-applet-config.json');
  if (!fs.existsSync(cfgPath)) return null;
  const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
  const projectId = cfg.projectId;
  const dbId = cfg.firestoreDatabaseId || 'football-tuner-db';
  if (!projectId) return null;

  const token = execSync('gcloud auth print-access-token --quiet', { encoding: 'utf8' }).trim();
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/${encodeURIComponent(dbId)}/documents/tuner_configs?pageSize=20`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`Firestore read failed (${res.status}): ${txt.slice(0, 300)}`);
  }
  const json = await res.json();
  const docs = (json.documents || []).map(doc => {
    const data = {};
    for (const [k, v] of Object.entries(doc.fields || {})) data[k] = decodeFirestoreValue(v);
    data._docId = doc.name.split('/').pop();
    return data;
  });
  docs.sort((a, b) => Number(b.updatedAtMs || 0) - Number(a.updatedAtMs || 0));
  return docs[0] || null;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  fetchLatestCloudTuning()
    .then(doc => {
      if (!doc) {
        console.log(JSON.stringify({ found: false, message: 'No cloud tuner config saved yet.' }, null, 2));
      } else {
        console.log(JSON.stringify({ found: true, ...doc }, null, 2));
      }
    })
    .catch(err => {
      console.error(err.message || err);
      process.exit(1);
    });
}
