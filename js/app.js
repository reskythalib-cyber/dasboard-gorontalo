import { createClient, SupabaseClient } from 'https://esm.sh/@supabase/supabase-js@2';

export const corsHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type, x-session-token, x-bridge-secret',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
};

export function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json; charset=utf-8' },
  });
}

export function getSupabaseAdmin(): SupabaseClient {
  const url = Deno.env.get('SUPABASE_URL') ?? '';
  const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  if (!url || !key) {
    throw new Error('SUPABASE_URL atau SUPABASE_SERVICE_ROLE_KEY belum dikonfigurasi di Supabase Secrets.');
  }
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

// ============================================================================
// WITA (UTC+8) DATE HELPERS
// ============================================================================
export function nowWitaDate(): Date {
  return new Date(Date.now() + 8 * 3600 * 1000);
}

export function formatWita(dateObj: Date, fmt: 'dd/MM/yyyy' | 'HH:mm:ss' | 'dd/MM/yyyy HH:mm' | 'dd/MM/yyyy HH:mm:ss' | 'yyyy-MM-dd' | 'yyyy-MM'): string {
  const w = new Date(dateObj.getTime() + 8 * 3600 * 1000);
  const yyyy = w.getUTCFullYear();
  const MM = String(w.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(w.getUTCDate()).padStart(2, '0');
  const HH = String(w.getUTCHours()).padStart(2, '0');
  const mm = String(w.getUTCMinutes()).padStart(2, '0');
  const ss = String(w.getUTCSeconds()).padStart(2, '0');

  if (fmt === 'yyyy-MM') return `${yyyy}-${MM}`;
  if (fmt === 'yyyy-MM-dd') return `${yyyy}-${MM}-${dd}`;
  if (fmt === 'dd/MM/yyyy') return `${dd}/${MM}/${yyyy}`;
  if (fmt === 'HH:mm:ss') return `${HH}:${mm}:${ss}`;
  if (fmt === 'dd/MM/yyyy HH:mm') return `${dd}/${MM}/${yyyy} ${HH}:${mm}`;
  return `${dd}/${MM}/${yyyy} ${HH}:${mm}:${ss}`;
}

export function parseDateAny(str: unknown): Date | null {
  if (!str) return null;
  if (str instanceof Date) return isNaN(str.getTime()) ? null : str;
  const raw = String(str).trim();
  if (!raw) return null;
  const datePart = raw.split(' ')[0];

  if (datePart.includes('/')) {
    const p = datePart.split('/');
    if (p.length === 3) {
      const p0 = parseInt(p[0], 10);
      const p1 = parseInt(p[1], 10);
      const p2 = parseInt(p[2], 10);
      let y = 0, m = 0, d = 0;
      if (p[0].length === 4) {
        y = p0; m = p1 - 1; d = p2;
      } else {
        y = p2;
        if (p0 > 12 && p1 <= 12) {
          d = p0; m = p1 - 1;
        } else if (p1 > 12 && p0 <= 12) {
          m = p0 - 1; d = p1;
        } else {
          // Format baku Google Sheets: M/D/YYYY
          m = p0 - 1; d = p1;
        }
      }
      const dt = new Date(Date.UTC(y, m, d, 4, 0, 0));
      return isNaN(dt.getTime()) ? null : dt;
    }
  } else if (datePart.includes('-')) {
    const p2 = datePart.split('-');
    if (p2.length === 3) {
      if (p2[0].length === 4) {
        const dt2 = new Date(Date.UTC(parseInt(p2[0], 10), parseInt(p2[1], 10) - 1, parseInt(p2[2], 10), 4, 0, 0));
        return isNaN(dt2.getTime()) ? null : dt2;
      } else {
        const dt3 = new Date(Date.UTC(parseInt(p2[2], 10), parseInt(p2[1], 10) - 1, parseInt(p2[0], 10), 4, 0, 0));
        return isNaN(dt3.getTime()) ? null : dt3;
      }
    }
  }

  const parsed = new Date(raw);
  return isNaN(parsed.getTime()) ? null : parsed;
}

export function getWitaDayParts(dateObj: Date): { year: number; month: number; day: number; dow: number } {
  const w = new Date(dateObj.getTime() + 8 * 3600 * 1000);
  return {
    year: w.getUTCFullYear(),
    month: w.getUTCMonth() + 1,
    day: w.getUTCDate(),
    dow: w.getUTCDay(),
  };
}

export function isSameDayWita(dateInput: unknown, targetDateObj: Date): boolean {
  if (!dateInput || !targetDateObj) return false;
  const d = parseDateAny(dateInput);
  if (!d) return false;
  const a = getWitaDayParts(d);
  const b = getWitaDayParts(targetDateObj);
  return a.day === b.day && a.month === b.month && a.year === b.year;
}

// ============================================================================
// ID, SIMILARITY, DISTANCE, DRIVE URL & HEADER NORMALIZATION
// ============================================================================
export function isValidId(idVal: unknown): boolean {
  if (idVal === null || idVal === undefined) return false;
  const str = String(idVal).trim().replace(/['"`\s]/g, '');
  if (!str || str === '-' || str === 'null' || str === 'undefined' || str === '0' || str === '00' || str === '000') return false;
  const numericOnly = str.replace(/[^0-9]/g, '');
  if (!numericOnly) return false;
  const num = parseInt(numericOnly, 10);
  return !isNaN(num) && num > 0;
}

export function normalizeNumericId(rawId: unknown): string {
  if (!isValidId(rawId)) return '';
  return String(rawId).trim().replace(/['"`\s]/g, '').replace(/[^0-9]/g, '');
}

export function cleanGoogleDriveUrl(url: unknown): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (trimmed === '-' || trimmed === '') return '';
  if (trimmed.includes('lh3.googleusercontent.com/d/')) return trimmed;

  if (trimmed.includes('drive.google.com') || trimmed.includes('docs.google.com')) {
    const idMatch =
      trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]{20,})/) ||
      trimmed.match(/id=([a-zA-Z0-9_-]{20,})/) ||
      trimmed.match(/\/d\/([a-zA-Z0-9_-]{20,})/);
    if (idMatch && idMatch[1]) {
      const lower = trimmed.toLowerCase();
      const isMedia =
        lower.includes('video') || lower.includes('.mp4') || lower.includes('.webm') ||
        lower.includes('.mov') || lower.includes('.3gp') || lower.includes('.mp3') ||
        lower.includes('.wav') || lower.includes('.m4a');
      if (isMedia) return `https://drive.google.com/file/d/${idMatch[1]}/preview`;
      return `https://lh3.googleusercontent.com/d/${idMatch[1]}`;
    }
  }
  return trimmed;
}

export function calculateNameSimilarity(str1: unknown, str2: unknown): number {
  const s1 = String(str1 || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');
  const s2 = String(str2 || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');
  if (!s1 || !s2) return 0;
  if (s1 === s2) return 1.0;

  const longer = s1.length > s2.length ? s1 : s2;
  const shorter = s1.length > s2.length ? s2 : s1;
  const longerLength = longer.length;
  if (longerLength === 0) return 1.0;
  if ((longerLength - shorter.length) / longerLength > 0.30) return 0;

  const costs: number[] = [];
  for (let i = 0; i <= longer.length; i++) {
    let lastValue = i;
    for (let j = 0; j <= shorter.length; j++) {
      if (i === 0) costs[j] = j;
      else if (j > 0) {
        let newValue = costs[j - 1];
        if (longer.charAt(i - 1) !== shorter.charAt(j - 1)) {
          newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
        }
        costs[j - 1] = lastValue;
        lastValue = newValue;
      }
    }
    if (i > 0) costs[shorter.length] = lastValue;
  }
  return (longerLength - costs[shorter.length]) / longerLength;
}

export function calculateDistanceMeters(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371000;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function maskEmail(email: string): string {
  if (!email || !email.includes('@')) return email || '';
  const [name, domain] = email.split('@');
  if (name.length <= 2) return `${name.charAt(0)}*@${domain}`;
  return `${name.charAt(0)}***${name.charAt(name.length - 1)}@${domain}`;
}

// ============================================================================
// SECURITY: HMAC SESSION TOKEN & PASSWORD HASHING
// ============================================================================
function getTokenSecret(): string {
  return Deno.env.get('SESSION_SECRET') || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || 'zettbos-fallback-secret';
}

export async function sha256Hex(input: string): Promise<string> {
  const enc = new TextEncoder().encode(input);
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function signSessionToken(user: { nik: string; role: string; name: string; point: string; area: string }): Promise<string> {
  const payloadObj = {
    nik: user.nik,
    role: user.role,
    name: user.name,
    point: user.point,
    area: user.area,
    exp: Date.now() + 7 * 24 * 3600 * 1000,
  };
  const payloadB64 = btoa(unescape(encodeURIComponent(JSON.stringify(payloadObj))));
  const sig = await sha256Hex(`${payloadB64}.${getTokenSecret()}`);
  return `${payloadB64}.${sig}`;
}

export async function verifySessionToken(token: string | null): Promise<{ nik: string; role: string; name: string; point: string; area: string } | null> {
  if (!token || !token.includes('.')) return null;
  try {
    const [payloadB64, sig] = token.split('.');
    const expected = await sha256Hex(`${payloadB64}.${getTokenSecret()}`);
    if (sig !== expected) return null;
    const obj = JSON.parse(decodeURIComponent(escape(atob(payloadB64))));
    if (!obj || !obj.nik || (obj.exp && Date.now() > obj.exp)) return null;
    return obj;
  } catch {
    return null;
  }
}

// ============================================================================
// ROW RESOLVERS & DATASET READERS
// ============================================================================
export type AnyRow = Record<string, unknown>;

export async function getRawSheetDataset(
  sb: SupabaseClient,
  sheetKey: string,
): Promise<{ rows: AnyRow[]; headers: string[]; lastSyncedAt: string | null; lastSheetModified: string }> {
  const { data: meta } = await sb
    .from('sheet_datasets')
    .select('headers, row_count, last_synced_at, last_sheet_modified')
    .eq('sheet_key', sheetKey)
    .maybeSingle();

  const allRows: AnyRow[] = [];
  const pageSize = 1000;
  const knownCount = Number(meta?.row_count || 0);

  const fetchPage = async (from: number) => {
    const { data, error } = await sb
      .from('sheet_records')
      .select('row_data, row_index')
      .eq('sheet_key', sheetKey)
      .order('row_index', { ascending: true })
      .range(from, from + pageSize - 1);
    if (error) throw new Error(`Gagal membaca sheet_records (${sheetKey}): ${error.message}`);
    return data || [];
  };

  if (knownCount > pageSize) {
    const offsets: number[] = [];
    for (let f = 0; f < knownCount; f += pageSize) offsets.push(f);
    const pages = await Promise.all(offsets.map((off) => fetchPage(off)));
    for (const data of pages) {
      for (const item of data) {
        const r = (item.row_data || {}) as AnyRow;
        r['_rowIndex'] = item.row_index;
        allRows.push(r);
      }
    }
    let nextFrom = offsets[offsets.length - 1] + pageSize;
    let lastPageLen = pages[pages.length - 1]?.length || 0;
    while (lastPageLen === pageSize) {
      const extra = await fetchPage(nextFrom);
      for (const item of extra) {
        const r = (item.row_data || {}) as AnyRow;
        r['_rowIndex'] = item.row_index;
        allRows.push(r);
      }
      lastPageLen = extra.length;
      nextFrom += pageSize;
    }
  } else {
    let from = 0;
    while (true) {
      const data = await fetchPage(from);
      if (data.length === 0) break;
      for (const item of data) {
        const r = (item.row_data || {}) as AnyRow;
        r['_rowIndex'] = item.row_index;
        allRows.push(r);
      }
      if (data.length < pageSize) break;
      from += pageSize;
    }
  }

  return {
    rows: allRows,
    headers: Array.isArray(meta?.headers) ? (meta.headers as string[]) : [],
    lastSyncedAt: meta?.last_synced_at ?? null,
    lastSheetModified: meta?.last_sheet_modified ?? '',
  };
}

export function resolveRowApproveDate(r: AnyRow): string {
  const candidates = [
    r.tanggal_approve_uk, r['Tanggal Approve UK'], r['Tanggal Aprove UK'],
    r['Tgl Approve UK'], r['Tgl Aprove UK'], r['Tanggal Approval UK'],
    r.tanggalaproveuk, r.tglapproveuk, r.tglaproveuk, r.tanggalapprovaluk,
    r.approveuk, r.aproveuk,
  ];
  for (const c of candidates) {
    if (c !== undefined && c !== null && String(c).trim() !== '') return String(c);
  }
  for (const k of Object.keys(r)) {
    const kl = k.toLowerCase().replace(/[^a-z0-9]/g, '');
    if ((kl.includes('approveuk') || kl.includes('aproveuk') || kl.includes('approvaluk')) && String(r[k] ?? '').trim() !== '') {
      return String(r[k]);
    }
  }
  return String(r.disbursement_date || r.tanggal || r['_raw_8'] || '');
}

export function resolveRowStatusCair(r: AnyRow): string {
  const candidates = [r.status_cair, r['Status Cair'], r['Status Pencairan'], r.statuscair, r.statuspencairan, r.stcair];
  for (const c of candidates) {
    if (c !== undefined && c !== null && String(c).trim() !== '') return String(c).trim();
  }
  for (const k of Object.keys(r)) {
    const kl = k.toLowerCase().replace(/[^a-z0-9]/g, '');
    if ((kl === 'statuscair' || kl === 'statuspencairan' || kl === 'stcair') && String(r[k] ?? '').trim() !== '') {
      return String(r[k]).trim();
    }
  }
  return String(r['_raw_14'] || '').trim();
}

export function resolveRowBpName(r: AnyRow): string {
  const candidates = [r.bp, r.bpbm, r['BP'], r['Nama BP'], r['BP / BM'], r['Agent Fullname'], r.agent_fullname, r.namabp, r.nama];
  for (const c of candidates) {
    if (c !== undefined && c !== null && String(c).trim() !== '') return String(c).trim();
  }
  for (const k of Object.keys(r)) {
    const kl = k.toLowerCase().replace(/[^a-z0-9]/g, '');
    if ((kl === 'bp' || kl === 'namabp' || kl === 'bpbm' || kl === 'agentfullname') && String(r[k] ?? '').trim() !== '') {
      return String(r[k]).trim();
    }
  }
  return String(r['_raw_13'] || '').trim();
}

export function resolveRowPointName(r: AnyRow): string {
  const candidates = [r.point, r.branch, r.cabang, r['Point'], r['Branch']];
  for (const c of candidates) {
    if (c !== undefined && c !== null && String(c).trim() !== '') return String(c).trim();
  }
  for (const k of Object.keys(r)) {
    const kl = k.toLowerCase().replace(/[^a-z0-9]/g, '');
    if ((kl === 'point' || kl === 'branch' || kl === 'cabang') && String(r[k] ?? '').trim() !== '') {
      return String(r[k]).trim();
    }
  }
  return String(r['_raw_2'] || '').trim();
}

export function resolveRowAreaName(r: AnyRow, resolvedPoint: string): string {
  let ar = String(r.area || r.wilayah || r['Area'] || r['Wilayah'] || '').trim();
  if (!ar && resolvedPoint) {
    const ptLower = resolvedPoint.toLowerCase();
    if (ptLower.includes('kota tengah') || ptLower.includes('tibawa') || ptLower.includes('limboto') || ptLower.includes('batudaa') || ptLower.includes('boliyohuto')) {
      ar = 'Gorontalo';
    } else if (ptLower.includes('kabila') || ptLower.includes('suwawa') || ptLower.includes('pantai') || ptLower.includes('timur') || ptLower.includes('barat')) {
      ar = 'Bone Bolango';
    } else if (ptLower.includes('marisa') || ptLower.includes('paguat') || ptLower.includes('tilamuta') || ptLower.includes('paguyaman') || ptLower.includes('popayato')) {
      ar = 'Boalemo';
    } else if (ptLower.includes('atinggola') || ptLower.includes('kwandang') || ptLower.includes('tolinggula') || ptLower.includes('bintauna') || ptLower.includes('kaidipang') || ptLower.includes('sumalata')) {
      ar = 'Gorontalo Utara';
    }
  }
  return ar || String(r['_raw_1'] || '').trim();
}

export function resolveRowMonth(r: AnyRow): number | null {
  const mVal = r.month || r['month'] || r['Month'] || r.bulan || r['bulan'] || r['Bulan'] || r['_raw_9'] || '';
  if (mVal !== undefined && mVal !== null && String(mVal).trim() !== '') {
    const mNum = parseInt(String(mVal).replace(/[^0-9]/g, ''), 10);
    if (!isNaN(mNum) && mNum >= 1 && mNum <= 12) return mNum;
    const mStr = String(mVal).trim().toLowerCase();
    const mMap: Array<[string, number]> = [
      ['jan', 1], ['feb', 2], ['mar', 3], ['apr', 4], ['mei', 5], ['may', 5],
      ['jun', 6], ['jul', 7], ['agu', 8], ['aug', 8], ['sep', 9],
      ['okt', 10], ['oct', 10], ['nov', 11], ['des', 12], ['dec', 12],
    ];
    for (const [k, num] of mMap) {
      if (mStr.includes(k)) return num;
    }
  }
  return null;
}

export function getRowDateTimeMs(row: AnyRow): number {
  if (!row) return 0;
  const dStr = row.tanggal || row.disbursement_date || row.tanggal_approve_uk || row.waktu || row.submittedat || row.timestamp || row['_raw_12'] || row['_raw_0'] || '';
  const tStr = row.waktu || row['_raw_13'] || row['_raw_1'] || '';
  const dt = parseDateAny(dStr);
  let ms = dt ? dt.getTime() : 0;
  if (tStr && String(tStr).includes(':')) {
    const tp = String(tStr).split(':');
    ms += (parseInt(tp[0], 10) || 0) * 3600000 + (parseInt(tp[1], 10) || 0) * 60000;
  }
  return ms;
}

export function extractMajelisFromRow(r: AnyRow): string {
  const cands = [r.majelis_name, r.nama_majelis, r.majelis, r['nama majelis'], r['majelis name'], r.group_name];
  for (const c of cands) if (c) return String(c).trim();
  for (const k of Object.keys(r)) {
    if (k.toLowerCase().includes('majelis') && r[k]) return String(r[k]).trim();
  }
  return '';
}

export function extractPhoneFromRow(r: AnyRow): string {
  const cands = [r.no_hp, r.nohp, r.no_telp, r.notelp, r.nomor_hp, r.nomor_telepon, r.no_telepon, r.phone, r.phone_no];
  for (const c of cands) if (c) return String(c).trim();
  for (const k of Object.keys(r)) {
    const lk = k.toLowerCase();
    if ((lk.includes('hp') || lk.includes('telp') || lk.includes('phone')) && r[k]) return String(r[k]).trim();
  }
  return '';
}

export function extractHariFromRow(r: AnyRow): string {
  const cands = [r.hari_kumpulan, r.harikumpulan, r.hari, r.meeting_day, r.meetingday, r['hari kumpulan']];
  for (const c of cands) if (c) return String(c).trim();
  for (const k of Object.keys(r)) {
    if (k.toLowerCase().includes('hari') && r[k]) return String(r[k]).trim();
  }
  return '';
}

export function extractBpFromRow(r: AnyRow): string {
  const cands = [r.nama_bp, r.namabp, r.bp, r.petugas, r.petugas_bp, r.fo, r.nama_fo];
  for (const c of cands) if (c) return String(c).trim();
  for (const k of Object.keys(r)) {
    const lk = k.toLowerCase();
    if ((lk === 'bp' || lk === 'fo' || lk.includes('petugas') || lk.includes('nama bp') || lk.includes('nama fo')) && r[k]) {
      return String(r[k]).trim();
    }
  }
  return '';
}

// ============================================================================
// GAS BRIDGE CALLER & WRITE-THROUGH MIRROR QUEUE
// ============================================================================
export async function callGasBridge(action: string, payload: Record<string, unknown>): Promise<AnyRow> {
  const bridgeUrl = Deno.env.get('GAS_BRIDGE_URL') ?? '';
  const bridgeSecret = Deno.env.get('GAS_BRIDGE_SECRET') ?? '';
  if (!bridgeUrl) {
    return { status: 'skipped', message: 'GAS_BRIDGE_URL belum dikonfigurasi.' };
  }

  const res = await fetch(bridgeUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ secret: bridgeSecret, action, ...payload }),
  });

  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { status: res.ok ? 'success' : 'error', raw: text.slice(0, 300) };
  }
}

export async function enqueueAndMirror(
  sb: SupabaseClient,
  targetSheet: string,
  operation: 'INSERT' | 'UPDATE' | 'DELETE' | 'REPLACE_RENEWAL',
  recordKey: string,
  payload: Record<string, unknown>,
): Promise<void> {
  const { data: qRow } = await sb
    .from('sync_queue')
    .insert({ target_sheet: targetSheet, operation, record_key: recordKey, payload, status: 'pending' })
    .select('id')
    .single();

  try {
    const bridgeRes = await callGasBridge('mirror_write', {
      targetSheet,
      operation,
      recordKey,
      payload,
    });
    if (bridgeRes && bridgeRes.status === 'success' && qRow?.id) {
      await sb
        .from('sync_queue')
        .update({ status: 'done', processed_at: new Date().toISOString() })
        .eq('id', qRow.id);
    }
  } catch (err) {
    if (qRow?.id) {
      await sb
        .from('sync_queue')
        .update({ attempts: 1, last_error: String(err).slice(0, 250) })
        .eq('id', qRow.id);
    }
  }
}
