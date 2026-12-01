/**
 * ============================================================================
 * API ADAPTER: PENGGANTI google.script.run -> SUPABASE EDGE FUNCTION
 * ============================================================================
 * Mempertahankan seluruh kontrak callback .withSuccessHandler().withFailureHandler()
 * sehingga seluruh engine UI di app.js berjalan mulus tanpa perubahan besar.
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

    fetch(apiUrl, {
      method: 'POST',
      headers: headers,
      body: JSON.stringify({ action: action, args: args })
    })
      .then(function (res) {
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
      .then(function (data) {
        var result = data.result;
        if (action === 'loginUser' && result && result.status === 'success' && result.sessionToken) {
          localStorage.setItem('zettbos_session_token', result.sessionToken);
        }
        if (typeof successCb === 'function') successCb(result);
      })
      .catch(function (err) {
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
    if (typeof window.showToast === 'function') window.showToast('🔄 Menyinkronkan data IMPORTRANGE dari Google Spreadsheet...');

    window.google.script.run
      .withSuccessHandler(function (res) {
        if (btn) {
          btn.disabled = false;
          btn.innerHTML = btn.dataset.origText || '🔄 Sync Sheet';
        }
        if (res && res.status === 'success') {
          if (typeof window.showToast === 'function') window.showToast((res.pendingAsync ? '⏳ ' : '✓ ') + (res.message || 'Sinkronisasi selesai!'));
          window.refreshSyncStatusBadge();
          if (!res.pendingAsync && typeof window.loadCurrentData === 'function') window.loadCurrentData(true);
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
