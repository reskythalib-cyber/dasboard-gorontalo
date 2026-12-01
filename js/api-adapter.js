/**
 * ============================================================================
 * API ADAPTER: PENGGANTI google.script.run -> SUPABASE EDGE FUNCTION
 * ============================================================================
 * Dilengkapi High-Concurrency Safeguard untuk 100+ User Publik Bersamaan:
 * - In-Flight Request Deduplication (anti double-fetch / anti thundering-herd)
 * - IndexedDB Stale-While-Revalidate (SWR) Cache (<50ms buka ulang / refresh)
 * - Auto Retry (hanya Read-Only) + Timeout Guard 30s
 */
(function () {
  var RPC_METHODS = [
    'loginUser', 'registerUser', 'forgotPassword', 'verifyOtpAndResetPassword',
    'requestOtpForProfileUpdate', 'updateUserProfile', 'getUserMppProfile', 'uploadFotoProfil',
    'updateHeartbeat', 'getOnlineUsers', 'getAllUsersOnlineStatus', 'getTrackingData',
    'getGlobalChatMessages', 'markChatMessagesAsRead', 'sendGlobalMessage', 'deleteGlobalMessage',
    'getData', 'deleteHasilInputanRow',
    'getPerformaKpPerWeekSummary', 'getApprovalMatrixSummary', 'getPerformaPencapaianSummary',
    'getDailyBPSummary', 'getBPList', 'getBPListByPoint', 'getMasterPoints',
    'uploadBahanKunjungan', 'getBahanKunjunganAuditTrail', 'getLeadsMitraOptions', 'getMasterLeadsWaData',
    'getKunjunganPlanData', 'saveKunjunganPlan', 'deleteKunjunganPlan', 'updateKunjunganPlan', 'updateKunjunganPlanFeedback',
    'getPostDisbData', 'verifyPostDisb', 'unverifyPostDisb',
    'getAbsensiUserState', 'submitAbsensi', 'getAbsensiSummaryReport', 'getAbsensiDetailByUser', 'deleteAbsensiRecord',
    'getLandingPageData', 'saveLandingHeroConfig', 'saveLandingPagePost', 'deleteLandingPagePost',
    'askOnlineAiAssistant', 'getSyncStatus', 'triggerManualSync'
  ];

  var READ_DEDUP_ACTIONS = new Set([
    'getData', 'getPerformaKpPerWeekSummary', 'getApprovalMatrixSummary', 'getPerformaPencapaianSummary',
    'getDailyBPSummary', 'getBPList', 'getBPListByPoint', 'getMasterPoints', 'getKunjunganPlanData',
    'getPostDisbData', 'getAbsensiSummaryReport', 'getLandingPageData', 'getOnlineUsers',
    'getAllUsersOnlineStatus', 'getGlobalChatMessages', 'getSyncStatus', 'getLeadsMitraOptions',
    'getBahanKunjunganAuditTrail', 'getTrackingData', 'getAbsensiUserState', 'getAbsensiDetailByUser',
    'getMasterLeadsWaData', 'getUserMppProfile'
  ]);

  var SWR_CACHE_ACTIONS = new Set([
    'getData', 'getPerformaKpPerWeekSummary', 'getApprovalMatrixSummary', 'getPerformaPencapaianSummary',
    'getDailyBPSummary', 'getBPList', 'getMasterPoints', 'getKunjunganPlanData',
    'getPostDisbData', 'getAbsensiSummaryReport', 'getLandingPageData'
  ]);

  var WRITE_INVALIDATE_ACTIONS = new Set([
    'saveKunjunganPlan', 'deleteKunjunganPlan', 'updateKunjunganPlan', 'updateKunjunganPlanFeedback',
    'verifyPostDisb', 'unverifyPostDisb', 'submitAbsensi', 'deleteAbsensiRecord',
    'saveLandingHeroConfig', 'saveLandingPagePost', 'deleteLandingPagePost',
    'uploadBahanKunjungan', 'triggerManualSync', 'updateUserProfile', 'uploadFotoProfil'
  ]);

  var IN_FLIGHT_MAP = {};
  var SWR_TTL_MS = 30 * 60 * 1000;
  var DB_NAME = 'zettbos_swr_v1';
  var STORE_NAME = 'rpc_cache';
  var dbPromise = null;

  function openSwrDb() {
    if (dbPromise) return dbPromise;
    if (typeof indexedDB === 'undefined') return Promise.resolve(null);
    dbPromise = new Promise(function (resolve) {
      try {
        var req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = function () {
          var db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'k' });
          }
        };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { resolve(null); };
      } catch (e) {
        resolve(null);
      }
    });
    return dbPromise;
  }

  function swrGet(key) {
    return openSwrDb().then(function (db) {
      if (!db) return null;
      return new Promise(function (resolve) {
        try {
          var tx = db.transaction(STORE_NAME, 'readonly');
          var req = tx.objectStore(STORE_NAME).get(key);
          req.onsuccess = function () {
            var val = req.result;
            if (!val || (Date.now() - val.ts > SWR_TTL_MS)) resolve(null);
            else resolve(val);
          };
          req.onerror = function () { resolve(null); };
        } catch (e) { resolve(null); }
      });
    });
  }

  function swrSet(key, result, fp) {
    return openSwrDb().then(function (db) {
      if (!db) return;
      try {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({ k: key, ts: Date.now(), fp: fp, result: result });
      } catch (e) {}
    });
  }

  window.clearZettSwrCache = function (actionPrefix) {
    return openSwrDb().then(function (db) {
      if (!db) return;
      try {
        var tx = db.transaction(STORE_NAME, 'readwrite');
        var store = tx.objectStore(STORE_NAME);
        if (!actionPrefix) {
          store.clear();
          return;
        }
        var curReq = store.openCursor();
        curReq.onsuccess = function (ev) {
          var cursor = ev.target.result;
          if (!cursor) return;
          if (String(cursor.key || '').indexOf(actionPrefix) !== -1) cursor.delete();
          cursor.continue();
        };
      } catch (e) {}
    });
  };

  function computeFp(val) {
    try {
      var s = JSON.stringify(val);
      var h = 5381;
      for (var i = 0; i < s.length; i += Math.max(1, Math.floor(s.length / 256))) {
        h = ((h << 5) + h) ^ s.charCodeAt(i);
      }
      return s.length + ':' + (h >>> 0).toString(36);
    } catch (e) {
      return String(Date.now());
    }
  }

  function buildCacheKey(action, args) {
    var u = window.currentUser || {};
    var uScope = (u.nik || 'guest') + '|' + (u.role || 'guest') + '|' + (u.point || '');
    var safeArgs = (args || []).map(function (a) {
      if (a && typeof a === 'object' && a.nik && a.role) return '@SESSION@';
      return a;
    });
    return uScope + '|' + action + '|' + JSON.stringify(safeArgs);
  }

  function executeFetchWithRetry(apiUrl, headers, payloadStr, canRetry, attempt) {
    var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, 30000) : null;

    return fetch(apiUrl, {
      method: 'POST',
      headers: headers,
      body: payloadStr,
      signal: controller ? controller.signal : undefined
    })
      .then(function (res) {
        if (timer) clearTimeout(timer);
        if ((res.status === 429 || res.status === 502 || res.status === 503 || res.status === 504) && canRetry && attempt < 2) {
          var delay = (attempt === 0 ? 550 : 1400) + Math.floor(Math.random() * 400);
          return new Promise(function (resolve) { setTimeout(resolve, delay); }).then(function () {
            return executeFetchWithRetry(apiUrl, headers, payloadStr, canRetry, attempt + 1);
          });
        }
        return res.text().then(function (txt) {
          var data = null;
          try { data = JSON.parse(txt); } catch (e) {}
          if (!res.ok || !data || data.ok === false || !Object.prototype.hasOwnProperty.call(data, 'result')) {
            var errMsg = (data && (data.message || data.msg || data.error))
              ? (data.message || data.msg || data.error)
              : ('Server error HTTP ' + res.status);
            throw new Error(errMsg);
          }
          return data;
        });
      })
      .catch(function (err) {
        if (timer) clearTimeout(timer);
        var isNetErr = err && (err.name === 'TypeError' || String(err).indexOf('Failed to fetch') !== -1);
        if (isNetErr && canRetry && attempt < 2) {
          var delay2 = (attempt === 0 ? 650 : 1500) + Math.floor(Math.random() * 400);
          return new Promise(function (resolve) { setTimeout(resolve, delay2); }).then(function () {
            return executeFetchWithRetry(apiUrl, headers, payloadStr, canRetry, attempt + 1);
          });
        }
        throw err;
      });
  }

  function callEdgeApi(action, args, successCb, failureCb) {
    var cfg = window.ZETTBOS_CONFIG || {};
    var apiUrl = String(cfg.API_URL || '').trim();
    var anonKey = String(cfg.SUPABASE_ANON_KEY || '').trim();

    if (!apiUrl || apiUrl.indexOf('YOUR_PROJECT_REF') !== -1) {
      var cfgErr = new Error('Konfigurasi Supabase belum diisi pada frontend/js/config.js (API_URL).');
      if (typeof failureCb === 'function') failureCb(cfgErr);
      else if (typeof successCb === 'function') successCb({ status: 'error', message: cfgErr.message });
      return;
    }

    var headers = { 'Content-Type': 'application/json' };
    if (anonKey && anonKey.indexOf('YOUR_SUPABASE') === -1) {
      headers['apikey'] = anonKey;
      headers['Authorization'] = 'Bearer ' + anonKey;
    }
    var token = localStorage.getItem('zettbos_session_token');
    if (token) headers['x-session-token'] = token;

    var bypassSwr = !!window.__zettBypassSwrOnce;
    if (bypassSwr && SWR_CACHE_ACTIONS.has(action)) {
      window.__zettBypassSwrOnce = false;
    }

    var canDedup = READ_DEDUP_ACTIONS.has(action);
    var canSwr = SWR_CACHE_ACTIONS.has(action) && !bypassSwr;
    var reqKey = canDedup ? buildCacheKey(action, args) : '';

    var deliveredCache = false;
    var cachedFp = '';

    if (canSwr && typeof successCb === 'function') {
      swrGet(reqKey).then(function (entry) {
        if (entry && entry.result && !entry.result.restricted && !entry.result.isGuest) {
          deliveredCache = true;
          cachedFp = entry.fp || '';
          try { successCb(entry.result); } catch (e) {}
        }
      });
    }

    var fetchPromise;
    if (canDedup && IN_FLIGHT_MAP[reqKey]) {
      fetchPromise = IN_FLIGHT_MAP[reqKey];
    } else {
      var payloadStr = JSON.stringify({ action: action, args: args });
      fetchPromise = executeFetchWithRetry(apiUrl, headers, payloadStr, canDedup, 0)
        .finally(function () {
          if (canDedup) delete IN_FLIGHT_MAP[reqKey];
        });
      if (canDedup) IN_FLIGHT_MAP[reqKey] = fetchPromise;
    }

    fetchPromise
      .then(function (data) {
        var result = data.result;
        if (action === 'loginUser' && result && result.status === 'success' && result.sessionToken) {
          localStorage.setItem('zettbos_session_token', result.sessionToken);
        }
        if (WRITE_INVALIDATE_ACTIONS.has(action) && result && result.status !== 'error') {
          window.clearZettSwrCache();
        }
        if (SWR_CACHE_ACTIONS.has(action) && result && !result.restricted && !result.isGuest && result.status !== 'error') {
          var nextFp = computeFp(result);
          swrSet(reqKey, result, nextFp);
          if (deliveredCache && cachedFp && nextFp === cachedFp) {
            return; // Identik dengan cache lokal -> skip render ulang
          }
        }
        if (typeof successCb === 'function') successCb(result);
      })
      .catch(function (err) {
        if (deliveredCache) return; // Sudah tampil dari SWR cache -> gagal silent di background
        if (typeof failureCb === 'function') failureCb(err);
        else if (typeof successCb === 'function') successCb({ status: 'error', message: String(err) });
      });
  }

  function createRunner(successCb, failureCb) {
    var runner = {
      withSuccessHandler: function (cb) { return createRunner(cb, failureCb); },
      withFailureHandler: function (cb) { return createRunner(successCb, cb); }
    };
    RPC_METHODS.forEach(function (methodName) {
      runner[methodName] = function () {
        var args = Array.prototype.slice.call(arguments);
        callEdgeApi(methodName, args, successCb, failureCb);
      };
    });
    return runner;
  }

  window.google = window.google || {};
  window.google.script = window.google.script || {};
  window.google.script.run = createRunner(null, null);

  // ============================================================================
  // KONTROL SYNC MANUAL & STATUS SINKRONISASI SPREADSHEET <-> SUPABASE
  // ============================================================================
  window.refreshSyncStatusBadge = function () {
    var el = document.getElementById('syncSheetStatusText');
    if (!el) return;
    window.google.script.run
      .withSuccessHandler(function (res) {
        if (res && res.status === 'success') {
          el.textContent = 'Sync Sheet: ' + (res.lastSyncedWita || '-');
        }
      })
      .withFailureHandler(function () {
        el.textContent = 'Sync Sheet: Menunggu Config';
      })
      .getSyncStatus();
  };

  window.triggerManualSheetSync = function () {
    if (!window.currentUser || !window.currentUser.nik) {
      if (typeof window.showToast === 'function') window.showToast('🔒 Silakan login untuk menjalankan Sync Manual.');
      return;
    }
    var btn = document.getElementById('btnManualSyncSheet');
    if (btn) {
      btn.disabled = true;
      btn.dataset.origText = btn.innerHTML;
      btn.innerHTML = '⏳ Syncing...';
    }
    if (typeof window.showToast === 'function') window.showToast('🔄 Menyinkronkan data Google Spreadsheet <-> Supabase...');

    window.google.script.run
      .withSuccessHandler(function (res) {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = btn.dataset.origText || '🔄 Sync Sheet';
        }
        if (res && res.status === 'success') {
          window.clearZettSwrCache();
          window.__zettBypassSwrOnce = true;
          if (typeof window.showToast === 'function') window.showToast((res.pendingAsync ? '⏳ ' : '✓ ') + (res.message || 'Sinkronisasi selesai!'));
          window.refreshSyncStatusBadge();
          if (!res.pendingAsync) {
            if (window.currentKey === 'kunjunganPlan' && typeof window.loadKunjunganPlan === 'function') window.loadKunjunganPlan(true);
            else if (typeof window.loadCurrentData === 'function') window.loadCurrentData(true);
          }
        } else {
          if (typeof window.showLargeAlert === 'function') {
            window.showLargeAlert('Info Sync Manual', (res && res.message) ? res.message : 'Gagal sinkronisasi.', false);
          }
        }
      })
      .withFailureHandler(function (err) {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = btn.dataset.origText || '🔄 Sync Sheet';
        }
        if (typeof window.showToast === 'function') window.showToast('❌ Sync gagal: ' + (err && err.message ? err.message : err));
      })
      .triggerManualSync(window.currentUser);
  };

  window.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
      window.refreshSyncStatusBadge();
    }, 1000);
  });
})();
