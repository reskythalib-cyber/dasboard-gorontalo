    /**
     * ============================================================================
     * FRONTEND ENGINE - AKTIVITAS REGIONAL GORONTALO (PART 1 DARI 3 - REVISED V14)
     * ============================================================================
     * Bagian 1 memuat:
     * 1. Mock Runner & Safe Preview Guard (Anti-ReferenceError di Canvas/Iframe).
     * 2. Pengendali Loading Bar Toolbar Ramping (Pengganti Overlay Layar Hitam).
     * 3. ZettBOT Feature 2: Micro-Status Fade-Out 0.3 Detik & Transisi Masuk dari Kiri.
     * 4. Helper Animasi Spinner pada Tombol Login & Submit (.btn-spinner).
     * 5. Trigger Pengambilan Lokasi GPS Otomatis Seketika Saat Aplikasi Dibuka.
     * 6. Parser Drag & Drop WPS/Excel/CSV Murni Client-Side (Dukungan Kolom Dinamis).
     * 7. One-Click Summary Filter & Reset Point Badge Interaktif.
     * 8. Counter Angka Dinamis Status Validasi Cepat Real-time di KP Daily.
     * 9. Zero-ID Safety Guard & Normalisasi ID Numerik Murni.
     * 10. Logika Single Date Filter Fleksibel & Multi-Criteria Filtering.
     * 11. Isolasi Ketat Kartu Metrik Post Disb (Bebas Merembes ke Dashboard).
     * 12. Pemulihan Penuh 12 Highlight Cards Metrik Dashboard Lapangan.
     * 13. Draggable AsistanAktivity (Touchscreen & Mouse Drag).
     */

    // Mock fallback dihapus untuk produksi GitHub Pages (ditangani oleh api-adapter.js)

    window.currentUser = null;
    window.currentKey = 'dashboard';
    window.allData = [];
    window.filteredData = [];
    window.currentHeaders = [];
    window.dataCache = {};
    window.DATA_CACHE_TTL = 5 * 60 * 1000;
    window.currentPage = 1;
    window.pageSize = 10;
    window.activeChartInstance = null;
    window.trendChartInstance = null;
    window.pencapaianDonutChartInstance = null;
    window.kpiBarChartInstance = null;
    window.confirmCallback = null;
    window.selectedDmUser = null;
    window.cachedBpList = [];

    // ZettBOT Feature: Live Refresh Time Tracker State
    window.lastDataRefreshTimestamp = Date.now();
    window.refreshTimeTrackerInterval = null;

    // Filter Monitoring GD & Toolbar State
    window.currentGdWeek = '';
    window.gdQuickFilterState = 'all';
    window.monitoringGdMetrics = null;

    // Dashboard Metrics Cache State
    window.dashboardMetrics = null;

    // Filter Matriks Approval & KP Daily State
    window.currentMatrixMonthKey = '';
    window.currentMatrixWeekIdx = 0;
    window.matrixStatusFilter = 'all';
    window.rawMatrixSummaryData = null;
    window.validationQuickFilterState = 'all';
    window.isDisburseTodayFilter = false;
    window.lowPlafondList = [];

    // Submenu Bahan Kunjungan (WOB 6+ & Master Leads)
    window.currentBahanKunjunganStatus = 'all';
    window.bahanKunjunganAuditData = null;

    // Menu Performa KP Per Week State & Day Filter
    window.currentKpWeekLevel = 'Area';
    window.currentKpWeekDay = 'all';
    window.kpWeekData = null;

    // Duplikat Kunjungan State
    window.isShowingDuplicatesOnly = false;
    window.visitIndexMap = {};
    window.mitraTotalVisitsMap = {};

    // Tracking Satelit & Peta
    window.rawTrackingData = [];
    window.trackingMap = null;
    window.trackingMarkers = [];
    window.trackingPolylines = [];
    window.trackingInterval = null;
    window.mapResizeObserver = null;
    window.is3DMapActive = false;

    // Absensi & GPS Geofencing State
    window.cameraStream = null;
    window.currentAbsensiPhotoBase64 = '';
    window.currentLat = 0;
    window.currentLng = 0;
    window.currentDistanceMeters = 0;
    window.currentStreetName = '';
    window.masterPointsList = [
        { point: 'Bone Pantai', area: 'Bone Bolango', radiusMeter: 500 },
        { point: 'Kota Timur', area: 'Bone Bolango', radiusMeter: 500 },
        { point: 'Kota Barat', area: 'Bone Bolango', radiusMeter: 500 },
        { point: 'Kota Tengah', area: 'Gorontalo', radiusMeter: 500 },
        { point: 'Suwawa', area: 'Bone Bolango', radiusMeter: 500 },
        { point: 'Kabila', area: 'Bone Bolango', radiusMeter: 500 },
        { point: 'Popayato Timur', area: 'Boalemo', radiusMeter: 500 },
        { point: 'Marisa', area: 'Boalemo', radiusMeter: 500 },
        { point: 'Paguat', area: 'Boalemo', radiusMeter: 500 },
        { point: 'Tilamuta', area: 'Boalemo', radiusMeter: 500 },
        { point: 'Paguyaman', area: 'Boalemo', radiusMeter: 500 },
        { point: 'Tibawa', area: 'Gorontalo', radiusMeter: 500 },
        { point: 'Limboto', area: 'Gorontalo', radiusMeter: 500 },
        { point: 'Batudaa', area: 'Gorontalo', radiusMeter: 500 },
        { point: 'Boliyohuto', area: 'Gorontalo', radiusMeter: 500 },
        { point: 'Kwandang', area: 'Gorontalo Utara', radiusMeter: 500 },
        { point: 'Bintauna', area: 'Gorontalo Utara', radiusMeter: 500 },
        { point: 'Kaidipang', area: 'Gorontalo Utara', radiusMeter: 500 },
        { point: 'Sumalata', area: 'Gorontalo Utara', radiusMeter: 500 }
    ];
    window.absenType = 'Individu';
    window.lastGeneratedWaText = '';

    // Chat & Online User State
    window.onlineUsersList = [];
    window.previousOnlineNiks = [];
    window.lastReadChatTimestamp = localStorage.getItem('zettbos_last_read_ts') || '0';
    window.lastNotifiedMsgTimestamp = localStorage.getItem('zettbos_last_notified_ts') || '0';
    window.unreadChatCount = 0;

    // Detail Visit & Contact Mitra State
    window.activeVisitDetailPhotoUrl = '';
    window.activeContactMitra = null;

    // Post Disb State & Verifikasi Media
    window.postDisbList = [];
    window.postDisbListRaw = [];
    window.postDisbUnverifiedCount = 0;
    window.postDisbMetrics = null;
    window.currentVerifyingRow = null;
    window.currentProofBase64 = '';
    window.currentProofMimeType = '';
    window.currentProofFileName = '';

    // Session Limit (Maksimal 6 Jam sesuai Revisi Point 8)
    window.SESSION_MAX_DURATION = 6 * 60 * 60 * 1000;

    // Toggle Password Visibility (Revisi Point 5)
    window.togglePasswordVisibility = function (inputId, btnEl) {
        var input = document.getElementById(inputId);
        if (!input) return;
        if (input.type === 'password') {
            input.type = 'text';
            if (btnEl) btnEl.innerHTML = '🙈';
        } else {
            input.type = 'password';
            if (btnEl) btnEl.innerHTML = '👁️';
        }
    };

    // Language & Sound Preferences
    window.currentLang = localStorage.getItem('zettbos_lang') || 'id';
    window.soundNotificationEnabled = localStorage.getItem('sound_notif_enabled') !== 'false';
    window.toastNotificationEnabled = localStorage.getItem('toast_notif_enabled') !== 'false';

    window.i18nDict = {
        id: {
            top_app_title: 'Monitoring Aktivitas Regional Gorontalo',
            online_txt: 'Online',
            settings_btn: 'Pengaturan',
            refresh_btn: '↻ Refresh Data',
            eyebrow_txt: 'DASHBOARD MONITORING',
            login_account_btn: 'Login Akun',
            sec_absensi: 'Absensi Regional',
            menu_absen_real: 'Absensi Real-time',
            menu_lap_absen: 'Laporan Absensi',
            sec_monitoring: 'Monitoring',
            menu_dashboard: 'Dashboard',
            menu_monitoring_gd: 'Monitoring GD',
            menu_lp: 'Loan Paid',
            menu_lp_point: 'Loan Paid Point',
            menu_lp_area: 'Loan Paid Area',
            menu_lp_regional: 'Loan Paid Regional',
            menu_performa_kpi: 'Performa KPI',
            sec_pencapaian: 'Pencapaian & Approval',
            menu_pencapaian_area: 'Pencapaian Area',
            menu_pencapaian_point: 'Pencapaian Point',
            menu_pencapaian_bp: 'Pencapaian BP',
            menu_performa_pencapaian: 'Performa Pencapaian',
            sec_aktivitas: 'Aktivitas',
            menu_post_disb: 'Konfirmasi Post Disb',
            menu_pelayanan: 'Pelayanan',
            menu_sosialisasi: 'Sosialisasi',
            menu_eligible: 'Kunjungan Eligible',
            menu_do: 'Kunjungan DO',
            menu_newpar: 'Kunjungan New Par',
            menu_dpd130: 'Kunjungan Mitra DPD 8-30',
            menu_dpd3160: 'Kunjungan Mitra DPD 31-60',
            menu_dpd6190: 'Kunjungan Mitra DPD 61-90',
            menu_wob: 'Kunjungan WOB',
            menu_validasi: 'Validasi UK/Modal BM',
            menu_suprise: 'Suprise Visit',
            sec_pelacakan: 'Pelacakan',
            menu_tracking: 'Lokasi Terakhir BP',
            print_btn: 'Cetak Rekap',
            download_excel_btn: 'Download Data (Excel/CSV)',
            filter_title: 'Filter Data & Tampilan',
            filter_search_lbl: 'Pencarian',
            filter_bp_lbl: 'Nama BP/BM',
            filter_point_lbl: 'Point',
            filter_area_lbl: 'Area',
            filter_date_from_lbl: 'Dari Tanggal (Single Date)',
            filter_date_to_lbl: 'Sampai Tanggal (Opsional)',
            reset_btn: 'Reset',
            settings_title: 'Pengaturan Aplikasi',
            sound_label: 'Notifikasi Suara',
            sound_desc: 'Bunyikan nada saat ada chat atau aktivitas pengguna baru',
            theme_label: 'Tema Tampilan',
            theme_desc: 'Pilih mode tampilan layar yang nyaman untuk mata',
            lang_label: 'Bahasa (Language)',
            lang_desc: 'Pilih bahasa pengantar antarmuka sistem web app',
            close_btn: 'Tutup Pengaturan'
        },
        en: {
            top_app_title: 'Gorontalo Regional Activity Monitoring',
            online_txt: 'Online',
            settings_btn: 'Settings',
            refresh_btn: '↻ Refresh Data',
            eyebrow_txt: 'MONITORING DASHBOARD',
            login_account_btn: 'Account Login',
            sec_absensi: 'Regional Attendance',
            menu_absen_real: 'Real-time Attendance',
            menu_lap_absen: 'Attendance Report',
            sec_monitoring: 'Monitoring',
            menu_dashboard: 'Dashboard',
            menu_monitoring_gd: 'GD Monitoring',
            menu_lp: 'Loan Paid',
            menu_lp_point: 'Loan Paid Point',
            menu_lp_area: 'Loan Paid Area',
            menu_lp_regional: 'Loan Paid Regional',
            menu_performa_kpi: 'KPI Performance',
            sec_pencapaian: 'Achievement & Approval',
            menu_pencapaian_area: 'Area Achievement',
            menu_pencapaian_point: 'Point Achievement',
            menu_pencapaian_bp: 'BP Achievement',
            menu_performa_pencapaian: 'Performance Review',
            sec_aktivitas: 'Activities',
            menu_post_disb: 'Post-Disb Confirmation',
            menu_pelayanan: 'Service Meeting',
            menu_sosialisasi: 'Socialization',
            menu_eligible: 'Eligible Visit',
            menu_do: 'Drop Out Visit',
            menu_newpar: 'New Par Visit',
            menu_dpd130: 'Mitra DPD 8-30 Visit',
            menu_dpd3160: 'Mitra DPD 31-60 Visit',
            menu_dpd6190: 'Mitra DPD 61-90 Visit',
            menu_wob: 'WOB Visit',
            menu_validasi: 'UK/Modal BM Validation',
            menu_suprise: 'Surprise Visit',
            sec_pelacakan: 'Tracking',
            menu_tracking: 'Last BP Locations',
            print_btn: 'Print Summary',
            download_excel_btn: 'Download Data (Excel/CSV)',
            filter_title: 'Data & Display Filter',
            filter_search_lbl: 'Search',
            filter_bp_lbl: 'BP/BM Name',
            filter_point_lbl: 'Point Branch',
            filter_area_lbl: 'Area',
            filter_date_from_lbl: 'From Date (Single Date)',
            filter_date_to_lbl: 'To Date (Optional)',
            reset_btn: 'Reset',
            settings_title: 'App Settings',
            sound_label: 'Sound Notification',
            sound_desc: 'Play chime on new incoming chat or active users',
            theme_label: 'Display Theme',
            theme_desc: 'Select comfortable screen appearance mode',
            lang_label: 'Interface Language',
            lang_desc: 'Select web app system display language',
            close_btn: 'Close Settings'
        }
    };

    /**
     * PENGENDALI LOADING BAR TOOLBAR RAMPING (PENGGANTI OVERLAY HITAM KAKU)
     * Menggunakan Indeterminate Shimmer Gradient Bar di Topbar + Teks Status Dinamis
     */
    window.showGlobalLoader = function (msg) {
        var barContainer = document.getElementById('topbarProgressContainer');
        var statusBadge = document.getElementById('toolbarProgressStatus');
        var statusText = document.getElementById('toolbarProgressStatusText');

        if (barContainer) {
            barContainer.style.display = 'block';
        }
        if (statusBadge && statusText) {
            statusText.textContent = msg || 'Menyiapkan data...';
            statusBadge.style.display = 'inline-flex';
            statusBadge.style.opacity = '1';
        }
    };

    window.hideGlobalLoader = function (finishMsg) {
        var barContainer = document.getElementById('topbarProgressContainer');
        var statusBadge = document.getElementById('toolbarProgressStatus');
        var statusText = document.getElementById('toolbarProgressStatusText');

        if (statusBadge && statusText) {
            statusText.textContent = finishMsg || 'Selesai 100%';
            // ZettBOT Feature: Micro-Status Fade-Out otomatis dalam 0.3 detik (300ms)
            setTimeout(function () {
                statusBadge.style.opacity = '0';
                setTimeout(function () {
                    statusBadge.style.display = 'none';
                    if (barContainer) barContainer.style.display = 'none';
                }, 300);
            }, 300);
        } else if (barContainer) {
            barContainer.style.display = 'none';
        }
    };

    /**
     * HELPER ANIMASI SPINNER PADA TOMBOL LOGIN & SUBMIT (.btn-spinner)
     */
    window.setButtonSpinner = function (btnId, isLoading, defaultHtml, loadingText) {
        var btn = document.getElementById(btnId);
        if (!btn) return;
        if (isLoading) {
            btn.disabled = true;
            if (!btn.getAttribute('data-original-html')) {
                btn.setAttribute('data-original-html', btn.innerHTML);
            }
            btn.innerHTML = '<span class="btn-spinner"></span> <span>' + (loadingText || 'Memverifikasi...') + '</span>';
        } else {
            btn.disabled = false;
            var orig = btn.getAttribute('data-original-html') || defaultHtml;
            if (orig) btn.innerHTML = orig;
        }
    };

    /**
     * PENGAMBILAN LOKASI GPS OTOMATIS SAAT APLIKASI PERTAMA KALI DIBUKA
     */
    window.triggerImmediateLocationFetch = function () {
        if (navigator && navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                function (pos) {
                    window.currentLat = pos.coords.latitude;
                    window.currentLng = pos.coords.longitude;
                    if (window.currentUser && typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.updateHeartbeat === 'function') {
                        google.script.run.updateHeartbeat(window.currentUser, window.currentLat, window.currentLng);
                    }
                },
                function (err) {
                    // Silent fallback: biarkan pengguna membuka izin lokasi nanti
                },
                { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
            );
        }
    };

    /**
     * ZETTBOT FEATURE 2: ONE-CLICK SUMMARY FILTER & RESET POINT BADGE
     */
    window.filterByPointFromSummary = function (pointName) {
        if (!pointName || pointName === '-' || pointName.toLowerCase() === 'total') return;
        var selPt = document.getElementById('filterPoint');
        var badgeWrapper = document.getElementById('activePointFilterBadgeWrapper');
        var badgeName = document.getElementById('activePointFilterName');

        if (selPt) {
            selPt.value = pointName;
        }
        if (badgeWrapper && badgeName) {
            badgeName.textContent = pointName;
            badgeWrapper.style.display = 'block';
        }
        window.applyFilter();

        var tblBox = document.getElementById('tableBox');
        if (tblBox) {
            tblBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    window.resetPointFilter = function () {
        var selPt = document.getElementById('filterPoint');
        var badgeWrapper = document.getElementById('activePointFilterBadgeWrapper');
        if (selPt) selPt.value = '';
        if (badgeWrapper) badgeWrapper.style.display = 'none';
        window.applyFilter();
    };

    window.togglePointSummaryCollapse = function () {
        var container = document.getElementById('summaryPointTableContainer');
        var btn = document.getElementById('btnCollapsePointSummary');
        if (!container || !btn) return;
        var isHidden = (container.style.display === 'none');
        container.style.display = isHidden ? 'block' : 'none';
        btn.textContent = isHidden ? '[-] Ciutkan' : '[+] Buka Summary';
    };

    /**
     * DRAG & DROP & PARSER FILE MASTER LEADS (WPS / EXCEL / CSV) MURNI CLIENT-SIDE
     * Mendukung header dinamis murni sesuai hasil berkas asli yang diunggah
     */
    window.handleDragOver = function (event) {
        event.preventDefault();
        event.stopPropagation();
        var box = document.getElementById('uploadBahanKunjunganBox');
        if (box) box.classList.add('dragover');
    };

    window.handleDragLeave = function (event) {
        event.preventDefault();
        event.stopPropagation();
        var box = document.getElementById('uploadBahanKunjunganBox');
        if (box) box.classList.remove('dragover');
    };

    window.handleFileDrop = function (event) {
        event.preventDefault();
        event.stopPropagation();
        var box = document.getElementById('uploadBahanKunjunganBox');
        if (box) box.classList.remove('dragover');

        var dt = event.dataTransfer;
        if (dt && dt.files && dt.files.length > 0) {
            window.processBahanKunjunganFile(dt.files[0]);
        }
    };

    window.handleBahanKunjunganFileSelected = function (event) {
        var file = event.target.files[0];
        if (file) {
            window.processBahanKunjunganFile(file);
        }
    };

    window.processBahanKunjunganFile = function (file) {
        if (!file) return;

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        if (role !== '1-RM' && role !== '2-AM' && role !== 'Editor' && role !== 'Admin') {
            window.showLargeAlert('Akses Ditolak', 'Hanya Role 1-RM dan 2-AM yang diizinkan mengunggah berkas!', false);
            return;
        }

        var fileNameEl = document.getElementById('uploadBahanKunjunganFileName');
        if (fileNameEl) fileNameEl.textContent = 'Memproses berkas: ' + file.name + '...';

        window.showGlobalLoader('Membaca berkas Excel/WPS lokal...');

        var reader = new FileReader();
        var isBinary = file.name.match(/\.(xlsx|xls|xlt|xltx)$/i);

        reader.onload = function (e) {
            try {
                var rows = [], headers = [];

                if (isBinary && typeof XLSX !== 'undefined') {
                    var data = new Uint8Array(e.target.result);
                    var workbook = XLSX.read(data, { type: 'array' });
                    var firstSheetName = workbook.SheetNames[0];
                    var worksheet = workbook.Sheets[firstSheetName];
                    var jsonResult = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });

                    if (jsonResult && jsonResult.length > 1) {
                        headers = jsonResult[0].map(function (h) { return String(h || '').trim(); }).filter(Boolean);
                        for (var r = 1; r < jsonResult.length; r++) {
                            var rowArr = jsonResult[r];
                            var rowObj = {};
                            var hasVal = false;
                            for (var c = 0; c < headers.length; c++) {
                                var val = rowArr[c] !== undefined ? rowArr[c] : '';
                                if (String(val).trim() !== '') hasVal = true;
                                rowObj[headers[c]] = val;
                                rowObj['_raw_' + c] = val;
                            }
                            if (hasVal) rows.push(rowObj);
                        }
                    }
                } else {
                    var content = e.target.result;
                    var parsed = window.parseCsvOrTextData(content);
                    rows = parsed.rows || [];
                    headers = parsed.headers || [];
                }

                window.hideGlobalLoader('100% Selesai Dibaca');

                if (!rows || rows.length === 0) {
                    window.showLargeAlert('Gagal', 'Berkas kosong atau tidak ada baris data yang valid.', false);
                    if (fileNameEl) fileNameEl.textContent = '';
                    return;
                }

                // Terapkan kolom dinamis murni dari file yang diunggah
                window.currentHeaders = headers;
                window.allData = rows;
                window.filteredData = rows;
                window.currentPage = 1;

                if (typeof window.renderTable === 'function') window.renderTable();
                if (typeof window.renderPointSummaryTable === 'function') window.renderPointSummaryTable(window.currentKey, rows);

                window.showGlobalLoader('Menyimpan data Master Leads ke database...');

                if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.uploadBahanKunjungan === 'function') {
                    var BATCH_SIZE = 450;
                    var totalBatches = Math.ceil(rows.length / BATCH_SIZE);
                    var uploadId = 'UPL-' + Date.now() + '-' + Math.floor(100 + Math.random() * 900);

                    var toCompactPayloadRow = function (obj) {
                        var out = {};
                        for (var h = 0; h < headers.length; h++) {
                            var hk = headers[h];
                            out[hk] = obj[hk] !== undefined && obj[hk] !== null ? obj[hk] : '';
                        }
                        return out;
                    };

                    var sendBatch = function (batchIdx) {
                        var start = batchIdx * BATCH_SIZE;
                        var slice = rows.slice(start, start + BATCH_SIZE).map(toCompactPayloadRow);
                        var pct = Math.min(100, Math.round(((batchIdx + 1) / totalBatches) * 100));
                        window.showGlobalLoader('Menyimpan Master Leads ke database... (Batch ' + (batchIdx + 1) + '/' + totalBatches + ' • ' + pct + '%)');
                        if (fileNameEl) fileNameEl.textContent = '⏳ Mengunggah ' + file.name + ' (Batch ' + (batchIdx + 1) + '/' + totalBatches + ')...';

                        google.script.run.withSuccessHandler(function (res) {
                            if (res && res.status === 'success') {
                                if (batchIdx + 1 < totalBatches) {
                                    sendBatch(batchIdx + 1);
                                } else {
                                    window.hideGlobalLoader('Tersimpan di Cloud');
                                    window.showLargeAlert('Berhasil Diunggah', res.message, true);
                                    if (fileNameEl) fileNameEl.textContent = '✓ ' + file.name + ' (' + rows.length + ' baris • ' + headers.length + ' kolom)';
                                    if (res.audit) {
                                        var banner = document.getElementById('auditTrailBanner');
                                        var uInfo = document.getElementById('auditUploaderInfo');
                                        var tBadge = document.getElementById('auditTimestampBadge');
                                        if (banner && uInfo && tBadge) {
                                            uInfo.textContent = res.audit.uploaderRole + ' ' + res.audit.uploaderName + ' (' + res.audit.fileName + ')';
                                            tBadge.textContent = res.audit.timestampWITA;
                                            banner.style.display = 'flex';
                                        }
                                    }
                                    if (window.dataCache) delete window.dataCache['renewal'];
                                    window.loadCurrentData(true);
                                }
                            } else {
                                window.hideGlobalLoader();
                                window.showLargeAlert('Gagal Unggah', (res ? res.message : 'Terjadi kendala sistem pada batch ' + (batchIdx + 1)), false);
                                if (fileNameEl) fileNameEl.textContent = '';
                            }
                        }).withFailureHandler(function (err) {
                            window.hideGlobalLoader();
                            window.showLargeAlert('Error', 'Gagal pada batch ' + (batchIdx + 1) + '/' + totalBatches + ': ' + err.toString(), false);
                            if (fileNameEl) fileNameEl.textContent = '';
                        }).uploadBahanKunjungan({
                            menuType: 'Master Leads',
                            fileName: file.name,
                            uploadId: uploadId,
                            batchIndex: batchIdx,
                            totalBatches: totalBatches,
                            isFirstBatch: batchIdx === 0,
                            isLastBatch: batchIdx === totalBatches - 1,
                            totalRows: rows.length,
                            rowsData: slice,
                            headers: headers
                        }, window.currentUser);
                    };

                    sendBatch(0);
                }
            } catch (err) {
                window.hideGlobalLoader();
                window.showLargeAlert('Format File Error', 'Gagal memproses berkas Excel/CSV: ' + err.message, false);
                if (fileNameEl) fileNameEl.textContent = '';
            }
        };

        if (isBinary) {
            reader.readAsArrayBuffer(file);
        } else {
            reader.readAsText(file);
        }
    };

    window.parseCsvOrTextData = function (text) {
        var lines = text.split(/\r\n|\n/);
        if (lines.length < 2) return { headers: [], rows: [] };

        var parseLine = function (line) {
            var delimiter = line.indexOf(';') !== -1 ? ';' : ',';
            var entries = [];
            var current = '';
            var inQuotes = false;
            for (var i = 0; i < line.length; i++) {
                var c = line[i];
                if (c === '"') { inQuotes = !inQuotes; }
                else if (c === delimiter && !inQuotes) {
                    entries.push(current.trim().replace(/^"|"$/g, ''));
                    current = '';
                } else { current += c; }
            }
            entries.push(current.trim().replace(/^"|"$/g, ''));
            return entries;
        };

        var headers = parseLine(lines[0]).filter(Boolean);
        var rows = [];

        for (var i = 1; i < lines.length; i++) {
            var raw = lines[i].trim();
            if (!raw) continue;
            var rowValues = parseLine(raw);
            var rowObj = {};
            var hasVal = false;
            for (var c = 0; c < headers.length; c++) {
                var cell = rowValues[c] !== undefined ? rowValues[c] : '';
                if (cell !== '') hasVal = true;
                rowObj[headers[c]] = cell;
                rowObj['_raw_' + c] = cell;
            }
            if (hasVal) rows.push(rowObj);
        }

        return { headers: headers, rows: rows };
    };

    /**
     * PELACAKAN PETA SATELIT 3D ISOMETRIC (LEAFLET CSS TRANSFORM)
     */
    window.toggle3DMap = function () {
        window.is3DMapActive = !window.is3DMapActive;
        var mapBox = document.getElementById('trackingMapBox');
        var btnToggle = document.getElementById('btnToggle3D');
        if (!mapBox || !btnToggle) return;

        if (window.is3DMapActive) {
            mapBox.classList.add('map-3d-view');
            btnToggle.classList.add('active');
            btnToggle.innerHTML = '<span>🧊</span> <span>Tampilan 3D Aktif</span>';
        } else {
            mapBox.classList.remove('map-3d-view');
            btnToggle.classList.remove('active');
            btnToggle.innerHTML = '<span>🗺️</span> <span>Tampilan Datar (2D)</span>';
        }

        setTimeout(function () {
            if (window.trackingMap) window.trackingMap.invalidateSize();
        }, 350);
    };

    window.toggleMapLayerType = function () {
        window.isSatelliteLayer = !window.isSatelliteLayer;
        var btn = document.getElementById('mapLayerLabel');
        if (btn) btn.textContent = window.isSatelliteLayer ? 'Mode Satelit Google' : 'Mode Peta Jalan Standard';

        if (!window.trackingMap || typeof L === 'undefined') return;

        if (window.currentActiveTileLayer) {
            window.trackingMap.removeLayer(window.currentActiveTileLayer);
        }

        var tileUrl = window.isSatelliteLayer ?
            'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}' :
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

        window.currentActiveTileLayer = L.tileLayer(tileUrl, { maxZoom: 20 }).addTo(window.trackingMap);
    };

    window.playChimeSound = function (type) {
        if (!window.soundNotificationEnabled) return;
        try {
            var AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return;
            var ctx = new AudioCtx();
            var osc = ctx.createOscillator();
            var gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);

            if (type === 'chat') {
                osc.type = 'sine';
                osc.frequency.setValueAtTime(587.33, ctx.currentTime);
                osc.frequency.setValueAtTime(880, ctx.currentTime + 0.1);
                gain.gain.setValueAtTime(0.18, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.38);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.38);
            } else {
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(523.25, ctx.currentTime);
                osc.frequency.setValueAtTime(659.25, ctx.currentTime + 0.12);
                gain.gain.setValueAtTime(0.14, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.4);
            }
        } catch (e) { }
    };

    window.openSettingsModal = function () {
        var modal = document.getElementById('settingsModal');
        if (!modal) return;
        var sToggle = document.getElementById('settingSoundToggle');
        var tToggle = document.getElementById('settingToastToggle');
        if (sToggle) sToggle.checked = window.soundNotificationEnabled;
        if (tToggle) tToggle.checked = window.toastNotificationEnabled;

        var isDark = document.body.classList.contains('dark-mode');
        var bLight = document.getElementById('themeBtnLight');
        var bDark = document.getElementById('themeBtnDark');
        if (bLight && bDark) {
            if (isDark) { bDark.classList.add('active'); bLight.classList.remove('active'); }
            else { bLight.classList.add('active'); bDark.classList.remove('active'); }
        }

        var bId = document.getElementById('langBtnId');
        var bEn = document.getElementById('langBtnEn');
        if (bId && bEn) {
            if (window.currentLang === 'en') { bEn.classList.add('active'); bId.classList.remove('active'); }
            else { bId.classList.add('active'); bEn.classList.remove('active'); }
        }
        modal.style.display = 'flex';
    };

    window.closeSettingsModal = function () {
        var modal = document.getElementById('settingsModal');
        if (modal) modal.style.display = 'none';
    };

    window.onSettingSoundToggleChange = function (enabled) {
        window.soundNotificationEnabled = !!enabled;
        localStorage.setItem('sound_notif_enabled', window.soundNotificationEnabled ? 'true' : 'false');
        if (window.soundNotificationEnabled) window.playChimeSound('chat');
        window.showToast(window.soundNotificationEnabled ? '🔔 Notifikasi Suara Diaktifkan' : '🔕 Notifikasi Suara Dimatikan');
    };

    window.onSettingToastToggleChange = function (enabled) {
        window.toastNotificationEnabled = !!enabled;
        localStorage.setItem('toast_notif_enabled', window.toastNotificationEnabled ? 'true' : 'false');
        window.showToast(window.toastNotificationEnabled ? '💬 Pop-up Notifikasi Diaktifkan' : '📴 Pop-up Notifikasi Dimatikan');
    };

    window.setThemeMode = function (mode) {
        var bLight = document.getElementById('themeBtnLight');
        var bDark = document.getElementById('themeBtnDark');
        if (mode === 'dark') {
            document.body.classList.add('dark-mode');
            localStorage.setItem('zettbos_theme', 'dark');
            if (bDark) bDark.classList.add('active');
            if (bLight) bLight.classList.remove('active');
        } else {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('zettbos_theme', 'light');
            if (bLight) bLight.classList.add('active');
            if (bDark) bDark.classList.remove('active');
        }
    };

    window.setLanguage = function (lang) {
        window.currentLang = (lang === 'en') ? 'en' : 'id';
        localStorage.setItem('zettbos_lang', window.currentLang);
        var bId = document.getElementById('langBtnId');
        var bEn = document.getElementById('langBtnEn');
        if (bId && bEn) {
            if (window.currentLang === 'en') { bEn.classList.add('active'); bId.classList.remove('active'); }
            else { bId.classList.add('active'); bEn.classList.remove('active'); }
        }
        window.applyLanguageTranslations();
        window.showToast(window.currentLang === 'en' ? 'Language switched to English' : 'Bahasa dialihkan ke Indonesia');
    };

    window.applyLanguageTranslations = function () {
        var lang = window.currentLang || 'id';
        var dict = window.i18nDict[lang] || window.i18nDict['id'];

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
            var key = el.getAttribute('data-i18n');
            if (dict[key]) el.textContent = dict[key];
        });
    };

    window.updateRefreshTimeAgoDisplay = function () {
        var el = document.getElementById('refreshTimeAgo');
        if (!el) return;
        var diffSec = Math.max(0, Math.floor((Date.now() - window.lastDataRefreshTimestamp) / 1000));
        if (diffSec < 10) {
            el.textContent = '(Baru saja)';
        } else if (diffSec < 60) {
            el.textContent = '(Diperbarui ' + diffSec + ' detik lalu)';
        } else {
            var diffMin = Math.floor(diffSec / 60);
            el.textContent = '(Diperbarui ' + diffMin + ' menit lalu)';
        }
    };

    window.startRefreshTimeTracker = function () {
        window.lastDataRefreshTimestamp = Date.now();
        window.updateRefreshTimeAgoDisplay();
        if (window.refreshTimeTrackerInterval) clearInterval(window.refreshTimeTrackerInterval);
        window.refreshTimeTrackerInterval = setInterval(window.updateRefreshTimeAgoDisplay, 10000);
    };

    window.highlightCurrentDayInKpWeek = function () {
        var dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        var todayIdx = new Date().getDay();
        var todayName = dayNames[todayIdx];

        ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'].forEach(function (day) {
            var dotEl = document.getElementById('dotToday' + day);
            if (dotEl) {
                dotEl.style.display = (day === todayName) ? 'inline-block' : 'none';
            }
        });
    };

    window.cleanGoogleDriveUrl = function (url) {
        if (!url || typeof url !== 'string') return '';
        url = url.trim();
        if (url === '-' || url === '') return '';

        if (url.indexOf('lh3.googleusercontent.com/d/') !== -1) return url;

        if (url.indexOf('drive.google.com') !== -1 || url.indexOf('docs.google.com') !== -1) {
            var idMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]{20,})/) ||
                url.match(/id=([a-zA-Z0-9_-]{20,})/) ||
                url.match(/\/d\/([a-zA-Z0-9_-]{20,})/);
            if (idMatch && idMatch[1]) {
                var lower = url.toLowerCase();
                var isMedia = lower.indexOf('video') !== -1 || lower.indexOf('audio') !== -1 ||
                    lower.indexOf('.mp4') !== -1 || lower.indexOf('.webm') !== -1 ||
                    lower.indexOf('.mov') !== -1 || lower.indexOf('.3gp') !== -1 ||
                    lower.indexOf('.mp3') !== -1 || lower.indexOf('.wav') !== -1 ||
                    lower.indexOf('.m4a') !== -1;
                if (isMedia) {
                    return 'https://drive.google.com/file/d/' + idMatch[1] + '/preview';
                }
                return 'https://lh3.googleusercontent.com/d/' + idMatch[1];
            }
        }
        return url;
    };

    window.formatWhatsAppNumber = function (phone) {
        if (!phone && phone !== 0) return '';
        var clean = String(phone).replace(/[^0-9]/g, '').trim();
        if (!clean) return '';
        if (clean.indexOf('08') === 0) {
            clean = '62' + clean.substring(1);
        } else if (clean.indexOf('8') === 0 && clean.indexOf('628') !== 0) {
            clean = '62' + clean;
        } else if (clean.indexOf('6208') === 0) {
            clean = '62' + clean.substring(3);
        }
        return clean;
    };

    window.isValidId = function (idVal) {
        if (idVal === null || idVal === undefined) return false;
        var str = String(idVal).trim().replace(/['"`\s]/g, '');
        if (!str || str === '-' || str === 'null' || str === 'undefined' || str === '0' || str === '00' || str === '000') return false;
        var numericOnly = str.replace(/[^0-9]/g, '');
        if (!numericOnly) return false;
        var num = parseInt(numericOnly, 10);
        return !isNaN(num) && num > 0;
    };

    window.normalizeNumericId = function (rawId) {
        if (!window.isValidId(rawId)) return '';
        var cleanStr = String(rawId).trim().replace(/['"`\s]/g, '');
        return cleanStr.replace(/[^0-9]/g, '');
    };

    window.calculateNameSimilarity = function (str1, str2) {
        var s1 = String(str1 || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');
        var s2 = String(str2 || '').toLowerCase().trim().replace(/[^a-z0-9]/g, '');
        if (!s1 || !s2) return 0;
        if (s1 === s2) return 1.0;

        var longer = s1.length > s2.length ? s1 : s2;
        var shorter = s1.length > s2.length ? s2 : s1;
        var longerLength = longer.length;
        if (longerLength === 0) return 1.0;

        var costs = [];
        for (var i = 0; i <= longer.length; i++) {
            var lastValue = i;
            for (var j = 0; j <= shorter.length; j++) {
                if (i === 0) costs[j] = j;
                else {
                    if (j > 0) {
                        var newValue = costs[j - 1];
                        if (longer.charAt(i - 1) !== shorter.charAt(j - 1)) {
                            newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
                        }
                        costs[j - 1] = lastValue;
                        lastValue = newValue;
                    }
                }
            }
            if (i > 0) costs[shorter.length] = lastValue;
        }
        return (longerLength - costs[shorter.length]) / parseFloat(longerLength);
    };

    window.numVal = function (val) {
        if (val === null || val === undefined) return 0;
        if (typeof val === 'number') return val;
        var str = String(val).trim();
        str = str.replace(/[^-0-9.,]/g, '');
        if (!str) return 0;

        var lastComma = str.lastIndexOf(',');
        var lastDot = str.lastIndexOf('.');

        if (lastComma > -1 && lastDot > -1) {
            if (lastComma > lastDot) { str = str.replace(/\./g, '').replace(',', '.'); }
            else { str = str.replace(/,/g, ''); }
        } else if (lastComma > -1) {
            if (str.split(',').length > 2 || (str.length - lastComma === 4 && str.split(',')[1].length === 3)) {
                str = str.replace(/,/g, '');
            } else {
                str = str.replace(',', '.');
            }
        } else if (lastDot > -1) {
            if (str.split('.').length > 2 || (str.length - lastDot === 4 && str.split('.')[1].length === 3)) {
                str = str.replace(/\./g, '');
            }
        }
        var num = parseFloat(str);
        return isNaN(num) ? 0 : num;
    };

    window.parseDateStr = function (str) {
        if (!str) return null;
        if (str instanceof Date) return isNaN(str.getTime()) ? null : str;
        str = String(str).trim();
        var datePart = str.split(' ')[0];
        var timePart = str.indexOf(' ') !== -1 ? str.substring(str.indexOf(' ') + 1).trim() : '';

        var y, m, d;
        if (datePart.indexOf('/') !== -1) {
            var parts = datePart.split('/');
            if (parts.length === 3) {
                var p0 = parseInt(parts[0], 10);
                var p1 = parseInt(parts[1], 10);
                var p2 = parseInt(parts[2], 10);
                if (parts[0].length === 4) {
                    // YYYY/MM/DD
                    y = p0; m = p1 - 1; d = p2;
                } else if (p0 <= 12 && p1 > 12) {
                    // MM/DD/YYYY karena p1 > 12
                    m = p0 - 1; d = p1; y = p2;
                } else {
                    // Standar Indonesia DD/MM/YYYY (contoh: 12/11/2026 adalah 12 November, 21/11/2026 adalah 21 November)
                    d = p0; m = p1 - 1; y = p2;
                }
            }
        } else if (datePart.indexOf('-') !== -1) {
            var p2 = datePart.split('-');
            if (p2.length === 3) {
                if (p2[0].length === 4) {
                    // YYYY-MM-DD
                    y = parseInt(p2[0], 10); m = parseInt(p2[1], 10) - 1; d = parseInt(p2[2], 10);
                } else if (parseInt(p2[0], 10) <= 12 && parseInt(p2[1], 10) > 12) {
                    // MM-DD-YYYY
                    m = parseInt(p2[0], 10) - 1; d = parseInt(p2[1], 10); y = parseInt(p2[2], 10);
                } else {
                    // DD-MM-YYYY
                    d = parseInt(p2[0], 10); m = parseInt(p2[1], 10) - 1; y = parseInt(p2[2], 10);
                }
            }
        } else if (datePart.indexOf('.') !== -1) {
            var p3 = datePart.split('.');
            if (p3.length === 3) {
                if (p3[0].length === 4) {
                    y = parseInt(p3[0], 10); m = parseInt(p3[1], 10) - 1; d = parseInt(p3[2], 10);
                } else {
                    d = parseInt(p3[0], 10); m = parseInt(p3[1], 10) - 1; y = parseInt(p3[2], 10);
                }
            }
        }

        if (y !== undefined && m !== undefined && d !== undefined) {
            var dt = new Date(y, m, d);
            if (timePart) {
                var tParts = timePart.split(':');
                if (tParts.length >= 2) {
                    dt.setHours(parseInt(tParts[0], 10) || 0, parseInt(tParts[1], 10) || 0, parseInt(tParts[2], 10) || 0, 0);
                }
            }
            return isNaN(dt.getTime()) ? null : dt;
        }

        var parsed = new Date(str);
        return isNaN(parsed.getTime()) ? null : parsed;
    };

    window.isToday = function (str) {
        var d = window.parseDateStr(str);
        if (!d || isNaN(d.getTime())) return false;
        var today = new Date();
        return d.getDate() === today.getDate() &&
            d.getMonth() === today.getMonth() &&
            d.getFullYear() === today.getFullYear();
    };

    window.getRowDateTimeMs = function (row) {
        if (!row) return 0;
        var dVal = (window.getCellValue ? window.getCellValue(row, 'tanggal') : '') || row.tanggal || row.disbursement_date || row.tanggal_approve_uk || row['_raw_8'] || row['_raw_9'] || '';
        var wVal = (window.getCellValue ? window.getCellValue(row, 'waktu') : '') || row.waktu || row['_raw_9'] || row['_raw_10'] || '';
        var fullStr = String(dVal).trim();
        if (wVal && fullStr.indexOf(':') === -1) {
            fullStr += ' ' + String(wVal).trim();
        }
        var dt = window.parseDateStr ? window.parseDateStr(fullStr) : new Date(fullStr);
        if (dt && !isNaN(dt.getTime())) {
            return dt.getTime();
        }
        if (row._rowIndex !== undefined) {
            return Number(row._rowIndex) || 0;
        }
        return 0;
    };

    window.getDefaultActivityName = function (key) {
        var map = {
            pelayanan: 'Pelayanan', sosialisasi: 'Sosialisasi', kunjunganWL: 'Kunjungan Eligible',
            kunjunganDO: 'Kunjungan DO', newPar: 'Kunjungan New Par', dpd830: 'Kunjungan Mitra DPD 8-30',
            dpd3160: 'Kunjungan Mitra DPD 31-60', dpd6190: 'Kunjungan Mitra DPD 61-90', wob: 'Kunjungan WOB',
            validasi: 'Validasi UK/Modal BM', suprise: 'Suprise Visit', dashboard: 'Monitoring Lapangan',
            postDisb: 'Konfirmasi Post Disb', monitoringGD: 'Monitoring GD', performaKpWeek: 'Performa KP Per Week',
            cohort7: 'WOB 6+', renewal: 'Master Leads'
        };
        return map[key] || 'Aktivitas';
    };

    window.getCellValue = function (row, key, rawIdx) {
        if (!row) return '';
        if (rawIdx !== undefined && rawIdx !== null && row['_raw_' + rawIdx] !== undefined && row['_raw_' + rawIdx] !== null && row['_raw_' + rawIdx] !== '') {
            return row['_raw_' + rawIdx];
        }
        if (!key) return '';
        if (row[key] !== undefined && row[key] !== null && row[key] !== '') return row[key];
        var keyLower = String(key).toLowerCase();
        if (row[keyLower] !== undefined && row[keyLower] !== null && row[keyLower] !== '') return row[keyLower];

        var keyNorm = keyLower.replace(/%/g, 'persen').replace(/[^a-z0-9]/g, '');
        if (row[keyNorm] !== undefined && row[keyNorm] !== null && row[keyNorm] !== '') return row[keyNorm];

        for (var rk in row) {
            if (rk.indexOf('_raw_') === 0) continue;
            var rkNorm = rk.toLowerCase().replace(/%/g, 'persen').replace(/[^a-z0-9]/g, '');
            if (rkNorm === keyNorm && row[rk] !== undefined && row[rk] !== null && row[rk] !== '') return row[rk];
        }

        var aliasMap = {
            'nik': ['nik', 'nikbp', 'nik_bp', 'nik bp'],
            'bpbm': ['bpbm', 'bp', 'namabp', 'namabpbm', 'nama', 'bp/bm', 'nama bp', 'nama bp/bm', 'bp_uk', 'bpuk', 'agent_fullname'],
            'point': ['point', 'branch', 'brancharea', 'cabang'],
            'branch': ['branch', 'point', 'cabang', 'brancharea'],
            'area': ['area'],
            'regional': ['regional', 'region', 'pulau'],
            'group_name': ['group_name', 'groupname', 'group', 'nama_group'],
            'aktivitas': ['aktivitas', 'aktifitas', 'aktivitasregional', 'kegiatan', 'jenisaktivitas'],
            'targetntb': ['targetntb', 'target_ntb'],
            'targetetb': ['targetetb', 'target_etb'],
            'actualntb': ['actualntb', 'actual_ntb'],
            'actualetb': ['actualetb', 'actual_etb'],
            'jumlahmitra': ['jumlahmitra', 'jumlah_mitra', 'borrower'],
            'totaldisb': ['totaldisb', 'total_disb', 'actualdisb', 'actualtotal'],
            'totalplafond': ['totalplafond', 'total_plafond', 'plafond', 'principal_amount', 'actualdisb'],
            'total': ['total'],
            'target': ['target'],
            'targettotal': ['targettotal', 'target_total'],
            'ratarataplafonddicairkan': ['ratarataplafonddicairkan', 'rataplafonddicairkan'],
            'rata2cair': ['rata2cair', 'rataratacair'],
            'achievmentntb': ['achievmentntb', 'achievementntb'],
            'achievmentetb': ['achievmentetb', 'achievementetb'],
            'achievmenttotal': ['achievmenttotal', 'achievementtotal', 'achtotal', 'persenachievmenttotal'],
            'kategoribp': ['kategoribp', 'kategori_bp', 'kategori'],
            'ranking': ['ranking', 'rank'],
            'flowrate': ['flowrate', 'flow_rate'],
            'masakerja': ['masakerja', 'masa_kerja'],
            'totalskorkpi': ['totalskorkpi', 'skorkpi'],
            'totalproyeksiinsentif': ['totalproyeksiinsentif', 'proyeksiinsentif'],
            'dapatboost': ['dapatboost', 'dapat_boost'],
            'parameterbelumtercapai': ['parameterbelumtercapai', 'parameter_yang_belum_tercapai'],
            'customer_number': ['customer_number', 'customernumber', 'no_mitra', 'borrower_id'],
            'customer_name': ['customer_name', 'customername', 'borrower', 'nama_mitra', 'nama'],
            'loan_id': ['loan_id', 'loanid', 'idloan', 'id_loan'],
            'tanggal_approve_uk': ['tanggal_approve_uk', 'tanggalapproveuk'],
            'disbursement_date': ['disbursement_date', 'disbdate', 'tanggaldisburse', 'tanggal_disburse'],
            'phone_no': ['phone_no', 'phoneno', 'nomortelepon', 'nohp', 'nomorhp', 'no_hp'],
            'status_post_disb': ['status_post_disb', 'statuspostdisb'],
            'tenor': ['tenor'],
            'namacalonmitra': ['namacalonmitra', 'nama_calon_mitra', 'namamitra'],
            'nikcalonmitra': ['nikcalonmitra', 'nik_calon_mitra'],
            'nomorcalonmitra': ['nomorcalonmitra', 'nomor_calon_mitra'],
            'idloan': ['idloan', 'id_loan', 'loanid', 'loan_id'],
            'namamitra': ['namamitra', 'nama_mitra', 'nama', 'borrower', 'customer_name', 'namacalonmitra'],
            'status_validasi': ['status_validasi', 'statusvalidasi'],
            'product_type': ['product_type', 'producttype', 'category_loan', 'categoryloan'],
            'kategori_cycle': ['kategori_cycle', 'kategoricycle', 'kategori_mitra', 'kategorimitra'],
            'tanggal': ['tanggal', 'tgl', 'date', 'tanggal_gd', 'tanggalgd'],
            'week': ['week', 'intensitas_gd', 'intensitasgd'],
            'status_gagal_dropping': ['status_gagal_dropping', 'statusgagaldropping'],
            'gd_2': ['gd_2', 'gd2'],
            'dpd_0': ['dpd_0', 'dpd0'],
            'dpd_1_30': ['dpd_1_30', 'dpd130', '1-30'],
            'dpd_31_90': ['dpd_31_90', 'dpd3190', '31-90'],
            'reason_gd': ['reason_gd', 'reasongd', 'alasan_gd'],
            'dokumentasifoto': ['dokumentasifoto', 'dokumentasi_foto', 'foto', 'fotourl', 'bukti_url', 'bukti_foto_kunjungan'],
            'status_kunjungan': ['status_kunjungan', 'statuskunjungan'],
            'hasil_kunjungan': ['hasil_kunjungan', 'hasilvisit', 'hasil_visit'],
            'status_minat': ['status_minat', 'statusminat']
        };

        if (aliasMap[keyNorm]) {
            var aliases = aliasMap[keyNorm];
            for (var i = 0; i < aliases.length; i++) {
                var al = aliases[i];
                if (row[al] !== undefined && row[al] !== null && row[al] !== '') return row[al];
                for (var rk2 in row) {
                    if (rk2.indexOf('_raw_') === 0) continue;
                    var rk2Norm = rk2.toLowerCase().replace(/%/g, 'persen').replace(/[^a-z0-9]/g, '');
                    if (rk2Norm === al && row[rk2] !== undefined && row[rk2] !== null && row[rk2] !== '') return row[rk2];
                }
            }
        }

        if (keyNorm === 'area') {
            var pt = window.getCellValue(row, 'point') || row['_raw_2'] || row['_raw_5'] || '';
            if (pt && window.MASTER_POINTS) {
                var ptLower = String(pt).trim().toLowerCase();
                for (var m = 0; m < window.MASTER_POINTS.length; m++) {
                    if (window.MASTER_POINTS[m].point.toLowerCase() === ptLower) {
                        return window.MASTER_POINTS[m].area;
                    }
                }
            }
        }

        if (keyNorm === 'aktivitas' && window.currentKey !== 'dashboard') {
            return window.getDefaultActivityName(window.currentKey);
        }

        return '';
    };

    window.showToast = function (msg) {
        var container = document.getElementById('toastContainer');
        if (!container) return;
        var t = document.createElement('div');
        t.className = 'custom-toast';
        t.innerHTML = '<span>🔔</span><span>' + msg + '</span>';
        container.appendChild(t);
        setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 3500);
    };

    window.showLargeAlert = function (title, msg, isSuccess) {
        var modal = document.getElementById('largeAlertModal');
        var icon = document.getElementById('alertIcon');
        var t = document.getElementById('alertTitle');
        var m = document.getElementById('alertMessage');
        if (!modal) return;
        if (icon) {
            icon.className = 'large-alert-icon ' + (isSuccess ? 'success' : 'error');
            icon.textContent = isSuccess ? '✓' : '✕';
        }
        if (t) t.textContent = title || 'Notifikasi Sistem';
        if (m) m.innerHTML = msg || '';
        modal.style.display = 'flex';
    };

    window.closeLargeAlert = function () {
        var modal = document.getElementById('largeAlertModal');
        if (modal) modal.style.display = 'none';
    };

    window.showCustomConfirm = function (title, msg, callback) {
        window.confirmCallback = callback;
        var cModal = document.getElementById('confirmModal');
        var cTitle = document.getElementById('confirmTitle');
        var cMsg = document.getElementById('confirmMessage');
        if (cTitle) cTitle.textContent = title || 'Konfirmasi';
        if (cMsg) cMsg.textContent = msg || 'Apakah Anda yakin?';
        if (cModal) cModal.style.display = 'flex';
    };

    window.closeCustomConfirm = function (confirmed) {
        var cModal = document.getElementById('confirmModal');
        if (cModal) cModal.style.display = 'none';
        if (confirmed && typeof window.confirmCallback === 'function') window.confirmCallback();
        window.confirmCallback = null;
    };

    window.requestLogout = function () {
        window.showCustomConfirm(
            'Konfirmasi Logout',
            'Apakah Anda yakin ingin keluar dari akun Anda?',
            function () {
                if (typeof window.handleLogout === 'function') {
                    window.handleLogout();
                }
            }
        );
    };

    window.SESSION_MAX_DURATION = 6 * 60 * 60 * 1000;
    window.lastUserActivityTimestamp = Date.now();

    window.updateUserActivity = function () {
        window.lastUserActivityTimestamp = Date.now();
    };

    ['click', 'keydown', 'mousemove', 'touchstart', 'scroll'].forEach(function (evt) {
        window.addEventListener(evt, window.updateUserActivity, { passive: true });
    });

    window.checkSessionExpiry = function () {
        if (!window.currentUser) return true;
        var lastAct = window.lastUserActivityTimestamp || window.currentUser.loginTimestamp || Date.now();
        var now = Date.now();
        if (now - lastAct > window.SESSION_MAX_DURATION) {
            window.showLargeAlert('Sesi Kedaluwarsa', 'Sesi login Anda telah berakhir (6 jam tidak ada aktivitas). Silakan login kembali demi keamanan data.', false);
            if (typeof window.handleLogout === 'function') window.handleLogout();
            setTimeout(function () { if (typeof window.openAuthModal === 'function') window.openAuthModal('login'); }, 600);
            return false;
        }
        return true;
    };

    window.toggleKpiSubmenu = function () {
        var container = document.getElementById('kpiSubmenuContainer');
        var arrow = document.getElementById('kpiAccordionArrow');
        if (container) {
            if (container.style.display === 'none' || container.style.display === '') {
                container.style.display = 'flex';
                if (arrow) arrow.textContent = '▲';
            } else {
                container.style.display = 'none';
                if (arrow) arrow.textContent = '▼';
            }
        }
    };

    window.toggleLoanPaidSubmenu = function () {
        var container = document.getElementById('loanPaidSubmenuContainer');
        var arrow = document.getElementById('loanPaidAccordionArrow');
        if (container) {
            if (container.style.display === 'none' || container.style.display === '') {
                container.style.display = 'flex';
                if (arrow) arrow.textContent = '▲';
            } else {
                container.style.display = 'none';
                if (arrow) arrow.textContent = '▼';
            }
        }
    };

    window.toggleBahanKunjunganSubmenu = function () {
        var container = document.getElementById('bahanKunjunganSubmenuContainer');
        var arrow = document.getElementById('bahanKunjunganAccordionArrow');
        if (container) {
            if (container.style.display === 'none' || container.style.display === '') {
                container.style.display = 'flex';
                if (arrow) arrow.textContent = '▲';
            } else {
                container.style.display = 'none';
                if (arrow) arrow.textContent = '▼';
            }
        }
    };

    window.currentBahanKunjunganStatus = 'all';
    window.currentTanggapanMitraFilter = 'all';

    window.filterBahanKunjunganStatus = function (status) {
        window.currentBahanKunjunganStatus = status || 'all';
        document.querySelectorAll('.btn-shortcut-status').forEach(function (btn) {
            if (btn.getAttribute('data-status') === window.currentBahanKunjunganStatus) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
        window.applyFilter();
    };

    window.onFilterTanggapanMitraTableChange = function (val) {
        window.currentTanggapanMitraFilter = val || 'all';
        window.applyFilter();
    };

    window.populateTanggapanMitraDropdowns = function () {
        var dataList = window.allData || [];
        if (!dataList || dataList.length === 0) return;

        var uniqueMap = {};
        dataList.forEach(function (r) {
            var t = String(window.getCellValue(r, 'tanggapanmitra') || window.getCellValue(r, 'tanggapan_mitra') || r['Tanggapan Mitra'] || r['tanggapan mitra'] || r.tanggapanmitra || r.tanggapan_mitra || r['_raw_29'] || '').trim();
            if (t && t !== '-' && t.toLowerCase() !== 'belum ada feedback') {
                uniqueMap[t] = true;
            }
        });
        var sortedList = Object.keys(uniqueMap).sort();

        // 1. Dropdown Filter di Toolbar Tabel Master Leads
        var tblSelect = document.getElementById('filterTanggapanMitraTable');
        if (tblSelect) {
            var currTblVal = tblSelect.value || 'all';
            tblSelect.innerHTML = '<option value="all">Semua Tanggapan</option><option value="belum_ada_feedback">Belum Ada Feedback (-)</option>';
            sortedList.forEach(function (t) {
                var opt = document.createElement('option');
                opt.value = t;
                opt.textContent = t;
                tblSelect.appendChild(opt);
            });
            tblSelect.value = currTblVal;
        }

        // 2. Dropdown Filter di Modal Kirim WA Master Leads
        var waSelect = document.getElementById('waLeadsTanggapanMitra');
        if (waSelect) {
            var currWaVal = waSelect.value || '';
            waSelect.innerHTML = '<option value="">Semua Tanggapan</option><option value="belum_ada_feedback">Belum Ada Feedback (-)</option>';
            sortedList.forEach(function (t) {
                var opt = document.createElement('option');
                opt.value = t;
                opt.textContent = t;
                waSelect.appendChild(opt);
            });
            waSelect.value = currWaVal;
        }
    };

    window.updateUserUI = function () {
        if (!window.checkSessionExpiry()) return;

        var aBtn = document.getElementById('authBtn');
        var gBanner = document.getElementById('guestBanner');
        var gBannerText = document.getElementById('guestBannerText');
        var gBannerAuthBtn = document.getElementById('guestBannerAuthBtn');

        var sidebarCard = document.getElementById('sidebarProfileCard');
        var sAvatarImg = document.getElementById('sidebarAvatarImg');
        var sAvatarInit = document.getElementById('sidebarAvatarInitial');
        var sUserName = document.getElementById('sidebarUserName');
        var sUserRole = document.getElementById('sidebarUserRole');
        var sUserPointArea = document.getElementById('sidebarUserPointArea');

        var topOnlineBadge = document.getElementById('topOnlineBadge');
        var chatWidgetBtn = document.getElementById('chatWidgetBtn');

        var menuMonitoringGD = document.getElementById('menuMonitoringGD');
        var loanPaidHeader = document.getElementById('loanPaidAccordionHeader');
        var menuLoanPaidPoint = document.getElementById('menuLoanPaidPoint');
        var menuLoanPaidArea = document.getElementById('menuLoanPaidArea');
        var menuLoanPaidRegional = document.getElementById('menuLoanPaidRegional');
        var menuLoanPaidBP = document.getElementById('menuLoanPaidBP');

        var menuVal = document.getElementById('menuValidasi');
        var menuSup = document.getElementById('menuSuprise');
        var menuPArea = document.getElementById('menuPencapaianArea');
        var menuPPoint = document.getElementById('menuPencapaianPoint');
        var menuPBP = document.getElementById('menuPencapaianBP');
        var menuPerforma = document.getElementById('menuPerformaPencapaian');
        var menuAppr = document.getElementById('menuApprovalPerhari');
        var menuPerformaKpWeek = document.getElementById('menuPerformaKpWeek');
        var menuPostDisb = document.getElementById('menuPostDisb');

        var secAbsenTitle = document.getElementById('secAbsenTitle');
        var menuAbsenReal = document.getElementById('menuAbsenReal');
        var menuLapAbsen = document.getElementById('menuLapAbsen');

        var secMonTitle = document.getElementById('secMonitoringTitle');
        var menuDash = document.getElementById('menuDashboard');
        var secKpiTitle = document.getElementById('secKpiTitle');
        var menuKpiFO = document.getElementById('menuKpiFO');

        var secPencapaianTitle = document.getElementById('secPencapaianTitle');
        var secBahanTitle = document.getElementById('secBahanKunjunganTitle');
        var bahanKunjunganHeader = document.getElementById('bahanKunjunganAccordionHeader');
        var menuCohort7 = document.getElementById('menuCohort7');
        var menuRenewal = document.getElementById('menuRenewal');

        var secAktivitasTitle = document.getElementById('secAktivitasTitle');
        var secPelacakanTitle = document.getElementById('secPelacakanTitle');
        var trackingMenus = document.querySelectorAll('.tracking-menu');

        var filterBox = document.getElementById('filterBox');
        var tableBox = document.getElementById('tableBox');
        var summaryPointBox = document.getElementById('summaryPointTableBox');
        var bpSummaryBox = document.getElementById('bpSummaryBox');
        var visualChartBox = document.getElementById('visualChartBox');
        var trackingMapBox = document.getElementById('trackingMapBox');
        var dailyBpSummaryBox = document.getElementById('dailyBPSummaryBox');
        var approvalMatrixBox = document.getElementById('approvalMatrixBox');
        var performaPencapaianBox = document.getElementById('performaPencapaianBox');
        var performaKpWeekBox = document.getElementById('performaKpWeekBox');

        window.applyLanguageTranslations();
        window.highlightCurrentDayInKpWeek();

        if (window.currentUser) {
            if (sidebarCard) sidebarCard.style.display = 'flex';
            if (sUserName) sUserName.textContent = window.currentUser.name || 'Nama Karyawan';
            if (sUserRole) sUserRole.textContent = window.currentUser.role || 'Role';
            if (sUserPointArea) sUserPointArea.textContent = (window.currentUser.point || '-') + ' • ' + (window.currentUser.area || '-');

            if (window.currentUser.photoUrl) {
                if (sAvatarImg) { sAvatarImg.src = window.cleanGoogleDriveUrl(window.currentUser.photoUrl); sAvatarImg.style.display = 'block'; }
                if (sAvatarInit) sAvatarInit.style.display = 'none';
            } else {
                if (sAvatarImg) sAvatarImg.style.display = 'none';
                if (sAvatarInit) {
                    sAvatarInit.style.display = 'flex';
                    sAvatarInit.textContent = (window.currentUser.name ? window.currentUser.name.charAt(0) : 'U').toUpperCase();
                }
            }

            if (aBtn) aBtn.style.display = 'none';

            if (gBanner) {
                gBanner.style.display = 'flex';
                if (gBannerText) gBannerText.innerHTML = '👋 <strong>Selamat datang di dashboard Aktivitas</strong>, ' + window.currentUser.name + ' (' + window.currentUser.role + ').';
                if (gBannerAuthBtn) gBannerAuthBtn.style.display = 'none';
            }

            if (topOnlineBadge) topOnlineBadge.style.display = 'inline-flex';
            if (chatWidgetBtn) chatWidgetBtn.style.display = 'flex';

            if (secMonTitle) secMonTitle.style.display = 'block';
            if (menuDash) menuDash.style.display = 'flex';
            var menuLanding = document.getElementById('menuLandingPage');
            if (menuLanding) menuLanding.style.display = 'flex';

            if (secAbsenTitle) secAbsenTitle.style.display = 'block';
            if (menuAbsenReal) menuAbsenReal.style.display = 'flex';
            if (menuLapAbsen) menuLapAbsen.style.display = 'flex';
            if (secKpiTitle) secKpiTitle.style.display = 'block';
            if (menuKpiFO) menuKpiFO.style.display = 'flex';

            var btnLandingManagePost = document.getElementById('btnLandingManagePost');
            if (btnLandingManagePost) btnLandingManagePost.style.display = 'none';

            var role = String(window.currentUser.role || '').trim();
            var isBpRole = (role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer');

            if (menuMonitoringGD) menuMonitoringGD.style.display = 'flex';
            if (menuPerformaKpWeek) menuPerformaKpWeek.style.display = 'flex';

            if (secPencapaianTitle) secPencapaianTitle.style.display = 'block';
            if (secBahanTitle) secBahanTitle.style.display = 'block';
            if (bahanKunjunganHeader) bahanKunjunganHeader.style.display = 'flex';
            if (menuCohort7) menuCohort7.style.display = 'flex';
            if (menuRenewal) menuRenewal.style.display = 'flex';
            var menuKunjunganPlan = document.getElementById('menuKunjunganPlan');
            if (menuKunjunganPlan) menuKunjunganPlan.style.display = 'flex';
            var bahanKunjunganSubmenuContainer = document.getElementById('bahanKunjunganSubmenuContainer');
            if (bahanKunjunganSubmenuContainer) bahanKunjunganSubmenuContainer.style.display = 'none';
            var arrowBahan = document.getElementById('bahanKunjunganAccordionArrow');
            if (arrowBahan) arrowBahan.textContent = '▼';

            if (secAktivitasTitle) secAktivitasTitle.style.display = 'block';
            var stdActs = ['pelayanan', 'sosialisasi', 'kunjunganWL', 'kunjunganDO', 'newPar', 'dpd830', 'dpd3160', 'dpd6190', 'wob'];
            stdActs.forEach(function (k) {
                var el = document.querySelector('#sidebar .menu[data-key="' + k + '"]');
                if (el) el.style.display = 'flex';
            });

            if (role === '1-RM' || role === 'Editor' || role === 'Admin') {
                if (loanPaidHeader) loanPaidHeader.style.display = 'flex';
                if (menuLoanPaidPoint) menuLoanPaidPoint.style.display = 'flex';
                if (menuLoanPaidArea) menuLoanPaidArea.style.display = 'flex';
                if (menuLoanPaidRegional) menuLoanPaidRegional.style.display = 'flex';
                if (menuLoanPaidBP) menuLoanPaidBP.style.display = 'flex';
            } else if (role === '2-AM') {
                if (loanPaidHeader) loanPaidHeader.style.display = 'flex';
                if (menuLoanPaidPoint) menuLoanPaidPoint.style.display = 'flex';
                if (menuLoanPaidArea) menuLoanPaidArea.style.display = 'flex';
                if (menuLoanPaidRegional) menuLoanPaidRegional.style.display = 'none';
                if (menuLoanPaidBP) menuLoanPaidBP.style.display = 'flex';
            } else if (role === '3-BM') {
                if (loanPaidHeader) loanPaidHeader.style.display = 'flex';
                if (menuLoanPaidPoint) menuLoanPaidPoint.style.display = 'flex';
                if (menuLoanPaidArea) menuLoanPaidArea.style.display = 'none';
                if (menuLoanPaidRegional) menuLoanPaidRegional.style.display = 'none';
                if (menuLoanPaidBP) menuLoanPaidBP.style.display = 'flex';
            } else if (isBpRole) {
                if (loanPaidHeader) loanPaidHeader.style.display = 'flex';
                if (menuLoanPaidPoint) menuLoanPaidPoint.style.display = 'none';
                if (menuLoanPaidArea) menuLoanPaidArea.style.display = 'none';
                if (menuLoanPaidRegional) menuLoanPaidRegional.style.display = 'none';
                if (menuLoanPaidBP) menuLoanPaidBP.style.display = 'flex';
            }

            if (role === '1-RM' || role === '2-AM' || role === '3-BM' || role === 'Editor' || role === 'Admin') {
                if (secPelacakanTitle) secPelacakanTitle.style.display = 'block';
                trackingMenus.forEach(function (el) { el.style.display = 'flex'; });
                if (menuPostDisb) menuPostDisb.style.display = 'flex';
            } else {
                if (secPelacakanTitle) secPelacakanTitle.style.display = 'none';
                trackingMenus.forEach(function (el) { el.style.display = 'none'; });
                if (menuPostDisb) menuPostDisb.style.display = 'none';
            }

            if (role === '1-RM' || role === '2-AM' || role === 'Editor' || role === 'Admin') {
                if (menuPArea) menuPArea.style.display = 'flex';
                if (menuPPoint) menuPPoint.style.display = 'flex';
                if (menuPBP) menuPBP.style.display = 'flex';
            } else if (role === '3-BM') {
                if (menuPArea) menuPArea.style.display = 'none';
                if (menuPPoint) menuPPoint.style.display = 'flex';
                if (menuPBP) menuPBP.style.display = 'flex';
            } else if (isBpRole) {
                if (menuPArea) menuPArea.style.display = 'none';
                if (menuPPoint) menuPPoint.style.display = 'none';
                if (menuPBP) menuPBP.style.display = 'flex';
            }

            if (menuPerforma) menuPerforma.style.display = 'flex';
            if (menuAppr) menuAppr.style.display = 'flex';

            if (isBpRole) {
                if (menuVal) menuVal.style.display = 'none';
                if (menuSup) menuSup.style.display = 'none';
            } else {
                if (menuVal) menuVal.style.display = 'flex';
                if (menuSup) menuSup.style.display = 'flex';
            }

            if (menuKpiFO) menuKpiFO.style.display = 'flex';

            var btnLandingManagePost = document.getElementById('btnLandingManagePost');
            if (btnLandingManagePost) {
                var canManageLanding = (role === '1-RM' || role === '2-AM' || role === 'Editor' || role === 'Admin');
                btnLandingManagePost.style.display = canManageLanding ? 'inline-flex' : 'none';
            }

            if (role === '1-RM' || role === '2-AM' || role === '3-BM' || role === 'Editor' || role === 'Admin') {
                if (typeof window.refreshPostDisbBadge === 'function') window.refreshPostDisbBadge();
            }

            // Ambil lokasi instan begitu user terverifikasi
            window.triggerImmediateLocationFetch();

        } else {
            if (sidebarCard) sidebarCard.style.display = 'none';
            if (aBtn) {
                aBtn.style.display = 'inline-block';
                aBtn.className = 'auth-btn';
                aBtn.textContent = '🔒 Login';
                aBtn.onclick = function () { if (typeof window.openAuthModal === 'function') window.openAuthModal('login'); };
            }

            if (gBanner) {
                gBanner.style.display = 'flex';
                if (gBannerText) gBannerText.innerHTML = '👋 <strong>Selamat datang!</strong> Saat ini Anda mengakses Dashboard Summary. Silakan <strong>Login</strong> untuk membuka seluruh data detail transaksi dan menu aktivitas.';
                if (gBannerAuthBtn) gBannerAuthBtn.style.display = 'inline-block';
            }

            if (topOnlineBadge) topOnlineBadge.style.display = 'none';
            if (chatWidgetBtn) chatWidgetBtn.style.display = 'none';

            // REVISI POINT 1: Sembunyikan seluruh menu internal dan header section untuk Guest
            if (secKpiTitle) secKpiTitle.style.display = 'none';
            if (menuKpiFO) menuKpiFO.style.display = 'none';

            if (secPencapaianTitle) secPencapaianTitle.style.display = 'none';
            if (menuPArea) menuPArea.style.display = 'none';
            if (menuPPoint) menuPPoint.style.display = 'none';
            if (menuPBP) menuPBP.style.display = 'none';
            if (menuPerforma) menuPerforma.style.display = 'none';
            if (menuAppr) menuAppr.style.display = 'none';
            if (menuPerformaKpWeek) menuPerformaKpWeek.style.display = 'none';

            if (secBahanTitle) secBahanTitle.style.display = 'none';
            if (bahanKunjunganHeader) bahanKunjunganHeader.style.display = 'none';
            if (menuCohort7) menuCohort7.style.display = 'none';
            if (menuRenewal) menuRenewal.style.display = 'none';
            var menuKunjunganPlan = document.getElementById('menuKunjunganPlan');
            if (menuKunjunganPlan) menuKunjunganPlan.style.display = 'none';
            var bahanKunjunganSubmenuContainer = document.getElementById('bahanKunjunganSubmenuContainer');
            if (bahanKunjunganSubmenuContainer) bahanKunjunganSubmenuContainer.style.display = 'none';

            if (secAktivitasTitle) secAktivitasTitle.style.display = 'none';
            if (menuPostDisb) menuPostDisb.style.display = 'none';
            if (menuVal) menuVal.style.display = 'none';
            if (menuSup) menuSup.style.display = 'none';

            // Sembunyikan seluruh menu aktivitas lainnya untuk Guest
            document.querySelectorAll('#sidebar .menu[data-key]').forEach(function (el) {
                var k = el.getAttribute('data-key');
                if (k !== 'landingPage' && k !== 'dashboard') {
                    el.style.display = 'none';
                }
            });

            if (secPelacakanTitle) secPelacakanTitle.style.display = 'none';
            trackingMenus.forEach(function (el) { el.style.display = 'none'; });

            if (secAbsenTitle) secAbsenTitle.style.display = 'none';
            if (menuAbsenReal) menuAbsenReal.style.display = 'none';
            if (menuLapAbsen) menuLapAbsen.style.display = 'none';
            if (menuMonitoringGD) menuMonitoringGD.style.display = 'none';
            if (loanPaidHeader) loanPaidHeader.style.display = 'none';
            if (menuLoanPaidPoint) menuLoanPaidPoint.style.display = 'none';
            if (menuLoanPaidArea) menuLoanPaidArea.style.display = 'none';
            if (menuLoanPaidRegional) menuLoanPaidRegional.style.display = 'none';
            if (menuLoanPaidBP) menuLoanPaidBP.style.display = 'none';

            var btnLandingManagePost = document.getElementById('btnLandingManagePost');
            if (btnLandingManagePost) btnLandingManagePost.style.display = 'none';

            // TAMPILKAN HANYA 2 MENU RESMI UNTUK GUEST: Beranda & Info Terkini, dan Dashboard
            var menuLanding = document.getElementById('menuLandingPage');
            if (menuLanding) menuLanding.style.display = 'flex';
            if (secMonTitle) secMonTitle.style.display = 'block';
            if (menuDash) menuDash.style.display = 'flex';

            if (filterBox) filterBox.style.display = 'none';
            if (tableBox) tableBox.style.display = 'none';
            if (summaryPointBox) summaryPointBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (trackingMapBox) trackingMapBox.style.display = 'none';
            if (dailyBpSummaryBox) dailyBpSummaryBox.style.display = 'none';
            if (approvalMatrixBox) approvalMatrixBox.style.display = 'none';
            if (performaPencapaianBox) performaPencapaianBox.style.display = 'none';
            if (performaKpWeekBox) performaKpWeekBox.style.display = 'none';
        }
    };

    window.pendingRouteKey = null;

    window.MENU_SLUG_MAP = {
        landingPage: 'beranda',
        dashboard: 'dashboard',
        absensi: 'absensi',
        laporanAbsensi: 'laporan-absensi',
        monitoringGD: 'monitoring-gd',
        loanPaidPoint: 'loan-paid-point',
        loanPaidArea: 'loan-paid-area',
        loanPaidRegional: 'loan-paid-regional',
        loanPaidBP: 'loan-paid-bp',
        pencapaianArea: 'pencapaian-area',
        pencapaianPoint: 'pencapaian-point',
        pencapaian: 'pencapaian-bp',
        performaPencapaian: 'performa-pencapaian',
        approvalPerhari: 'kp-daily',
        performaKpWeek: 'performa-kp-week',
        cohort7: 'wob-6',
        renewal: 'master-leads',
        kunjunganPlan: 'kunjungan-plan',
        postDisb: 'postdisb',
        pelayanan: 'pelayanan',
        sosialisasi: 'sosialisasi',
        kunjunganWL: 'kunjungan-eligible',
        kunjunganDO: 'kunjungan-do',
        newPar: 'kunjungan-new-par',
        dpd830: 'dpd-8-30',
        dpd3160: 'dpd-31-60',
        dpd6190: 'dpd-61-90',
        wob: 'kunjungan-wob',
        validasi: 'validasi-uk-bm',
        suprise: 'suprise-visit',
        trackingMaps: 'lokasi-bp'
    };

    window.getAppBasePath = function () {
        var p = window.location.pathname || '/';
        return p.indexOf('/dasboard-gorontalo') === 0 ? '/dasboard-gorontalo/' : '/';
    };

    window.resolveMenuKeyFromSlug = function (rawSlug) {
        var clean = String(rawSlug || '').trim().replace(/^\/+|\/+$/g, '').toLowerCase();
        if (!clean || clean === 'index.html') return 'landingPage';
        var aliasMap = {
            'beranda': 'landingPage',
            'landingpage': 'landingPage',
            'landing-page': 'landingPage',
            'home': 'landingPage',
            'dashboard': 'dashboard',
            'absensi': 'absensi',
            'absen': 'absensi',
            'laporan-absensi': 'laporanAbsensi',
            'laporanabsensi': 'laporanAbsensi',
            'monitoring-gd': 'monitoringGD',
            'monitoringgd': 'monitoringGD',
            'loan-paid-point': 'loanPaidPoint',
            'loanpaidpoint': 'loanPaidPoint',
            'loan-paid-area': 'loanPaidArea',
            'loanpaidarea': 'loanPaidArea',
            'loan-paid-regional': 'loanPaidRegional',
            'loanpaidregional': 'loanPaidRegional',
            'loan-paid-bp': 'loanPaidBP',
            'loanpaidbp': 'loanPaidBP',
            'pencapaian-area': 'pencapaianArea',
            'pencapaianarea': 'pencapaianArea',
            'pencapaian-point': 'pencapaianPoint',
            'pencapaianpoint': 'pencapaianPoint',
            'pencapaian-bp': 'pencapaian',
            'pencapaianbp': 'pencapaian',
            'pencapaian': 'pencapaian',
            'performa-pencapaian': 'performaPencapaian',
            'performapencapaian': 'performaPencapaian',
            'kp-daily': 'approvalPerhari',
            'kpdaily': 'approvalPerhari',
            'approvalperhari': 'approvalPerhari',
            'performa-kp-week': 'performaKpWeek',
            'performakpweek': 'performaKpWeek',
            'wob-6': 'cohort7',
            'wob6': 'cohort7',
            'cohort7': 'cohort7',
            'master-leads': 'renewal',
            'masterleads': 'renewal',
            'renewal': 'renewal',
            'kunjungan-plan': 'kunjunganPlan',
            'kunjunganplan': 'kunjunganPlan',
            'plan': 'kunjunganPlan',
            'postdisb': 'postDisb',
            'post-disb': 'postDisb',
            'pelayanan': 'pelayanan',
            'sosialisasi': 'sosialisasi',
            'kunjungan-eligible': 'kunjunganWL',
            'kunjunganeligible': 'kunjunganWL',
            'kunjunganwl': 'kunjunganWL',
            'kunjungan-do': 'kunjunganDO',
            'kunjungando': 'kunjunganDO',
            'kunjungan-new-par': 'newPar',
            'newpar': 'newPar',
            'dpd-8-30': 'dpd830',
            'dpd830': 'dpd830',
            'dpd-31-60': 'dpd3160',
            'dpd3160': 'dpd3160',
            'dpd-61-90': 'dpd6190',
            'dpd6190': 'dpd6190',
            'kunjungan-wob': 'wob',
            'wob': 'wob',
            'validasi-uk-bm': 'validasi',
            'validasi': 'validasi',
            'suprise-visit': 'suprise',
            'surprise-visit': 'suprise',
            'suprise': 'suprise',
            'lokasi-bp': 'trackingMaps',
            'trackingmaps': 'trackingMaps',
            'tracking': 'trackingMaps'
        };
        if (aliasMap[clean]) return aliasMap[clean];
        for (var k in window.MENU_SLUG_MAP) {
            if (window.MENU_SLUG_MAP[k] === clean || k.toLowerCase() === clean) return k;
        }
        return 'landingPage';
    };

    window.syncBrowserUrlForMenu = function (key, skipPush) {
        if (skipPush || !window.history || typeof window.history.pushState !== 'function') return;
        try {
            var basePath = window.getAppBasePath();
            var slug = (window.MENU_SLUG_MAP && window.MENU_SLUG_MAP[key]) ? window.MENU_SLUG_MAP[key] : String(key || 'beranda').toLowerCase();
            var targetUrl = basePath + slug;
            if (window.location.pathname !== targetUrl || window.location.search) {
                window.history.pushState({ menuKey: key }, '', targetUrl);
            }
        } catch (e) { }
    };

    window.openMenu = function (key, elem, options) {
        if (!window.checkSessionExpiry()) return;
        options = options || {};

        // Proteksi Mode Tamu: Tamu hanya boleh mengakses Beranda dan Dashboard (Revisi Point 1)
        if (!window.currentUser && key !== 'landingPage' && key !== 'dashboard') {
            window.pendingRouteKey = key;
            window.showToast('🔒 Silakan Login untuk mengakses menu internal ini!');
            if (typeof window.openAuthModal === 'function') window.openAuthModal('login');
            key = 'landingPage';
            elem = document.querySelector('#sidebar .menu[data-key="landingPage"]');
        }

        if (!elem && key) {
            elem = document.querySelector('#sidebar .menu[data-key="' + key + '"]');
            if (elem) {
                var parentSub = elem.closest('.submenu-container');
                if (parentSub && parentSub.style.display === 'none') {
                    parentSub.style.display = 'block';
                }
            }
        }

        window.syncBrowserUrlForMenu(key, !!options.skipPushState);

        window.currentKey = key;
        window.isShowingDuplicatesOnly = false;
        window.validationQuickFilterState = 'all';
        window.isDisburseTodayFilter = false;
        window.gdQuickFilterState = 'all';
        window.currentGdWeek = '';
        window.matrixStatusFilter = 'all';
        window.currentKpWeekDay = 'all';
        window.currentBahanKunjunganStatus = 'all';

        // Efek transisi masuk dari kiri halus saat menu dibuka
        var mainSection = document.getElementById('mainContentSection');
        if (mainSection) {
            mainSection.classList.remove('menu-transition-in');
            void mainSection.offsetWidth; // trigger reflow
            mainSection.classList.add('menu-transition-in');
        }

        var badgeWrapper = document.getElementById('activePointFilterBadgeWrapper');
        if (badgeWrapper) badgeWrapper.style.display = 'none';

        var btnDisbToday = document.getElementById('btnDisbToday');
        if (btnDisbToday) btnDisbToday.classList.remove('active');

        var btnValAll = document.getElementById('btnValAll');
        var btnValSudah = document.getElementById('btnValSudah');
        var btnValBelum = document.getElementById('btnValBelum');
        var btnValGagal = document.getElementById('btnValGagal');
        if (btnValAll) btnValAll.className = 'btn-toggle-val active-all';
        if (btnValSudah) btnValSudah.className = 'btn-toggle-val';
        if (btnValBelum) btnValBelum.className = 'btn-toggle-val';
        if (btnValGagal) btnValGagal.className = 'btn-toggle-val';

        document.querySelectorAll('.menu').forEach(function (m) { m.classList.remove('active'); });
        if (elem) elem.classList.add('active');

        var absensiBox = document.getElementById('absensiBox');
        var laporanAbsensiBox = document.getElementById('laporanAbsensiBox');
        var trackingMapBox = document.getElementById('trackingMapBox');
        var statsBox = document.getElementById('stats');
        var kpiHeroContainer = document.getElementById('kpiScoreHeroContainer');
        var visualChartBox = document.getElementById('visualChartBox');
        var dashboardChartsArea = document.getElementById('dashboardChartsArea');
        var pencapaianChartArea = document.getElementById('pencapaianChartArea');
        var kpiChartArea = document.getElementById('kpiChartArea');
        var summaryPointBox = document.getElementById('summaryPointTableBox');
        var bpSummaryBox = document.getElementById('bpSummaryBox');
        var filterBox = document.getElementById('filterBox');
        var tableBox = document.getElementById('tableBox');
        var dailyBpSummaryBox = document.getElementById('dailyBPSummaryBox');
        var approvalMatrixBox = document.getElementById('approvalMatrixBox');
        var approvalFiltersExtra = document.getElementById('approvalFiltersExtra');
        var monitoringGdToolbarExtra = document.getElementById('monitoringGdToolbarExtra');
        var performaPencapaianBox = document.getElementById('performaPencapaianBox');
        var performaKpWeekBox = document.getElementById('performaKpWeekBox');
        var kunjunganPlanBox = document.getElementById('kunjunganPlanBox');
        var postDisbMetricsBox = document.getElementById('postDisbMetricsContainer');
        var lastUpdateBadge = document.getElementById('lastUpdateBadge');
        var plafondWarningBanner = document.getElementById('plafondWarningBanner');
        var bahanKunjunganExtraBox = document.getElementById('bahanKunjunganExtraBox');
        var uploadBahanBox = document.getElementById('uploadBahanKunjunganBox');
        var uploadBahanTitle = document.getElementById('uploadBahanKunjunganTitle');
        var statusShortcuts = document.getElementById('statusFilterShortcuts');
        var auditBanner = document.getElementById('auditTrailBanner');
        var landingPageBox = document.getElementById('landingPageBox');

        if (landingPageBox) landingPageBox.style.display = (key === 'landingPage') ? 'block' : 'none';
        if (absensiBox) absensiBox.style.display = 'none';
        if (laporanAbsensiBox) laporanAbsensiBox.style.display = 'none';
        if (trackingMapBox) trackingMapBox.style.display = 'none';
        if (dailyBpSummaryBox) dailyBpSummaryBox.style.display = 'none';
        if (approvalMatrixBox) approvalMatrixBox.style.display = 'none';
        if (performaPencapaianBox) performaPencapaianBox.style.display = 'none';
        if (performaKpWeekBox) performaKpWeekBox.style.display = 'none';
        if (kunjunganPlanBox) kunjunganPlanBox.style.display = 'none';
        if (lastUpdateBadge) lastUpdateBadge.style.display = 'none';
        if (plafondWarningBanner) plafondWarningBanner.style.display = 'none';

        // Sembunyikan Highlight Card Besar KPI secara default pada menu non-KPI
        if (kpiHeroContainer) kpiHeroContainer.style.display = 'none';

        // ISOLASI KETAT: Kartu metrik Post Disb HANYA diizinkan aktif di menu postDisb saja!
        if (postDisbMetricsBox) postDisbMetricsBox.style.display = (key === 'postDisb') ? 'grid' : 'none';
        if (bahanKunjunganExtraBox) bahanKunjunganExtraBox.style.display = 'none';

        if (dashboardChartsArea) dashboardChartsArea.style.display = 'none';
        if (pencapaianChartArea) pencapaianChartArea.style.display = 'none';
        if (kpiChartArea) kpiChartArea.style.display = 'none';

        var isLoanPaid = ['loanPaidPoint', 'loanPaidArea', 'loanPaidRegional', 'loanPaidBP'].indexOf(key) !== -1;
        var isBahanKunjungan = ['cohort7', 'renewal'].indexOf(key) !== -1;
        var isPostDisb = (key === 'postDisb');

        // Tampilkan statsBox pada menu Dashboard dan menu aktivitas normal
        if (statsBox) statsBox.style.display = (isLoanPaid || isBahanKunjungan || isPostDisb) ? 'none' : 'grid';

        var isLoggedIn = !!window.currentUser;
        if (filterBox) filterBox.style.display = isLoggedIn ? 'block' : 'none';
        if (tableBox) tableBox.style.display = isLoggedIn ? 'block' : 'none';

        var colDateFrom = document.getElementById('filterDateFromCol');
        var colDateTo = document.getElementById('filterDateToCol');
        if (colDateFrom && colDateTo) {
            if (key === 'approvalPerhari' || isLoanPaid) {
                colDateFrom.style.display = 'none';
                colDateTo.style.display = 'none';
            } else {
                colDateFrom.style.display = 'block';
                colDateTo.style.display = 'block';
            }
        }

        var postDisbFiltersExtra = document.getElementById('postDisbFiltersExtra');
        if (approvalFiltersExtra) {
            approvalFiltersExtra.style.display = (key === 'approvalPerhari' && isLoggedIn) ? 'grid' : 'none';
        }
        if (postDisbFiltersExtra) {
            postDisbFiltersExtra.style.display = (key === 'postDisb' && isLoggedIn) ? 'grid' : 'none';
        }
        if (monitoringGdToolbarExtra) {
            monitoringGdToolbarExtra.style.display = (key === 'monitoringGD' && isLoggedIn) ? 'flex' : 'none';
        }

        var pTitle = document.getElementById('pageTitle');
        var pDesc = document.getElementById('pageDescription');
        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';

        // Menampilkan Tabel Summary per Point Spesifik untuk Setiap Menu Aktivitas
        var hasSummaryPointTable = [
            'dashboard', 'sosialisasi', 'pelayanan', 'kunjunganWL', 'kunjunganDO',
            'newPar', 'dpd830', 'dpd3160', 'dpd6190', 'wob', 'validasi', 'suprise', 'renewal'
        ].indexOf(key) !== -1;

        if (summaryPointBox) {
            summaryPointBox.style.display = (hasSummaryPointTable && isLoggedIn) ? 'block' : 'none';
        }

        if (key === 'landingPage') {
            if (statsBox) statsBox.style.display = 'none';
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (summaryPointBox) summaryPointBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (filterBox) filterBox.style.display = 'none';
            if (tableBox) tableBox.style.display = 'none';
            if (landingPageBox) landingPageBox.style.display = 'block';

            if (pTitle) pTitle.textContent = 'Beranda & Info Terkini';
            if (pDesc) pDesc.textContent = 'Pembaruan informasi terkini, pengumuman regional, dan highlight pencapaian per Area.';
            if (typeof window.loadLandingPageContent === 'function') window.loadLandingPageContent();
            return;
        } else if (key === 'absensi') {
            if (statsBox) statsBox.style.display = 'none';
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (summaryPointBox) summaryPointBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (filterBox) filterBox.style.display = 'none';
            if (tableBox) tableBox.style.display = 'none';
            if (absensiBox) absensiBox.style.display = 'block';

            if (pTitle) pTitle.textContent = 'Absensi Real-time';
            if (pDesc) pDesc.textContent = 'Modul presensi kehadiran lapangan berbasis GPS Geofencing & Foto Watermark.';
            if (typeof window.loadAbsensiMasterPoints === 'function') window.loadAbsensiMasterPoints();
            if (typeof window.checkAbsensiUserState === 'function') window.checkAbsensiUserState();
            // REVISI BATCH 6 POINT 7: Otomatis deteksi GPS segera saat menu Absensi dibuka
            if (typeof window.getCurrentLocation === 'function') {
                setTimeout(function () { window.getCurrentLocation(); }, 250);
            }
        } else if (key === 'laporanAbsensi') {
            if (statsBox) statsBox.style.display = 'none';
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (summaryPointBox) summaryPointBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (filterBox) filterBox.style.display = 'none';
            if (tableBox) tableBox.style.display = 'none';
            if (laporanAbsensiBox) laporanAbsensiBox.style.display = 'block';

            if (pTitle) pTitle.textContent = 'Laporan Summary Absensi';
            if (pDesc) pDesc.textContent = 'Rekapitulasi total keikutsertaan dan kehadiran per BP/User.';
            if (typeof window.setupAbsensiFilterRBAC === 'function') window.setupAbsensiFilterRBAC();
            if (typeof window.loadAbsensiSummaryReport === 'function') window.loadAbsensiSummaryReport();
        } else if (key === 'trackingMaps') {
            if (statsBox) statsBox.style.display = 'none';
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (summaryPointBox) summaryPointBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (filterBox) filterBox.style.display = 'none';
            if (tableBox) tableBox.style.display = 'none';
            if (trackingMapBox) trackingMapBox.style.display = 'block';

            if (pTitle) pTitle.textContent = 'Live Tracking Lokasi BP (Google Hybrid 24 Jam)';
            if (pDesc) pDesc.textContent = 'Memantau pergerakan dan posisi koordinat terakhir BP saat bertugas selama 24 jam via citra satelit Google Hybrid & Street View.';
            if (typeof window.initTrackingMap === 'function') window.initTrackingMap();
        } else if (key === 'performaPencapaian') {
            if (statsBox) statsBox.style.display = 'none';
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (summaryPointBox) summaryPointBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (filterBox) filterBox.style.display = 'none';
            if (tableBox) tableBox.style.display = 'none';
            if (performaPencapaianBox) performaPencapaianBox.style.display = 'block';

            if (pTitle) pTitle.textContent = 'Review Performa Pencapaian Regional';
            if (pDesc) pDesc.textContent = 'Peringkat Top 5 & Bottom 5 Point Cabang serta Top 10 & Bottom 10 BP berdasarkan % Achievement Total.';
            if (typeof window.loadPerformaPencapaian === 'function') window.loadPerformaPencapaian();
        } else if (key === 'performaKpWeek') {
            if (statsBox) statsBox.style.display = 'none';
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (summaryPointBox) summaryPointBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (filterBox) filterBox.style.display = 'none';
            if (tableBox) tableBox.style.display = 'none';
            if (performaKpWeekBox) performaKpWeekBox.style.display = 'block';

            if (pTitle) pTitle.textContent = 'Performa KP Per Week (Day-to-Day Analysis)';
            if (pDesc) pDesc.textContent = 'Analisis perbandingan mingguan (W1 s/d W4) dan Day-to-Day (Senin vs Senin, dst.) per Area, Point, dan BP mencakup Sudah Cair, Menunggu, dan Gagal Cair.';
            window.highlightCurrentDayInKpWeek();
            if (typeof window.loadPerformaKpPerWeek === 'function') window.loadPerformaKpPerWeek();
        } else if (key === 'kunjunganPlan') {
            if (statsBox) statsBox.style.display = 'none';
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (summaryPointBox) summaryPointBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (filterBox) filterBox.style.display = 'none';
            if (tableBox) tableBox.style.display = 'none';
            if (kunjunganPlanBox) kunjunganPlanBox.style.display = 'block';

            if (pTitle) pTitle.textContent = 'Kunjungan Plan (Rencana Kunjungan Harian)';
            if (pDesc) pDesc.textContent = 'Rencana kunjungan lapangan harian BP, monitoring status visit dengan bukti foto real-time, dan pemantauan pencairan KP Daily.';
            if (typeof window.loadKunjunganPlan === 'function') window.loadKunjunganPlan(false);
        } else if (key === 'postDisb') {
            if (statsBox) statsBox.style.display = 'none';
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (summaryPointBox) summaryPointBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (filterBox) filterBox.style.display = isLoggedIn ? 'block' : 'none';
            if (tableBox) tableBox.style.display = 'block';
            if (postDisbMetricsBox) postDisbMetricsBox.style.display = 'grid';

            if (pTitle) pTitle.textContent = 'Konfirmasi Post Disb';
            if (pDesc) pDesc.textContent = 'Verifikasi pencairan pembiayaan mitra yang berstatus Sudah Cair via upload bukti sesuai role.';
            if (typeof window.loadPostDisbData === 'function') window.loadPostDisbData();
        } else if (isBahanKunjungan) {
            if (visualChartBox) visualChartBox.style.display = 'none';
            if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            if (filterBox) filterBox.style.display = isLoggedIn ? 'block' : 'none';
            if (tableBox) tableBox.style.display = 'block';
            if (bahanKunjunganExtraBox) bahanKunjunganExtraBox.style.display = 'block';
            if (statusShortcuts) statusShortcuts.style.display = 'flex';

            var canUpload = (role === '1-RM' || role === '2-AM' || role === 'Editor' || role === 'Admin');
            var btnSendWaLeads = document.getElementById('btnSendWaMasterLeads');

            if (key === 'cohort7') {
                if (btnSendWaLeads) btnSendWaLeads.style.display = 'none';
                if (pTitle) pTitle.textContent = 'WOB 6+ (Cohort DPD 7+)';
                if (pDesc) pDesc.textContent = 'Data mitra DPD 7+ tersinkronisasi status dan dokumentasi foto riil Kunjungan WOB (Cross-Match ID Loan & Fuzzy 90%).';
                if (uploadBahanBox) uploadBahanBox.style.display = 'none';
                if (auditBanner) auditBanner.style.display = 'none';
                if (summaryPointBox) summaryPointBox.style.display = 'none';
            } else if (key === 'renewal') {
                if (btnSendWaLeads) btnSendWaLeads.style.display = 'inline-flex';
                if (pTitle) pTitle.textContent = 'Master Leads';
                if (pDesc) pDesc.textContent = 'Data calon mitra (Renewal, Drawdown, Reactivation) tersinkronisasi status kunjungan dan potensi nominal per Point.';
                if (uploadBahanBox) {
                    uploadBahanBox.style.display = canUpload ? 'block' : 'none';
                    if (uploadBahanTitle) uploadBahanTitle.textContent = 'Unggah Berkas Master Leads (Excel / WPS / CSV)';
                }
                if (summaryPointBox) summaryPointBox.style.display = 'block';
                window.loadBahanKunjunganAuditTrail('renewal');
            }

            window.loadCurrentData();
        } else {
            var btnSendWaLeads = document.getElementById('btnSendWaMasterLeads');
            if (btnSendWaLeads) btnSendWaLeads.style.display = 'none';
            if (window.trackingInterval) clearInterval(window.trackingInterval);
            var titles = {
                dashboard: 'Dashboard Monitoring',
                monitoringGD: 'Monitoring GD',
                loanPaidPoint: 'Loan Paid Point',
                loanPaidArea: 'Loan Paid Area',
                loanPaidRegional: 'Loan Paid Regional',
                loanPaidBP: 'Loan Paid BP',
                kpiRM: 'Performa KPI RM',
                kpiAM: 'Performa KPI AM',
                kpiBM: 'Performa KPI BM',
                kpi: 'Performa KPI BP',
                pencapaianArea: 'Pencapaian Area',
                pencapaianPoint: 'Pencapaian Point',
                pencapaian: 'Pencapaian BP',
                approvalPerhari: 'KP Daily',
                pelayanan: 'Pelayanan',
                sosialisasi: 'Sosialisasi',
                kunjunganWL: 'Kunjungan Eligible',
                kunjunganDO: 'Kunjungan DO',
                newPar: 'Kunjungan New Par',
                dpd830: 'Kunjungan Mitra DPD 8-30',
                dpd3160: 'Kunjungan Mitra DPD 31-60',
                dpd6190: 'Kunjungan Mitra DPD 61-90',
                wob: 'Kunjungan WOB',
                validasi: 'Validasi UK/Modal BM',
                suprise: 'Suprise Visit'
            };
            if (pTitle) pTitle.textContent = titles[key] || 'Aktivitas';
            if (pDesc) {
                if (key === 'monitoringGD') pDesc.textContent = 'Pemantauan pengajuan Group Loan (GD 1, GD 2, Pending, & Dropout) tersinkronisasi status pencairan KP Daily.';
                else if (isLoanPaid) pDesc.textContent = 'Tabel performa Loan Paid harian & mingguan dengan indikator 2 warna target dan kata Naik/Turun.';
                else pDesc.textContent = 'Data laporan performa & aktivitas dari sheet terkait.';
            }

            // PEMULIHAN UTUH TAMPILAN DASHBOARD
            if (key === 'dashboard') {
                if (statsBox) statsBox.style.display = 'grid';
                if (visualChartBox) visualChartBox.style.display = 'block';
                if (dashboardChartsArea) dashboardChartsArea.style.display = 'block';
                if (summaryPointBox && isLoggedIn) summaryPointBox.style.display = 'block';
                if (bpSummaryBox) bpSummaryBox.style.display = 'none';
                if (dailyBpSummaryBox && isLoggedIn) {
                    dailyBpSummaryBox.style.display = 'block';
                    if (typeof window.loadDailyBPSummary === 'function') window.loadDailyBPSummary();
                }
            } else if (['pencapaianArea', 'pencapaianPoint', 'pencapaian'].indexOf(key) !== -1) {
                if (visualChartBox) visualChartBox.style.display = 'block';
                if (pencapaianChartArea) pencapaianChartArea.style.display = 'block';
                if (summaryPointBox) summaryPointBox.style.display = 'none';
                if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            } else if (['kpiRM', 'kpiAM', 'kpiBM', 'kpi'].indexOf(key) !== -1) {
                if (visualChartBox) visualChartBox.style.display = 'block';
                if (kpiChartArea) kpiChartArea.style.display = 'block';
                if (summaryPointBox) summaryPointBox.style.display = 'none';
                if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            } else {
                if (visualChartBox) visualChartBox.style.display = 'none';
                if (bpSummaryBox) bpSummaryBox.style.display = 'none';
            }

            if (key === 'approvalPerhari' && isLoggedIn) {
                if (approvalMatrixBox) approvalMatrixBox.style.display = 'block';
                if (summaryPointBox) summaryPointBox.style.display = 'none';
                if (typeof window.loadApprovalMatrix === 'function') window.loadApprovalMatrix();
            }

            window.loadCurrentData();
        }

        if (window.innerWidth < 760 && typeof window.toggleSidebar === 'function') window.toggleSidebar();
    };

    window.loadBahanKunjunganAuditTrail = function (menuType) {
        var banner = document.getElementById('auditTrailBanner');
        var uploaderInfo = document.getElementById('auditUploaderInfo');
        var timeBadge = document.getElementById('auditTimestampBadge');
        if (!banner) return;

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getBahanKunjunganAuditTrail === 'function') {
            google.script.run.withSuccessHandler(function (audit) {
                if (audit && banner && uploaderInfo && timeBadge) {
                    uploaderInfo.textContent = (audit.uploaderRole ? audit.uploaderRole + ' ' : '') + audit.uploaderName + ' (' + audit.fileName + ')';
                    timeBadge.textContent = audit.timestampWITA;
                    banner.style.display = 'flex';
                } else if (banner) {
                    banner.style.display = 'none';
                }
            }).getBahanKunjunganAuditTrail('Master Leads');
        }
    };

    window.loadCurrentData = function (forceRefresh) {
        var userKey = window.currentUser ? window.currentUser.nik : 'guest';
        var cacheKey = window.currentKey + '_' + userKey;
        var now = Date.now();

        var updateBadgeEl = document.getElementById('lastUpdateBadge');
        var updateTextEl = document.getElementById('lastUpdateText');

        window.startRefreshTimeTracker();

        if (!forceRefresh && window.dataCache[cacheKey] && (now - window.dataCache[cacheKey].timestamp < window.DATA_CACHE_TTL)) {
            var cached = window.dataCache[cacheKey].data;
            if (cached.restricted) {
                window.handleRestrictedAccess();
                return;
            }
            window.allData = cached.rows || [];
            window.currentHeaders = cached.headers || [];
            window.monitoringGdMetrics = cached.metrics || null;
            window.dashboardMetrics = cached.metrics || null;

            // REVISI BATCH 6 POINT 5: Tampilkan waktu pembaruan untuk semua menu
            if (cached.lastUpdate) {
                if (updateBadgeEl && updateTextEl) {
                    updateTextEl.textContent = 'Terakhir Diperbarui: ' + cached.lastUpdate;
                    updateBadgeEl.style.display = 'inline-flex';
                }
            } else if (updateBadgeEl) {
                updateBadgeEl.style.display = 'none';
            }

            window.populateFilterDropdowns();
            if (window.currentKey === 'renewal') window.populateTanggapanMitraDropdowns();
            window.applyFilter();
            return;
        }

        if (forceRefresh) window.__zettBypassSwrOnce = true;

        var tBody = document.getElementById('tableBody');
        if (tBody) tBody.innerHTML = '<tr><td colspan="20" class="empty">Memuat data dari Supabase...</td></tr>';

        window.showGlobalLoader('Memuat data aktivitas...');

        if (typeof google !== 'undefined' && google.script && google.script.run) {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader('100% Selesai');
                if (res.restricted) {
                    window.handleRestrictedAccess();
                    return;
                }
                window.allData = res.rows || [];
                window.currentHeaders = res.headers || [];
                window.monitoringGdMetrics = res.metrics || null;
                window.dashboardMetrics = res.metrics || null;
                window.dataCache[cacheKey] = { timestamp: Date.now(), data: res };

                // REVISI BATCH 6 POINT 5: Tampilkan waktu pembaruan untuk semua menu
                if (res.lastUpdate) {
                    if (updateBadgeEl && updateTextEl) {
                        updateTextEl.textContent = 'Terakhir Diperbarui: ' + res.lastUpdate;
                        updateBadgeEl.style.display = 'inline-flex';
                    }
                } else if (updateBadgeEl) {
                    updateBadgeEl.style.display = 'none';
                }

                window.populateFilterDropdowns();
                if (window.currentKey === 'renewal') window.populateTanggapanMitraDropdowns();
                window.applyFilter();
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.showToast('Gagal memuat data: ' + err.toString());
            }).getData(window.currentKey, window.currentUser);
        }
    };

    window.handleRestrictedAccess = function () {
        window.allData = [];
        window.filteredData = [];
        var tBody = document.getElementById('tableBody');
        if (tBody) tBody.innerHTML = '<tr><td colspan="20" class="empty" style="color:#dc2626;">Akses Ditolak! Role Anda tidak memiliki izin untuk melihat data ini.</td></tr>';
        var statsContainer = document.getElementById('stats');
        if (statsContainer) statsContainer.innerHTML = '';
        var box = document.getElementById('visualChartBox');
        if (box) box.style.display = 'none';
    };

    window.populateFilterDropdowns = function () {
        var bps = {}, points = {}, areas = {}, weeks = {};
        var dataset = (window.currentKey === 'postDisb') ? (window.postDisbListRaw || window.postDisbList || []) : window.allData;

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var uArea = window.currentUser ? String(window.currentUser.area || '').trim().toLowerCase() : '';
        var uPoint = window.currentUser ? String(window.currentUser.point || '').trim().toLowerCase() : '';

        dataset.forEach(function (r) {
            var bp = window.getCellValue(r, 'bpbm') || window.getCellValue(r, 'bp') || window.getCellValue(r, 'nama') || r['_raw_1'] || r['_raw_19'] || r['_raw_12'] || '';
            var pt = window.getCellValue(r, 'point') || window.getCellValue(r, 'branch') || r['_raw_2'] || r['_raw_7'] || '';
            var ar = window.getCellValue(r, 'area') || r['_raw_3'] || r['_raw_6'] || r['_raw_1'] || '';
            var wk = window.getCellValue(r, 'week') || r['_raw_15'] || '';

            if (bp) bps[bp] = true;
            if (pt) points[pt] = true;
            if (ar) areas[ar] = true;
            if (wk) weeks[wk] = true;
        });

        window.masterPointsList.forEach(function (mp) {
            if (role === '2-AM' && uArea && mp.area.toLowerCase() !== uArea) return;
            if ((role === '3-BM' || role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer') && uPoint && mp.point.toLowerCase() !== uPoint) return;
            points[mp.point] = true;
            if (mp.area) areas[mp.area] = true;
        });

        var selBP = document.getElementById('filterBP');
        var selPt = document.getElementById('filterPoint');
        var selAr = document.getElementById('filterArea');
        var selWeek = document.getElementById('gdWeekFilterSelect');

        var curBp = selBP ? selBP.value : '';
        var curPt = selPt ? selPt.value : '';
        var curAr = selAr ? selAr.value : '';
        var curWk = selWeek ? selWeek.value : '';

        if (selBP) {
            selBP.innerHTML = '<option value="">Semua BP/BM</option>' + Object.keys(bps).sort().map(function (k) { return '<option value="' + k + '">' + k + '</option>'; }).join('');
            if (curBp) selBP.value = curBp;
        }

        if (selPt) {
            var filteredPointsList = Object.keys(points).filter(function (pName) {
                if (!pName || pName === '-') return false;
                if (role === '2-AM' && uArea) {
                    var ptObj = window.masterPointsList.find(function (m) { return m.point.toLowerCase() === pName.toLowerCase(); });
                    if (ptObj && ptObj.area.toLowerCase() !== uArea) return false;
                }
                if ((role === '3-BM' || role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer') && uPoint) {
                    return pName.toLowerCase() === uPoint;
                }
                return true;
            }).sort();

            selPt.innerHTML = '<option value="">Semua Point</option>' + filteredPointsList.map(function (k) { return '<option value="' + k + '">' + k + '</option>'; }).join('');
            if (curPt && filteredPointsList.indexOf(curPt) !== -1) selPt.value = curPt;
            else if ((role === '3-BM' || role === '4-BP' || role === '5-BPR') && filteredPointsList.length === 1) {
                selPt.value = filteredPointsList[0];
            }
        }

        if (selAr) {
            var filteredAreasList = Object.keys(areas).filter(function (aName) {
                if (!aName || aName === '-') return false;
                if ((role === '2-AM' || role === '3-BM' || role === '4-BP') && uArea) {
                    return aName.toLowerCase() === uArea;
                }
                return true;
            }).sort();

            selAr.innerHTML = '<option value="">Semua Area</option>' + filteredAreasList.map(function (k) { return '<option value="' + k + '">' + k + '</option>'; }).join('');
            if (curAr && filteredAreasList.indexOf(curAr) !== -1) selAr.value = curAr;
            else if (filteredAreasList.length === 1) {
                selAr.value = filteredAreasList[0];
            }
        }

        if (selWeek) {
            var weekList = Object.keys(weeks).sort();
            selWeek.innerHTML = '<option value="">Semua Week</option>' + weekList.map(function (w) {
                return '<option value="' + w + '">' + w + '</option>';
            }).join('');
            if (curWk && weekList.indexOf(curWk) !== -1) selWeek.value = curWk;
        }

        var selKpMonth = document.getElementById('filterKpDailyMonth');
        if (selKpMonth && window.currentKey === 'approvalPerhari') {
            var curKpM = selKpMonth.value;
            var monthsMap = {};
            dataset.forEach(function (r) {
                var mVal = String(window.getCellValue(r, 'month') || window.getCellValue(r, 'bulan') || r.month || r.bulan || '').trim();
                if (mVal && mVal !== '-' && mVal !== '') monthsMap[mVal] = true;
            });
            var mKeys = Object.keys(monthsMap).sort();
            window.cachedKpMonths = mKeys;
            selKpMonth.innerHTML = '<option value="">Semua Bulan (Month)</option>' + mKeys.map(function (k) {
                return '<option value="' + k + '">' + k + '</option>';
            }).join('');

            // Default ke Bulan Berjalan (Running Month)
            var curMonthNum = new Date().getMonth() + 1;
            var defaultKpKey = '';
            mKeys.forEach(function (k) {
                if (parseInt(k, 10) === curMonthNum) defaultKpKey = k;
            });
            if (!defaultKpKey && mKeys.length > 0) defaultKpKey = mKeys[mKeys.length - 1];

            if (!selKpMonth.dataset.initialized) {
                if (defaultKpKey) selKpMonth.value = defaultKpKey;
                selKpMonth.dataset.initialized = 'true';
            } else if (curKpM && monthsMap[curKpM]) {
                selKpMonth.value = curKpM;
            }
        }

        var selPostMonth = document.getElementById('filterPostDisbMonth');
        if (selPostMonth && window.currentKey === 'postDisb') {
            var curPostM = selPostMonth.value;
            var pMonthsMap = {};
            dataset.forEach(function (r) {
                var mVal = String(r.month || window.getCellValue(r, 'month') || r.bulan || '').trim();
                if (mVal && mVal !== '-' && mVal !== '') {
                    pMonthsMap[mVal] = true;
                } else {
                    var dStr = r.disbursement_date || window.getCellValue(r, 'disbursement_date') || r.tanggal_approve_uk || '';
                    var dObj = window.parseDateStr(dStr);
                    if (dObj) {
                        var mN = dObj.getMonth() + 1;
                        var mNames = ['', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Oct', 'Nov', 'Des'];
                        var fKey = (mN < 10 ? '0' + mN : mN) + '. ' + (mNames[mN] || mN);
                        pMonthsMap[fKey] = true;
                    }
                }
            });
            if (Object.keys(pMonthsMap).length === 0 && window.cachedKpMonths && window.cachedKpMonths.length > 0) {
                window.cachedKpMonths.forEach(function (k) { pMonthsMap[k] = true; });
            }
            var pKeys = Object.keys(pMonthsMap).sort();
            selPostMonth.innerHTML = '<option value="">Semua Bulan (Month)</option>' + pKeys.map(function (k) {
                return '<option value="' + k + '">' + k + '</option>';
            }).join('');

            // Default ke Bulan Berjalan (Running Month)
            var curMonthNum = new Date().getMonth() + 1;
            var defaultPostKey = '';
            pKeys.forEach(function (k) {
                if (parseInt(k, 10) === curMonthNum) defaultPostKey = k;
            });
            if (!defaultPostKey && pKeys.length > 0) defaultPostKey = pKeys[pKeys.length - 1];

            if (!selPostMonth.dataset.initialized) {
                if (defaultPostKey) selPostMonth.value = defaultPostKey;
                selPostMonth.dataset.initialized = 'true';
            } else if (curPostM && pMonthsMap[curPostM]) {
                selPostMonth.value = curPostM;
            }
        }

        var selPostVerifier = document.getElementById('filterPostDisbVerifier');
        if (selPostVerifier && window.currentKey === 'postDisb') {
            var curPostVer = selPostVerifier.value;
            var verMap = {};
            var activeArFilter = selAr ? selAr.value.toLowerCase().trim() : '';
            var activePtFilter = selPt ? selPt.value.toLowerCase().trim() : '';
            dataset.forEach(function (r) {
                var rA = String(r.area || window.getCellValue(r, 'area') || '').toLowerCase().trim();
                var rP = String(r.branch || r.point || window.getCellValue(r, 'point') || '').toLowerCase().trim();
                if (activeArFilter && rA && rA !== activeArFilter) return;
                if (activePtFilter && rP && rP.indexOf(activePtFilter) === -1) return;
                var vName = String(r.verified_by_name || r.verified_by || '').trim();
                if (vName && vName !== '-' && vName !== 'undefined') {
                    verMap[vName] = true;
                }
            });
            var vKeys = Object.keys(verMap).sort();
            selPostVerifier.innerHTML = '<option value="">Semua Verifikator</option>' + vKeys.map(function (k) {
                return '<option value="' + k.replace(/"/g, '&quot;') + '">' + k + '</option>';
            }).join('');
            if (curPostVer && verMap[curPostVer]) {
                selPostVerifier.value = curPostVer;
            }
        }
    };

    window.setGdQuickFilter = function (filterType) {
        window.gdQuickFilterState = filterType || 'all';

        var btnAll = document.getElementById('btnGdFilterAll');
        var btnGD1 = document.getElementById('btnGdFilterGD1');
        var btnGD2 = document.getElementById('btnGdFilterGD2');
        var btnPending = document.getElementById('btnGdFilterPending');
        var btnDropout = document.getElementById('btnGdFilterDropout');

        [btnAll, btnGD1, btnGD2, btnPending, btnDropout].forEach(function (b) {
            if (b) b.className = 'btn-quick-filter-gd';
        });

        if (filterType === 'gd1' && btnGD1) btnGD1.className = 'btn-quick-filter-gd active-gd1';
        else if (filterType === 'gd2' && btnGD2) btnGD2.className = 'btn-quick-filter-gd active-gd2';
        else if (filterType === 'pending' && btnPending) btnPending.className = 'btn-quick-filter-gd active-pending';
        else if (filterType === 'dropout' && btnDropout) btnDropout.className = 'btn-quick-filter-gd active-dropout';
        else if (btnAll) btnAll.className = 'btn-quick-filter-gd active-all';

        window.applyFilter();
    };

    window.onGdWeekFilterChange = function (weekVal) {
        window.currentGdWeek = String(weekVal || '').trim();
        window.applyFilter();
    };

    window.setValidationQuickFilter = function (state) {
        window.validationQuickFilterState = state || 'all';
        var btnAll = document.getElementById('btnValAll');
        var btnSudah = document.getElementById('btnValSudah');
        var btnBelum = document.getElementById('btnValBelum');
        var btnGagal = document.getElementById('btnValGagal');

        [btnAll, btnSudah, btnBelum, btnGagal].forEach(function (b) {
            if (b) b.className = 'btn-toggle-val';
        });

        if (state === 'sudah' && btnSudah) btnSudah.className = 'btn-toggle-val active-sudah';
        else if (state === 'belum' && btnBelum) btnBelum.className = 'btn-toggle-val active-belum';
        else if (state === 'gagal' && btnGagal) btnGagal.className = 'btn-toggle-val active-gagal';
        else if (btnAll) btnAll.className = 'btn-toggle-val active-all';

        window.applyFilter();
    };

    window.toggleDisburseTodayFilter = function () {
        window.isDisburseTodayFilter = !window.isDisburseTodayFilter;
        var btn = document.getElementById('btnDisbToday');
        if (btn) {
            if (window.isDisburseTodayFilter) btn.classList.add('active');
            else btn.classList.remove('active');
        }
        window.applyFilter();
    };

    window.filterKpWeekDay = function (dayName) {
        window.currentKpWeekDay = dayName || 'all';
        document.querySelectorAll('.kp-week-day-btn').forEach(function (btn) {
            if (btn.getAttribute('data-day') === window.currentKpWeekDay) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        if (typeof window.renderKpWeekTable === 'function') {
            window.renderKpWeekTable();
        }
    };

    window.applyFilter = function (keepPage) {
        var isLoanPaid = ['loanPaidPoint', 'loanPaidArea', 'loanPaidRegional', 'loanPaidBP'].indexOf(window.currentKey) !== -1;
        var isBahanKunjungan = ['cohort7', 'renewal'].indexOf(window.currentKey) !== -1;

        var q = document.getElementById('search') ? document.getElementById('search').value.toLowerCase().trim() : '';
        var bp = document.getElementById('filterBP') ? document.getElementById('filterBP').value.toLowerCase().trim() : '';
        var pt = document.getElementById('filterPoint') ? document.getElementById('filterPoint').value.toLowerCase().trim() : '';
        var ar = document.getElementById('filterArea') ? document.getElementById('filterArea').value.toLowerCase().trim() : '';

        var df = document.getElementById('dateFrom') ? document.getElementById('dateFrom').value : '';
        var dt = document.getElementById('dateTo') ? document.getElementById('dateTo').value : '';

        // Single Date filter logic
        var singleDateBadgeWrapper = document.getElementById('singleDateBadgeWrapper');
        var singleDateFilterText = document.getElementById('singleDateFilterText');
        var isSingleDate = (df && !dt);

        if (singleDateBadgeWrapper && singleDateFilterText) {
            if (isSingleDate) {
                var dParts = df.split('-');
                var formattedDateStr = (dParts.length === 3) ? (dParts[2] + '/' + dParts[1] + '/' + dParts[0]) : df;
                singleDateFilterText.textContent = formattedDateStr;
                singleDateBadgeWrapper.style.display = 'block';
            } else {
                singleDateBadgeWrapper.style.display = 'none';
            }
        }

        var filterProd = document.getElementById('filterProductType') ? document.getElementById('filterProductType').value.toLowerCase().trim() : '';
        var filterCyc = document.getElementById('filterKategoriCycle') ? document.getElementById('filterKategoriCycle').value.toLowerCase().trim() : '';

        var filterPostSt = document.getElementById('filterPostDisbStatus') ? document.getElementById('filterPostDisbStatus').value.toLowerCase().trim() : '';
        var filterPostPr = document.getElementById('filterPostDisbProduct') ? document.getElementById('filterPostDisbProduct').value.toLowerCase().trim() : '';
        var filterPostMo = document.getElementById('filterPostDisbMonth') ? document.getElementById('filterPostDisbMonth').value : '';
        var filterPostVerDate = document.getElementById('filterPostDisbVerifiedDate') ? document.getElementById('filterPostDisbVerifiedDate').value.trim() : '';
        var filterPostVerName = document.getElementById('filterPostDisbVerifier') ? document.getElementById('filterPostDisbVerifier').value.toLowerCase().trim() : '';
        var filterKpMo = document.getElementById('filterKpDailyMonth') ? document.getElementById('filterKpDailyMonth').value.trim() : '';

        var dfApprove = document.getElementById('dateFromApprove') ? document.getElementById('dateFromApprove').value : '';
        var dtApprove = document.getElementById('dateToApprove') ? document.getElementById('dateToApprove').value : '';
        var dfDisb = document.getElementById('dateFromDisb') ? document.getElementById('dateFromDisb').value : '';
        var dtDisb = document.getElementById('dateToDisb') ? document.getElementById('dateToDisb').value : '';

        var dfObj = df ? window.parseDateStr(df) : null;
        var dtObj = dt ? window.parseDateStr(dt) : null;
        if (dfObj) dfObj.setHours(0, 0, 0, 0);
        if (dtObj) dtObj.setHours(23, 59, 59, 999);

        var dfApproveObj = dfApprove ? window.parseDateStr(dfApprove) : null;
        var dtApproveObj = dtApprove ? window.parseDateStr(dtApprove) : null;
        if (dfApproveObj) dfApproveObj.setHours(0, 0, 0, 0);
        if (dtApproveObj) dtApproveObj.setHours(23, 59, 59, 999);

        var dfDisbObj = dfDisb ? window.parseDateStr(dfDisb) : null;
        var dtDisbObj = dtDisb ? window.parseDateStr(dtDisb) : null;
        if (dfDisbObj) dfDisbObj.setHours(0, 0, 0, 0);
        if (dtDisbObj) dtDisbObj.setHours(23, 59, 59, 999);

        window.isShowingDuplicatesOnly = false;
        var btnDup = document.getElementById('btnFilterDuplicate');
        if (btnDup) {
            btnDup.textContent = 'Lihat Data Duplikat';
            btnDup.style.background = '#ea580c';
        }

        window.lowPlafondList = [];
        var countLowPlafondTotal = 0;

        var sourceData = (window.currentKey === 'postDisb') ? (window.postDisbListRaw || window.postDisbList) : window.allData;

        // Real-time counter for Status Validasi Cepat in KP Daily
        var cntAll = 0, cntSudah = 0, cntBelum = 0, cntGagal = 0;

        window.filteredData = sourceData.filter(function (r) {
            var rowBp = String(window.getCellValue(r, 'bpbm') || window.getCellValue(r, 'bp') || window.getCellValue(r, 'nama') || r['_raw_1'] || r['_raw_19'] || r['_raw_12'] || '').toLowerCase();
            var rowPt = String(window.getCellValue(r, 'point') || window.getCellValue(r, 'branch') || r['_raw_2'] || r['_raw_7'] || '').toLowerCase();
            var rowAr = String(window.getCellValue(r, 'area') || r['_raw_3'] || r['_raw_6'] || r['_raw_1'] || '').toLowerCase();

            var rowDateStr = (window.currentKey === 'dashboard') ?
                (window.getCellValue(r, 'tanggal') || r['_raw_12'] || window.getCellValue(r, 'submittedat') || r['_raw_0'] || '') :
                (window.currentKey === 'postDisb') ?
                    (r.disbursement_date || window.getCellValue(r, 'disbursement_date') || '') :
                    (window.getCellValue(r, 'tanggal_approve_uk') || window.getCellValue(r, 'disbursement_date') || window.getCellValue(r, 'tanggal') || window.getCellValue(r, 'submittedat') || r['_raw_0'] || '');

            // REVISI BATCH 6 POINT 3: Filter cerdas Loan Paid berjenjang sesuai hierarki sheet
            if (window.currentKey === 'loanPaidRegional') {
                // Regional mencakup seluruh Gorontalo (abaikan filter dropdown Area, Point & BP)
            } else if (window.currentKey === 'loanPaidArea') {
                // Area sheet: hanya ikuti filter Area, abaikan filter Point & BP
                if (ar && rowAr && rowAr !== ar) return false;
            } else if (window.currentKey === 'loanPaidPoint') {
                // Point sheet: ikuti filter Area & Point, abaikan filter BP
                if (ar && rowAr && rowAr !== ar) return false;
                if (pt && rowPt && rowPt.indexOf(pt) === -1) return false;
            } else if (window.currentKey === 'loanPaidBP') {
                // BP sheet: ikuti filter Area, Point, dan BP
                if (ar && rowAr && rowAr !== ar) return false;
                if (pt && rowPt && rowPt.indexOf(pt) === -1) return false;
                if (bp && rowBp && rowBp.indexOf(bp) === -1) return false;
            } else {
                if (bp && rowBp.indexOf(bp) === -1) return false;
                if (pt && rowPt.indexOf(pt) === -1) return false;
                if (ar && rowAr !== ar) return false;
            }

            // Filter Khusus Monitoring GD
            if (window.currentKey === 'monitoringGD') {
                var rWeek = String(window.getCellValue(r, 'week') || r['_raw_15'] || '').trim();
                var rGdType = String(window.getCellValue(r, 'gd_2') || r['_raw_14'] || '').trim().toUpperCase();
                var rStatusGagal = String(window.getCellValue(r, 'status_gagal_dropping') || r['_raw_13'] || '').trim().toUpperCase();

                if (window.currentGdWeek && rWeek !== window.currentGdWeek) return false;

                if (window.gdQuickFilterState === 'gd1') {
                    if (rGdType.indexOf('GD 1') === -1 && rGdType !== '1' && rGdType !== 'GD1') return false;
                } else if (window.gdQuickFilterState === 'gd2') {
                    if (rGdType.indexOf('GD 2') === -1 && rGdType !== '2' && rGdType !== 'GD2') return false;
                } else if (window.gdQuickFilterState === 'pending') {
                    if (rStatusGagal.indexOf('PENDING') === -1) return false;
                } else if (window.gdQuickFilterState === 'dropout') {
                    if (rStatusGagal.indexOf('DROPOUT') === -1) return false;
                }
            }

            // Filter Khusus Bahan Kunjungan
            if (isBahanKunjungan) {
                var rTanggapan = String(window.getCellValue(r, 'tanggapanmitra') || window.getCellValue(r, 'tanggapan_mitra') || r['Tanggapan Mitra'] || r['tanggapan mitra'] || r.tanggapanmitra || r.tanggapan_mitra || r['_raw_29'] || '').trim();
                var rTanggapanLower = rTanggapan.toLowerCase();
                var hasTanggapan = (rTanggapan && rTanggapan !== '-' && rTanggapanLower !== 'belum ada feedback');

                var isVisited = hasTanggapan || !!r.is_visited || (String(window.getCellValue(r, 'status_kunjungan')).toLowerCase().indexOf('sudah') !== -1);
                var stMinat = String(window.getCellValue(r, 'status_minat')).toLowerCase();
                var isTidakMinat = (rTanggapanLower.indexOf('tidak berminat') !== -1 || rTanggapanLower.indexOf('ditolak fo') !== -1 || rTanggapanLower.indexOf('tolak') !== -1 || stMinat.indexOf('tidak') !== -1 || stMinat.indexOf('bukan') !== -1 || stMinat.indexOf('tolak') !== -1);
                var isMinat = (!isTidakMinat && (rTanggapanLower.indexOf('berminat') !== -1 || stMinat.indexOf('minat') !== -1));

                if (window.currentBahanKunjunganStatus && window.currentBahanKunjunganStatus !== 'all') {
                    if (window.currentBahanKunjunganStatus === 'visited' && !isVisited) return false;
                    if (window.currentBahanKunjunganStatus === 'unvisited' && isVisited) return false;
                    if (window.currentBahanKunjunganStatus === 'minat' && !isMinat) return false;
                    if (window.currentBahanKunjunganStatus === 'tidak_minat' && !isTidakMinat) return false;
                }

                // Filter Tanggapan Mitra (Dinamis dari Sheet)
                if (window.currentTanggapanMitraFilter && window.currentTanggapanMitraFilter !== 'all') {
                    if (window.currentTanggapanMitraFilter === 'belum_ada_feedback' || window.currentTanggapanMitraFilter === '-') {
                        if (hasTanggapan) return false;
                    } else {
                        if (rTanggapanLower !== window.currentTanggapanMitraFilter.toLowerCase()) return false;
                    }
                }
            }

            if (window.currentKey === 'approvalPerhari') {
                if (filterKpMo) {
                    var rMonth = String(window.getCellValue(r, 'month') || window.getCellValue(r, 'bulan') || r.month || r.bulan || '').trim();
                    if (rMonth !== filterKpMo) return false;
                }
                var rProd = String(window.getCellValue(r, 'product_type') || '').toLowerCase();
                var rCyc = String(window.getCellValue(r, 'kategori_cycle') || '').toLowerCase();
                var rValStatus = String(window.getCellValue(r, 'status_validasi') || '').trim();
                var rStatusCair = String(window.getCellValue(r, 'status_cair') || '').trim().toLowerCase();
                var disbVal = window.getCellValue(r, 'disbursement_date');

                if (window.isDisburseTodayFilter) {
                    if (!window.isToday(disbVal)) return false;
                }

                if (filterProd) {
                    if (filterProd === 'modal' && rProd.indexOf('modal') === -1) return false;
                    if (filterProd === 'group loan' && rProd.indexOf('grub') === -1 && rProd.indexOf('group') === -1) return false;
                }

                if (filterCyc) {
                    if (filterCyc === 'new' && (rCyc.indexOf('new') === -1 && rCyc.indexOf('baru') === -1)) return false;
                    if (filterCyc === 'subsequent' && (rCyc.indexOf('subsequent') === -1 && rCyc.indexOf('lanjutan') === -1)) return false;
                }

                if (dfApproveObj || dtApproveObj) {
                    var appDateStr = window.getCellValue(r, 'tanggal_approve_uk');
                    var appDate = window.parseDateStr(appDateStr);
                    if (appDate) {
                        appDate.setHours(12, 0, 0, 0);
                        if (dfApproveObj && dtApproveObj) {
                            if (appDate < dfApproveObj || appDate > dtApproveObj) return false;
                        } else if (dfApproveObj) {
                            if (appDate < dfApproveObj) return false;
                        } else if (dtApproveObj) {
                            if (appDate > dtApproveObj) return false;
                        }
                    } else return false;
                }

                if (dfDisbObj || dtDisbObj) {
                    var disbDateStr = window.getCellValue(r, 'disbursement_date');
                    var disbDate = window.parseDateStr(disbDateStr);
                    if (disbDate) {
                        disbDate.setHours(12, 0, 0, 0);
                        if (dfDisbObj && dtDisbObj) {
                            if (disbDate < dfDisbObj || disbDate > dtDisbObj) return false;
                        } else if (dfDisbObj) {
                            if (disbDate < dfDisbObj) return false;
                        } else if (dtDisbObj) {
                            if (disbDate > dtDisbObj) return false;
                        }
                    } else return false;
                }

                var isGagalCair = (rStatusCair.indexOf('gagal') !== -1);
                var isMenungguAtauCair = (rStatusCair.indexOf('menunggu') !== -1 || rStatusCair.indexOf('sudah cair') !== -1 || rStatusCair === 'cair');

                // Update counters based on area/point/date filters
                cntAll++;
                if (isGagalCair) {
                    cntGagal++;
                } else if (rValStatus === 'Sudah Validasi') {
                    cntSudah++;
                } else if (rValStatus === 'Belum Validasi' && isMenungguAtauCair) {
                    cntBelum++;
                }

                // Apply the selected quick filter state
                if (window.validationQuickFilterState === 'sudah' && rValStatus !== 'Sudah Validasi') return false;
                if (window.validationQuickFilterState === 'belum') {
                    if (rValStatus !== 'Belum Validasi' || !isMenungguAtauCair) return false;
                }
                if (window.validationQuickFilterState === 'gagal' && !isGagalCair) return false;

                // Check Plafond <= 4jt alert
                var plfNum = window.numVal(window.getCellValue(r, 'plafond') || r['_raw_7']);
                var isMenungguCair = (rStatusCair.indexOf('menunggu') !== -1);
                if (isMenungguCair && plfNum > 0 && plfNum <= 4000000) {
                    countLowPlafondTotal++;
                    if (plfNum < 3000000) {
                        window.lowPlafondList.push(r);
                    }
                }
            }

            if (window.currentKey === 'postDisb') {
                var rPostSt = String(r.status_post_disb || window.getCellValue(r, 'status_post_disb') || '').toLowerCase();
                var rPostPr = String(r.product_type || window.getCellValue(r, 'product_type') || '').toLowerCase();

                if (filterPostSt) {
                    if (filterPostSt === 'sudah' && rPostSt.indexOf('sudah') === -1) return false;
                    if (filterPostSt === 'belum' && rPostSt.indexOf('belum') === -1) return false;
                    if (filterPostSt === 'tidak direspon' && rPostSt.indexOf('tidak direspon') === -1) return false;
                    if (filterPostSt === 'tidak bisa dihubungi' && rPostSt.indexOf('tidak bisa dihubungi') === -1) return false;
                }
                if (filterPostPr) {
                    if (filterPostPr === 'modal' && rPostPr.indexOf('modal') === -1) return false;
                    if (filterPostPr === 'group loan' && rPostPr.indexOf('grub') === -1 && rPostPr.indexOf('group') === -1) return false;
                }
                if (filterPostMo) {
                    var targetMo = parseInt(filterPostMo, 10);
                    var rPostMonth = String(r.month || window.getCellValue(r, 'month') || r.bulan || '').trim();
                    var rMoNum = parseInt(rPostMonth, 10);
                    if (rMoNum && rMoNum === targetMo) {
                        // Cocok dengan kolom Month
                    } else {
                        var disbDStr = r.disbursement_date || window.getCellValue(r, 'disbursement_date') || r.tanggal_approve_uk || '';
                        var dObj = window.parseDateStr(disbDStr);
                        if (!dObj || (dObj.getMonth() + 1) !== targetMo) return false;
                    }
                }
                if (filterPostVerName) {
                    var vFull = String(r.verified_by || '').toLowerCase();
                    var vNmOnly = String(r.verified_by_name || '').toLowerCase();
                    if (vNmOnly !== filterPostVerName && vFull.indexOf(filterPostVerName) === -1) return false;
                }
                if (filterPostVerDate) {
                    var vAtRaw = String(r.verified_at || '').trim();
                    if (!vAtRaw || vAtRaw === '-') return false;
                    var vAtDatePart = vAtRaw.split('T')[0].split(' ')[0];
                    var vParsed = window.parseDateStr(vAtDatePart);
                    var targetVD = window.parseDateStr(filterPostVerDate);
                    if (!vParsed || !targetVD ||
                        vParsed.getDate() !== targetVD.getDate() ||
                        vParsed.getMonth() !== targetVD.getMonth() ||
                        vParsed.getFullYear() !== targetVD.getFullYear()) {
                        return false;
                    }
                }
            }

            // Universal Date Filter
            if (window.currentKey !== 'approvalPerhari' && !isLoanPaid && (dfObj || dtObj)) {
                var isDateSheet = ['dashboard', 'postDisb', 'pelayanan', 'sosialisasi', 'kunjunganWL', 'kunjunganDO', 'newPar', 'dpd830', 'dpd3160', 'dpd6190', 'wob', 'validasi', 'suprise', 'monitoringGD', 'cohort7', 'renewal'].indexOf(window.currentKey) !== -1;
                if (isDateSheet) {
                    var rowD = null;
                    if (window.currentKey === 'postDisb' && rowDateStr && String(rowDateStr).indexOf('/') !== -1) {
                        // Aproval Perhari disbursement_date menggunakan format MM/DD/YYYY (cocokkan terhadap kolom month bila ambigu)
                        var dParts = String(rowDateStr).trim().split(' ')[0].split('/');
                        if (dParts.length === 3 && dParts[0].length <= 2 && dParts[1].length <= 2) {
                            var dp0 = parseInt(dParts[0], 10);
                            var dp1 = parseInt(dParts[1], 10);
                            var dp2 = parseInt(dParts[2], 10);
                            var mRef = parseInt(String(r.month || r.bulan || '').replace(/[^0-9]/g, ''), 10);
                            if (mRef && dp0 === mRef && dp1 <= 31) {
                                rowD = new Date(dp2, dp0 - 1, dp1);
                            } else if (mRef && dp1 === mRef && dp0 <= 31) {
                                rowD = new Date(dp2, dp1 - 1, dp0);
                            } else if (dp0 <= 12 && dp1 <= 31) {
                                rowD = new Date(dp2, dp0 - 1, dp1);
                            }
                        }
                    }
                    if (!rowD) rowD = window.parseDateStr(rowDateStr);
                    if (rowD) {
                        if (isSingleDate && dfObj) {
                            if (rowD.getDate() !== dfObj.getDate() || rowD.getMonth() !== dfObj.getMonth() || rowD.getFullYear() !== dfObj.getFullYear()) {
                                return false;
                            }
                        } else {
                            rowD.setHours(12, 0, 0, 0);
                            if (dfObj && dtObj) {
                                if (rowD < dfObj || rowD > dtObj) return false;
                            } else if (dfObj) {
                                if (rowD < dfObj) return false;
                            } else if (dtObj) {
                                if (rowD > dtObj) return false;
                            }
                        }
                    } else {
                        return false;
                    }
                }
            }

            if (q) {
                var fullStr = JSON.stringify(r).toLowerCase();
                if (fullStr.indexOf(q) === -1) return false;
            }

            return true;
        });

        // Update dynamic counter badges for Status Validasi Cepat in KP Daily
        if (window.currentKey === 'approvalPerhari') {
            var elAll = document.getElementById('valAllCount');
            var elSudah = document.getElementById('valSudahCount');
            var elBelum = document.getElementById('valBelumCount');
            var elGagal = document.getElementById('valGagalCount');
            if (elAll) elAll.textContent = cntAll;
            if (elSudah) elSudah.textContent = cntSudah;
            if (elBelum) elBelum.textContent = cntBelum;
            if (elGagal) elGagal.textContent = cntGagal;
        }

        // Tampilkan banner warning Plafond <= 4jt
        var warnBanner = document.getElementById('plafondWarningBanner');
        var warnTitle = document.getElementById('plafondWarningTitleText');
        var warnSub = document.getElementById('plafondWarningSubText');
        if (warnBanner) {
            if (window.currentKey === 'approvalPerhari' && countLowPlafondTotal > 0) {
                warnBanner.style.display = 'flex';
                if (warnTitle) warnTitle.textContent = 'Peringatan: Terdeteksi ' + countLowPlafondTotal + ' Pengajuan Plafond ≤ Rp 4.000.000 (Menunggu Pencairan)';
                if (warnSub) warnSub.textContent = 'Terdapat ' + window.lowPlafondList.length + ' pengajuan plafond < Rp 3.000.000. BM dapat membuka rincian untuk evaluasi reject ke AM.';
            } else {
                warnBanner.style.display = 'none';
            }
        }

        if (window.currentKey === 'postDisb') {
            window.postDisbList = window.filteredData;
        }

        // Sort rows descending by date & time & rowIndex (latest input always on top)
        if (!isLoanPaid) {
            window.filteredData.sort(function (a, b) {
                var dateAStr = (window.currentKey === 'dashboard') ?
                    (window.getCellValue(a, 'tanggal') || a['_raw_12'] || a['_raw_0'] || '') :
                    (window.getCellValue(a, 'tanggal_approve_uk') || window.getCellValue(a, 'disbursement_date') || window.getCellValue(a, 'tanggal') || a['_raw_0'] || '');

                var dateBStr = (window.currentKey === 'dashboard') ?
                    (window.getCellValue(b, 'tanggal') || b['_raw_12'] || b['_raw_0'] || '') :
                    (window.getCellValue(b, 'tanggal_approve_uk') || window.getCellValue(b, 'disbursement_date') || window.getCellValue(b, 'tanggal') || b['_raw_0'] || '');

                var timeAStr = window.getCellValue(a, 'waktu') || a['_raw_13'] || a['_raw_1'] || '';
                var timeBStr = window.getCellValue(b, 'waktu') || b['_raw_13'] || b['_raw_1'] || '';

                var dateA = window.parseDateStr(dateAStr + (timeAStr ? ' ' + timeAStr : ''));
                var dateB = window.parseDateStr(dateBStr + (timeBStr ? ' ' + timeBStr : ''));

                var timeA = (dateA && !isNaN(dateA.getTime())) ? dateA.getTime() : 0;
                var timeB = (dateB && !isNaN(dateB.getTime())) ? dateB.getTime() : 0;

                if (timeB !== timeA) {
                    return timeB - timeA;
                }

                var rIdxA = a._rowIndex || 0;
                var rIdxB = b._rowIndex || 0;
                return rIdxB - rIdxA;
            });
        }

        if (!keepPage) {
            window.currentPage = 1;
        } else {
            var totalCount = window.filteredData.length;
            var curSize = (window.pageSize === 'all') ? totalCount : (parseInt(window.pageSize, 10) || 10);
            var maxPages = Math.ceil(totalCount / curSize) || 1;
            if (window.currentPage > maxPages) window.currentPage = maxPages;
            if (window.currentPage < 1) window.currentPage = 1;
        }
        window.renderMetricCards();
        if (typeof window.renderCharts === 'function') window.renderCharts();

        if (typeof window.renderPointSummaryTable === 'function') {
            window.renderPointSummaryTable(window.currentKey, window.filteredData);
        }

        if (typeof window.renderTable === 'function') window.renderTable();

        if (window.currentKey === 'approvalPerhari' && window.currentUser && typeof window.loadApprovalMatrix === 'function') {
            window.loadApprovalMatrix(false, window.currentMatrixWeekIdx, window.currentMatrixMonthKey);
        }

        if (window.currentKey === 'dashboard' && window.currentUser && typeof window.loadDailyBPSummary === 'function') {
            window.loadDailyBPSummary();
        }
    };

    window.resetFilter = function () {
        if (document.getElementById('search')) document.getElementById('search').value = '';
        if (document.getElementById('filterBP')) document.getElementById('filterBP').value = '';
        if (document.getElementById('filterPoint')) document.getElementById('filterPoint').value = '';
        if (document.getElementById('filterArea')) document.getElementById('filterArea').value = '';
        if (document.getElementById('dateFrom')) document.getElementById('dateFrom').value = '';
        if (document.getElementById('dateTo')) document.getElementById('dateTo').value = '';
        if (document.getElementById('filterProductType')) document.getElementById('filterProductType').value = '';
        if (document.getElementById('filterKategoriCycle')) document.getElementById('filterKategoriCycle').value = '';
        if (document.getElementById('dateFromApprove')) document.getElementById('dateFromApprove').value = '';
        if (document.getElementById('dateToApprove')) document.getElementById('dateToApprove').value = '';
        if (document.getElementById('dateFromDisb')) document.getElementById('dateFromDisb').value = '';
        if (document.getElementById('dateToDisb')) document.getElementById('dateToDisb').value = '';
        if (document.getElementById('gdWeekFilterSelect')) document.getElementById('gdWeekFilterSelect').value = '';
        if (document.getElementById('filterPostDisbMonth')) document.getElementById('filterPostDisbMonth').value = '';
        if (document.getElementById('filterPostDisbStatus')) document.getElementById('filterPostDisbStatus').value = '';
        if (document.getElementById('filterPostDisbProduct')) document.getElementById('filterPostDisbProduct').value = '';
        if (document.getElementById('filterPostDisbVerifiedDate')) document.getElementById('filterPostDisbVerifiedDate').value = '';
        if (document.getElementById('filterPostDisbVerifier')) document.getElementById('filterPostDisbVerifier').value = '';
        if (document.getElementById('filterKpDailyMonth')) document.getElementById('filterKpDailyMonth').value = '';

        window.isDisburseTodayFilter = false;
        var btnDisbToday = document.getElementById('btnDisbToday');
        if (btnDisbToday) btnDisbToday.classList.remove('active');

        var singleDateBadgeWrapper = document.getElementById('singleDateBadgeWrapper');
        if (singleDateBadgeWrapper) singleDateBadgeWrapper.style.display = 'none';

        var badgePointWrapper = document.getElementById('activePointFilterBadgeWrapper');
        if (badgePointWrapper) badgePointWrapper.style.display = 'none';

        window.currentBahanKunjunganStatus = 'all';
        document.querySelectorAll('.btn-shortcut-status').forEach(function (b) {
            if (b.getAttribute('data-status') === 'all') b.classList.add('active');
            else b.classList.remove('active');
        });

        window.setValidationQuickFilter('all');
        window.setGdQuickFilter('all');
        window.currentGdWeek = '';
        window.populateFilterDropdowns();
        window.applyFilter();
    };

    window.changePageSize = function (val) {
        window.pageSize = (val === 'all') ? 'all' : parseInt(val, 10);
        window.currentPage = 1;
        if (typeof window.renderTable === 'function') window.renderTable();
    };

    window.formatRenewalKpStatusText = function (rawStatus) {
        var raw = String(rawStatus || '').trim();
        if (!raw) return '';
        var low = raw.toLowerCase();
        var cleanLabel = raw;
        if (low.indexOf('sudah cair') !== -1 || low === 'cair' || low.indexOf('sudah dicairkan') !== -1) {
            cleanLabel = 'Sudah Cair';
        } else if (low.indexOf('menunggu') !== -1) {
            cleanLabel = 'Menunggu Pencairan';
        } else if (low.indexOf('gagal') !== -1) {
            cleanLabel = 'Gagal Cair';
        }
        return 'Sudah di proses [' + cleanLabel + ']';
    };

    window.exportToCSV = function () {
        var dataset = (window.currentKey === 'postDisb') ? window.postDisbList : window.filteredData;
        if (!dataset || dataset.length === 0) {
            window.showToast('Tidak ada data untuk diekspor!');
            return;
        }

        var cols = (typeof window.getDisplayColumns === 'function') ? window.getDisplayColumns(window.currentKey, false) : [];
        if (window.currentKey === 'renewal') {
            cols = cols.slice();
            var custIdx = -1;
            for (var ci = 0; ci < cols.length; ci++) {
                var ck = String(cols[ci].key || '').toLowerCase();
                if (ck === 'customer_number' || ck === 'customernumber' || ck === 'customerid' || ck === 'nomormitra') {
                    custIdx = ci;
                    break;
                }
            }
            var kpColDef = { key: '_status_kp_daily', label: 'STATUS KP DAILY' };
            if (custIdx !== -1) {
                cols.splice(custIdx + 1, 0, kpColDef);
            } else {
                cols.push(kpColDef);
            }

            if (typeof XLSX !== 'undefined') {
                var headerLabels = cols.map(function (c) { return c.label; });
                var aoa = [headerLabels];
                dataset.forEach(function (row) {
                    var rowCells = cols.map(function (col) {
                        if (col.key === '_status_kp_daily') {
                            return window.formatRenewalKpStatusText(row.status_proses_kp) || '-';
                        }
                        var val = window.getCellValue(row, col.key, col.rawIdx);
                        return (val !== undefined && val !== null && val !== '') ? String(val) : '-';
                    });
                    aoa.push(rowCells);
                });
                var wb = XLSX.utils.book_new();
                var ws = XLSX.utils.aoa_to_sheet(aoa);
                ws['!cols'] = cols.map(function (col) {
                    var maxLen = String(col.label || '').length;
                    for (var ri = 1; ri < Math.min(aoa.length, 50); ri++) {
                        var len = String(aoa[ri][cols.indexOf(col)] || '').length;
                        if (len > maxLen) maxLen = len;
                    }
                    return { wch: Math.min(42, Math.max(14, maxLen + 3)) };
                });
                XLSX.utils.book_append_sheet(wb, ws, 'Master Leads');
                XLSX.writeFile(wb, 'Master_Leads_Renewal_' + Date.now() + '.xlsx');
                window.showToast('✓ Berhasil mendownload Excel Master Leads (' + dataset.length + ' data) dengan kolom Status KP terpisah.');
                return;
            }
        }

        var csvContent = "\uFEFF";
        var headers = cols.map(function (c) { return '"' + c.label + '"'; }).join(",");
        csvContent += headers + "\r\n";

        dataset.forEach(function (row) {
            var rowArray = cols.map(function (col) {
                if (col.key === '_status_kp_daily') {
                    var kpVal = window.formatRenewalKpStatusText(row.status_proses_kp) || '-';
                    return '"' + String(kpVal).replace(/"/g, '""') + '"';
                }
                var val = window.getCellValue(row, col.key, col.rawIdx) || '-';
                return '"' + String(val).replace(/"/g, '""') + '"';
            });
            csvContent += rowArray.join(",") + "\r\n";
        });

        var blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "Export_Data_" + window.currentKey + "_" + Date.now() + ".csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(function () { URL.revokeObjectURL(url); }, 200);
    };

    window.openRejectPlafondModal = function () {
        var modal = document.getElementById('rejectPlafondModal');
        var tBody = document.getElementById('rejectPlafondTableBody');
        var cnt = document.getElementById('rejectPlafondCount');
        if (!modal || !tBody) return;

        var list = window.lowPlafondList || [];
        if (cnt) cnt.textContent = list.length + ' mitra terdeteksi pengajuan < Rp 3.000.000';

        if (list.length === 0) {
            tBody.innerHTML = '<tr><td colspan="7" class="empty">Tidak ada data mitra dengan plafond < Rp 3.000.000.</td></tr>';
        } else {
            tBody.innerHTML = list.map(function (r) {
                var plf = window.numVal(window.getCellValue(r, 'plafond') || r['_raw_7']);
                return '<tr>' +
                    '<td>' + (window.getCellValue(r, 'regional') || 'Gorontalo') + '</td>' +
                    '<td>' + (window.getCellValue(r, 'area') || '-') + '</td>' +
                    '<td><strong>' + (window.getCellValue(r, 'point') || window.getCellValue(r, 'branch') || '-') + '</strong></td>' +
                    '<td>' + (window.getCellValue(r, 'customer_number') || '-') + '</td>' +
                    '<td>' + (window.getCellValue(r, 'loan_id') || '-') + '</td>' +
                    '<td><strong>' + (window.getCellValue(r, 'customer_name') || '-') + '</strong></td>' +
                    '<td style="color:#b91c1c;font-weight:850;">Rp ' + plf.toLocaleString('id-ID') + '</td>' +
                    '</tr>';
            }).join('');
        }

        modal.style.display = 'flex';
    };

    window.closeRejectPlafondModal = function () {
        var modal = document.getElementById('rejectPlafondModal');
        if (modal) modal.style.display = 'none';
    };

    window.downloadRejectPlafondData = function () {
        var list = window.lowPlafondList || [];
        if (list.length === 0) {
            window.showToast('Tidak ada data reject untuk diunduh!');
            return;
        }

        var csvContent = "\uFEFF";
        csvContent += '"Regional","Area","Point","Customer Number","Loan Id","Nama Mitra","Plafond"\r\n';

        list.forEach(function (r) {
            var reg = window.getCellValue(r, 'regional') || 'Gorontalo';
            var ar = window.getCellValue(r, 'area') || '-';
            var pt = window.getCellValue(r, 'point') || window.getCellValue(r, 'branch') || '-';
            var custNum = window.getCellValue(r, 'customer_number') || '-';
            var loanId = window.getCellValue(r, 'loan_id') || '-';
            var custName = window.getCellValue(r, 'customer_name') || '-';
            var plf = window.numVal(window.getCellValue(r, 'plafond') || r['_raw_7']);

            csvContent += '"' + reg.replace(/"/g, '""') + '",' +
                '"' + ar.replace(/"/g, '""') + '",' +
                '"' + pt.replace(/"/g, '""') + '",' +
                '"' + custNum.replace(/"/g, '""') + '",' +
                '"' + loanId.replace(/"/g, '""') + '",' +
                '"' + custName.replace(/"/g, '""') + '",' +
                '"' + plf + '"\r\n';
        });

        var blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "Data_Reject_Plafond_Under_3Juta_" + Date.now() + ".csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(function () { URL.revokeObjectURL(url); }, 200);
    };

    window.renderMetricCards = function () {
        var statsContainer = document.getElementById('stats');
        if (!statsContainer) return;
        var key = window.currentKey;
        var data = window.filteredData;
        var cards = [];

        // ISOLASI KETAT KARTU POST DISB: HANYA TAMPIL DI MENU postDisb!
        var pdContainer = document.getElementById('postDisbMetricsContainer');
        if (key === 'postDisb') {
            var pData = window.postDisbList || data;
            var cVerified = 0, cUnverified = 0, cNoResp = 0, cUnreach = 0;

            pData.forEach(function (r) {
                var st = String(r.status_post_disb || window.getCellValue(r, 'status_post_disb') || '').trim();
                if (st === 'Sudah Post Disb') cVerified++;
                else if (st === 'Tidak Direspon') cNoResp++;
                else if (st === 'Tidak Bisa Dihubungi') cUnreach++;
                else cUnverified++;
            });

            var totPD = pData.length;
            var pctVer = totPD > 0 ? ((cVerified / totPD) * 100).toFixed(1) + '%' : '0.0%';
            var pctUnv = totPD > 0 ? ((cUnverified / totPD) * 100).toFixed(1) + '%' : '0.0%';
            var pctNoR = totPD > 0 ? ((cNoResp / totPD) * 100).toFixed(1) + '%' : '0.0%';
            var pctUnr = totPD > 0 ? ((cUnreach / totPD) * 100).toFixed(1) + '%' : '0.0%';

            var elVerPct = document.getElementById('pdMetricVerifiedPct');
            var elVerCnt = document.getElementById('pdMetricVerifiedCount');
            var elUnvPct = document.getElementById('pdMetricUnverifiedPct');
            var elUnvCnt = document.getElementById('pdMetricUnverifiedCount');
            var elNoRPct = document.getElementById('pdMetricNoResponsePct');
            var elNoRCnt = document.getElementById('pdMetricNoResponseCount');
            var elUnrPct = document.getElementById('pdMetricUnreachablePct');
            var elUnrCnt = document.getElementById('pdMetricUnreachableCount');

            if (elVerPct) elVerPct.textContent = pctVer;
            if (elVerCnt) elVerCnt.textContent = cVerified + ' Mitra Terverifikasi';
            if (elUnvPct) elUnvPct.textContent = pctUnv;
            if (elUnvCnt) elUnvCnt.textContent = cUnverified + ' Mitra Belum Post Disb';
            if (elNoRPct) elNoRPct.textContent = pctNoR;
            if (elNoRCnt) elNoRCnt.textContent = cNoResp + ' Mitra Tidak Merespon';
            if (elUnrPct) elUnrPct.textContent = pctUnr;
            if (elUnrCnt) elUnrCnt.textContent = cUnreach + ' Mitra Nomor Tidak Aktif';

            if (pdContainer) pdContainer.style.display = 'grid';
            return;
        } else {
            // Sembunyikan total di luar menu postDisb
            if (pdContainer) pdContainer.style.display = 'none';
        }

        // Monitoring GD Highlights
        if (key === 'monitoringGD') {
            var totAmountGD1 = 0, totAmountGD2 = 0;
            var mitrasGD1 = {}, mitrasGD2 = {};
            var newMitraGD1 = 0, lanMitraGD1 = 0;
            var newMitraGD2 = 0, lanMitraGD2 = 0;

            data.forEach(function (r) {
                var plf = window.numVal(window.getCellValue(r, 'plafond') || r['_raw_10']);
                var gdType = String(window.getCellValue(r, 'gd_2') || r['_raw_14'] || '').trim().toUpperCase();
                var borrower = String(window.getCellValue(r, 'borrower') || window.getCellValue(r, 'namamitra') || r['_raw_2'] || '').trim();
                var katMitra = String(window.getCellValue(r, 'kategori_mitra') || r['_raw_18'] || '').trim().toLowerCase();
                var isNew = (katMitra.indexOf('baru') !== -1 || katMitra.indexOf('new') !== -1);
                var isLan = (katMitra.indexOf('lanjut') !== -1 || katMitra.indexOf('subsequent') !== -1);

                if (gdType.indexOf('GD 1') !== -1 || gdType === '1' || gdType === 'GD1') {
                    totAmountGD1 += plf;
                    if (borrower) mitrasGD1[borrower.toLowerCase()] = true;
                    if (isNew) newMitraGD1++;
                    else if (isLan) lanMitraGD1++;
                } else if (gdType.indexOf('GD 2') !== -1 || gdType === '2' || gdType === 'GD2') {
                    totAmountGD2 += plf;
                    if (borrower) mitrasGD2[borrower.toLowerCase()] = true;
                    if (isNew) newMitraGD2++;
                    else if (isLan) lanMitraGD2++;
                }
            });

            var countMitraGD1 = Object.keys(mitrasGD1).length;
            var countMitraGD2 = Object.keys(mitrasGD2).length;

            var m = window.monitoringGdMetrics || {};
            var kpSudahNom = m.kpSudahCairNominal || 0;
            var kpSudahCnt = m.kpSudahCairCount || 0;
            var kpMenungguNom = m.kpMenungguCairNominal || 0;
            var kpMenungguCnt = m.kpMenungguCairCount || 0;
            var totalKpGroupAmount = m.totalKpAmount || (kpSudahNom + kpMenungguNom);

            var pctGD1 = totalKpGroupAmount > 0 ? ((totAmountGD1 / totalKpGroupAmount) * 100).toFixed(1) + '%' : '0.0%';
            var pctGD2 = totalKpGroupAmount > 0 ? ((totAmountGD2 / totalKpGroupAmount) * 100).toFixed(1) + '%' : '0.0%';

            cards = [
                {
                    label: 'Total Amount GD 1',
                    val: 'Rp ' + totAmountGD1.toLocaleString('id-ID'),
                    icon: 'GD1',
                    note: countMitraGD1 + ' Mitra (' + newMitraGD1 + ' Baru / ' + lanMitraGD1 + ' Lanjutan) • Rasio: ' + pctGD1
                },
                {
                    label: 'Total Amount GD 2',
                    val: 'Rp ' + totAmountGD2.toLocaleString('id-ID'),
                    icon: 'GD2',
                    note: countMitraGD2 + ' Mitra (' + newMitraGD2 + ' Baru / ' + lanMitraGD2 + ' Lanjutan) • Rasio: ' + pctGD2
                },
                {
                    label: 'Group Loan Sudah Cair (KP Daily)',
                    val: 'Rp ' + kpSudahNom.toLocaleString('id-ID'),
                    icon: '✓',
                    note: kpSudahCnt + ' Mitra Terkonfirmasi Cair'
                },
                {
                    label: 'Group Loan Menunggu Cair (KP Daily)',
                    val: 'Rp ' + kpMenungguNom.toLocaleString('id-ID'),
                    icon: '⏳',
                    note: kpMenungguCnt + ' Mitra Siap Cair • Total KP: Rp ' + totalKpGroupAmount.toLocaleString('id-ID')
                }
            ];

            // PEMULIHAN UTUH 12 HIGHLIGHT CARDS DASHBOARD
        } else if (key === 'dashboard') {
            var uniqueBPs = [];
            var pointsSet = {};
            var uniqueEligibleMitras = {};
            var uniqueDOMitras = {};
            var uniqueSOSMitras = {};

            var eligibleMinat = 0, eligibleTdkMinat = 0;
            var doMinat = 0, doTdkMinat = 0;
            var sosAman = 0, sosPalsu = 0;

            var newParVisit = 0, newParCol = 0;
            var dpd130Visit = 0, dpd130Col = 0;
            var dpd3160Visit = 0, dpd3160Col = 0;
            var dpd6190Visit = 0, dpd6190Col = 0;
            var wobVisit = 0, wobCol = 0;

            var valMajelisSet = {};
            var valMitraVisit = 0, valMitraValid = 0;
            var supMajelisSet = {};
            var supMitraTotal = 0;

            data.forEach(function (r) {
                var rawBp = String(window.getCellValue(r, 'bpbm') || window.getCellValue(r, 'bp') || window.getCellValue(r, 'nama') || r['_raw_1'] || '').trim();
                var pt = window.getCellValue(r, 'point') || window.getCellValue(r, 'branch') || r['_raw_2'] || '';

                if (rawBp && rawBp !== '-' && rawBp.toLowerCase() !== 'undefined') {
                    var foundBp = false;
                    for (var b = 0; b < uniqueBPs.length; b++) {
                        if (window.calculateNameSimilarity(uniqueBPs[b], rawBp) >= 0.90) {
                            foundBp = true;
                            break;
                        }
                    }
                    if (!foundBp) uniqueBPs.push(rawBp);
                }
                if (pt) pointsSet[pt] = true;

                var rawId = window.getCellValue(r, 'idloan') || window.getCellValue(r, 'id_loan') || window.getCellValue(r, 'loan_id') || '';
                var cleanId = window.normalizeNumericId(rawId);
                var namaMitra = String(window.getCellValue(r, 'namamitra') || window.getCellValue(r, 'namacalonmitra') || window.getCellValue(r, 'nama_mitra') || '').trim().toLowerCase();
                var mitraKey = cleanId ? ('LOAN_' + cleanId) : (namaMitra ? ('NM_' + namaMitra) : ('ROW_' + Math.random()));

                var act = String(window.getCellValue(r, 'aktivitas') || r['_raw_4'] || '').toLowerCase();
                var ket = String(window.getCellValue(r, 'keterangan') || '').trim().toLowerCase();
                var hst = String(window.getCellValue(r, 'hasilvisit') || r['_raw_8'] || '').trim().toLowerCase();
                var colNom = window.numVal(window.getCellValue(r, 'nominalcollect') || r['_raw_10']);
                var majelisName = String(window.getCellValue(r, 'majelis') || r['_raw_5'] || r['_raw_4'] || '').trim().toLowerCase();

                var isMinat = (ket === 'minat' || (ket.indexOf('minat') !== -1 && ket.indexOf('tidak') === -1 && ket.indexOf('belum') === -1 && ket.indexOf('blm') === -1)) ||
                    (hst.indexOf('minat') !== -1 && hst.indexOf('tidak') === -1 && hst.indexOf('belum') === -1 && hst.indexOf('blm') === -1);

                if (act.indexOf('eligible') !== -1 || act.indexOf('wl') !== -1) {
                    if (!uniqueEligibleMitras[mitraKey]) {
                        uniqueEligibleMitras[mitraKey] = true;
                        if (isMinat) eligibleMinat++; else eligibleTdkMinat++;
                    }
                } else if (act.indexOf('do') !== -1 || act.indexOf('drop out') !== -1) {
                    if (!uniqueDOMitras[mitraKey]) {
                        uniqueDOMitras[mitraKey] = true;
                        if (isMinat) doMinat++; else doTdkMinat++;
                    }
                } else if (act.indexOf('sos') !== -1 || act.indexOf('sosialisasi') !== -1 || r.is_sosialisasi || r.namacalonmitra) {
                    if (!uniqueSOSMitras[mitraKey]) {
                        uniqueSOSMitras[mitraKey] = true;
                        var kText = (ket + ' ' + hst).toLowerCase();
                        if (kText.indexOf('palsu') !== -1 || kText.indexOf('potensi') !== -1) sosPalsu++; else sosAman++;
                    }
                } else if (act.indexOf('new par') !== -1 || act.indexOf('newpar') !== -1) {
                    newParVisit++; newParCol += colNom;
                } else if (act.indexOf('8-30') !== -1 || act.indexOf('830') !== -1 || act.indexOf('par 8-30') !== -1 || act.indexOf('dpd 8-30') !== -1 || act.indexOf('par 1-30') !== -1 || act.indexOf('dpd 1-30') !== -1) {
                    dpd130Visit++; dpd130Col += colNom;
                } else if (act.indexOf('31-60') !== -1 || act.indexOf('3160') !== -1 || act.indexOf('par 31-60') !== -1 || act.indexOf('dpd 31-60') !== -1) {
                    dpd3160Visit++; dpd3160Col += colNom;
                } else if (act.indexOf('61-90') !== -1 || act.indexOf('6190') !== -1 || act.indexOf('par 61-90') !== -1 || act.indexOf('dpd 61-90') !== -1) {
                    dpd6190Visit++; dpd6190Col += colNom;
                } else if (act.indexOf('wob') !== -1) {
                    wobVisit++; wobCol += colNom;
                } else if (act.indexOf('validasi') !== -1) {
                    if (majelisName) valMajelisSet[majelisName] = true;
                    valMitraVisit++;
                    var validKws = ['done', 'vuk', 'sesuai', 'selesai', 'aprove', 'aproval', 'valid'];
                    var isValid = validKws.some(function (kw) { return (ket + ' ' + hst).indexOf(kw) !== -1; });
                    if (isValid) valMitraValid++;
                } else if (act.indexOf('suprise') !== -1 || act.indexOf('surprise') !== -1) {
                    if (majelisName) supMajelisSet[majelisName] = true;
                    supMitraTotal += window.numVal(window.getCellValue(r, 'jumlahmitra') || r['_raw_6']);
                }
            });

            var totalSosCount = Object.keys(uniqueSOSMitras).length;
            if (totalSosCount === 0 && window.dashboardMetrics && window.dashboardMetrics.sosTotal) {
                totalSosCount = window.dashboardMetrics.sosTotal;
                sosAman = window.dashboardMetrics.sosAman;
                sosPalsu = window.dashboardMetrics.sosPotensiPalsu;
            }

            var countValMajelis = Object.keys(valMajelisSet).length;
            var pctValidasi = valMitraVisit > 0 ? ((valMitraValid / valMitraVisit) * 100).toFixed(1) + '%' : '0.0%';
            var countSupMajelis = Object.keys(supMajelisSet).length;
            var avgSupMitra = countSupMajelis > 0 ? (supMitraTotal / countSupMajelis).toFixed(1) : '0';

            // 12 Highlight Cards Lengkap Dashboard
            cards = [
                { label: 'Total BP/BM', val: uniqueBPs.length, icon: 'BP', note: 'BP/BM unik (Fuzzy 90%)' },
                { label: 'Total Point', val: Object.keys(pointsSet).length, icon: 'PT', note: 'Point cabang terdeteksi' },
                { label: 'Kunjungan Eligible (WL)', val: Object.keys(uniqueEligibleMitras).length, icon: 'E', note: eligibleMinat + ' Minat / ' + eligibleTdkMinat + ' Tdk Minat' },
                { label: 'Kunjungan DO', val: Object.keys(uniqueDOMitras).length, icon: 'DO', note: doMinat + ' Minat / ' + doTdkMinat + ' Tdk Minat' },
                { label: 'Sosialisasi Calon Mitra', val: totalSosCount, icon: 'S', note: sosAman + ' Aman / ' + sosPalsu + ' Potensi Palsu' },
                { label: 'Validasi UK / Modal BM', val: valMitraVisit, icon: 'V', note: valMitraValid + ' Valid (' + pctValidasi + ') • ' + countValMajelis + ' Majelis' },
                { label: 'Kolek New Par', val: newParVisit + ' Visit', icon: 'NP', note: 'Rp ' + newParCol.toLocaleString('id-ID') },
                { label: 'Kolek DPD 8-30', val: dpd130Visit + ' Visit', icon: 'D1', note: 'Rp ' + dpd130Col.toLocaleString('id-ID') },
                { label: 'Kolek DPD 31-60', val: dpd3160Visit + ' Visit', icon: 'D2', note: 'Rp ' + dpd3160Col.toLocaleString('id-ID') },
                { label: 'Kolek DPD 61-90', val: dpd6190Visit + ' Visit', icon: 'D3', note: 'Rp ' + dpd6190Col.toLocaleString('id-ID') },
                { label: 'Kolek WOB', val: wobVisit + ' Visit', icon: 'WB', note: 'Rp ' + wobCol.toLocaleString('id-ID') },
                { label: 'Surprise Visit', val: countSupMajelis > 0 ? countSupMajelis + ' Majelis' : '0 Majelis', icon: 'SV', note: supMitraTotal + ' Mitra (Rata ' + avgSupMitra + '/Majelis)' }
            ];

            // KPI RM / AM / BM Highlights
        } else if (key === 'kpiRM' || key === 'kpiAM' || key === 'kpiBM') {
            var totPlfNew = 0, sumScoreNew = 0, totPlfRen = 0, sumScoreRen = 0;
            var sumRep0 = 0, sumScore0 = 0, sumScore130 = 0, sumScore3190 = 0;
            var lenK = data.length || 1;

            data.forEach(function (r) {
                var idxNew = (key === 'kpiRM') ? 7 : (key === 'kpiAM') ? 8 : 9;
                var idxScoreNew = (key === 'kpiRM') ? 9 : (key === 'kpiAM') ? 10 : 11;
                var idxRen = (key === 'kpiRM') ? 11 : (key === 'kpiAM') ? 12 : 13;
                var idxScoreRen = (key === 'kpiRM') ? 13 : (key === 'kpiAM') ? 14 : 15;
                var idxRep0 = (key === 'kpiRM') ? 15 : (key === 'kpiAM') ? 16 : 17;
                var idxScore0 = (key === 'kpiRM') ? 17 : (key === 'kpiAM') ? 18 : 19;
                var idxScore130 = (key === 'kpiRM') ? 21 : (key === 'kpiAM') ? 22 : 23;
                var idxScore3190 = (key === 'kpiRM') ? 25 : (key === 'kpiAM') ? 26 : 27;

                totPlfNew += window.numVal(r['_raw_' + idxNew] || window.getCellValue(r, 'mitracairnewperbulan'));
                sumScoreNew += window.numVal(r['_raw_' + idxScoreNew] || window.getCellValue(r, 'scoremitracairnewperbulan'));
                totPlfRen += window.numVal(r['_raw_' + idxRen] || window.getCellValue(r, 'renewalmitracairperbulan'));
                sumScoreRen += window.numVal(r['_raw_' + idxScoreRen] || window.getCellValue(r, 'scorerenewalmitracairperbulan'));
                sumRep0 += window.numVal(r['_raw_' + idxRep0] || window.getCellValue(r, 'repaymentratedpd0'));
                sumScore0 += window.numVal(r['_raw_' + idxScore0] || window.getCellValue(r, 'scorerepaymentratedpd0'));
                sumScore130 += window.numVal(r['_raw_' + idxScore130] || window.getCellValue(r, 'scorerepaymentrate130daritunggakan'));
                sumScore3190 += window.numVal(r['_raw_' + idxScore3190] || window.getCellValue(r, 'scorerepaymentrate3190'));
            });

            cards = [
                { label: 'Plafond Mitra Cair New', val: 'Rp ' + totPlfNew.toLocaleString('id-ID'), icon: 'MC', note: 'Total Plafond' },
                { label: 'Score Mitra Cair New', val: (sumScoreNew / lenK).toFixed(1), icon: 'S1', note: 'Rata-rata Score' },
                { label: 'Plafond Renewal Mitra', val: 'Rp ' + totPlfRen.toLocaleString('id-ID'), icon: 'RN', note: 'Total Plafond' },
                { label: 'Score Renewal Mitra', val: (sumScoreRen / lenK).toFixed(1), icon: 'S2', note: 'Rata-rata Score' },
                { label: '% Repayment Rate DPD 0', val: (sumRep0 / lenK).toFixed(1) + '%', icon: 'R0', note: 'Rata-rata %' },
                { label: 'Score Repayment DPD 0', val: (sumScore0 / lenK).toFixed(1), icon: 'S3', note: 'Rata-rata Score' },
                { label: 'Score Repayment DPD 1-30', val: (sumScore130 / lenK).toFixed(1), icon: 'S4', note: 'Rata-rata Score' },
                { label: 'Score Repayment DPD 31-90', val: (sumScore3190 / lenK).toFixed(1), icon: 'S5', note: 'Rata-rata Score' }
            ];

            // KPI BP Highlights
        } else if (key === 'kpi') {
            var totMitraNew = 0, sumScoreNewBp = 0, totMitraRen = 0, sumScoreRenBp = 0;
            var sumRep0Bp = 0, sumScore0Bp = 0, sumScore130Bp = 0, sumScore3190Bp = 0;
            var lenBp = data.length || 1;

            data.forEach(function (r) {
                totMitraNew += window.numVal(r['_raw_9'] || window.getCellValue(r, 'mitracairnewperbulan'));
                sumScoreNewBp += window.numVal(r['_raw_11'] || window.getCellValue(r, 'scoremitracairnewperbulan'));
                totMitraRen += window.numVal(r['_raw_13'] || window.getCellValue(r, 'renewalmitracairperbulan'));
                sumScoreRenBp += window.numVal(r['_raw_15'] || window.getCellValue(r, 'scorerenewalmitracairperbulan'));
                sumRep0Bp += window.numVal(r['_raw_17'] || window.getCellValue(r, 'repaymentratedpd0'));
                sumScore0Bp += window.numVal(r['_raw_19'] || window.getCellValue(r, 'scorerepaymentratedpd0'));
                sumScore130Bp += window.numVal(r['_raw_23'] || window.getCellValue(r, 'scorerepaymentrate130daritunggakan'));
                sumScore3190Bp += window.numVal(r['_raw_27'] || window.getCellValue(r, 'scorerepaymentrate3190'));
            });

            cards = [
                { label: 'Jumlah Mitra Cair New', val: totMitraNew.toLocaleString('id-ID'), icon: 'MC', note: 'Total Mitra' },
                { label: 'Score Mitra Cair New', val: (sumScoreNewBp / lenBp).toFixed(1), icon: 'S1', note: 'Rata-rata Score' },
                { label: 'Total Renewal Mitra', val: totMitraRen.toLocaleString('id-ID'), icon: 'RN', note: 'Total Mitra' },
                { label: 'Score Renewal Mitra', val: (sumScoreRenBp / lenBp).toFixed(1), icon: 'S2', note: 'Rata-rata Score' },
                { label: '% Repayment Rate DPD 0', val: (sumRep0Bp / lenBp).toFixed(1) + '%', icon: 'R0', note: 'Rata-rata %' },
                { label: 'Score Repayment DPD 0', val: (sumScore0Bp / lenBp).toFixed(1), icon: 'S3', note: 'Rata-rata Score' },
                { label: 'Score Repayment DPD 1-30', val: (sumScore130Bp / lenBp).toFixed(1), icon: 'S4', note: 'Rata-rata Score' },
                { label: 'Score Repayment DPD 31-90', val: (sumScore3190Bp / lenBp).toFixed(1), icon: 'S5', note: 'Rata-rata Score' }
            ];

            // Pencapaian Highlights
        } else if (key === 'pencapaianArea' || key === 'pencapaianPoint' || key === 'pencapaian') {
            var calculationRows = data;
            if (key === 'pencapaianArea') {
                var seenAreas = {};
                calculationRows = [];
                data.forEach(function (row) {
                    var arName = String(window.getCellValue(row, 'area') || '').trim().toLowerCase();
                    if (arName && !seenAreas[arName]) {
                        seenAreas[arName] = true;
                        calculationRows.push(row);
                    }
                });
            }

            var sumActualNTB = 0, sumActualETB = 0, sumMitra = 0, sumTotalDisb = 0;
            var sumTarget = 0, sumAchNTB = 0, sumAchETB = 0;

            calculationRows.forEach(function (r) {
                sumActualNTB += window.numVal(window.getCellValue(r, 'actualntb'));
                sumActualETB += window.numVal(window.getCellValue(r, 'actualetb'));
                sumMitra += window.numVal(window.getCellValue(r, 'jumlahmitra'));
                sumTotalDisb += window.numVal(window.getCellValue(r, 'totaldisb') || window.getCellValue(r, 'totalplafond'));
                sumTarget += window.numVal(window.getCellValue(r, 'target') || window.getCellValue(r, 'targettotal'));
                sumAchNTB += window.numVal(window.getCellValue(r, 'achievmentntb'));
                sumAchETB += window.numVal(window.getCellValue(r, 'achievmentetb'));
            });

            var lenP = calculationRows.length || 1;
            var avgAchNTB = (sumAchNTB / lenP).toFixed(1) + '%';
            var avgAchETB = (sumAchETB / lenP).toFixed(1) + '%';
            var achTotalVal = sumTarget > 0 ? ((sumTotalDisb / sumTarget) * 100).toFixed(1) + '%' : '0.0%';

            var rankVal = '-';
            if (calculationRows.length > 0) {
                var firstRank = window.getCellValue(calculationRows[0], 'ranking');
                if (firstRank && firstRank !== '-') {
                    rankVal = '#' + firstRank;
                }
            }

            cards = [
                { label: 'ACTUAL NTB', val: sumActualNTB.toLocaleString('id-ID'), icon: 'NTB', note: 'Total Actual NTB' },
                { label: 'ACTUAL ETB', val: sumActualETB.toLocaleString('id-ID'), icon: 'ETB', note: 'Total Actual ETB' },
                { label: 'Jumlah Mitra', val: sumMitra.toLocaleString('id-ID'), icon: 'MT', note: 'Total Mitra' },
                { label: 'Total Disb', val: 'Rp ' + sumTotalDisb.toLocaleString('id-ID'), icon: 'DS', note: 'Total Disb' },
                { label: 'ACHIEVMENT NTB', val: avgAchNTB, icon: 'A1', note: 'Rata-rata %' },
                { label: 'ACHIEVMENT ETB', val: avgAchETB, icon: 'A2', note: 'Rata-rata %' },
                { label: 'ACHIEVMENT TOTAL', val: achTotalVal, icon: 'AT', note: 'Total Actual ÷ Total Target' },
                { label: 'Ranking', val: rankVal, icon: 'RK', note: (calculationRows.length === 1 ? 'Peringkat Terpilih' : 'Sesuai Filter') }
            ];

            // Sosialisasi Highlights
        } else if (key === 'sosialisasi') {
            var totSos = data.length;
            var sosAman = 0, sosPalsu = 0;
            data.forEach(function (r) {
                var ket = String(window.getCellValue(r, 'keterangan') || r['_raw_12'] || r['_raw_7'] || '').toLowerCase();
                if (ket.indexOf('palsu') !== -1 || ket.indexOf('potensi') !== -1) {
                    sosPalsu++;
                } else {
                    sosAman++;
                }
            });
            cards = [
                { label: 'Jumlah Calon Mitra SOS', val: totSos.toLocaleString('id-ID'), icon: 'S', note: 'Sesuai filter' },
                { label: 'SOS Aman', val: sosAman.toLocaleString('id-ID'), icon: '✓', note: 'Berdasarkan Keterangan' },
                { label: 'SOS Potensi Palsu', val: sosPalsu.toLocaleString('id-ID'), icon: '✕', note: 'Berdasarkan Keterangan' }
            ];

            // Kolektabilitas Highlights
        } else if (['newPar', 'dpd830', 'dpd3160', 'dpd6190', 'wob'].indexOf(key) !== -1) {
            var totMitraVisit = data.length;
            var totNominalCollect = 0;
            data.forEach(function (r) {
                totNominalCollect += window.numVal(window.getCellValue(r, 'nominalcollect') || r['_raw_7'] || r['_raw_10']);
            });

            cards = [
                { label: 'Jumlah Mitra Visit', val: totMitraVisit.toLocaleString('id-ID'), icon: 'MV', note: 'Sesuai filter' },
                { label: 'Jumlah Collect', val: 'Rp ' + totNominalCollect.toLocaleString('id-ID'), icon: 'Rp', note: 'Total nominal collect' }
            ];

            // Validasi UK Highlights
        } else if (key === 'validasi') {
            var majelisSetVal = {};
            var totMitraDiVisit = data.length;
            var totMitraValidasi = 0;
            var validKeywords = ['done vuk', 'done', 'selesai', 'sesuai', 'berhasil', 'aprove', 'aproval'];

            data.forEach(function (r) {
                var majName = String(window.getCellValue(r, 'majelis') || r['_raw_5'] || '').trim();
                if (majName) majelisSetVal[majName.toLowerCase()] = true;

                var hasil = String(window.getCellValue(r, 'hasilvisit') || window.getCellValue(r, 'keterangan') || r['_raw_7'] || '').toLowerCase();
                var isValid = validKeywords.some(function (kw) { return hasil.indexOf(kw) !== -1; });
                if (isValid) totMitraValidasi++;
            });

            var pctVal = totMitraDiVisit > 0 ? ((totMitraValidasi / totMitraDiVisit) * 100).toFixed(1) + '%' : '0.0%';

            cards = [
                { label: 'Total Majelis', val: Object.keys(majelisSetVal).length, icon: 'MJ', note: 'Majelis unik terinput' },
                { label: 'Jumlah Mitra di-Visit', val: totMitraDiVisit.toLocaleString('id-ID'), icon: 'MV', note: 'Akumulasi total mitra' },
                { label: 'Jumlah Mitra Validasi', val: totMitraValidasi.toLocaleString('id-ID'), icon: '✓', note: 'Mitra berstatus valid' },
                { label: 'Persentase Validasi', val: pctVal, icon: '%', note: 'Mitra valid ÷ total mitra' }
            ];

            // Suprise Visit Highlights
        } else if (key === 'suprise') {
            var majSetSup = {};
            var totMitraSup = 0;
            data.forEach(function (r) {
                var mSup = String(window.getCellValue(r, 'majelis') || r['_raw_4'] || '').trim();
                if (mSup) majSetSup[mSup.toLowerCase()] = true;
                totMitraSup += window.numVal(window.getCellValue(r, 'jumlahmitra') || r['_raw_6']);
            });
            var countMajSup = Object.keys(majSetSup).length;
            var avgMitraSup = countMajSup > 0 ? (totMitraSup / countMajSup).toFixed(1) : '0';

            cards = [
                { label: 'Jumlah Majelis', val: countMajSup, icon: 'MJ', note: 'Jumlah inputan majelis' },
                { label: 'Jumlah Mitra', val: totMitraSup, icon: 'MT', note: 'Dari tabel Jumlah Mitra' },
                { label: 'Rata-rata Mitra / Majelis', val: avgMitraSup, icon: 'MD', note: 'Total mitra ÷ jumlah majelis' }
            ];

            // Pelayanan Highlights
        } else if (key === 'pelayanan') {
            var majelisKumpulSet = {}, majelisSemiSet = {}, majelisD2DSet = {}, allMajelisSet = {};
            var mitMK = 0, mitMS = 0, mitD2D = 0;

            data.forEach(function (r) {
                var jkm = String(window.getCellValue(r, 'jeniskumpulanmajelis') || '').toLowerCase();
                var majName = String(window.getCellValue(r, 'majelis') || '').trim().toLowerCase();
                var jm = window.numVal(window.getCellValue(r, 'jumlahmitra'));

                if (jkm.indexOf('semi') !== -1) {
                    if (majName) majelisSemiSet[majName] = true;
                    mitMS += jm;
                } else if (jkm.indexOf('dor') !== -1 || jkm.indexOf('door') !== -1 || jkm.indexOf('d2d') !== -1) {
                    if (majName) majelisD2DSet[majName] = true;
                    mitD2D += jm;
                } else {
                    if (majName) majelisKumpulSet[majName] = true;
                    mitMK += jm;
                }

                if (majName) allMajelisSet[majName] = true;
            });

            var countMK = Object.keys(majelisKumpulSet).length;
            var countMS = Object.keys(majelisSemiSet).length;
            var countD2D = Object.keys(majelisD2DSet).length;
            var totalMajelisUnik = Object.keys(allMajelisSet).length;

            cards = [
                { label: 'Jumlah Majelis Kumpul', val: countMK, icon: 'MK', note: 'Majelis unik (tanpa duplikat)' },
                { label: 'Jumlah Majelis Semi Kumpul', val: countMS, icon: 'MS', note: 'Majelis unik (tanpa duplikat)' },
                { label: 'Jumlah Majelis Dor To Dor', val: countD2D, icon: 'D2D', note: 'Majelis unik (tanpa duplikat)' },
                { label: 'Total Mitra Majelis Kumpul', val: mitMK, icon: 'MTK', note: 'Akumulasi total mitra' },
                { label: 'Total Mitra Majelis Semi Kumpul', val: mitMS, icon: 'MTS', note: 'Akumulasi total mitra' },
                { label: 'Total Mitra Majelis Dor To Dor', val: mitD2D, icon: 'MTD', note: 'Akumulasi total mitra' },
                { label: 'Total Majelis', val: totalMajelisUnik, icon: 'TM', note: 'Semua jenis majelis unik' },
                { label: 'Total Mitra', val: (mitMK + mitMS + mitD2D), icon: 'MT', note: 'Semua jenis majelis' }
            ];

            // Kunjungan Eligible & DO Highlights
        } else if (key === 'kunjunganWL' || key === 'kunjunganDO') {
            var seenMitraVisit = {};
            var vTotal = 0, vMinat = 0, vTdkMinat = 0;

            data.forEach(function (r) {
                var rawId = window.getCellValue(r, 'idloan') || window.getCellValue(r, 'id_loan') || window.getCellValue(r, 'loan_id') || '';
                var cleanId = window.normalizeNumericId(rawId);
                var namaMitra = String(window.getCellValue(r, 'namamitra') || window.getCellValue(r, 'nama_mitra') || '').trim().toLowerCase();
                var mitraKey = cleanId ? ('ID_' + cleanId) : (namaMitra ? ('NM_' + namaMitra) : ('ROW_' + Math.random()));

                if (seenMitraVisit[mitraKey]) return;
                seenMitraVisit[mitraKey] = true;
                vTotal++;

                var rawKet = String(window.getCellValue(r, 'keterangan') || '').trim().toLowerCase();
                var rawHasil = String(window.getCellValue(r, 'hasilvisit') || '').trim().toLowerCase();

                var isMinat = false;
                if (rawKet) {
                    isMinat = (rawKet === 'minat' || (rawKet.indexOf('minat') !== -1 && rawKet.indexOf('tidak') === -1 && rawKet.indexOf('belum') === -1 && rawKet.indexOf('blm') === -1));
                } else {
                    isMinat = (rawHasil.indexOf('minat') !== -1 && rawHasil.indexOf('tidak') === -1 && rawHasil.indexOf('belum') === -1 && rawHasil.indexOf('blm') === -1);
                }

                if (isMinat) vMinat++;
                else vTdkMinat++;
            });

            cards = [
                { label: 'Jumlah Kunjungan (Mitra Unik)', val: vTotal, icon: 'K', note: 'Tanpa duplikasi mitra (Zero-ID Safe)' },
                { label: 'Mitra Minat', val: vMinat, icon: '+', note: 'Sinkron Kolom Keterangan' },
                { label: 'Mitra Tidak Minat', val: vTdkMinat, icon: '-', note: 'Sinkron Kolom Keterangan' }
            ];

            // KP Daily Highlights
        } else if (key === 'approvalPerhari') {
            var custUnikMap = {};
            var sumPlafondUnik = 0, groupLoanCount = 0, modalCount = 0, newMitraCount = 0, lanjutanMitraCount = 0;
            data.forEach(function (r) {
                var cNum = String(window.getCellValue(r, 'customer_number') || window.getCellValue(r, 'customernumber') || '').trim();
                var pNominal = window.numVal(window.getCellValue(r, 'plafond'));
                var pType = String(window.getCellValue(r, 'product_type')).toLowerCase();
                var kCycle = String(window.getCellValue(r, 'kategori_cycle')).toLowerCase();

                if (cNum && !custUnikMap[cNum]) {
                    custUnikMap[cNum] = true; sumPlafondUnik += pNominal;
                }
                if (pType.indexOf('grub') !== -1 || pType.indexOf('group') !== -1) groupLoanCount++; else if (pType.indexOf('modal') !== -1) modalCount++;
                if (kCycle.indexOf('subsequent') !== -1 || kCycle.indexOf('lanjutan') !== -1) lanjutanMitraCount++; else newMitraCount++;
            });
            cards = [
                { label: 'Total Mitra Unik', val: Object.keys(custUnikMap).length, icon: 'TM', note: 'Berdasarkan CUSTOMER_NUMBER' },
                { label: 'Total Plafond Unik', val: 'Rp ' + sumPlafondUnik.toLocaleString('id-ID'), icon: 'PL', note: 'Plafond tanpa duplikat' },
                { label: 'Product Group Loan', val: groupLoanCount, icon: 'GL', note: 'Grub Loan' },
                { label: 'Product Modal', val: modalCount, icon: 'PM', note: 'Modal' },
                { label: 'Mitra Baru (New)', val: newMitraCount, icon: 'MN', note: 'Cycle Baru' },
                { label: 'Mitra Lanjutan', val: lanjutanMitraCount, icon: 'ML', note: 'Subsequent Mitra' }
            ];

        } else if (['loanPaidPoint', 'loanPaidArea', 'loanPaidRegional', 'loanPaidBP', 'cohort7', 'renewal'].indexOf(key) !== -1) {
            cards = [];
        } else {
            cards = [{ label: 'Total Inputan Data', val: data.length, icon: 'D', note: 'Sesuai filter' }];
        }

        statsContainer.innerHTML = cards.map(function (c) {
            var iconMeta = window.getStatCardIconSvg(c.icon);
            var rawVal = c.val;
            var displayVal = rawVal;
            var nVal = window.numVal(rawVal);
            if (typeof rawVal === 'number') {
                displayVal = rawVal.toLocaleString('id-ID');
            } else if (typeof rawVal === 'string') {
                if (rawVal.indexOf('Rp') === -1 && rawVal.indexOf('%') === -1 && nVal >= 1000 && rawVal.indexOf('.') === -1 && rawVal.indexOf(',') === -1) {
                    displayVal = nVal.toLocaleString('id-ID');
                }
            }
            return '<div class="stat-card">' +
                '<div class="stat-card-header">' +
                '<div class="stat-icon-wrapper" style="' + iconMeta.bg + '">' + iconMeta.svg + '</div>' +
                '</div>' +
                '<div class="stat-value">' + displayVal + '</div>' +
                '<div class="stat-label">' + c.label + '</div>' +
                (c.note ? '<div class="stat-note">' + c.note + '</div>' : '') +
                '</div>';
        }).join('');
    };

    window.getStatCardIconSvg = function (iconCode) {
        var c = String(iconCode || '').toUpperCase().trim();
        switch (c) {
            case 'BP':
                return {
                    bg: 'background:#eff6ff; color:#2563eb;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>'
                };
            case 'PT':
                return {
                    bg: 'background:#ecfeff; color:#0891b2;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><line x1="9" y1="22" x2="9" y2="2"></line><line x1="8" y1="6" x2="10" y2="6"></line><line x1="14" y1="6" x2="16" y2="6"></line><line x1="8" y1="10" x2="10" y2="10"></line><line x1="14" y1="10" x2="16" y2="10"></line><line x1="8" y1="14" x2="10" y2="14"></line><line x1="14" y1="14" x2="16" y2="14"></line><line x1="8" y1="18" x2="10" y2="18"></line><line x1="14" y1="18" x2="16" y2="18"></line></svg>'
                };
            case 'E':
                return {
                    bg: 'background:#ecfdf5; color:#059669;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 11 12 14 22 4"></polyline><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path></svg>'
                };
            case 'DO':
                return {
                    bg: 'background:#fffbeb; color:#d97706;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>'
                };
            case 'S':
                return {
                    bg: 'background:#eef2ff; color:#4f46e5;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>'
                };
            case 'V':
                return {
                    bg: 'background:#f5f3ff; color:#7c3aed;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><polyline points="9 12 11 14 15 10"></polyline></svg>'
                };
            case 'NP':
                return {
                    bg: 'background:#faf5ff; color:#9333ea;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline><polyline points="17 6 23 6 23 12"></polyline></svg>'
                };
            case 'D1':
                return {
                    bg: 'background:#f0f9ff; color:#0284c7;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path><line x1="12" y1="6" x2="12" y2="18"></line></svg>'
                };
            case 'D2':
                return {
                    bg: 'background:#fff7ed; color:#ea580c;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>'
                };
            case 'D3':
                return {
                    bg: 'background:#fff1f2; color:#e11d48;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>'
                };
            case 'WB':
                return {
                    bg: 'background:#f8fafc; color:#475569;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>'
                };
            case 'SV':
                return {
                    bg: 'background:#fefce8; color:#ca8a04;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>'
                };
            case 'MC':
            case 'MN':
                return {
                    bg: 'background:#eff6ff; color:#2563eb;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>'
                };
            case 'RN':
            case 'ML':
                return {
                    bg: 'background:#f0fdf4; color:#16a34a;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>'
                };
            case 'RP':
            case 'DS':
            case 'PL':
                return {
                    bg: 'background:#f0fdf4; color:#15803d;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><line x1="12" y1="8" x2="12" y2="16"></line><line x1="8" y1="12" x2="16" y2="12"></line></svg>'
                };
            case 'MK':
                return {
                    bg: 'background:#eff6ff; color:#2563eb;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
                };
            case 'MS':
                return {
                    bg: 'background:#eef2ff; color:#4f46e5;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>'
                };
            case 'D2D':
                return {
                    bg: 'background:#fff7ed; color:#ea580c;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
                };
            case 'MTK':
                return {
                    bg: 'background:#ecfdf5; color:#059669;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="4"/><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>'
                };
            case 'MTS':
                return {
                    bg: 'background:#ecfeff; color:#0891b2;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="4"/><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><polyline points="17 9 19 11 23 7"/></svg>'
                };
            case 'MTD':
                return {
                    bg: 'background:#fffbeb; color:#d97706;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>'
                };
            case 'TM':
                return {
                    bg: 'background:#f5f3ff; color:#7c3aed;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"/><line x1="9" y1="22" x2="9" y2="2"/><line x1="8" y1="6" x2="10" y2="6"/><line x1="14" y1="6" x2="16" y2="6"/><line x1="8" y1="10" x2="10" y2="10"/><line x1="14" y1="10" x2="16" y2="10"/><line x1="8" y1="14" x2="10" y2="14"/><line x1="14" y1="14" x2="16" y2="14"/><line x1="8" y1="18" x2="10" y2="18"/><line x1="14" y1="18" x2="16" y2="18"/></svg>'
                };
            case 'MT':
                return {
                    bg: 'background:#fff1f2; color:#e11d48;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>'
                };
            case '✓':
                return {
                    bg: 'background:#dcfce7; color:#15803d;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>'
                };
            case '✕':
            case '-':
                return {
                    bg: 'background:#fee2e2; color:#b91c1c;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
                };
            default:
                return {
                    bg: 'background:#f1f5f9; color:#475569;',
                    svg: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>'
                };
        }
    };

    window.initDraggableAssistant = function () {
        var btn = document.getElementById('assistantWidgetBtn');
        if (!btn) return;

        btn.style.position = 'fixed';
        btn.style.touchAction = 'none';

        var isDragging = false;
        var startX = 0, startY = 0, initialLeft = 0, initialTop = 0;
        var hasMoved = false;

        var getVp = function () {
            var vv = window.visualViewport;
            return {
                w: (vv && vv.width) ? vv.width : (window.innerWidth || document.documentElement.clientWidth || 360),
                h: (vv && vv.height) ? vv.height : (window.innerHeight || document.documentElement.clientHeight || 640)
            };
        };

        var applySavedOrDefaultPos = function (pos) {
            if (!pos) return;
            var vp = getVp();
            var bw = btn.offsetWidth || 55;
            var bh = btn.offsetHeight || 55;
            var maxLeft = Math.max(10, vp.w - bw - 10);
            var maxY = Math.max(10, vp.h - bh - 10);

            var clampedLeft = Math.max(10, Math.min(maxLeft, Number(pos.left) || 10));
            btn.style.left = clampedLeft + 'px';
            btn.style.right = 'auto';

            if (pos.anchorBottom && pos.bottom !== undefined) {
                var clampedBottom = Math.max(10, Math.min(maxY, Number(pos.bottom) || 25));
                btn.style.bottom = clampedBottom + 'px';
                btn.style.top = 'auto';
            } else if (pos.top !== undefined) {
                var clampedTop = Math.max(10, Math.min(maxY, Number(pos.top) || 10));
                btn.style.top = clampedTop + 'px';
                btn.style.bottom = 'auto';
            }
        };

        var savedPos = localStorage.getItem('asistan_pos');
        if (savedPos) {
            try {
                applySavedOrDefaultPos(JSON.parse(savedPos));
            } catch (e) { }
        }

        var clampCurrentPos = function () {
            if (isDragging) return;
            var curSaved = localStorage.getItem('asistan_pos');
            if (curSaved) {
                try { applySavedOrDefaultPos(JSON.parse(curSaved)); } catch (e) { }
            }
        };
        window.addEventListener('resize', clampCurrentPos);
        window.addEventListener('orientationchange', clampCurrentPos);

        var onStart = function (e) {
            if (e.touches && e.touches.length > 1) return;
            var clientX = e.touches ? e.touches[0].clientX : e.clientX;
            var clientY = e.touches ? e.touches[0].clientY : e.clientY;
            isDragging = true;
            hasMoved = false;
            startX = clientX;
            startY = clientY;

            var rect = btn.getBoundingClientRect();
            initialLeft = rect.left;
            initialTop = rect.top;

            btn.style.transition = 'none';

            if (e.touches) {
                window.addEventListener('touchmove', onMove, { passive: false });
                window.addEventListener('touchend', onEnd, { passive: true });
                window.addEventListener('touchcancel', onEnd, { passive: true });
            } else {
                window.addEventListener('mousemove', onMove);
                window.addEventListener('mouseup', onEnd);
            }
        };

        var onMove = function (e) {
            if (!isDragging) return;
            var clientX = e.touches ? e.touches[0].clientX : e.clientX;
            var clientY = e.touches ? e.touches[0].clientY : e.clientY;
            var dx = clientX - startX;
            var dy = clientY - startY;

            if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
                hasMoved = true;
            }
            if (hasMoved && e.cancelable) {
                e.preventDefault();
            }

            var vp = getVp();
            var bw = btn.offsetWidth || 55;
            var bh = btn.offsetHeight || 55;
            var newLeft = Math.max(10, Math.min(vp.w - bw - 10, initialLeft + dx));
            var newTop = Math.max(10, Math.min(vp.h - bh - 10, initialTop + dy));

            btn.style.left = newLeft + 'px';
            btn.style.top = newTop + 'px';
            btn.style.right = 'auto';
            btn.style.bottom = 'auto';
        };

        var onEnd = function () {
            if (!isDragging) return;
            isDragging = false;
            btn.style.transition = 'transform 0.2s';

            window.removeEventListener('touchmove', onMove);
            window.removeEventListener('touchend', onEnd);
            window.removeEventListener('touchcancel', onEnd);
            window.removeEventListener('mousemove', onMove);
            window.removeEventListener('mouseup', onEnd);

            if (hasMoved) {
                var vp = getVp();
                var rect = btn.getBoundingClientRect();
                var centerY = rect.top + rect.height / 2;
                var anchorBottom = centerY > (vp.h / 2);
                var posObj = {
                    left: Math.round(rect.left),
                    top: Math.round(rect.top),
                    bottom: Math.round(Math.max(10, vp.h - rect.bottom)),
                    anchorBottom: anchorBottom
                };
                applySavedOrDefaultPos(posObj);
                try { localStorage.setItem('asistan_pos', JSON.stringify(posObj)); } catch (e) { }
            } else {
                if (typeof window.toggleAssistantModal === 'function') {
                    window.toggleAssistantModal();
                }
            }
        };

        btn.addEventListener('mousedown', onStart);
        btn.addEventListener('touchstart', onStart, { passive: true });
    };

    // ==================== [BATAS SAMBUNGAN: PART 1 KE PART 2] ====================
    // Sambungkan Part 2 tepat di bawah baris ini di file js.html Anda.

    /**
     * ============================================================================
     * FRONTEND ENGINE - AKTIVITAS REGIONAL GORONTALO (PART 2 DARI 3 - REVISED V14)
     * ============================================================================
     * Bagian 2 memuat:
     * 1. Model Tabel Summary per Point Spesifik per Menu + One-Click Filter.
     * 2. Master Leads Kolom Dinamis & Auto-Column Formatter Rupiah (Rp xx.xxx.xxx).
     * 3. Deteksi Kunjungan Duplikat (Visit ke-X, Fuzzy 90% Zero-ID Safe).
     * 4. Renderer Loan Paid: Header W1/W2/Aktual -> Standar Dayli & Week Sebelumnya,
     *    dan Komparasi Multi-Kolom (DPD 0, 1-30, 31-90) "▲ Naik" / "▼ Turun" (+%).
     * 5. Performa KP Per Week: Status NAIK/TURUN & Nilai Komparasi Bergerak Dinamis
     *    saat tombol hari (Senin s/d Sabtu) dipilih (Screenshot image_cadc5d.png dkk).
     * 6. Highlight Card Besar Khusus Total Skor KPI + Badge Kinerja (Need Improvement,
     *    Achieve Expectation, Exceed Expectation) + ZettBOT Feature 2 (Mini Meteran Visual).
     * 7. Grafik KPI Combo Sesuai Versi Awal (Bar Multi-Parameter + Line Total Skor %
     *    skala skor 0-140 murni untuk RM, AM, BM, dan BP anti-milyaran rupiah).
     * 8. Performa Pencapaian: Rank 1 Dipastikan Tampil Murni + Ikon Pergerakan Rank
     *    (▲ Naik / ▼ Turun) + ZettBOT Tooltip Informatif.
     * 9. Matriks Approval Harian (Rata-rata UK/BP & Rata-rata Plafond/BP Hari Berjalan).
     * 10. Renderer Tabel Utama Universal (getDisplayColumns & renderTable).
     * 11. Pagination Baris Responsif Bebas Halangan Floating Widget.
     */

    window.getCellValue = window.getCellValue || function (row, key, rawIdx) {
        if (!row) return '';
        if (rawIdx !== undefined && rawIdx !== null && row['_raw_' + rawIdx] !== undefined) return row['_raw_' + rawIdx];
        return (key && row[key] !== undefined) ? row[key] : '';
    };
    window.numVal = window.numVal || function (val) {
        if (val === null || val === undefined) return 0;
        if (typeof val === 'number') return val;
        var str = String(val).replace(/[^-0-9.,]/g, '').trim();
        if (!str) return 0;
        var num = parseFloat(str.replace(',', '.'));
        return isNaN(num) ? 0 : num;
    };
    window.cleanGoogleDriveUrl = window.cleanGoogleDriveUrl || function (url) { return url || ''; };
    window.showToast = window.showToast || function (msg) { };
    window.showGlobalLoader = window.showGlobalLoader || function (msg) { };
    window.hideGlobalLoader = window.hideGlobalLoader || function (finishMsg) { };
    window.parseDateStr = window.parseDateStr || function (str) { return str ? new Date(str) : null; };
    window.calculateNameSimilarity = window.calculateNameSimilarity || function (s1, s2) { return (s1 === s2) ? 1.0 : 0; };
    window.normalizeNumericId = window.normalizeNumericId || function (id) { return String(id || '').replace(/[^0-9]/g, ''); };
    window.filterByPointFromSummary = window.filterByPointFromSummary || function (pt) { };

    var canonicalHeader_ = function (h) {
        var raw = String(h || '').trim();
        return raw.toLowerCase().replace(/%/g, 'persen').replace(/[^a-z0-9]/g, '');
    };

    window.renderPointSummaryTable = function (key, data) {
        var box = document.getElementById('summaryPointTableBox');
        var tHead = document.getElementById('summaryPointTableHead');
        var tBody = document.getElementById('summaryPointTableBody');
        var titleEl = document.getElementById('summaryPointTitleText');
        var subEl = document.getElementById('summaryPointSubText');
        var countEl = document.getElementById('summaryPointCount');

        if (!box || !tHead || !tBody) return;

        var activeSummaryMenus = [
            'dashboard', 'sosialisasi', 'pelayanan', 'kunjunganWL', 'kunjunganDO',
            'newPar', 'dpd830', 'dpd3160', 'dpd6190', 'wob', 'validasi', 'suprise', 'renewal'
        ];

        if (activeSummaryMenus.indexOf(key) === -1 || !window.currentUser) {
            box.style.display = 'none';
            return;
        }

        box.style.display = 'block';
        var sourceRows = data || window.filteredData || [];
        var pointMap = {};

        sourceRows.forEach(function (r) {
            var pt = String(window.getCellValue(r, 'point') || window.getCellValue(r, 'branch') || r['_raw_2'] || r['_raw_7'] || '-').trim();
            if (!pt || pt === '-' || pt.toLowerCase() === 'total' || pt.toLowerCase() === 'undefined') return;

            if (!pointMap[pt]) {
                pointMap[pt] = {
                    point: pt,
                    totalRows: 0,
                    sosAman: 0, sosPalsu: 0,
                    majD2D: {}, majKumpul: {}, majSemi: {},
                    mitD2D: 0, mitKumpul: 0, mitSemi: 0,
                    collectMitra: 0, collectNominal: 0,
                    valMajelis: {}, valMitraVisit: 0, valMitraValid: 0,
                    supMajelis: {}, supMitra: 0,
                    wlMinat: 0, wlTdkMinat: 0,
                    dashBPs: {}, dashEligible: 0, dashDO: 0, dashSOS: 0, dashPelayanan: 0, dashKolekNom: 0,
                    renewalCount: 0, renewalAmount: 0,
                    drawdownCount: 0, drawdownAmount: 0,
                    reactivationCount: 0, reactivationAmount: 0,
                    totalLeadsCount: 0, totalLeadsAmount: 0
                };
            }

            var pObj = pointMap[pt];
            pObj.totalRows++;

            var rawBp = String(window.getCellValue(r, 'bpbm') || window.getCellValue(r, 'bp') || r['_raw_1'] || '').trim();
            var rawKet = String(window.getCellValue(r, 'keterangan') || '').toLowerCase();
            var rawHasil = String(window.getCellValue(r, 'hasilvisit') || r['_raw_8'] || r['_raw_7'] || '').toLowerCase();
            var rawAct = String(window.getCellValue(r, 'aktivitas') || r['_raw_4'] || '').toLowerCase();
            var colNom = window.numVal(window.getCellValue(r, 'nominalcollect') || r['_raw_10'] || r['_raw_7']);
            var plfNom = window.numVal(window.getCellValue(r, 'plafond') || window.getCellValue(r, 'principal_amount') || r['_raw_7'] || r['_raw_10'] || r['_raw_9']);
            var majName = String(window.getCellValue(r, 'majelis') || r['_raw_5'] || r['_raw_4'] || '').trim().toLowerCase();

            if (key === 'sosialisasi') {
                var isPalsu = (rawKet.indexOf('palsu') !== -1 || rawKet.indexOf('potensi') !== -1 || rawHasil.indexOf('palsu') !== -1);
                if (isPalsu) pObj.sosPalsu++; else pObj.sosAman++;

            } else if (key === 'pelayanan') {
                var jkm = String(window.getCellValue(r, 'jeniskumpulanmajelis') || r['_raw_4'] || '').toLowerCase();
                var jMitra = window.numVal(window.getCellValue(r, 'jumlahmitra') || r['_raw_6']);
                if (jkm.indexOf('semi') !== -1) {
                    if (majName) pObj.majSemi[majName] = true;
                    pObj.mitSemi += jMitra;
                } else if (jkm.indexOf('dor') !== -1 || jkm.indexOf('door') !== -1 || jkm.indexOf('d2d') !== -1) {
                    if (majName) pObj.majD2D[majName] = true;
                    pObj.mitD2D += jMitra;
                } else {
                    if (majName) pObj.majKumpul[majName] = true;
                    pObj.mitKumpul += jMitra;
                }

            } else if (['newPar', 'dpd830', 'dpd3160', 'dpd6190', 'wob'].indexOf(key) !== -1) {
                pObj.collectMitra++;
                pObj.collectNominal += colNom;

            } else if (key === 'validasi') {
                if (majName) pObj.valMajelis[majName] = true;
                pObj.valMitraVisit++;
                var valKws = ['done', 'vuk', 'sesuai', 'selesai', 'aprove', 'aproval', 'valid'];
                var isVal = valKws.some(function (kw) { return (rawKet + ' ' + rawHasil).indexOf(kw) !== -1; });
                if (isVal) pObj.valMitraValid++;

            } else if (key === 'suprise') {
                if (majName) pObj.supMajelis[majName] = true;
                pObj.supMitra += window.numVal(window.getCellValue(r, 'jumlahmitra') || r['_raw_6']);

            } else if (key === 'kunjunganWL' || key === 'kunjunganDO') {
                var isMinat = (rawKet === 'minat' || (rawKet.indexOf('minat') !== -1 && rawKet.indexOf('tidak') === -1 && rawKet.indexOf('belum') === -1)) ||
                    (rawHasil.indexOf('minat') !== -1 && rawHasil.indexOf('tidak') === -1 && rawHasil.indexOf('belum') === -1);
                if (isMinat) pObj.wlMinat++; else pObj.wlTdkMinat++;

            } else if (key === 'dashboard') {
                if (rawBp) pObj.dashBPs[rawBp] = true;
                if (rawAct.indexOf('eligible') !== -1 || rawAct.indexOf('wl') !== -1) pObj.dashEligible++;
                else if (rawAct.indexOf('do') !== -1) pObj.dashDO++;
                else if (rawAct.indexOf('sos') !== -1 || r.is_sosialisasi) pObj.dashSOS++;
                else if (rawAct.indexOf('pelayanan') !== -1) pObj.dashPelayanan++;
                pObj.dashKolekNom += colNom;

            } else if (key === 'renewal') {
                var fullRowStr = JSON.stringify(r).toLowerCase();
                pObj.totalLeadsCount++;
                pObj.totalLeadsAmount += plfNom;

                if (fullRowStr.indexOf('drawdown') !== -1) {
                    pObj.drawdownCount++;
                    pObj.drawdownAmount += plfNom;
                } else if (fullRowStr.indexOf('reactivation') !== -1 || fullRowStr.indexOf('reaktivasi') !== -1) {
                    pObj.reactivationCount++;
                    pObj.reactivationAmount += plfNom;
                } else {
                    pObj.renewalCount++;
                    pObj.renewalAmount += plfNom;
                }
            }
        });

        var sortedPoints = Object.keys(pointMap).sort();
        if (countEl) countEl.textContent = sortedPoints.length + ' Point Terdeteksi';

        var headerHtml = '';
        var bodyHtml = '';

        if (key === 'sosialisasi') {
            if (titleEl) titleEl.textContent = 'Summary Sosialisasi per Point Cabang';
            if (subEl) subEl.textContent = 'Rekapitulasi calon mitra status Aman dan Potensi Palsu per Point Cabang';
            headerHtml = '<tr>' +
                '<th>POINT CABANG</th>' +
                '<th style="color:#15803d;">JUMLAH SOS AMAN</th>' +
                '<th style="color:#b91c1c;">JUMLAH SOS POTENSI PALSU</th>' +
                '<th>TOTAL CALON MITRA SOS</th>' +
                '</tr>';

            var totAman = 0, totPalsu = 0, totAll = 0;
            bodyHtml = sortedPoints.map(function (pt) {
                var item = pointMap[pt];
                var sum = item.sosAman + item.sosPalsu;
                totAman += item.sosAman; totPalsu += item.sosPalsu; totAll += sum;
                return '<tr>' +
                    '<td><span class="summary-point-clickable" onclick="window.filterByPointFromSummary(\'' + pt + '\')" title="Klik untuk filter tabel detail point ' + pt + '">📍 ' + pt + '</span></td>' +
                    '<td style="color:#15803d;font-weight:750;">' + item.sosAman.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#b91c1c;font-weight:750;">' + item.sosPalsu.toLocaleString('id-ID') + '</td>' +
                    '<td><strong>' + sum.toLocaleString('id-ID') + '</strong></td>' +
                    '</tr>';
            }).join('');

            bodyHtml += '<tr style="background:rgba(0,0,0,0.04);font-weight:850;">' +
                '<td>TOTAL REGIONAL</td>' +
                '<td style="color:#15803d;">' + totAman.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#b91c1c;">' + totPalsu.toLocaleString('id-ID') + '</td>' +
                '<td>' + totAll.toLocaleString('id-ID') + '</td>' +
                '</tr>';

        } else if (key === 'pelayanan') {
            if (titleEl) titleEl.textContent = 'Summary Pelayanan Majelis per Point Cabang';
            if (subEl) subEl.textContent = 'Rekapitulasi jenis majelis dan jumlah mitra per Point Cabang';
            headerHtml = '<tr>' +
                '<th>POINT CABANG</th>' +
                '<th>MAJELIS DTD</th>' +
                '<th>MAJELIS KUMPUL</th>' +
                '<th>MAJELIS SEMI</th>' +
                '<th>MITRA DTD</th>' +
                '<th>MITRA KUMPUL</th>' +
                '<th>MITRA SEMI</th>' +
                '<th style="color:#1d4ed8;">TOTAL SELURUH MITRA</th>' +
                '</tr>';

            var tMD2D = 0, tMKumpul = 0, tMSemi = 0;
            var tMitD2D = 0, tMitKumpul = 0, tMitSemi = 0, tMitAll = 0;

            bodyHtml = sortedPoints.map(function (pt) {
                var item = pointMap[pt];
                var cD2D = Object.keys(item.majD2D).length;
                var cKumpul = Object.keys(item.majKumpul).length;
                var cSemi = Object.keys(item.majSemi).length;
                var totMit = item.mitD2D + item.mitKumpul + item.mitSemi;

                tMD2D += cD2D; tMKumpul += cKumpul; tMSemi += cSemi;
                tMitD2D += item.mitD2D; tMitKumpul += item.mitKumpul; tMitSemi += item.mitSemi; tMitAll += totMit;

                return '<tr>' +
                    '<td><span class="summary-point-clickable" onclick="window.filterByPointFromSummary(\'' + pt + '\')" title="Klik untuk filter tabel detail point ' + pt + '">📍 ' + pt + '</span></td>' +
                    '<td>' + cD2D + '</td>' +
                    '<td>' + cKumpul + '</td>' +
                    '<td>' + cSemi + '</td>' +
                    '<td>' + item.mitD2D.toLocaleString('id-ID') + '</td>' +
                    '<td>' + item.mitKumpul.toLocaleString('id-ID') + '</td>' +
                    '<td>' + item.mitSemi.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#1d4ed8;font-weight:850;">' + totMit.toLocaleString('id-ID') + '</td>' +
                    '</tr>';
            }).join('');

            bodyHtml += '<tr style="background:rgba(0,0,0,0.04);font-weight:850;">' +
                '<td>TOTAL REGIONAL</td>' +
                '<td>' + tMD2D + '</td><td>' + tMKumpul + '</td><td>' + tMSemi + '</td>' +
                '<td>' + tMitD2D.toLocaleString('id-ID') + '</td><td>' + tMitKumpul.toLocaleString('id-ID') + '</td><td>' + tMitSemi.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#1d4ed8;">' + tMitAll.toLocaleString('id-ID') + '</td>' +
                '</tr>';

        } else if (['newPar', 'dpd830', 'dpd3160', 'dpd6190', 'wob'].indexOf(key) !== -1) {
            if (titleEl) titleEl.textContent = 'Summary Penagihan & Kolektabilitas per Point';
            if (subEl) subEl.textContent = 'Akumulasi total kunjungan dan nominal collect per Point Cabang';
            headerHtml = '<tr>' +
                '<th>POINT CABANG</th>' +
                '<th>JUMLAH MITRA DI-VISIT</th>' +
                '<th style="color:#16a34a;">TOTAL NOMINAL COLLECT</th>' +
                '</tr>';

            var totVis = 0, totNom = 0;
            bodyHtml = sortedPoints.map(function (pt) {
                var item = pointMap[pt];
                totVis += item.collectMitra; totNom += item.collectNominal;
                return '<tr>' +
                    '<td><span class="summary-point-clickable" onclick="window.filterByPointFromSummary(\'' + pt + '\')" title="Klik untuk filter tabel detail point ' + pt + '">📍 ' + pt + '</span></td>' +
                    '<td><strong>' + item.collectMitra.toLocaleString('id-ID') + ' Mitra</strong></td>' +
                    '<td style="color:#16a34a;font-weight:850;">Rp ' + item.collectNominal.toLocaleString('id-ID') + '</td>' +
                    '</tr>';
            }).join('');

            bodyHtml += '<tr style="background:rgba(0,0,0,0.04);font-weight:850;">' +
                '<td>TOTAL REGIONAL</td>' +
                '<td>' + totVis.toLocaleString('id-ID') + ' Mitra</td>' +
                '<td style="color:#16a34a;">Rp ' + totNom.toLocaleString('id-ID') + '</td>' +
                '</tr>';

        } else if (key === 'validasi') {
            if (titleEl) titleEl.textContent = 'Summary Validasi UK / Modal BM per Point';
            if (subEl) subEl.textContent = 'Rekapitulasi total majelis dan persentase mitra valid per Point Cabang';
            headerHtml = '<tr>' +
                '<th>POINT CABANG</th>' +
                '<th>TOTAL MAJELIS</th>' +
                '<th>JUMLAH MITRA DI-VISIT</th>' +
                '<th style="color:#15803d;">JUMLAH MITRA VALID</th>' +
                '<th style="color:#7c3aed;">% PERSENTASE VALID</th>' +
                '</tr>';

            var totM = 0, totMV = 0, totMVal = 0;
            bodyHtml = sortedPoints.map(function (pt) {
                var item = pointMap[pt];
                var cMaj = Object.keys(item.valMajelis).length;
                var pct = item.valMitraVisit > 0 ? ((item.valMitraValid / item.valMitraVisit) * 100).toFixed(1) + '%' : '0.0%';
                totM += cMaj; totMV += item.valMitraVisit; totMVal += item.valMitraValid;

                return '<tr>' +
                    '<td><span class="summary-point-clickable" onclick="window.filterByPointFromSummary(\'' + pt + '\')" title="Klik untuk filter tabel detail point ' + pt + '">📍 ' + pt + '</span></td>' +
                    '<td>' + cMaj + '</td>' +
                    '<td>' + item.valMitraVisit.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#15803d;font-weight:750;">' + item.valMitraValid.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#7c3aed;font-weight:850;">' + pct + '</td>' +
                    '</tr>';
            }).join('');

            var totPct = totMV > 0 ? ((totMVal / totMV) * 100).toFixed(1) + '%' : '0.0%';
            bodyHtml += '<tr style="background:rgba(0,0,0,0.04);font-weight:850;">' +
                '<td>TOTAL REGIONAL</td>' +
                '<td>' + totM + '</td><td>' + totMV.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#15803d;">' + totMVal.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#7c3aed;">' + totPct + '</td>' +
                '</tr>';

        } else if (key === 'suprise') {
            if (titleEl) titleEl.textContent = 'Summary Suprise Visit per Point Cabang';
            if (subEl) subEl.textContent = 'Rekapitulasi majelis dan rata-rata mitra per majelis per Point';
            headerHtml = '<tr>' +
                '<th>POINT CABANG</th>' +
                '<th>JUMLAH MAJELIS</th>' +
                '<th>TOTAL MITRA</th>' +
                '<th style="color:#1d4ed8;">RATA-RATA MITRA / MAJELIS</th>' +
                '</tr>';

            var totSupMaj = 0, totSupMit = 0;
            bodyHtml = sortedPoints.map(function (pt) {
                var item = pointMap[pt];
                var cM = Object.keys(item.supMajelis).length;
                var avg = cM > 0 ? (item.supMitra / cM).toFixed(1) : '0';
                totSupMaj += cM; totSupMit += item.supMitra;

                return '<tr>' +
                    '<td><span class="summary-point-clickable" onclick="window.filterByPointFromSummary(\'' + pt + '\')" title="Klik untuk filter tabel detail point ' + pt + '">📍 ' + pt + '</span></td>' +
                    '<td>' + cM + '</td>' +
                    '<td>' + item.supMitra.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#1d4ed8;font-weight:800;">' + avg + '</td>' +
                    '</tr>';
            }).join('');

            var totAvg = totSupMaj > 0 ? (totSupMit / totSupMaj).toFixed(1) : '0';
            bodyHtml += '<tr style="background:rgba(0,0,0,0.04);font-weight:850;">' +
                '<td>TOTAL REGIONAL</td>' +
                '<td>' + totSupMaj + '</td><td>' + totSupMit.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#1d4ed8;">' + totAvg + '</td>' +
                '</tr>';

        } else if (key === 'kunjunganWL' || key === 'kunjunganDO') {
            var actLabel = (key === 'kunjunganWL') ? 'Eligible (WL)' : 'Drop Out (DO)';
            if (titleEl) titleEl.textContent = 'Summary Kunjungan ' + actLabel + ' per Point';
            if (subEl) subEl.textContent = 'Rekapitulasi minat dan tidak minat nasabah per Point Cabang';
            headerHtml = '<tr>' +
                '<th>POINT CABANG</th>' +
                '<th style="color:#15803d;">JUMLAH MITRA MINAT</th>' +
                '<th style="color:#b91c1c;">JUMLAH MITRA TIDAK MINAT</th>' +
                '<th style="color:#1d4ed8;">TOTAL MITRA DI-VISIT</th>' +
                '</tr>';

            var totMin = 0, totTdk = 0, totWlAll = 0;
            bodyHtml = sortedPoints.map(function (pt) {
                var item = pointMap[pt];
                var sum = item.wlMinat + item.wlTdkMinat;
                totMin += item.wlMinat; totTdk += item.wlTdkMinat; totWlAll += sum;
                return '<tr>' +
                    '<td><span class="summary-point-clickable" onclick="window.filterByPointFromSummary(\'' + pt + '\')" title="Klik untuk filter tabel detail point ' + pt + '">📍 ' + pt + '</span></td>' +
                    '<td style="color:#15803d;font-weight:750;">' + item.wlMinat.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#b91c1c;font-weight:750;">' + item.wlTdkMinat.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#1d4ed8;font-weight:850;">' + sum.toLocaleString('id-ID') + '</td>' +
                    '</tr>';
            }).join('');

            bodyHtml += '<tr style="background:rgba(0,0,0,0.04);font-weight:850;">' +
                '<td>TOTAL REGIONAL</td>' +
                '<td style="color:#15803d;">' + totMin.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#b91c1c;">' + totTdk.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#1d4ed8;">' + totWlAll.toLocaleString('id-ID') + '</td>' +
                '</tr>';

        } else if (key === 'renewal') {
            if (titleEl) titleEl.textContent = 'Summary Master Leads (Renewal, Drawdown, Reactivation)';
            if (subEl) subEl.textContent = 'Potensi nominal dan jumlah leads per Point Cabang';
            headerHtml = '<tr>' +
                '<th>POINT CABANG</th>' +
                '<th>RENEWAL (MITRA)</th>' +
                '<th>POTENSI RENEWAL</th>' +
                '<th>DRAWDOWN (MITRA)</th>' +
                '<th>POTENSI DRAWDOWN</th>' +
                '<th>REACTIVATION (MITRA)</th>' +
                '<th>POTENSI REACTIVATION</th>' +
                '<th style="color:#1d4ed8;">TOTAL LEADS</th>' +
                '<th style="color:#16a34a;">TOTAL POTENSI AMOUNT</th>' +
                '</tr>';

            var tRenC = 0, tRenA = 0, tDrwC = 0, tDrwA = 0, tReaC = 0, tReaA = 0, tLeadC = 0, tLeadA = 0;
            bodyHtml = sortedPoints.map(function (pt) {
                var item = pointMap[pt];
                tRenC += item.renewalCount; tRenA += item.renewalAmount;
                tDrwC += item.drawdownCount; tDrwA += item.drawdownAmount;
                tReaC += item.reactivationCount; tReaA += item.reactivationAmount;
                tLeadC += item.totalLeadsCount; tLeadA += item.totalLeadsAmount;

                return '<tr>' +
                    '<td><span class="summary-point-clickable" onclick="window.filterByPointFromSummary(\'' + pt + '\')" title="Klik untuk filter tabel detail point ' + pt + '">📍 ' + pt + '</span></td>' +
                    '<td>' + item.renewalCount.toLocaleString('id-ID') + '</td>' +
                    '<td>Rp ' + item.renewalAmount.toLocaleString('id-ID') + '</td>' +
                    '<td>' + item.drawdownCount.toLocaleString('id-ID') + '</td>' +
                    '<td>Rp ' + item.drawdownAmount.toLocaleString('id-ID') + '</td>' +
                    '<td>' + item.reactivationCount.toLocaleString('id-ID') + '</td>' +
                    '<td>Rp ' + item.reactivationAmount.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#1d4ed8;font-weight:800;">' + item.totalLeadsCount.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#16a34a;font-weight:850;">Rp ' + item.totalLeadsAmount.toLocaleString('id-ID') + '</td>' +
                    '</tr>';
            }).join('');

            bodyHtml += '<tr style="background:rgba(0,0,0,0.04);font-weight:850;">' +
                '<td>TOTAL REGIONAL</td>' +
                '<td>' + tRenC.toLocaleString('id-ID') + '</td><td>Rp ' + tRenA.toLocaleString('id-ID') + '</td>' +
                '<td>' + tDrwC.toLocaleString('id-ID') + '</td><td>Rp ' + tDrwA.toLocaleString('id-ID') + '</td>' +
                '<td>' + tReaC.toLocaleString('id-ID') + '</td><td>Rp ' + tReaA.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#1d4ed8;">' + tLeadC.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#16a34a;">Rp ' + tLeadA.toLocaleString('id-ID') + '</td>' +
                '</tr>';

        } else {
            if (titleEl) titleEl.textContent = 'Summary Inputan Aktivitas per Point Cabang';
            if (subEl) subEl.textContent = 'Akumulasi total aktivitas lapangan per Point Cabang';
            headerHtml = '<tr>' +
                '<th>POINT CABANG</th>' +
                '<th>BP AKTIF</th>' +
                '<th>VISIT ELIGIBLE</th>' +
                '<th>VISIT DO</th>' +
                '<th>SOSIALISASI</th>' +
                '<th>PELAYANAN</th>' +
                '<th style="color:#16a34a;">TOTAL COLLECT</th>' +
                '</tr>';

            var tBP = 0, tElg = 0, tDO = 0, tSOS = 0, tPel = 0, tCol = 0;
            bodyHtml = sortedPoints.map(function (pt) {
                var item = pointMap[pt];
                var cBP = Object.keys(item.dashBPs).length;
                tBP += cBP; tElg += item.dashEligible; tDO += item.dashDO; tSOS += item.dashSOS; tPel += item.dashPelayanan; tCol += item.dashKolekNom;

                return '<tr>' +
                    '<td><span class="summary-point-clickable" onclick="window.filterByPointFromSummary(\'' + pt + '\')" title="Klik untuk filter tabel detail point ' + pt + '">📍 ' + pt + '</span></td>' +
                    '<td>' + cBP + ' BP</td>' +
                    '<td>' + item.dashEligible.toLocaleString('id-ID') + '</td>' +
                    '<td>' + item.dashDO.toLocaleString('id-ID') + '</td>' +
                    '<td>' + item.dashSOS.toLocaleString('id-ID') + '</td>' +
                    '<td>' + item.dashPelayanan.toLocaleString('id-ID') + '</td>' +
                    '<td style="color:#16a34a;font-weight:800;">Rp ' + item.dashKolekNom.toLocaleString('id-ID') + '</td>' +
                    '</tr>';
            }).join('');

            bodyHtml += '<tr style="background:rgba(0,0,0,0.04);font-weight:850;">' +
                '<td>TOTAL REGIONAL</td>' +
                '<td>' + tBP + ' BP</td><td>' + tElg.toLocaleString('id-ID') + '</td><td>' + tDO.toLocaleString('id-ID') + '</td>' +
                '<td>' + tSOS.toLocaleString('id-ID') + '</td><td>' + tPel.toLocaleString('id-ID') + '</td>' +
                '<td style="color:#16a34a;">Rp ' + tCol.toLocaleString('id-ID') + '</td>' +
                '</tr>';
        }

        tHead.innerHTML = headerHtml;
        tBody.innerHTML = bodyHtml;
    };

    window.getDisplayColumns = function (key, isPostDisbView) {
        if (isPostDisbView) {
            return [
                { key: 'regional', label: 'REGIONAL' },
                { key: 'area', label: 'AREA' },
                { key: 'branch', label: 'POINT' },
                { key: 'customer_number', label: 'CUSTOMER NUMBER' },
                { key: 'customer_name', label: 'CUSTOMER NAME' },
                { key: 'loan_id', label: 'LOAN ID' },
                { key: 'plafond', label: 'PLAFOND' },
                { key: 'disbursement_date', label: 'DISBURSEMENT DATE' },
                { key: 'tanggal_approve_uk', label: 'TANGGAL APPROVE UK' },
                { key: 'bp', label: 'BP' },
                { key: 'product_type', label: 'PRODUCT TYPE' },
                { key: 'status_post_disb', label: 'STATUS POST DISB' },
                { key: 'bukti_url', label: 'BUKTI VERIFIKASI' },
                { key: 'verified_by', label: 'VERIFIED BY' },
                { key: 'verified_at', label: 'VERIFIED AT' },
                { key: 'actions', label: 'AKSI VERIFIKASI' }
            ];
        }

        var colConfigs = {
            dashboard: [
                { key: 'bpbm', label: 'NAMA BP / BM' },
                { key: 'point', label: 'POINT' },
                { key: 'area', label: 'AREA' },
                { key: 'aktivitas', label: 'AKTIVITAS' },
                { key: 'idloan', label: 'ID LOAN' },
                { key: 'namamitra', label: 'NAMA MITRA' },
                { key: 'majelis', label: 'MAJELIS' },
                { key: 'hasilvisit', label: 'HASIL VISIT' },
                { key: 'nominalcollect', label: 'NOMINAL COLLECT' },
                { key: 'dokumentasifoto', label: 'DOKUMENTASI FOTO' },
                { key: 'tanggal', label: 'TANGGAL' },
                { key: 'waktu', label: 'WAKTU' },
                { key: 'aksi', label: 'AKSI' }
            ],
            approvalPerhari: [
                { key: 'regional', label: 'REGIONAL' },
                { key: 'area', label: 'AREA' },
                { key: 'branch', label: 'POINT' },
                { key: 'customer_number', label: 'CUSTOMER NUMBER' },
                { key: 'customer_name', label: 'NAMA MITRA' },
                { key: 'loan_id', label: 'LOAN ID' },
                { key: 'majelis', label: 'MAJELIS' },
                { key: 'plafond', label: 'PLAFOND' },
                { key: 'disbursement_date', label: 'DISBURSEMENT DATE' },
                { key: 'status_cair', label: 'STATUS CAIR' },
                { key: 'status_validasi', label: 'STATUS VALIDASI' },
                { key: 'status_post_disb', label: 'STATUS POST DISB' },
                { key: 'post_disb_verifier', label: 'VERIFIKATOR POST DISB' },
                { key: 'bukti_post_disb', label: 'BUKTI POST DISB' },
                { key: 'product_type', label: 'PRODUCT TYPE' },
                { key: 'kategori_cycle', label: 'KATEGORI CYCLE' },
                { key: 'tanggal_approve_uk', label: 'TANGGAL APPROVE UK' },
                { key: 'bp', label: 'NAMA BP' }
            ],
            monitoringGD: [
                { key: 'borrower', label: 'BORROWER' },
                { key: 'branch', label: 'POINT' },
                { key: 'area', label: 'AREA' },
                { key: 'group_name', label: 'GROUP NAME' },
                { key: 'plafond', label: 'PLAFOND' },
                { key: 'tanggal_gd', label: 'TANGGAL GD' },
                { key: 'week', label: 'WEEK' },
                { key: 'gd_2', label: 'INTENSITAS GD' },
                { key: 'status_gagal_dropping', label: 'STATUS GAGAL DROPPING' },
                { key: 'reason_gd', label: 'REASON GD' },
                { key: 'bp_uk', label: 'BP UK' },
                { key: 'kategori_mitra', label: 'KATEGORI MITRA' }
            ],
            cohort7: [
                { key: 'area', label: 'AREA' },
                { key: 'branch', label: 'POINT' },
                { key: 'group_name', label: 'GROUP NAME' },
                { key: 'customer_number', label: 'CUSTOMER NUMBER' },
                { key: 'customer_name', label: 'CUSTOMER NAME' },
                { key: 'loan_id', label: 'LOAN ID' },
                { key: 'principal_amount', label: 'PLAFOND' },
                { key: 'dpd', label: 'DPD' },
                { key: 'status_kunjungan', label: 'STATUS KUNJUNGAN WOB' },
                { key: 'hasil_kunjungan', label: 'HASIL VISIT' },
                { key: 'bukti_foto_kunjungan', label: 'BUKTI FOTO WOB' },
                { key: 'agent_fullname', label: 'PETUGAS BP' },
                { key: 'tanggal_kunjungan_terakhir', label: 'TANGGAL VISIT' }
            ]
        };

        if (key === 'renewal') {
            if (window.currentHeaders && window.currentHeaders.length > 0) {
                var dynCols = [];
                var headerLowerMap = {};
                window.currentHeaders.forEach(function (h) { headerLowerMap[String(h).toLowerCase().trim()] = true; });

                if (!headerLowerMap['status kunjungan'] && !headerLowerMap['status_kunjungan']) {
                    dynCols.push({ key: 'status_kunjungan', label: 'STATUS KUNJUNGAN' });
                }
                if (!headerLowerMap['status minat'] && !headerLowerMap['status_minat']) {
                    dynCols.push({ key: 'status_minat', label: 'STATUS MINAT' });
                }
                if (!headerLowerMap['bukti foto'] && !headerLowerMap['bukti_foto'] && !headerLowerMap['dokumentasifoto']) {
                    dynCols.push({ key: 'bukti_foto', label: 'BUKTI FOTO ELIGIBLE' });
                }

                window.currentHeaders.forEach(function (h, idx) {
                    dynCols.push({
                        key: h.toLowerCase().replace(/[^a-z0-9]/g, ''),
                        label: h,
                        rawIdx: idx,
                        isDynamicUploadCol: true
                    });
                });
                return dynCols;
            }

            return [
                { key: 'status_kunjungan', label: 'STATUS KUNJUNGAN' },
                { key: 'status_minat', label: 'STATUS MINAT' },
                { key: 'bukti_foto', label: 'BUKTI FOTO ELIGIBLE' },
                { key: 'agent_fullname', label: 'BP MAJELIS' },
                { key: 'customer_number', label: 'CUSTOMER NUMBER' },
                { key: 'customer_name', label: 'CUSTOMER NAME' },
                { key: 'campaign', label: 'CAMPAIGN' },
                { key: 'flagging_mitra', label: 'FLAGGING MITRA' },
                { key: 'regional', label: 'REGIONAL' },
                { key: 'area', label: 'AREA' },
                { key: 'branch', label: 'BRANCH' },
                { key: 'loan_id', label: 'LOAN ID' },
                { key: 'plafond', label: 'PLAFOND' }
            ];
        }

        if (colConfigs[key]) return colConfigs[key];

        if (window.currentHeaders && window.currentHeaders.length > 0) {
            return window.currentHeaders.map(function (h, idx) {
                return { key: h.toLowerCase().replace(/[^a-z0-9]/g, ''), label: h, rawIdx: idx };
            });
        }

        return [];
    };

    window.renderTable = function () {
        var tHead = document.getElementById('tableHead');
        var tBody = document.getElementById('tableBody');
        var rowCountEl = document.getElementById('rowCount');
        var pagInfo = document.getElementById('pagInfo');
        var pagControls = document.getElementById('pagControls');
        var dupBanner = document.getElementById('duplicateBanner');
        var dupText = document.getElementById('duplicateBannerText');

        if (!tHead || !tBody) return;

        var isLoanPaid = ['loanPaidPoint', 'loanPaidArea', 'loanPaidRegional', 'loanPaidBP'].indexOf(window.currentKey) !== -1;
        var isPostDisb = (window.currentKey === 'postDisb');
        var dataset = isPostDisb ? (window.postDisbList || []) : (window.filteredData || []);

        window.visitIndexMap = {};
        window.mitraTotalVisitsMap = {};
        var countDuplicates = 0;

        if (window.currentKey === 'kunjunganWL' || window.currentKey === 'kunjunganDO') {
            var trackerMap = {};

            dataset.forEach(function (r) {
                var rawId = window.getCellValue(r, 'idloan') || window.getCellValue(r, 'id_loan') || window.getCellValue(r, 'loan_id');
                var cleanId = window.normalizeNumericId(rawId);
                var namaMitra = String(window.getCellValue(r, 'namamitra') || window.getCellValue(r, 'customer_name') || '').trim().toLowerCase();
                var mKey = '';

                if (cleanId && cleanId !== '0') {
                    mKey = 'ID_' + cleanId;
                } else if (namaMitra) {
                    var foundKey = null;
                    for (var k in trackerMap) {
                        if (k.indexOf('NM_') === 0) {
                            var exName = k.substring(3);
                            if (window.calculateNameSimilarity(exName, namaMitra) >= 0.90) {
                                foundKey = k;
                                break;
                            }
                        }
                    }
                    mKey = foundKey || ('NM_' + namaMitra.replace(/[^a-z0-9]/g, ''));
                }

                if (mKey) {
                    if (!trackerMap[mKey]) trackerMap[mKey] = [];
                    trackerMap[mKey].push(r);
                }
            });

            var count2x = 0;
            var count3x = 0;
            var countConvert = 0;

            Object.keys(trackerMap).forEach(function (mk) {
                var arr = trackerMap[mk];
                window.mitraTotalVisitsMap[mk] = arr.length;
                if (arr.length > 1) countDuplicates++;
                if (arr.length === 2) count2x++;
                if (arr.length >= 3) count3x++;

                // Urutkan kronologis terlama ke terbaru (Ascending): Visit 1 = kunjungan pertama/paling awal
                arr.sort(function (a, b) {
                    var tA = (typeof window.getRowDateTimeMs === 'function') ? window.getRowDateTimeMs(a) : 0;
                    var tB = (typeof window.getRowDateTimeMs === 'function') ? window.getRowDateTimeMs(b) : 0;
                    return tA - tB;
                });

                // Helper deteksi status minat komprehensif (keterangan, hasil visit, status minat)
                var checkMinat_ = function (r) {
                    var k = String(window.getCellValue(r, 'keterangan') || r.keterangan || '').trim().toLowerCase();
                    var h = String(window.getCellValue(r, 'hasil_visit') || window.getCellValue(r, 'hasilvisit') || r.hasil_visit || r.hasilvisit || '').trim().toLowerCase();
                    var m = String(window.getCellValue(r, 'status_minat') || r.status_minat || '').trim().toLowerCase();
                    var comb = k + ' ' + h + ' ' + m;
                    if (comb.indexOf('tidak') !== -1 || comb.indexOf('belum') !== -1 || comb.indexOf('blm') !== -1) {
                        return 'tidak_minat';
                    }
                    if (comb.indexOf('minat') !== -1) {
                        return 'minat';
                    }
                    return '';
                };

                // Cek konversi dari Tidak Minat ke Minat
                var isInitiallyNotInterested = (checkMinat_(arr[0]) === 'tidak_minat');
                var isFinallyInterested = false;
                if (isInitiallyNotInterested && arr.length > 1) {
                    for (var vi = 1; vi < arr.length; vi++) {
                        if (checkMinat_(arr[vi]) === 'minat') {
                            isFinallyInterested = true;
                            break;
                        }
                    }
                }
                if (isFinallyInterested) countConvert++;

                arr.forEach(function (rItem, idx) {
                    rItem['_visit_seq_num'] = idx + 1;
                    rItem['_mitra_key'] = mk;
                    rItem['_total_visits'] = arr.length;
                    rItem['_is_converted_minat'] = isFinallyInterested;
                });
            });

            if (dupBanner && dupText) {
                if (countDuplicates > 0) {
                    dupBanner.style.display = 'flex';
                    dupText.textContent = 'Terdeteksi ' + countDuplicates + ' mitra yang dikunjungi lebih dari 1 kali.';
                    var b2 = document.getElementById('badgeDup2x');
                    var b3 = document.getElementById('badgeDup3x');
                    var bC = document.getElementById('badgeDupConvert');
                    if (b2) b2.textContent = count2x;
                    if (b3) b3.textContent = count3x;
                    if (bC) bC.textContent = countConvert;
                } else {
                    dupBanner.style.display = 'none';
                }
            }

            window.duplicateFilterMode = window.duplicateFilterMode || 'all';
            if (window.duplicateFilterMode === '2x') {
                dataset = dataset.filter(function (r) { return r['_total_visits'] === 2; });
            } else if (window.duplicateFilterMode === '3x') {
                dataset = dataset.filter(function (r) { return r['_total_visits'] >= 3; });
            } else if (window.duplicateFilterMode === 'convert') {
                dataset = dataset.filter(function (r) { return !!r['_is_converted_minat']; });
            } else if (window.isShowingDuplicatesOnly) {
                dataset = dataset.filter(function (r) {
                    return r['_total_visits'] > 1;
                });
            }
        } else if (dupBanner) {
            dupBanner.style.display = 'none';
        }

        var totalRows = dataset.length;
        if (rowCountEl) rowCountEl.textContent = totalRows.toLocaleString('id-ID') + ' data';

        if (totalRows === 0) {
            tHead.innerHTML = '';
            tBody.innerHTML = '<tr><td colspan="20" class="empty">Tidak ada data yang sesuai filter.</td></tr>';
            if (pagInfo) pagInfo.textContent = 'Menampilkan 0 data';
            if (pagControls) pagControls.innerHTML = '';
            return;
        }

        if (isLoanPaid) {
            window.renderLoanPaidTable(tHead, tBody, dataset);
            if (pagInfo) pagInfo.textContent = 'Menampilkan seluruh ' + totalRows + ' baris Loan Paid';
            if (pagControls) pagControls.innerHTML = '';
            return;
        }

        var pSize = window.pageSize === 'all' ? totalRows : window.pageSize;
        var totalPages = Math.max(1, Math.ceil(totalRows / pSize));
        if (window.currentPage > totalPages) window.currentPage = totalPages;

        var startIdx = (window.currentPage - 1) * pSize;
        var endIdx = Math.min(startIdx + pSize, totalRows);
        var pageRows = dataset.slice(startIdx, endIdx);
        var cols = window.getDisplayColumns(window.currentKey, isPostDisb);

        tHead.innerHTML = '<tr>' + cols.map(function (c) {
            return '<th>' + c.label + '</th>';
        }).join('') + '</tr>';

        tBody.innerHTML = pageRows.map(function (row, rIdx) {
            var globalRowIndex = startIdx + rIdx;
            var rowClass = '';
            if (window.currentKey === 'approvalPerhari') {
                var plfNum = window.numVal(window.getCellValue(row, 'plafond') || row['_raw_7']);
                var stCair = String(window.getCellValue(row, 'status_cair') || '').toLowerCase();
                if (stCair.indexOf('menunggu') !== -1 && plfNum > 0 && plfNum <= 4000000) {
                    rowClass = 'class="tr-plafond-warning"';
                }
            }

            return '<tr ' + rowClass + '>' + cols.map(function (col) {
                return '<td>' + window.renderCellContent(row, col, globalRowIndex) + '</td>';
            }).join('') + '</tr>';
        }).join('');

        if (pagInfo) pagInfo.textContent = 'Menampilkan ' + (startIdx + 1) + ' - ' + endIdx + ' dari ' + totalRows + ' data';

        if (pagControls) {
            var ctrlHtml = '';
            if (totalPages > 1) {
                ctrlHtml += '<button type="button" class="pag-btn" onclick="window.changePage(' + (window.currentPage - 1) + ')" ' + (window.currentPage === 1 ? 'disabled' : '') + '>◀ Kembali</button>';
                var startP = Math.max(1, window.currentPage - 2);
                var endP = Math.min(totalPages, startP + 4);
                for (var p = startP; p <= endP; p++) {
                    ctrlHtml += '<button type="button" class="pag-btn ' + (p === window.currentPage ? 'active' : '') + '" onclick="window.changePage(' + p + ')">' + p + '</button>';
                }
                ctrlHtml += '<button type="button" class="pag-btn" onclick="window.changePage(' + (window.currentPage + 1) + ')" ' + (window.currentPage === totalPages ? 'disabled' : '') + '>Lanjut ▶</button>';
            }
            pagControls.innerHTML = ctrlHtml;
        }
    };

    window.changePage = function (p) {
        var dataset = (window.currentKey === 'postDisb') ? (window.postDisbList || []) : (window.filteredData || []);
        var pSize = window.pageSize === 'all' ? dataset.length : window.pageSize;
        var totalPages = Math.max(1, Math.ceil(dataset.length / pSize));

        if (p < 1) p = 1;
        if (p > totalPages) p = totalPages;

        window.currentPage = p;
        window.renderTable();

        var tblBox = document.getElementById('tableBox');
        if (tblBox) {
            tblBox.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    window.toggleDuplicateFilter = function () {
        window.isShowingDuplicatesOnly = !window.isShowingDuplicatesOnly;
        var btn = document.getElementById('btnFilterDuplicate');
        if (btn) {
            if (window.isShowingDuplicatesOnly) {
                btn.textContent = '↺ Tampilkan Semua Data';
                btn.style.background = '#0f172a';
            } else {
                btn.textContent = 'Lihat Data Duplikat';
                btn.style.background = '#ea580c';
            }
        }
        window.currentPage = 1;
        window.renderTable();
    };

    window.setDuplicateFilterMode = function (mode) {
        window.duplicateFilterMode = mode || 'all';
        ['btnDupAll', 'btnDup2x', 'btnDup3x', 'btnDupConvert'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.classList.remove('active');
        });
        var activeBtn = document.getElementById(
            mode === '2x' ? 'btnDup2x' :
                mode === '3x' ? 'btnDup3x' :
                    mode === 'convert' ? 'btnDupConvert' : 'btnDupAll'
        );
        if (activeBtn) activeBtn.classList.add('active');
        window.currentPage = 1;
        window.renderTable();
    };

    window.renderCellContent = function (row, col, rowIndex) {
        var val = window.getCellValue(row, col.key, col.rawIdx);

        if (col.key === 'actions' && window.currentKey === 'postDisb') {
            var st = String(row.status_post_disb || '').trim();
            var isVer = (st === 'Sudah Post Disb');
            return '<div style="display:flex;gap:6px;align-items:center;">' +
                (isVer ?
                    '<button type="button" class="auth-btn logout-btn" style="padding:4px 9px;font-size:10px;" onclick="window.openUnverifyPostDisbModal(' + rowIndex + ')">Batal</button>' :
                    '<button type="button" class="auth-btn" style="padding:4px 9px;font-size:10px;background:#16a34a;" onclick="window.openPostDisbVerifyModal(' + rowIndex + ')">Verifikasi</button>'
                ) +
                '<button type="button" class="auth-btn" style="padding:4px 8px;font-size:10px;background:#0284c7;" onclick="window.openContactMitraModal(' + rowIndex + ')">📞 Hubungi</button>' +
                '</div>';
        }

        if (col.key === 'aksi' && window.currentKey === 'dashboard') {
            return '<span class="badge-pill" style="background:#f1f5f9;color:#475569;border:1px solid #cbd5e1;font-size:10px;" title="Data Hasil Inputan bersumber dari sinkronisasi IMPORTRANGE Spreadsheet (Read-Only)">🔒 Sync Sheet</span>';
        }

        if (col.key === 'point' || col.key === 'branch') {
            var ptResolved = window.getCellValue(row, 'point') || window.getCellValue(row, 'branch') || row['_raw_2'] || row['_raw_1'] || row['_raw_7'] || '';
            if (ptResolved && ptResolved !== '-') return '<strong>' + ptResolved + '</strong>';
            return '-';
        }

        if (col.key === 'bp' || col.key === 'bpbm') {
            var bpResolved = window.getCellValue(row, 'bp') || window.getCellValue(row, 'bpbm') || window.getCellValue(row, 'nama') || row['_raw_13'] || row['_raw_1'] || '';
            if (bpResolved && bpResolved !== '-') return bpResolved;
            return '-';
        }

        if (col.key === 'status_validasi' && window.currentKey === 'approvalPerhari') {
            var sVal = String(row.status_validasi || val || '').trim();
            var isSudah = (sVal === 'Sudah Validasi');
            var stCair = String(window.getCellValue(row, 'status_cair') || '').toLowerCase();
            var isGagalCair = (stCair.indexOf('gagal') !== -1);

            if (isGagalCair) {
                return '<span class="badge-pill" style="background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;">Tidak Perlu Validasi</span>';
            }

            var badge = isSudah ?
                '<span class="badge-pill success">Sudah Validasi</span>' :
                '<span class="badge-pill danger">Belum Validasi</span>';

            if (isSudah && row.foto_validasi) {
                badge += ' <button type="button" class="table-photo-btn" style="padding:2px 6px;font-size:9.5px;margin-left:4px;" onclick="window.openPhotoViewerModal(\'' + row.foto_validasi + '\', \'Bukti Foto Validasi BM\')">📷 Foto</button>';
            }
            return badge;
        }

        if (col.key === 'status_post_disb') {
            var stP = String(val || '').trim();
            if (stP === 'Sudah Post Disb') return '<span class="badge-pill success">Sudah Post Disb</span>';
            if (stP === 'Tidak Direspon') return '<span class="badge-pill" style="background:#fef3c7;color:#b45309;border:1px solid #fde68a;">Tidak Direspon</span>';
            if (stP === 'Tidak Bisa Dihubungi') return '<span class="badge-pill danger">Tidak Bisa Dihubungi</span>';
            return '<span class="badge-pill" style="background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;">Belum Post Disb</span>';
        }

        if (col.key === 'status_kunjungan') {
            var stK = String(val || '').trim();
            var isVis = (stK === 'Sudah Dikunjungi' || row.is_visited);
            var matchBadge = row.matching_type === 'id_match' ? ' <small style="background:#dbeafe;color:#1e40af;padding:1px 4px;border-radius:3px;">ID Match</small>' :
                row.matching_type === 'name_match' ? ' <small style="background:#fef3c7;color:#92400e;padding:1px 4px;border-radius:3px;">Fuzzy 90%</small>' : '';
            if (isVis) return '<span class="badge-pill success">Sudah Dikunjungi</span>' + matchBadge;
            return '<span class="badge-pill" style="background:#f1f5f9;color:#64748b;border:1px solid #cbd5e1;">Belum Dikunjungi</span>';
        }

        if (col.key === 'status_minat') {
            var stM = String(val || '').toLowerCase();
            if (stM.indexOf('minat') !== -1 && stM.indexOf('tidak') === -1 && stM.indexOf('belum') === -1) {
                return '<span class="badge-pill success">Minat</span>';
            } else if (stM.indexOf('tidak') !== -1) {
                return '<span class="badge-pill danger">Tidak Minat</span>';
            }
            return val || '-';
        }

        if (col.key === 'bukti_post_disb') {
            if (val && val !== '-' && val !== '') {
                var safeVal = String(val).replace(/"/g, '&quot;').replace(/'/g, "\\'");
                return '<button type="button" class="table-photo-btn" onclick="window.openPhotoViewerModal(\'' + safeVal + '\', \'🎥 / 🎙️ / 📷 Bukti Verifikasi Post Disb\')">🎥 Bukti Verifikasi</button>';
            }
            return '-';
        }

        if (col.key === 'dokumentasifoto' || col.key === 'bukti_url' || col.key === 'bukti_foto_kunjungan' || col.key === 'bukti_foto') {
            var photoUrl = window.cleanGoogleDriveUrl(val);
            if (photoUrl && photoUrl !== '-') {
                return '<button type="button" class="table-photo-btn" onclick="window.openPhotoViewerModal(\'' + photoUrl + '\', \'Dokumentasi Lapangan\')">📷 Buka Foto</button>';
            }
            return '-';
        }

        if (col.key === 'hasilvisit' || col.key === 'hasil_kunjungan') {
            var strHasil = String(val || '-');
            if (strHasil.length > 55) {
                return '<div class="hasil-visit-cell">' +
                    '<div class="hasil-visit-truncate">' + strHasil + '</div>' +
                    '<button type="button" class="visit-more-link" onclick="window.openVisitDetailModal(' + rowIndex + ')">Lihat Selengkapnya ↗</button>' +
                    '</div>';
            }
            return strHasil;
        }

        if (col.key === 'customer_name' || col.key === 'namamitra' || col.key === 'borrower' || col.key === 'namacalonmitra' || col.key === 'nama_calon_mitra') {
            var cName = String(val || '-');
            var phone = window.getCellValue(row, 'phone_no') || window.getCellValue(row, 'nohp');
            var callIcon = phone ? ' <button type="button" style="border:none;background:transparent;cursor:pointer;font-size:12px;" onclick="window.openContactMitraModal(' + rowIndex + ')" title="Hubungi Mitra">📞</button>' : '';
            var dupBadge = '';
            if (row['_total_visits'] > 1) {
                dupBadge = '<span class="badge-visit-count" title="Mitra dikunjungi ' + row['_total_visits'] + ' kali">Visit ke-' + (row['_visit_seq_num'] || 1) + '</span>';
            }
            var funnelBadge = '';
            if (window.currentKey === 'sosialisasi' && row.status_proses_kp) {
                funnelBadge = '<div style="font-size:11px; color:#15803d; font-weight:750; margin-top:2px;">Sudah Di proses - [' + row.status_proses_kp + ']</div>';
            } else if (window.currentKey === 'approvalPerhari' && row.sumber_leads) {
                funnelBadge = '<div style="font-size:11px; color:#1d4ed8; font-weight:750; margin-top:2px;">(' + row.sumber_leads + ')</div>';
            }
            return '<strong>' + cName + '</strong>' + callIcon + dupBadge + funnelBadge;
        }

        if (col.key === 'customer_number' || col.key === 'customernumber' || col.key === 'customerid' || col.key === 'nomormitra') {
            var cNum = String(val || '-');
            var kpBadge = '';
            if (window.currentKey === 'renewal' && row.status_proses_kp) {
                var kpText = (typeof window.formatRenewalKpStatusText === 'function')
                    ? window.formatRenewalKpStatusText(row.status_proses_kp)
                    : ('Sudah di proses [' + row.status_proses_kp + ']');
                var kpLow = kpText.toLowerCase();
                var kpColor = '#15803d';
                var kpBg = '#dcfce7';
                var kpBorder = 'rgba(22,163,74,0.35)';
                if (kpLow.indexOf('gagal') !== -1) {
                    kpColor = '#b91c1c';
                    kpBg = '#fee2e2';
                    kpBorder = 'rgba(220,38,38,0.35)';
                } else if (kpLow.indexOf('menunggu') !== -1) {
                    kpColor = '#b45309';
                    kpBg = '#fef3c7';
                    kpBorder = 'rgba(217,119,6,0.35)';
                }
                kpBadge = '<div style="margin-top:4px;"><span style="display:inline-block; font-size:10.5px; color:' + kpColor + '; background:' + kpBg + '; border:1px solid ' + kpBorder + '; border-radius:6px; padding:2px 6px; font-weight:800; line-height:1.25;">' + kpText + '</span></div>';
            }
            return cNum + kpBadge;
        }

        if ((col.key === 'kategori_cycle' || col.key === 'kategoricycle') && window.currentKey === 'approvalPerhari') {
            var cycVal = String(val || '-');
            var sLeadsBadge = row.sumber_leads ? '<div style="font-size:11px; color:#1d4ed8; font-weight:750; margin-top:2px;">(' + row.sumber_leads + ')</div>' : '';
            return cycVal + sLeadsBadge;
        }

        var colLabelLower = String(col.label || '').toLowerCase();
        var colKeyLower = String(col.key || '').toLowerCase();
        var isCurrencyCol = colKeyLower === 'plafond' || colKeyLower === 'nominalcollect' || colKeyLower === 'principal_amount' ||
            colKeyLower === 'totalplafond' || colKeyLower === 'totaldisb' || colKeyLower === 'outstanding_amount' ||
            colLabelLower.indexOf('plafond') !== -1 || colLabelLower.indexOf('amount') !== -1 ||
            colLabelLower.indexOf('nominal') !== -1 || colLabelLower.indexOf('potensi') !== -1;

        if (isCurrencyCol) {
            var num = window.numVal(val);
            if (num > 0) return 'Rp ' + num.toLocaleString('id-ID');
            return val || '-';
        }

        var isDateCol = colKeyLower === 'tanggal' || colKeyLower === 'tgl' || colKeyLower === 'date' ||
            colKeyLower === 'disbursement_date' || colKeyLower === 'tanggal_approve_uk' ||
            colKeyLower === 'tanggal_gd' || colKeyLower === 'tanggal_kunjungan_terakhir' ||
            colLabelLower.indexOf('tanggal') !== -1 || colLabelLower.indexOf('tgl') !== -1 ||
            colLabelLower.indexOf('date') !== -1;

        if (isDateCol && val && val !== '-') {
            var dateDisplay = String(val);
            if (window.isToday(val)) {
                dateDisplay += '<div class="row-today-badge">(Hari ini)</div>';
            }
            return dateDisplay;
        }

        return val || '-';
    };

    window.renderLoanPaidTable = function (tHead, tBody, rows) {
        var headers = window.currentHeaders || [];
        if (!headers || headers.length === 0) return;

        var transformedHeaders = headers.map(function (h) {
            var clean = String(h || '').trim();
            var lower = clean.toLowerCase();

            // Transformasi Header % Paid Sesuai Target Resmi
            var isPercent = (lower.indexOf('%') !== -1 || lower.indexOf('persen') !== -1 || lower.indexOf('rate') !== -1);
            if (isPercent) {
                if (lower.indexOf('current') !== -1 || lower.indexOf('dpd 0') !== -1 || lower.indexOf('dpd0') !== -1 || lower.indexOf('98%') !== -1) {
                    return '% Paid Current (98%)';
                }
                if (lower.indexOf('1-30') !== -1 || lower.indexOf('55%') !== -1) {
                    return '% Paid 1-30 (55%)';
                }
                if (lower.indexOf('31-90') !== -1 || lower.indexOf('13%') !== -1) {
                    return '% Paid 31-90 (13%)';
                }
                if (lower.indexOf('90+') !== -1 || lower.indexOf('>90') !== -1 || lower.indexOf('90 +') !== -1) {
                    return '% Paid 90+';
                }
                if (lower.indexOf('total') !== -1) {
                    return '% Paid Total';
                }
                return clean;
            }

            // Normalisasi duplikasi subheader e.g. "NOA 1-30 - NOA 1-30" -> "NoA 1-30"
            if (clean.indexOf(' - ') !== -1) {
                var parts = clean.split(' - ');
                if (parts.length === 2 && parts[0].trim().toLowerCase() === parts[1].trim().toLowerCase()) {
                    return parts[0].trim();
                }
            }

            return clean;
        });

        // 100% Menghilangkan Kolom KOMPARASI (DAILY VS WEEK SEBELUMNYA) sesuai Revisi Point 2
        tHead.innerHTML = '<tr>' +
            transformedHeaders.map(function (h) { return '<th>' + h + '</th>'; }).join('') +
            '</tr>';

        tBody.innerHTML = rows.map(function (r) {
            var rowCells = transformedHeaders.map(function (h, cIdx) {
                var cellVal = r['_raw_' + cIdx] !== undefined ? r['_raw_' + cIdx] : (r[canonicalHeader_(h)] || r[h] || '-');
                var origH = String(headers[cIdx] || h || '').toLowerCase();
                var curH = String(h || '').toLowerCase();
                var isPercentCol = (origH.indexOf('%') !== -1 || origH.indexOf('persen') !== -1 || origH.indexOf('rate') !== -1 || curH.indexOf('%') !== -1);
                var num = window.numVal(cellVal);

                if (isPercentCol) {
                    var pctVal = num;
                    if (pctVal <= 1 && pctVal > 0 && String(cellVal).indexOf('%') === -1) {
                        pctVal = pctVal * 100;
                    }
                    var pctStr = pctVal.toFixed(1) + '%';

                    // Pewarnaan target presisi: Hijau jika mencapai, Merah jika belum
                    if (origH.indexOf('current') !== -1 || origH.indexOf('dpd 0') !== -1 || origH.indexOf('dpd0') !== -1 || curH.indexOf('current') !== -1 || curH.indexOf('98%') !== -1) {
                        if (pctVal >= 98) return '<span class="lp-target-green">' + pctStr + '</span>';
                        else return '<span class="lp-target-red">' + pctStr + '</span>';
                    } else if (origH.indexOf('1-30') !== -1 || curH.indexOf('1-30') !== -1 || curH.indexOf('55%') !== -1) {
                        if (pctVal >= 55) return '<span class="lp-target-green">' + pctStr + '</span>';
                        else return '<span class="lp-target-red">' + pctStr + '</span>';
                    } else if (origH.indexOf('31-90') !== -1 || curH.indexOf('31-90') !== -1 || curH.indexOf('13%') !== -1) {
                        if (pctVal >= 13) return '<span class="lp-target-green">' + pctStr + '</span>';
                        else return '<span class="lp-target-red">' + pctStr + '</span>';
                    } else {
                        // Total NoA % Paid & NoA 90+ % Paid tidak ada target khusus, gunakan warna netral
                        return '<span class="lp-target-neutral">' + pctStr + '</span>';
                    }
                } else {
                    // Deteksi teks identitas / entity (Regional, Area, Point, BP, Agent)
                    if (origH.indexOf('regional') !== -1 || origH.indexOf('area') !== -1 || origH.indexOf('point') !== -1 || origH.indexOf('branch') !== -1 || origH.indexOf('agent') !== -1 || origH.indexOf('fullname') !== -1 || (origH.indexOf('bp') !== -1 && origH.indexOf('noa') === -1 && origH.indexOf('paid') === -1)) {
                        return cellVal || '-';
                    }
                    // Seluruh kolom NoA dan Paid Min 1x adalah ANGKA MURNI BUKAN PERSEN (format ribuan dot)
                    if (cellVal !== '' && cellVal !== null && cellVal !== undefined && !isNaN(num)) {
                        return Math.round(num).toLocaleString('id-ID');
                    }
                    return cellVal || '-';
                }
            });

            return '<tr>' +
                rowCells.map(function (c) { return '<td>' + c + '</td>'; }).join('') +
                '</tr>';
        }).join('');
    };

    window.loadPerformaKpPerWeek = function (forceRefresh) {
        var box = document.getElementById('performaKpWeekBox');
        var tBody = document.getElementById('kpWeekTableBody');
        if (!box || !tBody) return;

        box.style.display = 'block';

        if (!forceRefresh && window.kpWeekData && (Date.now() - (window.lastKpWeekLoadTime || 0) < window.DATA_CACHE_TTL)) {
            window.renderKpWeekTable();
            return;
        }

        tBody.innerHTML = '<tr><td colspan="15" class="empty">Mengkalkulasi komparasi mingguan Day-to-Day...</td></tr>';
        window.showGlobalLoader('Memuat performa mingguan KP...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getPerformaKpPerWeekSummary === 'function') {
            var fArea = document.getElementById('filterArea') ? document.getElementById('filterArea').value : '';
            var fPoint = document.getElementById('filterPoint') ? document.getElementById('filterPoint').value : '';
            var fBP = document.getElementById('filterBP') ? document.getElementById('filterBP').value : '';
            var fMonth = window.selectedKpWeekMonth || '';

            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success') {
                    window.lastKpWeekLoadTime = Date.now();
                    window.kpWeekData = res;

                    // Sync & Populate Month Selector
                    var selMonth = document.getElementById('selectKpWeekMonth');
                    if (selMonth && res.availableMonths && res.availableMonths.length > 0) {
                        var curMVal = window.selectedKpWeekMonth || res.selectedMonth || '';
                        selMonth.innerHTML = res.availableMonths.map(function (m) {
                            var mVal = m.key || m.id || '';
                            var mText = m.label || m.name || mVal;
                            return '<option value="' + mVal + '"' + (String(mVal) === String(curMVal) ? ' selected' : '') + '>' + mText + '</option>';
                        }).join('');
                        window.selectedKpWeekMonth = selMonth.value;
                    }

                    window.renderKpWeekTable();

                    if (res.gagalCairMetrics) {
                        var m = res.gagalCairMetrics;
                        var elPot = document.getElementById('gcValPotensi');
                        var elDef = document.getElementById('gcValDefisit');
                        var elPDef = document.getElementById('gcValPersenDefisit');
                        var elAct = document.getElementById('gcValActual');
                        var elPAct = document.getElementById('gcValPersenActual');
                        var gcBox = document.getElementById('gagalCairAnalysisBox');

                        if (elPot) elPot.textContent = 'Rp ' + m.totalPotensiPlafond.toLocaleString('id-ID');
                        if (elDef) elDef.textContent = '- Rp ' + m.totalGagalCairNominal.toLocaleString('id-ID');
                        if (elPDef) elPDef.textContent = 'Terkurang ' + m.persenTerkurangGagal + '% dari potensi plafond riil';
                        if (elAct) elAct.textContent = 'Rp ' + (m.totalSudahCairNominal + m.totalMenungguCairNominal).toLocaleString('id-ID');
                        if (elPAct) elPAct.textContent = 'Pencapaian Actual ' + m.persenTercapaiPotensi + '%';
                        if (gcBox) gcBox.style.display = 'grid';
                    }
                } else {
                    tBody.innerHTML = '<tr><td colspan="15" class="empty">' + (res ? res.message : 'Gagal memuat performa KP') + '</td></tr>';
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                tBody.innerHTML = '<tr><td colspan="15" class="empty">Error: ' + err.toString() + '</td></tr>';
            }).getPerformaKpPerWeekSummary(window.currentUser, fArea, fPoint, fBP, fMonth);
        }
    };

    window.changeKpWeekMonth = function (val) {
        window.selectedKpWeekMonth = val;
        window.loadPerformaKpPerWeek(true);
    };

    window.currentKpWeekComparison = window.currentKpWeekComparison || 'W2_vs_W3';
    window.isKpWeekDetailView = false;

    window.toggleKpWeekDetailView = function () {
        window.isKpWeekDetailView = !window.isKpWeekDetailView;
        var btn = document.getElementById('btnToggleKpWeekDetail');
        var dayContainer = document.getElementById('kpWeekDayFilterContainer');
        if (btn) {
            btn.textContent = window.isKpWeekDetailView ? '📊 Sederhanakan (Tampilan 5 Kolom)' : '🔍 Tampilkan Detail Harian';
            btn.style.background = window.isKpWeekDetailView ? '#2563eb' : '#475569';
        }
        if (dayContainer) {
            dayContainer.style.display = window.isKpWeekDetailView ? 'flex' : 'none';
        }
        window.renderKpWeekTable();
    };

    window.changeKpWeekComparison = function (val) {
        window.currentKpWeekComparison = val || 'W2_vs_W3';
        window.renderKpWeekTable();
    };

    window.switchKpWeekLevel = function (level) {
        window.currentKpWeekLevel = level || 'Area';
        ['Area', 'Point', 'BP'].forEach(function (l) {
            var tab = document.getElementById('tabKpWeek' + l);
            if (tab) {
                if (l === window.currentKpWeekLevel) tab.classList.add('active');
                else tab.classList.remove('active');
            }
        });
        window.renderKpWeekTable();
    };

    window.renderKpWeekTable = function () {
        if (!window.kpWeekData) return;
        var tHead = document.getElementById('kpWeekTableHead');
        var tBody = document.getElementById('kpWeekTableBody');
        if (!tHead || !tBody) return;

        var list = [];
        if (window.currentKpWeekLevel === 'Point') list = window.kpWeekData.pointSummary || [];
        else if (window.currentKpWeekLevel === 'BP') list = window.kpWeekData.bpSummary || [];
        else list = window.kpWeekData.areaSummary || [];

        var entityColLabel = (window.currentKpWeekLevel === 'BP') ? 'NAMA BP' : (window.currentKpWeekLevel === 'Point') ? 'BRANCH' : 'AREA';

        if (list.length === 0) {
            tBody.innerHTML = '<tr><td colspan="15" class="empty">Tidak ada data untuk level ' + window.currentKpWeekLevel + '.</td></tr>';
            return;
        }

        // REVISI BATCH 6 POINT 4: TAMPILAN 5 KOLOM SEDERHANA SESUAI REFERENSI GAMBAR
        if (!window.isKpWeekDetailView) {
            var compPair = window.currentKpWeekComparison || 'W2_vs_W3';
            var wPrevKey = 'W2';
            var wCurrKey = 'W3';
            if (compPair === 'W1_vs_W2') { wPrevKey = 'W1'; wCurrKey = 'W2'; }
            else if (compPair === 'W3_vs_W4') { wPrevKey = 'W3'; wCurrKey = 'W4'; }

            tHead.innerHTML = '<tr>' +
                '<th style="width:26%; text-align:left;">NAMA (' + entityColLabel + ')</th>' +
                '<th style="width:19%; text-align:right;">WEEK SEBELUMNYA (' + wPrevKey + ')</th>' +
                '<th style="width:19%; text-align:right;">WEEK BERJALAN (' + wCurrKey + ')</th>' +
                '<th style="width:18%; text-align:right;">GAP (SELISIH)</th>' +
                '<th style="width:18%; text-align:center;">KETERANGAN PROGRES</th>' +
                '</tr>';

            var totPrev = 0, totPrevMitra = 0, totCurr = 0, totCurrMitra = 0;
            var rowsHtml = list.map(function (item) {
                var prevPlf = item.weeks[wPrevKey] ? (item.weeks[wPrevKey].total || 0) : 0;
                var prevMitra = item.weeks[wPrevKey] ? (item.weeks[wPrevKey].total_mitra || 0) : 0;
                var currPlf = item.weeks[wCurrKey] ? (item.weeks[wCurrKey].total || 0) : 0;
                var currMitra = item.weeks[wCurrKey] ? (item.weeks[wCurrKey].total_mitra || 0) : 0;

                totPrev += prevPlf; totPrevMitra += prevMitra;
                totCurr += currPlf; totCurrMitra += currMitra;

                var gapPlf = currPlf - prevPlf;
                var gapMitra = currMitra - prevMitra;
                var isNaik = (gapPlf >= 0);

                var diffJtText = (Math.abs(gapPlf) >= 1000000) ?
                    (Math.round(Math.abs(gapPlf) / 1000000) + ' Jt') :
                    Math.abs(gapPlf).toLocaleString('id-ID');

                var statusText = isNaik ?
                    ('▲ NAIK +Rp ' + diffJtText + ' (+' + gapMitra + ' Mitra)') :
                    ('▼ TURUN -Rp ' + diffJtText + ' (' + gapMitra + ' Mitra)');
                var statusClass = isNaik ? 'delta-pill-up' : 'delta-pill-down';

                var areaLabel = item.area && item.area !== item.name ? (' <span style="font-size:11px;font-weight:normal;color:#64748b;">(' + item.area + ')</span>') : '';

                return '<tr>' +
                    '<td><div style="font-weight:700;font-size:13px;color:var(--text-main);">' + item.name + areaLabel + '</div></td>' +
                    '<td style="text-align:right;"><div style="font-weight:700;color:var(--text-main);">Rp ' + prevPlf.toLocaleString('id-ID') + '</div><div style="font-size:10.5px;color:#64748b;">(' + prevMitra + ' Mitra)</div></td>' +
                    '<td style="text-align:right;"><div style="font-weight:800;color:#2563eb;">Rp ' + currPlf.toLocaleString('id-ID') + '</div><div style="font-size:10.5px;color:#64748b;">(' + currMitra + ' Mitra)</div></td>' +
                    '<td style="text-align:right;"><div style="font-weight:800;color:' + (isNaik ? '#15803d' : '#b91c1c') + ';">' + (isNaik ? '+' : '-') + 'Rp ' + Math.abs(gapPlf).toLocaleString('id-ID') + '</div><div style="font-size:10.5px;color:#64748b;">(' + (gapMitra >= 0 ? '+' : '') + gapMitra + ' Mitra)</div></td>' +
                    '<td style="text-align:center;"><span class="' + statusClass + '">' + statusText + '</span></td>' +
                    '</tr>';
            }).join('');

            var grandGapPlf = totCurr - totPrev;
            var grandGapMitra = totCurrMitra - totPrevMitra;
            var grandIsNaik = (grandGapPlf >= 0);
            var grandDiffJtText = (Math.abs(grandGapPlf) >= 1000000) ?
                (Math.round(Math.abs(grandGapPlf) / 1000000) + ' Jt') :
                Math.abs(grandGapPlf).toLocaleString('id-ID');

            var grandStatusText = grandIsNaik ?
                ('▲ NAIK +Rp ' + grandDiffJtText + ' (+' + grandGapMitra + ' Mitra)') :
                ('▼ TURUN -Rp ' + grandDiffJtText + ' (' + grandGapMitra + ' Mitra)');
            var grandClass = grandIsNaik ? 'delta-pill-up' : 'delta-pill-down';

            var totalRowHtml = '<tr style="background:rgba(37,99,235,0.06); font-weight:850; border-top:2px solid var(--border-color);">' +
                '<td><strong>TOTAL KESELURUHAN</strong></td>' +
                '<td style="text-align:right;"><div>Rp ' + totPrev.toLocaleString('id-ID') + '</div><div style="font-size:10.5px;color:#64748b;">(' + totPrevMitra + ' Mitra)</div></td>' +
                '<td style="text-align:right;color:#2563eb;"><div>Rp ' + totCurr.toLocaleString('id-ID') + '</div><div style="font-size:10.5px;color:#64748b;">(' + totCurrMitra + ' Mitra)</div></td>' +
                '<td style="text-align:right;color:' + (grandIsNaik ? '#15803d' : '#b91c1c') + ';"><div>' + (grandIsNaik ? '+' : '-') + 'Rp ' + Math.abs(grandGapPlf).toLocaleString('id-ID') + '</div><div style="font-size:10.5px;color:#64748b;">(' + (grandGapMitra >= 0 ? '+' : '') + grandGapMitra + ' Mitra)</div></td>' +
                '<td style="text-align:center;"><span class="' + grandClass + '">' + grandStatusText + '</span></td>' +
                '</tr>';

            tBody.innerHTML = rowsHtml + totalRowHtml;
            return;
        }

        var dayFilter = window.currentKpWeekDay || 'all';
        var days = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        var displayDays = (dayFilter === 'all') ? days : [dayFilter];

        var entityColLabel = (window.currentKpWeekLevel === 'BP') ? 'NAMA BP' : (window.currentKpWeekLevel === 'Point') ? 'BRANCH' : 'AREA';
        var komparasiHeaderLabel = (dayFilter === 'all') ? 'KOMPARASI W2 VS W3' : ('KOMPARASI ' + dayFilter.toUpperCase() + ' (W2 VS W3)');

        tHead.innerHTML = '<tr>' +
            '<th>' + entityColLabel + '</th>' +
            '<th>AREA</th>' +
            '<th>TOTAL WEEK 1</th>' +
            '<th>TOTAL WEEK 2</th>' +
            displayDays.map(function (d) { return '<th>' + d.toUpperCase() + ' (W3)</th>'; }).join('') +
            '<th style="color:#059669;">TOTAL WEEK 3</th>' +
            '<th>WEEK 4 (BERJALAN)</th>' +
            '<th>' + komparasiHeaderLabel + '</th>' +
            '<th style="background:#fce7f3;color:#831843;">STATUS NAIK / TURUN</th>' +
            '</tr>';

        if (list.length === 0) {
            tBody.innerHTML = '<tr><td colspan="15" class="empty">Tidak ada data untuk level ' + window.currentKpWeekLevel + '.</td></tr>';
            return;
        }

        var grandW1 = 0, grandW2 = 0, grandW3 = 0, grandW4 = 0;
        var grandW1Mitra = 0, grandW2Mitra = 0, grandW3Mitra = 0, grandW4Mitra = 0;
        var dayTotalsW3 = {}, dayTotalsW2 = {}, dayMitraW3 = {}, dayMitraW2 = {};
        displayDays.forEach(function (d) {
            dayTotalsW3[d] = 0; dayTotalsW2[d] = 0;
            dayMitraW3[d] = 0; dayMitraW2[d] = 0;
        });

        function formatCellVal(amount, count) {
            if (!amount && !count) return '<span style="color:#94a3b8;">-</span>';
            return '<div style="font-weight:700;">Rp ' + Number(amount || 0).toLocaleString('id-ID') + '</div><div style="font-size:10px;color:#64748b;">(' + Number(count || 0) + ' Mitra)</div>';
        }

        tBody.innerHTML = list.map(function (item) {
            var w1Total = item.weeks.W1 ? item.weeks.W1.total : 0;
            var w1Mitra = item.weeks.W1 ? (item.weeks.W1.total_mitra || 0) : 0;
            var w2Total = item.weeks.W2 ? item.weeks.W2.total : 0;
            var w2Mitra = item.weeks.W2 ? (item.weeks.W2.total_mitra || 0) : 0;
            var w3Total = item.weeks.W3 ? item.weeks.W3.total : 0;
            var w3Mitra = item.weeks.W3 ? (item.weeks.W3.total_mitra || 0) : 0;
            var w4Total = item.weeks.W4 ? item.weeks.W4.total : 0;
            var w4Mitra = item.weeks.W4 ? (item.weeks.W4.total_mitra || 0) : 0;

            grandW1 += w1Total; grandW1Mitra += w1Mitra;
            grandW2 += w2Total; grandW2Mitra += w2Mitra;
            grandW3 += w3Total; grandW3Mitra += w3Mitra;
            grandW4 += w4Total; grandW4Mitra += w4Mitra;

            // KOMPARASI DINAMIS: BERGERAK MENGIKUTI HARI YANG DIPILIH
            var gap = 0;
            var gapMitra = 0;
            if (dayFilter === 'all') {
                gap = w3Total - w2Total;
                gapMitra = w3Mitra - w2Mitra;
            } else {
                var dValW3 = item.weeks.W3 ? (item.weeks.W3[dayFilter] || 0) : 0;
                var dValW2 = item.weeks.W2 ? (item.weeks.W2[dayFilter] || 0) : 0;
                var dMitW3 = item.weeks.W3 ? (item.weeks.W3[dayFilter + '_mitra'] || 0) : 0;
                var dMitW2 = item.weeks.W2 ? (item.weeks.W2[dayFilter + '_mitra'] || 0) : 0;
                gap = dValW3 - dValW2;
                gapMitra = dMitW3 - dMitW2;
            }

            displayDays.forEach(function (d) {
                var valW3 = item.weeks.W3 ? (item.weeks.W3[d] || 0) : 0;
                var valW2 = item.weeks.W2 ? (item.weeks.W2[d] || 0) : 0;
                var mitW3 = item.weeks.W3 ? (item.weeks.W3[d + '_mitra'] || 0) : 0;
                var mitW2 = item.weeks.W2 ? (item.weeks.W2[d + '_mitra'] || 0) : 0;
                dayTotalsW3[d] += valW3;
                dayTotalsW2[d] += valW2;
                dayMitraW3[d] += mitW3;
                dayMitraW2[d] += mitW2;
            });

            var statusText = gap >= 0 ?
                ('▲ NAIK +Rp ' + Math.round(gap / 1000000) + ' Jt (' + (gapMitra >= 0 ? '+' : '') + gapMitra + ' Mitra)') :
                ('▼ TURUN Rp ' + Math.round(Math.abs(gap) / 1000000) + ' Jt (' + gapMitra + ' Mitra)');
            var statusClass = gap >= 0 ? 'delta-pill-up' : 'delta-pill-down';

            return '<tr>' +
                '<td><strong>' + item.name + '</strong></td>' +
                '<td>' + item.area + '</td>' +
                '<td>' + formatCellVal(w1Total, w1Mitra) + '</td>' +
                '<td>' + formatCellVal(w2Total, w2Mitra) + '</td>' +
                displayDays.map(function (d) {
                    var dayVal = item.weeks.W3 ? (item.weeks.W3[d] || 0) : 0;
                    var dayMit = item.weeks.W3 ? (item.weeks.W3[d + '_mitra'] || 0) : 0;
                    return '<td>' + formatCellVal(dayVal, dayMit) + '</td>';
                }).join('') +
                '<td style="color:#059669;font-weight:850;">' + formatCellVal(w3Total, w3Mitra) + '</td>' +
                '<td>' + formatCellVal(w4Total, w4Mitra) + '</td>' +
                '<td style="font-weight:750;">' + formatCellVal(gap, gapMitra) + '</td>' +
                '<td><span class="' + statusClass + '">' + statusText + '</span></td>' +
                '</tr>';
        }).join('');

        var grandGap = 0;
        var grandGapMitra = 0;
        if (dayFilter === 'all') {
            grandGap = grandW3 - grandW2;
            grandGapMitra = grandW3Mitra - grandW2Mitra;
        } else {
            grandGap = (dayTotalsW3[dayFilter] || 0) - (dayTotalsW2[dayFilter] || 0);
            grandGapMitra = (dayMitraW3[dayFilter] || 0) - (dayMitraW2[dayFilter] || 0);
        }

        var grandStatusText = grandGap >= 0 ?
            ('▲ NAIK +Rp ' + Math.round(grandGap / 1000000) + ' Jt (' + (grandGapMitra >= 0 ? '+' : '') + grandGapMitra + ' Mitra)') :
            ('▼ TURUN Rp ' + Math.round(Math.abs(grandGap) / 1000000) + ' Jt (' + grandGapMitra + ' Mitra)');
        var grandClass = grandGap >= 0 ? 'delta-pill-up' : 'delta-pill-down';

        tBody.innerHTML += '<tr style="background:rgba(0,0,0,0.05);font-weight:900;">' +
            '<td colspan="2">TOTAL REGIONAL</td>' +
            '<td>' + formatCellVal(grandW1, grandW1Mitra) + '</td>' +
            '<td>' + formatCellVal(grandW2, grandW2Mitra) + '</td>' +
            displayDays.map(function (d) { return '<td>' + formatCellVal((dayTotalsW3[d] || 0), (dayMitraW3[d] || 0)) + '</td>'; }).join('') +
            '<td style="color:#059669;">' + formatCellVal(grandW3, grandW3Mitra) + '</td>' +
            '<td>' + formatCellVal(grandW4, grandW4Mitra) + '</td>' +
            '<td>' + formatCellVal(grandGap, grandGapMitra) + '</td>' +
            '<td><span class="' + grandClass + '">' + grandStatusText + '</span></td>' +
            '</tr>';
    };

    window.loadApprovalMatrix = function (forceRefresh, weekIndex, monthKey) {
        var box = document.getElementById('approvalMatrixBox');
        var tHead = document.getElementById('approvalMatrixHead');
        var tBody = document.getElementById('approvalMatrixBody');
        if (!box || !tHead || !tBody) return;

        box.style.display = 'block';
        tBody.innerHTML = '<tr><td colspan="15" class="empty">Mengkalkulasi matriks approval mitra harian...</td></tr>';

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getApprovalMatrixSummary === 'function') {
            var fPoint = document.getElementById('filterPoint') ? document.getElementById('filterPoint').value : '';
            var fArea = document.getElementById('filterArea') ? document.getElementById('filterArea').value : '';
            var fBP = document.getElementById('filterBP') ? document.getElementById('filterBP').value : '';

            google.script.run.withSuccessHandler(function (res) {
                if (res) {
                    window.rawMatrixSummaryData = res;
                    window.renderApprovalMatrixTable();
                }
            }).getApprovalMatrixSummary(window.currentUser, '', '', monthKey || window.currentMatrixMonthKey, weekIndex !== undefined ? weekIndex : window.currentMatrixWeekIdx, fPoint, fArea, fBP);
        }
    };

    window.renderApprovalMatrixTable = function () {
        if (!window.rawMatrixSummaryData) return;
        var data = window.rawMatrixSummaryData;
        var tHead = document.getElementById('approvalMatrixHead');
        var tBody = document.getElementById('approvalMatrixBody');
        var mSelect = document.getElementById('matrixMonthSelect');
        var wSelect = document.getElementById('matrixWeekSelect');

        if (!tHead || !tBody) return;

        if (mSelect && data.months && data.months.length > 0) {
            mSelect.innerHTML = data.months.map(function (m) {
                return '<option value="' + m.key + '" ' + (m.key === data.selectedMonth ? 'selected' : '') + '>' + m.label + '</option>';
            }).join('');
        }

        if (wSelect && data.weeks && data.weeks.length > 0) {
            wSelect.innerHTML = data.weeks.map(function (w) {
                return '<option value="' + w.index + '" ' + (w.index === data.currentWeekIndex ? 'selected' : '') + '>' + w.label + '</option>';
            }).join('');
        }

        var dates = data.dates || [];

        tHead.innerHTML = '<tr>' +
            '<th>NAMA BP</th>' +
            '<th>POINT</th>' +
            '<th>AREA</th>' +
            dates.map(function (d) { return '<th>' + d.substring(0, 5) + '</th>'; }).join('') +
            '<th style="color:#dc2626;">ZONK</th>' +
            '<th style="color:#d97706;">UK 1</th>' +
            '<th style="color:#15803d;">UK ≥ 2</th>' +
            '<th style="color:#1d4ed8;">TOTAL PLAFOND</th>' +
            '<th>RATA-RATA UK / BP (HARI BERJALAN)</th>' +
            '<th>RATA-RATA PLAFOND / BP (HARI BERJALAN)</th>' +
            '</tr>';

        var rows = data.matrix || [];

        if (window.matrixStatusFilter === 'zonk') {
            rows = rows.filter(function (r) { return r.zonkCount > 0; });
        } else if (window.matrixStatusFilter === 'uk1') {
            rows = rows.filter(function (r) { return r.uk1Count > 0; });
        } else if (window.matrixStatusFilter === 'uk2') {
            rows = rows.filter(function (r) { return r.uk2Count > 0; });
        }

        if (rows.length === 0) {
            tBody.innerHTML = '<tr><td colspan="15" class="empty">Tidak ada data approval yang cocok.</td></tr>';
            return;
        }

        var activeDays = data.activeDaysSoFar || 1;

        tBody.innerHTML = rows.map(function (r) {
            var avgUkHari = r.averageUkPerHari !== undefined ? r.averageUkPerHari : ((r.totalUk / activeDays).toFixed(1));
            var avgPlfHari = r.averagePerHari !== undefined ? r.averagePerHari : Math.round(r.totalPlafond / activeDays);

            return '<tr>' +
                '<td><strong>' + r.name + '</strong></td>' +
                '<td>' + r.point + '</td>' +
                '<td>' + r.area + '</td>' +
                dates.map(function (dt) {
                    var st = r.dailyStatus[dt] || 'ZONK';
                    if (st.indexOf('UK >= 2') !== -1) return '<td><span class="matrix-badge-uk2">' + st + '</span></td>';
                    if (st === 'UK 1') return '<td><span class="matrix-badge-uk1">UK 1</span></td>';
                    return '<td><span class="matrix-badge-zonk">ZONK</span></td>';
                }).join('') +
                '<td style="color:#dc2626;font-weight:800;">' + r.zonkCount + '</td>' +
                '<td style="color:#d97706;font-weight:800;">' + r.uk1Count + '</td>' +
                '<td style="color:#15803d;font-weight:800;">' + r.uk2Count + '</td>' +
                '<td style="color:#1d4ed8;font-weight:850;">Rp ' + r.totalPlafond.toLocaleString('id-ID') + '</td>' +
                '<td><strong>' + avgUkHari + ' Mitra/Hari</strong></td>' +
                '<td><strong>Rp ' + avgPlfHari.toLocaleString('id-ID') + '</strong></td>' +
                '</tr>';
        }).join('');
    };

    window.filterMatrixStatus = function (status) {
        window.matrixStatusFilter = status || 'all';
        var btnReset = document.getElementById('btnResetMatrixFilter');
        if (btnReset) btnReset.style.display = (status === 'all') ? 'none' : 'inline-block';
        window.renderApprovalMatrixTable();
    };

    window.onMatrixMonthChange = function (mKey) {
        window.currentMatrixMonthKey = mKey;
        window.loadApprovalMatrix(false, 0, mKey);
    };

    window.onMatrixWeekChange = function (wIdx) {
        window.currentMatrixWeekIdx = parseInt(wIdx, 10) || 0;
        window.loadApprovalMatrix(false, window.currentMatrixWeekIdx, window.currentMatrixMonthKey);
    };

    window.toggleApprovalMatrixCollapse = function () {
        var container = document.getElementById('approvalMatrixTableContainer');
        var btn = document.getElementById('btnCollapseApprovalMatrix');
        if (!container || !btn) return;
        var isHidden = (container.style.display === 'none');
        container.style.display = isHidden ? 'block' : 'none';
        btn.textContent = isHidden ? '[-] Ciutkan' : '[+] Buka Matriks';
    };

    window.loadPerformaPencapaian = function (forceRefresh) {
        var box = document.getElementById('performaPencapaianBox');
        if (!box) return;

        box.style.display = 'block';

        var topPtBody = document.getElementById('top5PointTableBody');
        var botPtBody = document.getElementById('bottom5PointTableBody');
        var topBpBody = document.getElementById('top10BpTableBody');
        var botBpBody = document.getElementById('bottom10BpTableBody');

        if (topPtBody) topPtBody.innerHTML = '<tr><td colspan="5" class="empty">Memuat data Top 5 Point...</td></tr>';
        if (botPtBody) botPtBody.innerHTML = '<tr><td colspan="5" class="empty">Memuat data Bottom 5 Point...</td></tr>';
        if (topBpBody) topBpBody.innerHTML = '<tr><td colspan="5" class="empty">Memuat data Top 10 BP...</td></tr>';
        if (botBpBody) botBpBody.innerHTML = '<tr><td colspan="5" class="empty">Memuat data Bottom 10 BP...</td></tr>';

        window.showGlobalLoader('Memuat data performa pencapaian...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getPerformaPencapaianSummary === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success') {
                    window.renderPerformaPencapaian(res);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.showToast('Gagal memuat performa: ' + err.toString());
            }).getPerformaPencapaianSummary(window.currentUser);
        }
    };

    window.renderPerformaPencapaian = function (data) {
        var topPtBody = document.getElementById('top5PointTableBody');
        var botPtBody = document.getElementById('bottom5PointTableBody');
        var topBpBody = document.getElementById('top10BpTableBody');
        var botBpBody = document.getElementById('bottom10BpTableBody');

        var renderPointRows = function (list, isTop) {
            if (!list || list.length === 0) return '<tr><td colspan="5" class="empty">Tidak ada data point.</td></tr>';
            return list.map(function (item, idx) {
                var rColor = isTop ? '#15803d' : '#b91c1c';
                var rankNum = item.ranking || (idx + 1);

                // ZettBOT Feature: Ikon & Tooltip pergerakan peringkat Point
                var iconMove = '';
                var tooltip = item.rankTooltip || ('Peringkat #' + rankNum);
                if (item.rankChange === 'up') {
                    iconMove = ' <span style="color:#15803d;font-weight:900;" title="' + tooltip + '">▲</span>';
                } else if (item.rankChange === 'down') {
                    iconMove = ' <span style="color:#b91c1c;font-weight:900;" title="' + tooltip + '">▼</span>';
                } else {
                    iconMove = ' <span style="color:#64748b;font-weight:800;" title="' + tooltip + '">-</span>';
                }

                var rankBadge = '<span class="badge-pill ' + (isTop ? 'success' : 'danger') + '" title="' + tooltip + '" style="cursor:help;">#' + rankNum + iconMove + '</span>';

                return '<tr>' +
                    '<td>' + rankBadge + '</td>' +
                    '<td><strong>' + item.point + '</strong></td>' +
                    '<td>' + item.area + '</td>' +
                    '<td>Rp ' + window.numVal(item.totalPlafond).toLocaleString('id-ID') + '</td>' +
                    '<td style="color:' + rColor + ';font-weight:850;">' + window.numVal(item.achievmentTotal).toFixed(1) + '%</td>' +
                    '</tr>';
            }).join('');
        };

        var renderBpRows = function (list, isTop) {
            if (!list || list.length === 0) return '<tr><td colspan="5" class="empty">Tidak ada data BP.</td></tr>';
            return list.map(function (item, idx) {
                var rColor = isTop ? '#15803d' : '#b91c1c';
                // Rank 1 dipastikan tampil murni mulai urutan 1, 2, 3...
                var rankNum = item.ranking || (idx + 1);

                // ZettBOT Feature: Ikon & Tooltip pergerakan peringkat BP
                var iconMove = '';
                var tooltip = item.rankTooltip || ('Peringkat #' + rankNum);
                if (item.rankChange === 'up') {
                    iconMove = ' <span style="color:#15803d;font-weight:900;" title="' + tooltip + '">▲</span>';
                } else if (item.rankChange === 'down') {
                    iconMove = ' <span style="color:#b91c1c;font-weight:900;" title="' + tooltip + '">▼</span>';
                } else {
                    iconMove = ' <span style="color:#64748b;font-weight:800;" title="' + tooltip + '">-</span>';
                }

                var rankBadge = '<span class="badge-pill ' + (isTop ? 'success' : 'danger') + '" title="' + tooltip + '" style="cursor:help;">#' + rankNum + iconMove + '</span>';

                return '<tr>' +
                    '<td>' + rankBadge + '</td>' +
                    '<td><strong>' + item.name + '</strong></td>' +
                    '<td>' + item.point + '</td>' +
                    '<td>' + item.area + '</td>' +
                    '<td style="color:' + rColor + ';font-weight:850;">' + window.numVal(item.achievmentTotal).toFixed(1) + '%</td>' +
                    '</tr>';
            }).join('');
        };

        if (topPtBody) topPtBody.innerHTML = renderPointRows(data.top5Point, true);
        if (botPtBody) botPtBody.innerHTML = renderPointRows(data.bottom5Point, false);
        if (topBpBody) topBpBody.innerHTML = renderBpRows(data.top10BP, true);
        if (botBpBody) botBpBody.innerHTML = renderBpRows(data.bottom10BP, false);
    };

    window.togglePerformaPencapaianCollapse = function () {
        var content = document.getElementById('performaPencapaianContent');
        var btn = document.getElementById('btnCollapsePerformaPencapaian');
        if (!content || !btn) return;
        var isHidden = (content.style.display === 'none');
        content.style.display = isHidden ? 'grid' : 'none';
        btn.textContent = isHidden ? '[-] Ciutkan' : '[+] Buka Performa';
    };

    window.getWitaTodayInfo = function () {
        var nowWita = new Date(Date.now() + 8 * 3600 * 1000);
        var d = String(nowWita.getUTCDate()).padStart(2, '0');
        var m = String(nowWita.getUTCMonth() + 1).padStart(2, '0');
        var y = String(nowWita.getUTCFullYear());
        return { iso: y + '-' + m + '-' + d, dmy: d + '/' + m + '/' + y };
    };

    window.loadDailyBPSummary = function (forceRefresh) {
        var tBody = document.getElementById('dailyBpSummaryTableBody');
        var box = document.getElementById('dailyBPSummaryBox');
        if (!box || !tBody) return;

        var todayInfo = window.getWitaTodayInfo();
        var dateBadge = document.getElementById('dailyBpSummaryDate');
        if (dateBadge) dateBadge.textContent = 'Hari Ini (' + todayInfo.dmy + ')';

        if (!forceRefresh && window._dailyBpSummaryDay === todayInfo.iso && window.rawDailyBPSummaryList && window.rawDailyBPSummaryList.length > 0) {
            window.renderDailyBPSummary();
            return;
        }

        tBody.innerHTML = '<tr><td colspan="8" class="empty">Mengkalkulasi ringkasan harian BP (' + todayInfo.dmy + ')...</td></tr>';

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getDailyBPSummary === 'function') {
            if (forceRefresh) window.__zettBypassSwrOnce = true;
            google.script.run.withSuccessHandler(function (list) {
                window._dailyBpSummaryDay = todayInfo.iso;
                window.rawDailyBPSummaryList = Array.isArray(list) ? list : [];
                window.renderDailyBPSummary();
            }).withFailureHandler(function () {
                tBody.innerHTML = '<tr><td colspan="8" class="empty" style="color:#dc2626;">Gagal memuat ringkasan harian BP. Coba klik Refresh Summary.</td></tr>';
            }).getDailyBPSummary(window.currentUser, todayInfo.dmy);
        }
    };

    window.renderDailyBPSummary = function (list) {
        var tBody = document.getElementById('dailyBpSummaryTableBody');
        if (!tBody) return;

        if (list) window.rawDailyBPSummaryList = list;
        var sourceList = window.rawDailyBPSummaryList || [];

        if (sourceList.length === 0) {
            tBody.innerHTML = '<tr><td colspan="8" class="empty">Belum ada inputan aktivitas BP hari ini.</td></tr>';
            return;
        }

        var fPt = document.getElementById('filterPoint') ? document.getElementById('filterPoint').value.toLowerCase().trim() : '';
        var fAr = document.getElementById('filterArea') ? document.getElementById('filterArea').value.toLowerCase().trim() : '';
        var fBp = document.getElementById('filterBP') ? document.getElementById('filterBP').value.toLowerCase().trim() : '';

        var displayList = sourceList.filter(function (item) {
            var iPt = String(item.point || '').toLowerCase().trim();
            var iAr = String(item.area || '').toLowerCase().trim();
            var iBp = String(item.bpName || '').toLowerCase().trim();

            if (fPt && iPt !== fPt) return false;
            if (fAr && iAr !== fAr) return false;
            if (fBp && iBp.indexOf(fBp) === -1) return false;
            return true;
        });

        if (displayList.length === 0) {
            tBody.innerHTML = '<tr><td colspan="8" class="empty">Tidak ada data BP untuk filter point/area yang dipilih.</td></tr>';
            return;
        }

        tBody.innerHTML = displayList.map(function (item) {
            var sosStr = item.sosTotal > 0 ? (item.sosAman + ' Aman / ' + item.sosPalsu + ' Palsu') : '-';
            var pelStr = item.pelayananTotal > 0 ? (item.pelayananD2D + ' D2D / ' + item.pelayananKumpul + ' Kumpul / ' + item.pelayananSemi + ' Semi') : '-';
            var wlStr = item.wlTotal > 0 ? (item.wlMinat + ' Minat / ' + item.wlTidakMinat + ' Tdk') : '-';
            var doStr = item.doTotal > 0 ? (item.doMinat + ' Minat / ' + item.doTidakMinat + ' Tdk') : '-';
            var kolStr = item.kolekTotal > 0 ? ('Rp ' + item.totalCollect.toLocaleString('id-ID')) : '-';

            return '<tr>' +
                '<td><strong>' + item.bpName + '</strong></td>' +
                '<td>' + item.point + '</td>' +
                '<td>' + item.area + '</td>' +
                '<td>' + sosStr + '</td>' +
                '<td>' + pelStr + '</td>' +
                '<td>' + wlStr + '</td>' +
                '<td>' + doStr + '</td>' +
                '<td style="color:#16a34a;font-weight:750;">' + kolStr + '</td>' +
                '</tr>';
        }).join('');
    };

    window.toggleDailySummaryCollapse = function () {
        var container = document.getElementById('dailySummaryTableContainer');
        var btn = document.getElementById('btnCollapseDailySummary');
        if (!container || !btn) return;
        var isHidden = (container.style.display === 'none');
        container.style.display = isHidden ? 'block' : 'none';
        btn.textContent = isHidden ? '[-] Ciutkan' : '[+] Buka Summary';
    };

    window.toggleBpSummaryCollapse = function () {
        var container = document.getElementById('bpSummaryTableContainer');
        var btn = document.getElementById('btnCollapseBpSummary');
        if (!container || !btn) return;
        var isHidden = (container.style.display === 'none');
        container.style.display = isHidden ? 'block' : 'none';
        btn.textContent = isHidden ? '[-] Ciutkan' : '[+] Buka Summary';
    };

    window.renderCharts = function () {
        if (typeof Chart === 'undefined') return;
        var key = window.currentKey;
        var data = window.filteredData || [];

        if (key === 'dashboard') {
            window.renderDashboardCharts(data);
        } else if (['pencapaianArea', 'pencapaianPoint', 'pencapaian'].indexOf(key) !== -1) {
            window.renderPencapaianChart(data);
        } else if (['kpiRM', 'kpiAM', 'kpiBM', 'kpi'].indexOf(key) !== -1) {
            window.renderKpiBarChart(data);
        }
    };

    window.renderDashboardCharts = function (data) {
        var canvasDonut = document.getElementById('donutAktivitasCanvas');
        var canvasTrend = document.getElementById('trendCanvas');
        if (!canvasDonut) return;

        var counts = { eligible: 0, doCount: 0, sos: 0, kolek: 0, val: 0, suprise: 0 };
        var dateTrendMap = {};

        data.forEach(function (r) {
            var act = String(window.getCellValue(r, 'aktivitas') || '').toLowerCase();
            if (act.indexOf('eligible') !== -1 || act.indexOf('wl') !== -1) counts.eligible++;
            else if (act.indexOf('do') !== -1) counts.doCount++;
            else if (act.indexOf('sos') !== -1 || r.is_sosialisasi) counts.sos++;
            else if (act.indexOf('validasi') !== -1) counts.val++;
            else if (act.indexOf('suprise') !== -1) counts.suprise++;
            else counts.kolek++;

            var dStr = window.getCellValue(r, 'tanggal') || r['_raw_12'] || r['_raw_0'];
            var parsedD = window.parseDateStr(dStr);
            if (parsedD && !isNaN(parsedD.getTime())) {
                var dKey = ('0' + parsedD.getDate()).slice(-2) + '/' + ('0' + (parsedD.getMonth() + 1)).slice(-2);
                dateTrendMap[dKey] = (dateTrendMap[dKey] || 0) + 1;
            }
        });

        if (window.activeChartInstance) window.activeChartInstance.destroy();
        window.activeChartInstance = new Chart(canvasDonut, {
            type: 'doughnut',
            data: {
                labels: ['Kunjungan Eligible', 'Kunjungan DO', 'Sosialisasi', 'Kolektabilitas', 'Validasi UK', 'Suprise Visit'],
                datasets: [{
                    data: [counts.eligible, counts.doCount, counts.sos, counts.kolek, counts.val, counts.suprise],
                    backgroundColor: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom', labels: { boxWidth: 12, font: { size: 10 } } } }
            }
        });

        if (canvasTrend) {
            var sortedDates = Object.keys(dateTrendMap).sort().slice(-7);
            var trendVals = sortedDates.map(function (dk) { return dateTrendMap[dk]; });

            if (window.trendChartInstance) window.trendChartInstance.destroy();
            window.trendChartInstance = new Chart(canvasTrend, {
                type: 'line',
                data: {
                    labels: sortedDates,
                    datasets: [{
                        label: 'Jumlah Inputan',
                        data: trendVals,
                        borderColor: '#1d4ed8',
                        backgroundColor: 'rgba(29, 78, 216, 0.08)',
                        tension: 0.35,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { y: { beginAtZero: true, ticks: { precision: 0 } } },
                    plugins: { legend: { display: false } }
                }
            });
        }
    };

    window.renderPencapaianChart = function (data) {
        var canvas = document.getElementById('pencapaianDonutCanvas');
        if (!canvas) return;

        var sumTarget = 0, sumActual = 0;
        data.forEach(function (r) {
            sumTarget += window.numVal(window.getCellValue(r, 'target') || window.getCellValue(r, 'targettotal'));
            sumActual += window.numVal(window.getCellValue(r, 'totaldisb') || window.getCellValue(r, 'totalplafond'));
        });

        var pct = sumTarget > 0 ? ((sumActual / sumTarget) * 100).toFixed(1) : '0.0';

        var cTar = document.getElementById('penCardTarget');
        var cAct = document.getElementById('penCardActual');
        var cPct = document.getElementById('penCardPercent');
        if (cTar) cTar.textContent = 'Rp ' + sumTarget.toLocaleString('id-ID');
        if (cAct) cAct.textContent = 'Rp ' + sumActual.toLocaleString('id-ID');
        if (cPct) cPct.textContent = pct + '%';

        if (window.pencapaianDonutChartInstance) window.pencapaianDonutChartInstance.destroy();
        window.pencapaianDonutChartInstance = new Chart(canvas, {
            type: 'doughnut',
            data: {
                labels: ['Actual Pencapaian', 'Target Belum Tercapai'],
                datasets: [{
                    data: [sumActual, Math.max(0, sumTarget - sumActual)],
                    backgroundColor: ['#16a34a', '#1d4ed8'],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } }
            }
        });
    };

    window.renderKpiBarChart = function (data) {
        var canvas = document.getElementById('kpiBarCanvas');
        var titleEl = document.getElementById('kpiChartTitle');
        if (!canvas) return;

        var roleLabel = (window.currentKey === 'kpiRM') ? 'RM' : (window.currentKey === 'kpiAM') ? 'AM' : (window.currentKey === 'kpiBM') ? 'BM' : 'BP';
        if (titleEl) titleEl.textContent = 'Grafik Performa Skor KPI per ' + roleLabel;

        var topRows = data.slice(0, 15);
        var labels = topRows.map(function (r) { return window.getCellValue(r, 'nama') || window.getCellValue(r, 'bpbm') || '-'; });

        // Helper cerdas ekstraksi SCORE murni (anti-plafond miliaran rupiah)
        function getKpiScoreClean(row, paramType) {
            for (var k in row) {
                if (k.indexOf('_raw_') === 0) continue;
                var kNorm = k.toLowerCase().replace(/[^a-z0-9]/g, '');
                if (paramType === 'new') {
                    if (kNorm.indexOf('score') !== -1 && (kNorm.indexOf('new') !== -1 || kNorm.indexOf('cairnew') !== -1)) {
                        var v = window.numVal(row[k]);
                        if (v > 0 && v < 500) return v;
                    }
                } else if (paramType === 'renewal') {
                    if (kNorm.indexOf('score') !== -1 && kNorm.indexOf('renewal') !== -1) {
                        var v = window.numVal(row[k]);
                        if (v > 0 && v < 500) return v;
                    }
                } else if (paramType === 'dpd0') {
                    if (kNorm.indexOf('score') !== -1 && (kNorm.indexOf('dpd0') !== -1 || kNorm.indexOf('dpd_0') !== -1)) {
                        var v = window.numVal(row[k]);
                        if (v > 0 && v < 500) return v;
                    }
                } else if (paramType === 'dpd130') {
                    if (kNorm.indexOf('score') !== -1 && (kNorm.indexOf('130') !== -1 || kNorm.indexOf('1_30') !== -1)) {
                        var v = window.numVal(row[k]);
                        if (v > 0 && v < 500) return v;
                    }
                } else if (paramType === 'dpd3190') {
                    if (kNorm.indexOf('score') !== -1 && (kNorm.indexOf('3190') !== -1 || kNorm.indexOf('31_90') !== -1)) {
                        var v = window.numVal(row[k]);
                        if (v > 0 && v < 500) return v;
                    }
                }
            }

            var rawIndices = [];
            if (paramType === 'new') rawIndices = [9, 10, 11];
            else if (paramType === 'renewal') rawIndices = [13, 14, 15];
            else if (paramType === 'dpd0') rawIndices = [17, 18, 19];
            else if (paramType === 'dpd130') rawIndices = [21, 22, 23];
            else if (paramType === 'dpd3190') rawIndices = [25, 26, 27];

            for (var i = 0; i < rawIndices.length; i++) {
                var rawVal = window.numVal(row['_raw_' + rawIndices[i]]);
                if (rawVal > 0 && rawVal < 500) return rawVal;
            }
            return 0;
        }

        // Mengambil SCORE murni (0 - 140) untuk RM, AM, BM, dan BP
        var scoresTotal = topRows.map(function (r) { return window.numVal(window.getCellValue(r, 'totalskorkpi')); });
        var scoresNew = topRows.map(function (r) { return getKpiScoreClean(r, 'new'); });
        var scoresRen = topRows.map(function (r) { return getKpiScoreClean(r, 'renewal'); });
        var scores0 = topRows.map(function (r) { return getKpiScoreClean(r, 'dpd0'); });
        var scores130 = topRows.map(function (r) { return getKpiScoreClean(r, 'dpd130'); });
        var scores3190 = topRows.map(function (r) { return getKpiScoreClean(r, 'dpd3190'); });

        // PENGHITUNGAN HIGHLIGHT CARD BESAR TOTAL SKOR KPI (image_caf1e7.png) + ZETTBOT FEATURE 2
        var heroContainer = document.getElementById('kpiScoreHeroContainer');
        var heroVal = document.getElementById('kpiHeroScoreVal');
        var heroBadge = document.getElementById('kpiHeroBadge');
        var heroBadgeText = document.getElementById('kpiHeroBadgeText');
        var heroBadgeIcon = document.getElementById('kpiHeroBadgeIcon');
        var heroBar = document.getElementById('kpiHeroMeterBar');
        var heroDesc = document.getElementById('kpiHeroDesc');
        var heroTitle = document.getElementById('kpiHeroTitle');

        if (heroContainer) {
            heroContainer.style.display = 'block';
            if (heroTitle) heroTitle.textContent = 'TOTAL SKOR KPI PERFORMANCE (' + roleLabel + ')';

            var lenK = topRows.length || 1;
            var sumScoreTotal = 0;
            scoresTotal.forEach(function (sc) { sumScoreTotal += sc; });
            var avgScoreTotal = (sumScoreTotal / lenK);

            if (heroVal) heroVal.textContent = avgScoreTotal.toFixed(1) + '%';

            // Grouping Skor KPI: < 80% Need Improvement, 80%-100% Achieve Expectation, >= 100% Exceed Expectation
            var catClass = 'need-improvement';
            var catText = 'Need Improvement';
            var catIcon = '⚠️';
            var catDesc = 'Total skor KPI belum mencapai target standar (<80%). Perlu pendampingan dan peningkatan pada parameter yang belum tercapai.';

            if (avgScoreTotal >= 100) {
                catClass = 'exceed-expectation';
                catText = 'Exceed Expectation';
                catIcon = '★';
                catDesc = 'Luar biasa! Total skor KPI melampaui target (>100%). Seluruh parameter kinerja terpenuhi dengan sangat memuaskan.';
            } else if (avgScoreTotal >= 80) {
                catClass = 'achieve-expectation';
                catText = 'Achieve Expectation';
                catIcon = '✓';
                catDesc = 'Bagus! Total skor KPI telah mencapai ekspektasi target (80% - 100%). Pertahankan konsistensi kinerja di lapangan.';
            }

            if (heroBadge) heroBadge.className = 'kpi-status-badge ' + catClass;
            if (heroBadgeText) heroBadgeText.textContent = catText;
            if (heroBadgeIcon) heroBadgeIcon.textContent = catIcon;
            if (heroDesc) heroDesc.textContent = catDesc;

            // ZETTBOT FEATURE 2: METERAN VISUAL ANIMASI
            if (heroBar) {
                heroBar.className = 'kpi-meter-bar ' + catClass;
                var barWidth = Math.min(100, Math.max(0, (avgScoreTotal / 120) * 100));
                heroBar.style.width = barWidth + '%';
            }
        }

        // Diagram Summary Parameter KPI Belum Terpenuhi
        var cntNtb = 0, cntEtb = 0, cnt130 = 0, cnt3160 = 0, cnt6190 = 0, cntDpd0 = 0, cntAll = 0;

        data.forEach(function (r) {
            var rawParam = String(window.getCellValue(r, 'parameterbelumtercapai') || window.getCellValue(r, 'parameter_yang_belum_tercapai') || '').toLowerCase().trim();
            if (!rawParam || rawParam === '-' || rawParam === 'tidak ada') return;

            if (rawParam.indexOf('semua parameter') !== -1 || rawParam.indexOf('all parameter') !== -1) {
                cntAll++;
            } else {
                if (rawParam.indexOf('ntb') !== -1) cntNtb++;
                if (rawParam.indexOf('etb') !== -1) cntEtb++;
                if (rawParam.indexOf('1-30') !== -1) cnt130++;
                if (rawParam.indexOf('31-60') !== -1) cnt3160++;
                if (rawParam.indexOf('61-90') !== -1) cnt6190++;
                if (rawParam.indexOf('dpd 0') !== -1 || rawParam.indexOf('dpd0') !== -1) cntDpd0++;
            }
        });

        var elNtb = document.getElementById('kpiCardNtb');
        var elEtb = document.getElementById('kpiCardEtb');
        var el130 = document.getElementById('kpiCard130');
        var el3160 = document.getElementById('kpiCard3160');
        var el6190 = document.getElementById('kpiCard6190');
        var elDpd0 = document.getElementById('kpiCardDpd0');
        var elAll = document.getElementById('kpiCardAll');

        if (elNtb) elNtb.textContent = cntNtb + ' Personil';
        if (elEtb) elEtb.textContent = cntEtb + ' Personil';
        if (el130) el130.textContent = cnt130 + ' Personil';
        if (el3160) el3160.textContent = cnt3160 + ' Personil';
        if (el6190) el6190.textContent = cnt6190 + ' Personil';
        if (elDpd0) elDpd0.textContent = cntDpd0 + ' Personil';
        if (elAll) elAll.textContent = cntAll + ' Personil';

        if (window.kpiBarChartInstance) window.kpiBarChartInstance.destroy();
        window.kpiBarChartInstance = new Chart(canvas, {
            data: {
                labels: labels,
                datasets: [
                    {
                        type: 'line',
                        label: 'Total Skor KPI (%)',
                        data: scoresTotal,
                        borderColor: '#1d4ed8',
                        backgroundColor: '#1d4ed8',
                        pointBackgroundColor: '#1d4ed8',
                        pointBorderColor: '#ffffff',
                        pointRadius: 6,
                        pointHoverRadius: 8,
                        borderWidth: 2.5,
                        fill: false,
                        tension: 0.2,
                        order: 1
                    },
                    {
                        type: 'bar',
                        label: 'Score Mitra Cair New',
                        data: scoresNew,
                        backgroundColor: '#38bdf8',
                        borderRadius: 4,
                        order: 2
                    },
                    {
                        type: 'bar',
                        label: 'Score % Renewal',
                        data: scoresRen,
                        backgroundColor: '#10b981',
                        borderRadius: 4,
                        order: 2
                    },
                    {
                        type: 'bar',
                        label: 'Score Repayment DPD 0',
                        data: scores0,
                        backgroundColor: '#f59e0b',
                        borderRadius: 4,
                        order: 2
                    },
                    {
                        type: 'bar',
                        label: 'Score Repayment DPD 1-30',
                        data: scores130,
                        backgroundColor: '#ef4444',
                        borderRadius: 4,
                        order: 2
                    },
                    {
                        type: 'bar',
                        label: 'Score Repayment DPD 31-90',
                        data: scores3190,
                        backgroundColor: '#8b5cf6',
                        borderRadius: 4,
                        order: 2
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        beginAtZero: true,
                        suggestedMax: 140,
                        ticks: { stepSize: 20 }
                    }
                },
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { boxWidth: 12, font: { size: 10 } }
                    }
                }
            }
        });
    };

    window.exportChartToPNG = function () {
        var canvas = document.getElementById('donutAktivitasCanvas') || document.getElementById('pencapaianDonutCanvas') || document.getElementById('kpiBarCanvas');
        if (!canvas) return;
        var imageURI = canvas.toDataURL('image/png');
        var link = document.createElement('a');
        link.download = 'Grafik_' + window.currentKey + '_' + Date.now() + '.png';
        link.href = imageURI;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    window.confirmDeleteHasilInputan = function (rowIndex) {
        var row = (window.filteredData || [])[rowIndex];
        if (!row) return;

        var subId = window.getCellValue(row, 'submissionid') || row['_raw_0'];
        var act = window.getCellValue(row, 'aktivitas') || 'Aktivitas';
        var mit = window.getCellValue(row, 'namamitra') || '-';

        window.showCustomConfirm(
            'Hapus Data Aktivitas',
            'Apakah Anda yakin ingin menghapus data "' + act + '" untuk mitra ' + mit + ' (ID: ' + subId + ')? Tindakan ini akan menghapus data langsung dari database Google Sheet.',
            function () {
                window.showGlobalLoader('Menghapus data aktivitas dari server...');
                if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.deleteHasilInputanRow === 'function') {
                    google.script.run.withSuccessHandler(function (res) {
                        window.hideGlobalLoader();
                        if (res && res.status === 'success') {
                            window.showToast('✓ ' + res.message);
                            window.loadCurrentData(true);
                        } else {
                            window.showLargeAlert('Gagal Hapus', (res ? res.message : 'Gagal menghapus data'), false);
                        }
                    }).deleteHasilInputanRow({ submissionId: subId }, window.currentUser);
                }
            }
        );
    };

    // ==================== [BATAS SAMBUNGAN: PART 2 KE PART 3] ====================
    // Sambungkan Part 3 tepat di bawah baris ini di file js.html Anda.
    /**
     * ============================================================================
     * FRONTEND ENGINE - AKTIVITAS REGIONAL GORONTALO (PART 3 DARI 3 - REVISED V14)
     * ============================================================================
     * Bagian 3 memuat:
     * 1. Safe Preview Guard & Fallback Stubs untuk Canvas Preview.
     * 2. 1-Klik Kirim Pesan DM Profil User Langsung Tertuju (Anti Klik 2 Kali).
     * 3. Presensi Real-time, Geofencing, & Engine Watermark Foto WITA Resmi.
     * 4. Banner Absensi Presisi ("Terima Kasih [Nama User]!") & Jam Fleksibel.
     * 5. Laporan Absensi Regional: Riwayat Kehadiran per Hari & Keterangan Lengkap.
     * 6. Template Pesan WA Post Disb Konfirmasi Kunjungan / Video Call BM.
     * 7. Live Satelit Tracking 24 Jam Penuh (Seluruh BP Aktif dalam 24 Jam Tampil).
     * 8. AsistanAktivity Percakapan 2 Arah Natural Berbasis Offline Heuristik.
     * 9. Indikator Spinner (.btn-spinner) Terintegrasi pada Seluruh Tombol Aksi.
     * 10. Bootstrap Aplikasi & Trigger Pengambilan Lokasi GPS Otomatis di Awal.
     */

    window.cleanGoogleDriveUrl = window.cleanGoogleDriveUrl || function (url) {
        if (!url || typeof url !== 'string') return '';
        url = url.trim();
        if (url === '-' || url === '') return '';
        if (url.indexOf('lh3.googleusercontent.com/d/') !== -1) return url;
        if (url.indexOf('drive.google.com') !== -1 || url.indexOf('docs.google.com') !== -1) {
            var idMatch = url.match(/\/file\/d\/([a-zA-Z0-9_-]{20,})/) ||
                url.match(/id=([a-zA-Z0-9_-]{20,})/) ||
                url.match(/\/d\/([a-zA-Z0-9_-]{20,})/);
            if (idMatch && idMatch[1]) {
                return 'https://lh3.googleusercontent.com/d/' + idMatch[1];
            }
        }
        return url;
    };

    window.showToast = window.showToast || function (msg) {
        var container = document.getElementById('toastContainer');
        if (!container) return;
        var t = document.createElement('div');
        t.className = 'custom-toast';
        t.innerHTML = '<span>🔔</span><span>' + msg + '</span>';
        container.appendChild(t);
        setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 3500);
    };

    window.showGlobalLoader = window.showGlobalLoader || function (msg) { };
    window.hideGlobalLoader = window.hideGlobalLoader || function (finishMsg) { };
    window.showLargeAlert = window.showLargeAlert || function (title, msg, isSuccess) { };
    window.showCustomConfirm = window.showCustomConfirm || function (title, msg, callback) { if (callback) callback(); };
    window.numVal = window.numVal || function (val) { return parseFloat(val) || 0; };
    window.getCellValue = window.getCellValue || function (row, key) { return (row && row[key] !== undefined) ? row[key] : ''; };
    window.formatWhatsAppNumber = window.formatWhatsAppNumber || function (phone) { return String(phone || '').replace(/[^0-9]/g, ''); };
    window.setButtonSpinner = window.setButtonSpinner || function () { };

    window.loadAbsensiMasterPoints = function () {
        var sel = document.getElementById('absenPointSelect');
        if (!sel) return;

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getMasterPoints === 'function') {
            google.script.run.withSuccessHandler(function (points) {
                if (points && points.length > 0) {
                    window.masterPointsList = points;
                    window.renderAbsenPointOptions();
                }
            }).getMasterPoints();
        } else {
            window.renderAbsenPointOptions();
        }
    };

    window.renderAbsenPointOptions = function () {
        var sel = document.getElementById('absenPointSelect');
        if (!sel) return;

        var userRole = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var userPoint = window.currentUser ? String(window.currentUser.point || '').trim().toLowerCase() : '';
        var userArea = window.currentUser ? String(window.currentUser.area || '').trim().toLowerCase() : '';

        var optionsHtml = '<option value="">-- Pilih Point Master --</option>';
        var seenPoints = {};

        (window.masterPointsList || []).forEach(function (p) {
            var ptKey = String(p.point || '').trim().toLowerCase();
            if (!ptKey || seenPoints[ptKey]) return;
            // REVISI POINT 11: AM dan RM bisa akses semua point di Gorontalo; BM dan BP terkunci di Point penempatannya
            if ((userRole === '3-BM' || userRole === '4-BP' || userRole === '5-BPR' || userRole === '6-BP Buffer') && userPoint && ptKey !== userPoint) return;

            seenPoints[ptKey] = true;
            var radVal = parseInt(p.radiusMeter, 10) || 500;
            optionsHtml += '<option value="' + p.point + '" data-point-id="' + (p.pointId || '') + '" data-area="' + p.area + '" data-lat="' + (p.latitude || 0) + '" data-lng="' + (p.longitude || 0) + '" data-radius="' + radVal + '">' +
                p.point + ' (' + p.area + ' - ' + radVal + 'm)' +
                '</option>';
        });

        sel.innerHTML = optionsHtml;

        if ((userRole === '3-BM' || userRole === '4-BP' || userRole === '5-BPR') && sel.options.length === 2) {
            sel.selectedIndex = 1;
            window.onAbsenPointChanged();
        }
    };

    window.checkAbsensiUserState = function () {
        var banner = document.getElementById('absenAlreadyRecordedBanner');
        var formControls = document.getElementById('absensiFormControls');
        var toggleGroup = document.getElementById('absensiToggleGroup');
        var noticeExcluded = document.getElementById('absenExcludedNotice');
        var btnSubmit = document.getElementById('btnSubmitAbsensi');
        var userRole = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var isBpOrBm = (userRole === '3-BM' || userRole.indexOf('BP') !== -1 || userRole === '4-BP' || userRole === '5-BPR' || userRole === '6-BP Buffer');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getAbsensiUserState === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                if (res) {
                    var uName = res.userName || (window.currentUser ? window.currentUser.name : 'Anda');
                    if (res.alreadyAbsen) {
                        if (banner) {
                            banner.innerHTML = '🎉 Terima Kasih <strong>' + uName + '</strong>, Anda sudah berhasil melakukan absensi hari ini!';
                            banner.style.display = 'block';
                            banner.style.background = '#dcfce7';
                            banner.style.borderColor = '#86efac';
                            banner.style.color = '#15803d';
                        }
                        // REVISI BATCH 6 POINT 7: Tampilan absensi tetap terbuka, tombol submit dikunci
                        if (formControls) formControls.style.display = 'grid';
                        if (toggleGroup) toggleGroup.style.display = 'flex';
                        if (btnSubmit) {
                            btnSubmit.disabled = true;
                            btnSubmit.style.opacity = '0.55';
                            btnSubmit.style.cursor = 'not-allowed';
                            btnSubmit.style.background = '#64748b';
                            btnSubmit.innerHTML = '<span>🔒 Terima Kasih, Anda Sudah Absen Hari Ini</span>';
                        }
                    } else {
                        if (banner) banner.style.display = 'none';
                        if (formControls) formControls.style.display = 'grid';
                        if (toggleGroup) toggleGroup.style.display = 'flex';
                        if (btnSubmit) {
                            btnSubmit.disabled = false;
                            btnSubmit.style.opacity = '1';
                            btnSubmit.style.cursor = 'pointer';
                            btnSubmit.style.background = '#16a34a';
                            btnSubmit.innerHTML = '<span>💾 Submit & Simpan Absensi</span>';
                        }
                    }

                    // REVISI BATCH 6 POINT 6: Default absensi kelompok untuk BP/BM, kecuali ada personil yang dikecualikan (Izin/Sakit/Unchecked)
                    if (res.isExcludedFromGroup) {
                        if (noticeExcluded) noticeExcluded.style.display = 'block';
                        var btnKel = document.getElementById('btnAbsenKelompok');
                        if (btnKel) btnKel.style.display = 'none';
                        window.switchAbsenType('Individu');
                    } else {
                        if (noticeExcluded) noticeExcluded.style.display = 'none';
                        var btnKel2 = document.getElementById('btnAbsenKelompok');
                        if (btnKel2) btnKel2.style.display = 'block';
                        // Default BP, BP Buffer, BPC, dan BM ke Kelompok jika belum absen
                        if (isBpOrBm && !res.alreadyAbsen && window.absenType !== 'Kelompok') {
                            window.switchAbsenType('Kelompok');
                        }
                    }
                }
            }).getAbsensiUserState(window.currentUser);
        }
    };

    window.switchAbsenType = function (type) {
        window.absenType = type || 'Individu';
        var bInd = document.getElementById('btnAbsenIndividu');
        var bKel = document.getElementById('btnAbsenKelompok');
        var secInd = document.getElementById('individuFormSection');
        var secKel = document.getElementById('kelompokFormSection');

        if (type === 'Kelompok') {
            if (bKel) bKel.classList.add('active');
            if (bInd) bInd.classList.remove('active');
            if (secKel) secKel.style.display = 'block';
            if (secInd) secInd.style.display = 'none';
            window.loadKelompokMembersForPoint();
        } else {
            if (bInd) bInd.classList.add('active');
            if (bKel) bKel.classList.remove('active');
            if (secInd) secInd.style.display = 'block';
            if (secKel) secKel.style.display = 'none';
        }
    };

    window.onAbsenPointChanged = function () {
        var sel = document.getElementById('absenPointSelect');
        var pointReqNotice = document.getElementById('pointRequiredNotice');
        var btnStartCam = document.getElementById('btnStartCam');
        var camFileInput = document.getElementById('cameraFileInput');

        var hasVal = sel && sel.value !== '';
        if (pointReqNotice) pointReqNotice.style.display = hasVal ? 'none' : 'flex';
        if (btnStartCam) btnStartCam.disabled = !hasVal;
        if (camFileInput) camFileInput.disabled = !hasVal;

        if (window.absenType === 'Kelompok') {
            window.loadKelompokMembersForPoint();
        }
    };

    window.loadKelompokMembersForPoint = function () {
        var selPt = document.getElementById('absenPointSelect');
        var listContainer = document.getElementById('kelompokMemberList');
        if (!selPt || !listContainer) return;

        var pt = selPt.value;
        if (!pt) {
            listContainer.innerHTML = '<div style="text-align:center;color:var(--text-muted);font-size:11px;padding:15px;">Pilih Point terlebih dahulu.</div>';
            return;
        }

        listContainer.innerHTML = '<div style="text-align:center;color:var(--text-muted);font-size:11px;padding:15px;">Memuat data personil di ' + pt + '...</div>';

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getBPListByPoint === 'function') {
            google.script.run.withSuccessHandler(function (bps) {
                if (!bps || bps.length === 0) {
                    listContainer.innerHTML = '<div style="text-align:center;color:var(--text-muted);font-size:11px;padding:15px;">Tidak ada personil terdaftar di Point ' + pt + '.</div>';
                    return;
                }

                listContainer.innerHTML = bps.map(function (bp) {
                    return '<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-bottom:1px solid var(--border-color);font-size:11px;">' +
                        '<label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin:0;font-weight:700;color:var(--text-main);">' +
                        '<input type="checkbox" class="kelompok-check-bp" data-nik="' + bp.nik + '" data-name="' + bp.name + '" data-role="' + bp.role + '" checked style="width:16px;height:16px;cursor:pointer;" />' +
                        '<span>' + bp.name + ' <small style="color:var(--text-muted);">(' + (bp.role || '4-BP') + ')</small></span>' +
                        '</label>' +
                        '<select class="kelompok-status-select" data-nik="' + bp.nik + '" style="width:95px;height:28px;font-size:10.5px;padding:0 6px;">' +
                        '<option value="Hadir" selected>🟢 Hadir</option>' +
                        '<option value="Izin">🔵 Izin</option>' +
                        '<option value="Sakit">🔴 Sakit</option>' +
                        '</select>' +
                        '</div>';
                }).join('');
            }).getBPListByPoint(pt);
        }
    };

    window.onAbsenStatusChange = function () {
        var sel = document.getElementById('absenStatusSelect');
        var info = document.getElementById('absenTimeWindowInfo');
        if (!sel || !info) return;

        var val = sel.value;
        if (val === 'Izin' || val === 'Sakit') {
            info.textContent = '*Status ' + val + ' dapat disubmit s/d pukul 15:30 WITA dan dibebaskan dari validasi jarak geofencing.';
            info.style.color = '#2563eb';
        } else {
            info.textContent = '*Batas Hadir Tepat Waktu: BP, BPR, BM (07:45 WITA), AM & RM (08:00 WITA). Hari Sabtu bebas jam absen.';
            info.style.color = 'var(--text-muted)';
        }
    };

    window.startCamera = function () {
        var video = document.getElementById('absensiVideo');
        var preview = document.getElementById('absensiPhotoPreview');
        var bStart = document.getElementById('btnStartCam');
        var bTake = document.getElementById('btnTakeCam');
        var bRetake = document.getElementById('btnRetakeCam');

        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
            window.showToast('Browser Anda tidak mendukung kamera live. Silakan gunakan opsi upload kamera HP.');
            return;
        }

        navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 640 }, height: { ideal: 480 } } })
            .then(function (stream) {
                window.cameraStream = stream;
                if (video) {
                    video.srcObject = stream;
                    video.style.display = 'block';
                }
                if (preview) preview.style.display = 'none';
                if (bStart) bStart.style.display = 'none';
                if (bTake) bTake.style.display = 'inline-block';
                if (bRetake) bRetake.style.display = 'none';
            })
            .catch(function (err) {
                window.showToast('Gagal membuka kamera: ' + err.message);
            });
    };

    window.takePhoto = function () {
        var video = document.getElementById('absensiVideo');
        var canvas = document.getElementById('absensiCanvas');
        var preview = document.getElementById('absensiPhotoPreview');
        var bTake = document.getElementById('btnTakeCam');
        var bRetake = document.getElementById('btnRetakeCam');

        if (!video || !canvas) return;

        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 480;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

        if (window.cameraStream) {
            window.cameraStream.getTracks().forEach(function (track) { track.stop(); });
        }

        video.style.display = 'none';
        window.drawAbsensiWatermarkOnCanvas(canvas);

        var base64 = canvas.toDataURL('image/jpeg', 0.85);
        window.currentAbsensiPhotoBase64 = base64;

        if (preview) {
            preview.src = base64;
            preview.style.display = 'block';
        }

        if (bTake) bTake.style.display = 'none';
        if (bRetake) bRetake.style.display = 'inline-block';
    };

    window.retakePhoto = function () {
        window.currentAbsensiPhotoBase64 = '';
        var preview = document.getElementById('absensiPhotoPreview');
        if (preview) preview.style.display = 'none';
        window.startCamera();
    };

    window.handleFileInputPhoto = function (event) {
        var file = event.target.files[0];
        if (!file) return;

        var selPt = document.getElementById('absenPointSelect');
        if (!selPt || !selPt.value) {
            window.showToast('Wajib pilih Point Master terlebih dahulu!');
            return;
        }

        window.showGlobalLoader('Memproses foto kamera...');

        var reader = new FileReader();
        reader.onload = function (e) {
            var img = new Image();
            img.onload = function () {
                var canvas = document.getElementById('absensiCanvas');
                var preview = document.getElementById('absensiPhotoPreview');
                var video = document.getElementById('absensiVideo');
                var bRetake = document.getElementById('btnRetakeCam');

                var maxW = 1000;
                var scale = img.width > maxW ? (maxW / img.width) : 1;
                canvas.width = img.width * scale;
                canvas.height = img.height * scale;

                var ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                window.drawAbsensiWatermarkOnCanvas(canvas);

                var base64 = canvas.toDataURL('image/jpeg', 0.85);
                window.currentAbsensiPhotoBase64 = base64;

                window.hideGlobalLoader();

                if (video) video.style.display = 'none';
                if (preview) {
                    preview.src = base64;
                    preview.style.display = 'block';
                }
                if (bRetake) bRetake.style.display = 'inline-block';
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    window.drawAbsensiWatermarkOnCanvas = function (canvas) {
        var ctx = canvas.getContext('2d');
        var w = canvas.width;
        var h = canvas.height;

        var selPt = document.getElementById('absenPointSelect');
        var pointName = selPt ? selPt.value : (window.currentUser ? window.currentUser.point : '-');

        var now = new Date();
        var days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
        var dayName = days[now.getDay()];
        var dateStr = ('0' + now.getDate()).slice(-2) + '/' + ('0' + (now.getMonth() + 1)).slice(-2) + '/' + now.getFullYear();
        var timeStr = ('0' + now.getHours()).slice(-2) + ':' + ('0' + now.getMinutes()).slice(-2) + ':' + ('0' + now.getSeconds()).slice(-2);

        var radius = 500;
        if (selPt && selPt.selectedIndex > 0) {
            var opt = selPt.options[selPt.selectedIndex];
            radius = opt.getAttribute('data-radius') || 500;
        }
        var dist = window.currentDistanceMeters || 0;

        var barH = Math.max(68, Math.round(h * 0.16));
        ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.fillRect(0, h - barH, w, barH);

        var fontSize = Math.max(12, Math.round(w * 0.027));
        ctx.font = 'bold ' + fontSize + 'px Inter, system-ui, sans-serif';
        ctx.textBaseline = 'middle';

        var lineSpacing = Math.round(barH / 3.4);
        var startY = (h - barH) + Math.round(lineSpacing * 0.9);
        var paddingLeft = Math.round(w * 0.04);

        // Baris 1: Point (Cyan)
        ctx.fillStyle = '#00ffff';
        ctx.fillText('Point : ' + pointName, paddingLeft, startY);

        // Baris 2: Waktu (Kuning)
        ctx.fillStyle = '#fde047';
        ctx.fillText('Waktu : ' + dayName + ', ' + dateStr + ' ' + timeStr + ' WITA', paddingLeft, startY + lineSpacing);

        // Baris 3: Lokasi & Radius (Putih)
        ctx.fillStyle = '#ffffff';
        ctx.fillText('Lokasi : Gorontalo (Radius: ' + radius + 'm, Jarak: ' + dist + 'm)', paddingLeft, startY + (lineSpacing * 2));
    };

    window.calculateDistanceMeters = function (lat1, lon1, lat2, lon2) {
        var R = 6371000;
        var dLat = (lat2 - lat1) * Math.PI / 180;
        var dLon = (lon2 - lon1) * Math.PI / 180;
        var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
        var c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    };

    window.getGpsLocation = function () {
        var badge = document.getElementById('geoStatusBadge');
        if (badge) {
            badge.className = 'geo-status-badge';
            badge.style.background = '#e0f2fe';
            badge.style.color = '#0369a1';
            badge.textContent = '⏳ Membaca koordinat satelit GPS...';
        }

        if (!navigator.geolocation) {
            if (badge) {
                badge.className = 'geo-status-badge danger';
                badge.textContent = '⚠️ Browser tidak mendukung GPS Geolocation';
            }
            return;
        }

        navigator.geolocation.getCurrentPosition(
            function (pos) {
                window.currentLat = pos.coords.latitude;
                window.currentLng = pos.coords.longitude;

                var selPt = document.getElementById('absenPointSelect');
                var targetLat = 0, targetLng = 0, maxRadius = 500;

                if (selPt && selPt.selectedIndex > 0) {
                    var opt = selPt.options[selPt.selectedIndex];
                    targetLat = parseFloat(opt.getAttribute('data-lat')) || 0;
                    targetLng = parseFloat(opt.getAttribute('data-lng')) || 0;
                    maxRadius = parseInt(opt.getAttribute('data-radius'), 10) || 500;
                }

                if (targetLat && targetLng) {
                    window.currentDistanceMeters = Math.round(window.calculateDistanceMeters(window.currentLat, window.currentLng, targetLat, targetLng));
                } else {
                    window.currentDistanceMeters = 0;
                }

                var isInside = (window.currentDistanceMeters <= maxRadius);
                if (badge) {
                    if (isInside) {
                        badge.className = 'geo-status-badge success';
                        badge.textContent = '✓ Lokasi Terverifikasi (Jarak ' + window.currentDistanceMeters + 'm dari max ' + maxRadius + 'm)';
                    } else {
                        badge.className = 'geo-status-badge danger';
                        badge.textContent = '⚠️ Di Luar Radius (' + window.currentDistanceMeters + 'm dari max ' + maxRadius + 'm)';
                    }
                }

                var canvas = document.getElementById('absensiCanvas');
                var preview = document.getElementById('absensiPhotoPreview');
                if (window.currentAbsensiPhotoBase64 && canvas && preview) {
                    window.drawAbsensiWatermarkOnCanvas(canvas);
                    window.currentAbsensiPhotoBase64 = canvas.toDataURL('image/jpeg', 0.85);
                    preview.src = window.currentAbsensiPhotoBase64;
                }
            },
            function (err) {
                if (badge) {
                    badge.className = 'geo-status-badge danger';
                    badge.textContent = '⚠️ Gagal membaca GPS: ' + err.message + '. Pastikan izin GPS aktif!';
                }
            },
            { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 }
        );
    };

    window.submitAbsensiForm = function () {
        var selPt = document.getElementById('absenPointSelect');
        var selSt = document.getElementById('absenStatusSelect');
        var remInp = document.getElementById('absenRemarksInput');

        if (!selPt || !selPt.value) {
            window.showToast('Wajib pilih Point Master lokasi absensi Anda!');
            return;
        }

        if (!window.currentAbsensiPhotoBase64) {
            window.showToast('Wajib ambil atau lampirkan foto dokumentasi presensi!');
            return;
        }

        var inputStatus = selSt ? selSt.value : 'Hadir';
        var isIzinSakit = (inputStatus === 'Izin' || inputStatus === 'Sakit');

        var selectedOpt = (selPt && selPt.selectedIndex >= 0) ? selPt.options[selPt.selectedIndex] : null;
        if (!isIzinSakit && window.currentDistanceMeters > 0) {
            var maxRadius = selectedOpt ? (parseInt(selectedOpt.getAttribute('data-radius'), 10) || 500) : 500;
            if (window.currentDistanceMeters > maxRadius) {
                window.showLargeAlert('Di Luar Radius Geofencing', 'Anda berada di luar radius point ' + selPt.value + ' (' + window.currentDistanceMeters + 'm dari max ' + maxRadius + 'm). Absensi Hadir tidak diizinkan!', false);
                return;
            }
        }

        var payload = {
            type: window.absenType,
            point: selPt.value,
            pointId: selectedOpt ? (selectedOpt.getAttribute('data-point-id') || '') : '',
            statusAbsen: inputStatus,
            keterangan: remInp ? remInp.value : '',
            photoBase64: window.currentAbsensiPhotoBase64,
            latitude: window.currentLat,
            longitude: window.currentLng
        };

        if (window.absenType === 'Kelompok') {
            var checks = document.querySelectorAll('.kelompok-check-bp:checked');
            if (checks.length === 0) {
                window.showToast('Pilih minimal 1 anggota kelompok untuk absensi!');
                return;
            }

            var groupMembers = [];
            checks.forEach(function (chk) {
                var nik = chk.getAttribute('data-nik');
                var name = chk.getAttribute('data-name');
                var role = chk.getAttribute('data-role');
                var stSelect = document.querySelector('.kelompok-status-select[data-nik="' + nik + '"]');
                var stVal = stSelect ? stSelect.value : 'Hadir';
                groupMembers.push({ nik: nik, name: name, role: role, statusAbsen: stVal });
            });

            payload.groupList = groupMembers;
        }

        window.showGlobalLoader('Menyimpan presensi & mengunggah foto...');
        window.setButtonSpinner('btnSubmitAbsensi', true, '<span>💾 Submit & Simpan Absensi</span>', 'Menyimpan...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.submitAbsensi === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnSubmitAbsensi', false, '<span>💾 Submit & Simpan Absensi</span>');
                if (res && res.status === 'success') {
                    window.lastGeneratedWaText = res.waText || '';
                    window.openWaShareModal(res.photoUrl, res.waText);
                    var absBanner = document.getElementById('absenAlreadyRecordedBanner');
                    var absBtn = document.getElementById('btnSubmitAbsensi');
                    var uDispName = res.userName || (window.currentUser ? window.currentUser.name : 'Anda');
                    if (absBanner) {
                        absBanner.innerHTML = '🎉 Terima Kasih <strong>' + uDispName + '</strong>, Anda sudah berhasil melakukan absensi hari ini!';
                        absBanner.style.display = 'block';
                        absBanner.style.background = '#dcfce7';
                        absBanner.style.borderColor = '#86efac';
                        absBanner.style.color = '#15803d';
                    }
                    if (absBtn) {
                        absBtn.disabled = true;
                        absBtn.style.opacity = '0.55';
                        absBtn.style.cursor = 'not-allowed';
                        absBtn.style.background = '#64748b';
                        absBtn.innerHTML = '<span>🔒 Terima Kasih, Anda Sudah Absen Hari Ini</span>';
                    }
                } else {
                    window.showLargeAlert('Absensi Ditolak', (res ? res.message : 'Terjadi kendala saat menyimpan absensi.'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnSubmitAbsensi', false, '<span>💾 Submit & Simpan Absensi</span>');
                window.showLargeAlert('Gagal', err.toString(), false);
            }).submitAbsensi(payload, window.currentUser);
        }
    };

    window.openWaShareModal = function (photoUrl, waText) {
        var modal = document.getElementById('waShareModal');
        var imgPrev = document.getElementById('waModalPhotoPreview');
        var textPrev = document.getElementById('waTextPreview');
        if (!modal) return;

        if (imgPrev) {
            imgPrev.src = window.cleanGoogleDriveUrl(photoUrl) || window.currentAbsensiPhotoBase64;
        }
        if (textPrev) {
            textPrev.textContent = waText || window.lastGeneratedWaText || '';
        }

        modal.style.display = 'flex';
    };

    window.closeWaShareModal = function () {
        var modal = document.getElementById('waShareModal');
        if (modal) modal.style.display = 'none';
    };

    window.shareToWhatsappWithPhoto = function () {
        var text = window.lastGeneratedWaText || '';
        // REVISI BATCH 6 POINT 8: Salin foto otomatis ke clipboard agar user tinggal Paste di chat WA
        if (typeof window.copyWatermarkPhotoToClipboard === 'function' && window.currentAbsensiPhotoBase64) {
            try { window.copyWatermarkPhotoToClipboard(true); } catch (e) { }
        }
        var waUrl = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(text);
        window.open(waUrl, '_blank');
    };

    window.copyWatermarkPhotoToClipboard = function (silent) {
        if (!window.currentAbsensiPhotoBase64) {
            if (!silent) window.showToast('Foto watermark belum siap!');
            return;
        }
        try {
            fetch(window.currentAbsensiPhotoBase64)
                .then(function (res) { return res.blob(); })
                .then(function (blob) {
                    if (navigator.clipboard && window.ClipboardItem) {
                        var item = new ClipboardItem({ 'image/png': blob });
                        navigator.clipboard.write([item]).then(function () {
                            if (!silent) window.showToast('✅ Foto watermark berhasil disalin ke clipboard! Tekan Paste (Ctrl+V) di WhatsApp.');
                        }).catch(function () {
                            if (!silent) window.showToast('Silakan gunakan tombol "Unduh Foto" untuk melampirkan ke WhatsApp.');
                        });
                    } else if (!silent) {
                        window.showToast('Silakan gunakan tombol "Unduh Foto" untuk melampirkan ke WhatsApp.');
                    }
                }).catch(function () {
                    if (!silent) window.showToast('Silakan gunakan tombol "Unduh Foto" untuk melampirkan ke WhatsApp.');
                });
        } catch (e) {
            if (!silent) window.showToast('Silakan gunakan tombol "Unduh Foto" untuk melampirkan ke WhatsApp.');
        }
    };

    window.downloadWatermarkImage = function () {
        if (!window.currentAbsensiPhotoBase64) {
            window.showToast('Foto tidak tersedia untuk diunduh!');
            return;
        }
        var link = document.createElement('a');
        link.download = 'Presensi_Regional_Gorontalo_' + Date.now() + '.jpg';
        link.href = window.currentAbsensiPhotoBase64;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    window.copyWaTextToClipboard = function () {
        var text = window.lastGeneratedWaText || '';
        if (!text) return;
        var tempInp = document.createElement('textarea');
        tempInp.value = text;
        document.body.appendChild(tempInp);
        tempInp.select();
        document.execCommand('copy');
        document.body.removeChild(tempInp);
        window.showToast('📋 Teks laporan WhatsApp berhasil disalin!');
    };

    // REVISI POINT 10: Filter Point di Rekapan Absensi hanya menampilkan point sesuai area masing-masing
    window.updateLapFilterPoints = function () {
        var selAr = document.getElementById('lapFilterArea');
        var selPt = document.getElementById('lapFilterPoint');
        if (!selPt) return;

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var uArea = window.currentUser ? String(window.currentUser.area || '').trim() : '';
        var uPoint = window.currentUser ? String(window.currentUser.point || '').trim() : '';
        var targetArea = (role === '2-AM' && uArea) ? uArea : (selAr ? selAr.value : '');

        var filteredPoints = {};
        (window.masterPointsList || []).forEach(function (p) {
            if (p.point) {
                if (!targetArea || String(p.area || '').toLowerCase() === targetArea.toLowerCase()) {
                    filteredPoints[p.point] = true;
                }
            }
        });

        var currentVal = selPt.value;
        selPt.innerHTML = '<option value="">Semua Point</option>' + Object.keys(filteredPoints).sort().map(function (pt) {
            return '<option value="' + pt + '">' + pt + '</option>';
        }).join('');

        if (role === '3-BM' && uPoint) {
            selPt.value = uPoint;
            selPt.disabled = true;
        } else if (filteredPoints[currentVal]) {
            selPt.value = currentVal;
        }
    };

    window.setupAbsensiFilterRBAC = function () {
        var colAr = document.getElementById('lapFilterAreaCol');
        var colPt = document.getElementById('lapFilterPointCol');
        var selAr = document.getElementById('lapFilterArea');
        var selPt = document.getElementById('lapFilterPoint');

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var uArea = window.currentUser ? String(window.currentUser.area || '').trim() : '';

        if (role === '1-RM' || role === 'Editor' || role === 'Admin') {
            if (colAr) colAr.style.display = 'block';
            if (colPt) colPt.style.display = 'block';
        } else if (role === '2-AM') {
            if (colAr) colAr.style.display = 'none';
            if (colPt) colPt.style.display = 'block';
        } else {
            if (colAr) colAr.style.display = 'none';
            if (colPt) colPt.style.display = 'none';
        }

        var areas = {};
        (window.masterPointsList || []).forEach(function (p) {
            if (p.area) areas[p.area] = true;
        });

        if (selAr) {
            selAr.innerHTML = '<option value="">Semua Area</option>' + Object.keys(areas).sort().map(function (a) { return '<option value="' + a + '">' + a + '</option>'; }).join('');
            if (role === '2-AM' && uArea) selAr.value = uArea;
        }

        window.updateLapFilterPoints();
    };

    window.onLapAreaFilterChange = function () {
        window.updateLapFilterPoints();
        window.loadAbsensiSummaryReport();
    };

    window.onLapPointFilterChange = function () {
        window.loadAbsensiSummaryReport();
    };

    window.loadAbsensiSummaryReport = function () {
        var tBody = document.getElementById('lapSummaryTableBody');
        var tFoot = document.getElementById('lapSummaryTableFoot');
        if (!tBody) return;

        var sDate = document.getElementById('lapDateFrom') ? document.getElementById('lapDateFrom').value : '';
        var eDate = document.getElementById('lapDateTo') ? document.getElementById('lapDateTo').value : '';
        var selM = document.getElementById('lapMonthSelect') ? document.getElementById('lapMonthSelect').value : 'all';
        var fAr = document.getElementById('lapFilterArea') ? document.getElementById('lapFilterArea').value : '';
        var fPt = document.getElementById('lapFilterPoint') ? document.getElementById('lapFilterPoint').value : '';
        var fBP = document.getElementById('lapFilterBP') ? document.getElementById('lapFilterBP').value : '';

        tBody.innerHTML = '<tr><td colspan="12" class="empty">Mengkalkulasi rekapitulasi kehadiran personil...</td></tr>';
        if (tFoot) tFoot.innerHTML = '';

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getAbsensiSummaryReport === 'function') {
            google.script.run.withSuccessHandler(function (list) {
                window.absensiSummaryData = list || [];
                if (!list || list.length === 0) {
                    tBody.innerHTML = '<tr><td colspan="12" class="empty">Tidak ada data absensi yang sesuai filter.</td></tr>';
                    return;
                }

                var sumH = 0, sumT = 0, sumI = 0, sumS = 0, sumA = 0, sumTot = 0;

                tBody.innerHTML = list.map(function (item, idx) {
                    var safeNameAttr = String(item.name || '').replace(/'/g, "\\'");
                    var safeNikAttr = String(item.nik || '').replace(/'/g, "\\'");
                    var safePhotoAttr = String(item.latestPhoto || '').replace(/'/g, "\\'");
                    var photoBtn = (item.canViewPhoto && item.latestPhoto) ?
                        '<button type="button" class="absen-photo-btn" onclick="window.openPhotoViewerModal(\'' + safePhotoAttr + '\', \'Dokumentasi Presensi ' + safeNameAttr + '\')">📷 Foto</button>' : '-';

                    var alphaCnt = Number(item.tanpaKeterangan || item.alpha || 0);
                    var hadirCnt = Number(item.hadir || 0);
                    var terlambatCnt = Number(item.terlambat || 0);
                    var izinCnt = Number(item.izin || 0);
                    var sakitCnt = Number(item.sakit || 0);
                    var totCnt = Number(item.total || 0);
                    var pctHadir = totCnt > 0 ? (((hadirCnt + terlambatCnt) / totCnt) * 100).toFixed(1) + '%' : '0.0%';

                    sumH += hadirCnt;
                    sumT += terlambatCnt;
                    sumI += izinCnt;
                    sumS += sakitCnt;
                    sumA += alphaCnt;
                    sumTot += totCnt;

                    return '<tr>' +
                        '<td class="print-only-col" style="display:none; text-align:center; font-weight:700;">' + (idx + 1) + '</td>' +
                        '<td><strong>' + (item.name || '-') + '</strong></td>' +
                        '<td><span class="badge-pill info">' + (item.role || 'Karyawan') + '</span></td>' +
                        '<td>' + (item.point || '-') + '</td>' +
                        '<td>' + (item.area || '-') + '</td>' +
                        '<td style="color:#16a34a;font-weight:800;text-align:center;">' + hadirCnt + '</td>' +
                        '<td style="color:#d97706;font-weight:800;text-align:center;">' + terlambatCnt + '</td>' +
                        '<td style="color:#2563eb;font-weight:800;text-align:center;">' + izinCnt + '</td>' +
                        '<td style="color:#dc2626;font-weight:800;text-align:center;">' + sakitCnt + '</td>' +
                        '<td style="color:#991b1b;font-weight:850;text-align:center;">' + alphaCnt + '</td>' +
                        '<td style="text-align:center;"><strong>' + totCnt + ' Hari</strong></td>' +
                        '<td class="print-only-col" style="display:none; text-align:center; font-weight:750;">' + pctHadir + '</td>' +
                        '<td class="no-print" style="text-align:center;">' + photoBtn + '</td>' +
                        '<td class="no-print" style="text-align:center;">' +
                        '<button type="button" class="action-detail-btn" onclick="window.openAbsensiHistoryModal(\'' + safeNikAttr + '\', \'' + safeNameAttr + '\')">🔍 Rincian</button>' +
                        '</td>' +
                        '</tr>';
                }).join('');

                if (tFoot) {
                    var avgPct = sumTot > 0 ? (((sumH + sumT) / sumTot) * 100).toFixed(1) + '%' : '0.0%';
                    tFoot.innerHTML = '<tr>' +
                        '<td colspan="5" style="text-align:right; font-weight:850;">TOTAL KESELURUHAN (' + list.length + ' Personil)</td>' +
                        '<td style="text-align:center; color:#15803d;">' + sumH + '</td>' +
                        '<td style="text-align:center; color:#b45309;">' + sumT + '</td>' +
                        '<td style="text-align:center; color:#1d4ed8;">' + sumI + '</td>' +
                        '<td style="text-align:center; color:#b91c1c;">' + sumS + '</td>' +
                        '<td style="text-align:center; color:#7f1d1d;">' + sumA + '</td>' +
                        '<td style="text-align:center;">' + sumTot + ' Hari</td>' +
                        '<td style="text-align:center;">' + avgPct + '</td>' +
                        '</tr>';
                }
            }).getAbsensiSummaryReport(window.currentUser, sDate, eDate, selM, fAr, fPt, fBP);
        }
    };

    window.openAbsensiHistoryModal = function (nik, name) {
        var modal = document.getElementById('absensiHistoryModal');
        var title = document.getElementById('historyModalTitle');
        var tBody = document.getElementById('absensiHistoryTableBody');
        if (!modal || !tBody) return;

        if (title) title.textContent = 'Riwayat Presensi ' + name + ' (' + nik + ')';
        tBody.innerHTML = '<tr><td colspan="6" class="empty">Memuat detail riwayat...</td></tr>';

        modal.style.display = 'flex';

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getAbsensiDetailByUser === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                if (res && res.status === 'success' && res.logs && res.logs.length > 0) {
                    tBody.innerHTML = res.logs.map(function (l) {
                        var photoHtml = l.photoUrl ?
                            '<button type="button" class="table-photo-btn" onclick="window.openPhotoViewerModal(\'' + l.photoUrl + '\', \'Dokumentasi Foto ' + l.tanggal + '\')">📷 Buka Foto</button>' : '-';

                        var statusBadge = '<span class="badge-pill success">' + l.status + '</span>';
                        if (l.status === 'Terlambat') statusBadge = '<span class="badge-pill" style="background:#fef3c7;color:#b45309;border:1px solid #fde68a;">Terlambat</span>';
                        else if (l.status === 'Izin') statusBadge = '<span class="badge-pill" style="background:#e0f2fe;color:#0369a1;border:1px solid #bae6fd;">Izin</span>';
                        else if (l.status === 'Sakit') statusBadge = '<span class="badge-pill danger">Sakit</span>';
                        else if (l.status === 'Tanpa Keterangan' || l.isAutoAlpha) statusBadge = '<span class="badge-pill" style="background:#fee2e2;color:#991b1b;border:1px solid #fca5a5;">Tanpa Keterangan</span>';

                        return '<tr>' +
                            '<td>' + l.tanggal + ' ' + (l.waktu || '') + '</td>' +
                            '<td>' + statusBadge + '</td>' +
                            '<td>' + (l.tipe || 'Individu') + '</td>' +
                            '<td>' + l.jarakMeter + ' meter</td>' +
                            '<td>' + (l.keterangan || '-') + '</td>' +
                            '<td>' + photoHtml + '</td>' +
                            '</tr>';
                    }).join('');
                } else {
                    tBody.innerHTML = '<tr><td colspan="6" class="empty">Belum ada riwayat absensi tercatat.</td></tr>';
                }
            }).getAbsensiDetailByUser(nik, window.currentUser);
        }
    };

    window.closeAbsensiHistoryModal = function () {
        var modal = document.getElementById('absensiHistoryModal');
        if (modal) modal.style.display = 'none';
    };

    window.printAbsensiSummary = function () {
        var printDate = document.getElementById('printDateWatermark');
        if (printDate) {
            var now = new Date();
            printDate.textContent = 'Dicetak: ' + now.toLocaleDateString('id-ID') + ' ' + now.toLocaleTimeString('id-ID') + ' WITA';
        }

        var selBulan = document.getElementById('lapMonthSelect') || document.getElementById('lapFilterMonth');
        var selPoint = document.getElementById('lapFilterPoint');
        var selArea = document.getElementById('lapFilterArea');
        var inpDari = document.getElementById('lapDateFrom') || document.getElementById('lapFilterStartDate');
        var inpSampai = document.getElementById('lapDateTo') || document.getElementById('lapFilterEndDate');

        var elBulan = document.getElementById('printMetaBulan');
        var elDari = document.getElementById('printMetaDari');
        var elSampai = document.getElementById('printMetaSampai');
        var elPoint = document.getElementById('printMetaPoint');
        var elArea = document.getElementById('printMetaArea');

        if (elBulan) elBulan.textContent = (selBulan && selBulan.selectedOptions && selBulan.selectedOptions[0]) ? selBulan.selectedOptions[0].text : 'Semua Bulan';
        if (elDari) elDari.textContent = (inpDari && inpDari.value) ? inpDari.value : 'Awal Periode';
        if (elSampai) elSampai.textContent = (inpSampai && inpSampai.value) ? inpSampai.value : 'Akhir Periode';
        if (elPoint) elPoint.textContent = (selPoint && selPoint.selectedOptions && selPoint.selectedOptions[0]) ? selPoint.selectedOptions[0].text : 'Semua Point';
        if (elArea) elArea.textContent = (selArea && selArea.selectedOptions && selArea.selectedOptions[0]) ? selArea.selectedOptions[0].text : 'Semua Area';

        var list = Array.isArray(window.absensiSummaryData) ? window.absensiSummaryData : [];
        var kpiStrip = document.getElementById('printAbsensiKpiStrip');
        var appendixEl = document.getElementById('printAbsensiDailyAppendix');

        var totalH = 0, totalT = 0, totalI = 0, totalS = 0, totalA = 0, totalD = 0;
        list.forEach(function (it) {
            totalH += Number(it.hadir || 0);
            totalT += Number(it.terlambat || 0);
            totalI += Number(it.izin || 0);
            totalS += Number(it.sakit || 0);
            totalA += Number(it.tanpaKeterangan || it.alpha || 0);
            totalD += Number(it.total || 0);
        });
        var pctAll = totalD > 0 ? (((totalH + totalT) / totalD) * 100).toFixed(1) + '%' : '0.0%';

        if (kpiStrip) {
            kpiStrip.innerHTML =
                '<div class="print-kpi-box"><div class="print-kpi-label">Total Personil</div><div class="print-kpi-val">' + list.length + '</div></div>' +
                '<div class="print-kpi-box"><div class="print-kpi-label">Hadir</div><div class="print-kpi-val" style="color:#15803d;">' + totalH + '</div></div>' +
                '<div class="print-kpi-box"><div class="print-kpi-label">Terlambat</div><div class="print-kpi-val" style="color:#b45309;">' + totalT + '</div></div>' +
                '<div class="print-kpi-box"><div class="print-kpi-label">Izin</div><div class="print-kpi-val" style="color:#1d4ed8;">' + totalI + '</div></div>' +
                '<div class="print-kpi-box"><div class="print-kpi-label">Sakit</div><div class="print-kpi-val" style="color:#b91c1c;">' + totalS + '</div></div>' +
                '<div class="print-kpi-box"><div class="print-kpi-label">Tanpa Ket.</div><div class="print-kpi-val" style="color:#7f1d1d;">' + totalA + '</div></div>' +
                '<div class="print-kpi-box"><div class="print-kpi-label">% Kehadiran</div><div class="print-kpi-val" style="color:#582583;">' + pctAll + '</div></div>';
        }

        if (appendixEl) {
            var parseDateSortKey = function (tgl) {
                var m = String(tgl || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
                if (!m) return String(tgl || '');
                return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
            };
            var getHariIndo = function (tgl) {
                var m = String(tgl || '').trim().match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
                if (!m) return '-';
                var dt = new Date(parseInt(m[3], 10), parseInt(m[2], 10) - 1, parseInt(m[1], 10));
                var days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
                return days[dt.getDay()] || '-';
            };
            var escHtml = function (v) {
                return String(v || '-').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            };

            if (list.length === 0) {
                appendixEl.innerHTML = '';
            } else {
                var appHtml = '<div class="print-section-heading">II. LAMPIRAN RINCIAN RIWAYAT PRESENSI HARIAN PER PERSONIL</div>';
                list.forEach(function (item, idx) {
                    var recs = Array.isArray(item.dailyRecords) ? item.dailyRecords.slice() : [];
                    recs.sort(function (a, b) {
                        var ka = parseDateSortKey(a.tanggal);
                        var kb = parseDateSortKey(b.tanggal);
                        return ka < kb ? -1 : (ka > kb ? 1 : 0);
                    });

                    var alphaCnt = Number(item.tanpaKeterangan || item.alpha || 0);
                    appHtml += '<div class="print-person-block">' +
                        '<div class="print-person-header">' +
                        '<div><strong>' + (idx + 1) + '. ' + escHtml(item.name) + '</strong> <span style="color:#582583;font-weight:700;">(' + escHtml(item.role || 'Karyawan') + ')</span> • ' + escHtml(item.point) + ' (' + escHtml(item.area) + ')</div>' +
                        '<div class="print-person-stats">Hadir: ' + (item.hadir || 0) + ' | Terlambat: ' + (item.terlambat || 0) + ' | Izin: ' + (item.izin || 0) + ' | Sakit: ' + (item.sakit || 0) + ' | Alpa: ' + alphaCnt + ' | Total: ' + (item.total || 0) + ' Hr</div>' +
                        '</div>' +
                        '<table class="print-daily-table">' +
                        '<thead><tr>' +
                        '<th style="width:32px; text-align:center;">NO</th>' +
                        '<th style="width:90px; text-align:center;">TANGGAL</th>' +
                        '<th style="width:75px; text-align:center;">HARI</th>' +
                        '<th style="width:95px; text-align:center;">JAM MASUK</th>' +
                        '<th style="width:130px; text-align:center;">STATUS</th>' +
                        '<th>KETERANGAN / CATATAN</th>' +
                        '</tr></thead><tbody>';

                    if (recs.length === 0) {
                        appHtml += '<tr><td colspan="6" style="text-align:center; color:#64748b;">Tidak ada catatan harian pada periode filter ini.</td></tr>';
                    } else {
                        recs.forEach(function (d, di) {
                            var st = String(d.status || '-');
                            var pBg = '#dcfce7', pCol = '#15803d';
                            if (st === 'Terlambat') { pBg = '#fef3c7'; pCol = '#b45309'; }
                            else if (st === 'Izin') { pBg = '#e0f2fe'; pCol = '#0369a1'; }
                            else if (st === 'Sakit') { pBg = '#fee2e2'; pCol = '#b91c1c'; }
                            else if (st === 'Tanpa Keterangan' || st === 'Alpa') { pBg = '#fee2e2'; pCol = '#991b1b'; }

                            var jamTxt = d.waktu ? (String(d.waktu).substring(0, 5) + ' WITA') : '-';
                            var ketTxt = (d.keterangan && d.keterangan !== '-') ? d.keterangan : 'Presensi tercatat sesuai jadwal';

                            appHtml += '<tr>' +
                                '<td style="text-align:center;">' + (di + 1) + '</td>' +
                                '<td style="text-align:center; font-weight:700;">' + escHtml(d.tanggal) + '</td>' +
                                '<td style="text-align:center;">' + getHariIndo(d.tanggal) + '</td>' +
                                '<td style="text-align:center;">' + escHtml(jamTxt) + '</td>' +
                                '<td style="text-align:center;"><span class="print-status-pill" style="background:' + pBg + '; color:' + pCol + ';">' + escHtml(st) + '</span></td>' +
                                '<td>' + escHtml(ketTxt) + '</td>' +
                                '</tr>';
                        });
                    }

                    appHtml += '</tbody></table></div>';
                });
                appendixEl.innerHTML = appHtml;
            }
        }

        window.print();
    };

    window.exportAbsensiSummaryCSV = function () {
        var tBody = document.getElementById('lapSummaryTableBody');
        if (!tBody) return;

        var rows = tBody.querySelectorAll('tr');
        if (rows.length === 0 || rows[0].classList.contains('empty')) {
            window.showToast('Tidak ada data rekap untuk diekspor!');
            return;
        }

        var csv = "\uFEFF";
        csv += '"NAMA BP / USER","ROLE","POINT","AREA","HADIR","TERLAMBAT","IZIN","SAKIT","TANPA KETERANGAN","TOTAL HARI"\r\n';

        rows.forEach(function (tr) {
            var cols = tr.querySelectorAll('td');
            if (cols.length >= 10) {
                var rowArr = [
                    cols[0].innerText.trim(), cols[1].innerText.trim(), cols[2].innerText.trim(),
                    cols[3].innerText.trim(), cols[4].innerText.trim(), cols[5].innerText.trim(),
                    cols[6].innerText.trim(), cols[7].innerText.trim(), cols[8].innerText.trim(),
                    cols[9].innerText.trim()
                ];
                csv += rowArr.map(function (c) { return '"' + c.replace(/"/g, '""') + '"'; }).join(',') + '\r\n';
            }
        });

        var blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = 'Rekap_Summary_Absensi_' + Date.now() + '.csv';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(function () { URL.revokeObjectURL(url); }, 200);
    };

    window.loadPostDisbData = function (keepPage, forceRefresh) {
        if (!forceRefresh && window.postDisbListRaw && window.postDisbListRaw.length > 0 && (Date.now() - (window.lastPostDisbLoadTime || 0) < window.DATA_CACHE_TTL)) {
            if (typeof window.populateFilterDropdowns === 'function') window.populateFilterDropdowns();
            if (typeof window.applyFilter === 'function') window.applyFilter(keepPage);
            return;
        }

        window.showGlobalLoader('Memuat data konfirmasi Post Disb...');
        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getPostDisbData === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success') {
                    window.lastPostDisbLoadTime = Date.now();
                    window.postDisbListRaw = res.rows || [];
                    window.postDisbList = res.rows || [];
                    window.postDisbMetrics = res.metrics || null;
                    if (typeof window.populateFilterDropdowns === 'function') window.populateFilterDropdowns();
                    if (typeof window.applyFilter === 'function') window.applyFilter(keepPage);
                } else {
                    window.showToast(res ? res.message : 'Gagal memuat data Post Disb');
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.showToast('Error: ' + err.toString());
            }).getPostDisbData(window.currentUser);
        }
    };

    window.refreshPostDisbBadge = function () {
        var badge = document.getElementById('postDisbBadge');
        if (!badge) return;

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getPostDisbData === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                if (res && res.unverifiedCount > 0) {
                    badge.textContent = res.unverifiedCount;
                    badge.style.display = 'inline-block';
                } else {
                    badge.style.display = 'none';
                }
            }).getPostDisbData(window.currentUser);
        }
    };

    window.openPostDisbVerifyModal = function (rowIndex) {
        var row = (window.postDisbList || [])[rowIndex];
        if (!row) return;

        window.currentVerifyingRow = row;
        window.currentProofBase64 = '';
        window.currentProofMimeType = '';
        window.currentProofFileName = '';

        var modal = document.getElementById('postDisbVerifyModal');
        var elName = document.getElementById('pvCustName');
        var elLoan = document.getElementById('pvLoanId');
        var elPlf = document.getElementById('pvPlafond');
        var elDate = document.getElementById('pvDisbDate');
        var elNote = document.getElementById('pvFormatRequirementNote');
        var elFile = document.getElementById('pvProofFile');
        if (elFile) elFile.value = '';

        if (elName) elName.textContent = row.customer_name || '-';
        if (elLoan) elLoan.textContent = (row.loan_id || '-') + ' / ' + (row.customer_number || '-');
        if (elPlf) elPlf.textContent = 'Rp ' + window.numVal(row.plafond).toLocaleString('id-ID');
        if (elDate) elDate.textContent = row.disbursement_date || '-';

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        if (elNote) {
            elNote.innerHTML = 'Bebas melampirkan bukti verifikasi: <strong>Rekaman Suara / Audio (MP3/M4A)</strong>, <strong>Video (MP4/WebM)</strong>, atau <strong>Foto Capture (JPG/PNG)</strong>.';
        }

        if (modal) modal.style.display = 'flex';
    };

    window.closePostDisbVerifyModal = function () {
        var modal = document.getElementById('postDisbVerifyModal');
        if (modal) modal.style.display = 'none';
    };

    window.onPostDisbStatusChoiceChange = function (statusChoice) {
        var uploadWrapper = document.getElementById('pvProofUploadWrapper');
        if (uploadWrapper) {
            uploadWrapper.style.display = (statusChoice === 'Tidak Bisa Dihubungi') ? 'none' : 'block';
        }
    };

    window.handleProofFileSelected = function (event) {
        var file = event.target.files[0];
        if (!file) return;

        window.currentProofFileName = file.name;
        window.currentProofMimeType = file.type || 'application/octet-stream';

        var reader = new FileReader();
        reader.onload = function (e) {
            window.currentProofBase64 = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    window.submitPostDisbVerification = function () {
        if (!window.currentVerifyingRow) return;

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var stChoice = document.getElementById('pvStatusChoice') ? document.getElementById('pvStatusChoice').value : 'Sudah Post Disb';
        var notes = document.getElementById('pvNotesInput') ? document.getElementById('pvNotesInput').value : '';

        // REVISI BATCH 3 POINT 5: Role 3-BM kini fleksibel melampirkan Audio, Video, atau Foto/Capture
        if (stChoice === 'Sudah Post Disb') {
            if (!window.currentProofBase64) {
                window.showLargeAlert('Lampiran Bukti', 'Silakan pilih berkas bukti verifikasi (Rekaman Suara, Video, atau Foto Capture)!', false);
                return;
            }
        }

        var payload = {
            loan_id: window.currentVerifyingRow.loan_id,
            customer_number: window.currentVerifyingRow.customer_number,
            customer_name: window.currentVerifyingRow.customer_name,
            plafond: window.currentVerifyingRow.plafond,
            disbursement_date: window.currentVerifyingRow.disbursement_date,
            tanggal_approve_uk: window.currentVerifyingRow.tanggal_approve_uk,
            bp: window.currentVerifyingRow.bp,
            branch: window.currentVerifyingRow.branch,
            area: window.currentVerifyingRow.area,
            phone_no: window.currentVerifyingRow.phone_no,
            status_choice: stChoice,
            notes: notes,
            proofBase64: window.currentProofBase64,
            proofMimeType: window.currentProofMimeType,
            proofFileName: window.currentProofFileName
        };

        window.showGlobalLoader('Menyimpan verifikasi Post Disb...');
        window.setButtonSpinner('btnSubmitPostDisbVerify', true, '<span>💾 Simpan Verifikasi</span>', 'Menyimpan...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.verifyPostDisb === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnSubmitPostDisbVerify', false, '<span>💾 Simpan Verifikasi</span>');
                if (res && res.status === 'success') {
                    window.closePostDisbVerifyModal();
                    window.showToast('✓ ' + res.message);

                    // Optimistic update instan di memori (0 milidetik, tanpa tunggu reload)
                    var targetCust = String(payload.customer_number || '').trim();
                    var targetLoan = String(payload.loan_id || '').trim();
                    var updatedUrl = (res.fileUrl || res.driveUrl || '');
                    var uObj = window.currentUser || {};
                    var vRoleStr = String(uObj.role || '').trim();
                    var vNameOnly = String(uObj.name || uObj.nama || uObj.nik || 'User').trim();
                    var verifierFull = (vRoleStr ? vRoleStr + ' ' : '') + vNameOnly;
                    var nowD = new Date();
                    var dd = String(nowD.getDate()).padStart(2, '0');
                    var mm = String(nowD.getMonth() + 1).padStart(2, '0');
                    var yyyy = nowD.getFullYear();
                    var hh = String(nowD.getHours()).padStart(2, '0');
                    var mn = String(nowD.getMinutes()).padStart(2, '0');
                    var ss = String(nowD.getSeconds()).padStart(2, '0');
                    var nowFormatted = dd + '/' + mm + '/' + yyyy + ' ' + hh + ':' + mn + ':' + ss;

                    var updateRowItem = function (row) {
                        if ((targetLoan && String(row.loan_id || '').trim() === targetLoan) ||
                            (targetCust && String(row.customer_number || '').trim() === targetCust)) {
                            row.status_post_disb = payload.status_choice;
                            row.status_verifikasi = payload.status_choice;
                            row.verified_by = verifierFull;
                            row.verified_by_name = vNameOnly;
                            row.verified_at = nowFormatted;
                            row.notes = payload.notes || row.notes || '';
                            if (updatedUrl) row.bukti_verifikasi = updatedUrl;
                        }
                    };

                    if (window.postDisbListRaw) window.postDisbListRaw.forEach(updateRowItem);
                    if (window.postDisbList) window.postDisbList.forEach(updateRowItem);
                    if (typeof window.populateFilterDropdowns === 'function') window.populateFilterDropdowns();

                    // Render ulang instan dengan mempertahankan halaman aktif (tidak reset ke halaman awal)
                    if (typeof window.applyFilter === 'function') window.applyFilter(true);

                    // Sinkronisasi data ke server di latar belakang (forceRefresh = true)
                    window.loadPostDisbData(true, true);
                } else {
                    window.showLargeAlert('Gagal', (res ? res.message : 'Gagal verifikasi'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnSubmitPostDisbVerify', false, '<span>💾 Simpan Verifikasi</span>');
                window.showLargeAlert('Error', err.toString(), false);
            }).verifyPostDisb(payload, window.currentUser);
        }
    };

    window.openUnverifyPostDisbModal = function (rowIndex) {
        var row = (window.postDisbList || [])[rowIndex];
        if (!row) return;

        window.showCustomConfirm(
            'Batalkan Verifikasi Post Disb',
            'Apakah Anda yakin ingin membatalkan status verifikasi pencairan untuk mitra ' + (row.customer_name || row.customer_number) + '?',
            function () {
                window.showGlobalLoader('Membatalkan status verifikasi...');
                if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.unverifyPostDisb === 'function') {
                    google.script.run.withSuccessHandler(function (res) {
                        window.hideGlobalLoader();
                        window.showToast('✓ ' + res.message);

                        var targetCust = String(row.customer_number || '').trim();
                        var targetLoan = String(row.loan_id || '').trim();
                        var unverifyRowItem = function (r) {
                            if ((targetLoan && String(r.loan_id || '').trim() === targetLoan) ||
                                (targetCust && String(r.customer_number || '').trim() === targetCust)) {
                                r.status_post_disb = 'Belum Post Disb';
                                r.status_verifikasi = 'Belum Post Disb';
                                r.verified_by = '';
                                r.verified_at = '';
                                r.bukti_verifikasi = '';
                            }
                        };
                        if (window.postDisbListRaw) window.postDisbListRaw.forEach(unverifyRowItem);
                        if (window.postDisbList) window.postDisbList.forEach(unverifyRowItem);

                        if (typeof window.applyFilter === 'function') window.applyFilter(true);
                        window.loadPostDisbData(true, true);
                    }).unverifyPostDisb({
                        loan_id: row.loan_id,
                        customer_number: row.customer_number,
                        customer_name: row.customer_name
                    }, window.currentUser);
                }
            }
        );
    };

    window.openContactMitraModal = function (rowIndex) {
        var row = (window.currentKey === 'postDisb') ? (window.postDisbList || [])[rowIndex] : (window.filteredData || [])[rowIndex];
        if (!row) return;

        window.activeContactMitra = row;
        var modal = document.getElementById('contactMitraModal');
        var elName = document.getElementById('contactMitraName');
        var elPhone = document.getElementById('contactMitraPhone');
        var elPlf = document.getElementById('contactMitraPlafond');

        var cName = window.getCellValue(row, 'customer_name') || window.getCellValue(row, 'namamitra') || '-';
        var phone = window.getCellValue(row, 'phone_no') || window.getCellValue(row, 'nohp') || '-';
        var plf = window.numVal(window.getCellValue(row, 'plafond') || window.getCellValue(row, 'principal_amount'));

        if (elName) elName.textContent = cName;
        if (elPhone) elPhone.textContent = phone;
        if (elPlf) elPlf.textContent = 'Rp ' + plf.toLocaleString('id-ID');

        if (modal) modal.style.display = 'flex';
    };

    window.closeContactMitraModal = function () {
        var modal = document.getElementById('contactMitraModal');
        if (modal) modal.style.display = 'none';
    };

    window.actionContactMitraWA = function () {
        if (!window.activeContactMitra) return;
        var row = window.activeContactMitra;

        var phone = window.getCellValue(row, 'phone_no') || window.getCellValue(row, 'nohp');
        var cleanPhone = window.formatWhatsAppNumber(phone);
        if (!cleanPhone) {
            window.showToast('Nomor telepon mitra tidak valid untuk WhatsApp!');
            return;
        }

        var cName = window.getCellValue(row, 'customer_name') || window.getCellValue(row, 'namamitra') || 'Ibu';
        var uName = window.currentUser ? String(window.currentUser.name || window.currentUser.nama || '').trim() : '';
        var role = window.currentUser ? String(window.currentUser.role || 'Pimpinan') : 'Pimpinan';
        var cNum = window.getCellValue(row, 'customer_number') || window.getCellValue(row, 'customernumber') || '-';
        var plf = window.numVal(window.getCellValue(row, 'plafond') || window.getCellValue(row, 'principal_amount'));
        var disbDate = window.getCellValue(row, 'disbursement_date') || window.getCellValue(row, 'tanggaldrop') || window.getCellValue(row, 'tanggal_disburse') || row['_raw_7'] || '-';
        var bp = window.getCellValue(row, 'bp') || window.getCellValue(row, 'bpbm') || window.getCellValue(row, 'business_partner') || 'petugas kami';
        var bm = row.bm_name || window.getCellValue(row, 'bm_name') || window.getCellValue(row, 'nama_bm') || 'Kepala Cabang';

        // Template Pesan WA Post Disb Sesuai Format Baru Amartha Regional Gorontalo
        var waMessage = 'Halo Ibu ' + cName + ', perkenalkan saya ' + (uName ? uName + ' ' : '') + role + ' Amartha Regional Gorontalo. Ingin konfirmasi mengenai pembiayaan Anda ' + cNum + ' sebesar Rp ' + plf.toLocaleString('id-ID') + ' yang cair ke rekening Pada Tanggal ' + disbDate + '. Apakah dana sudah diterima dengan baik? Dan Apakah ada Petugas Atas Nama ' + bp + ' meminta uang bensin, Rokok atau Uang lainnya? Dan Apakah Kepala Cabang atas nama ' + bm + ' sudah kunjungan ke rumah ibu atau melalui Video Call? Tolong di jawab sesuai pertanyaan ini yaa bu. Terima Kasih.';

        var waUrl = 'https://wa.me/' + cleanPhone + '?text=' + encodeURIComponent(waMessage);
        window.open(waUrl, '_blank');
    };

    window.actionContactMitraCall = function () {
        if (!window.activeContactMitra) return;
        var phone = window.getCellValue(window.activeContactMitra, 'phone_no') || window.getCellValue(window.activeContactMitra, 'nohp');
        if (phone) {
            window.location.href = 'tel:' + phone;
        } else {
            window.showToast('Nomor telepon mitra tidak tersedia!');
        }
    };

    window.initTrackingMap = function () {
        var mapBox = document.getElementById('trackingMapBox');
        if (!mapBox) return;

        mapBox.style.display = 'block';

        if (!window.trackingMap && typeof L !== 'undefined') {
            window.trackingMap = L.map('mapContainer', {
                zoomControl: true,
                attributionControl: false
            }).setView([0.5401, 123.0645], 11);

            var tileUrl = window.isSatelliteLayer ?
                'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}' :
                'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';

            window.currentActiveTileLayer = L.tileLayer(tileUrl, { maxZoom: 20 }).addTo(window.trackingMap);
        }

        // Pemicu invalidateSize berurutan agar peta tidak blank putih
        setTimeout(function () { if (window.trackingMap) window.trackingMap.invalidateSize(); }, 50);
        setTimeout(function () { if (window.trackingMap) window.trackingMap.invalidateSize(); }, 200);
        setTimeout(function () { if (window.trackingMap) window.trackingMap.invalidateSize(); }, 400);

        window.loadTrackingData();
        if (window.trackingInterval) clearInterval(window.trackingInterval);
        window.trackingInterval = setInterval(window.loadTrackingData, 30000);
    };

    window.loadTrackingData = function () {
        if (document.hidden) return;
        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getTrackingData === 'function') {
            google.script.run.withSuccessHandler(function (users) {
                window.rawTrackingData = users || [];
                window.renderTrackingMarkers();
            }).getTrackingData(window.currentUser);
        }
    };

    window.renderTrackingMarkers = function () {
        if (!window.trackingMap || typeof L === 'undefined') return;

        (window.trackingMarkers || []).forEach(function (m) { window.trackingMap.removeLayer(m); });
        (window.trackingPolylines || []).forEach(function (p) { window.trackingMap.removeLayer(p); });
        window.trackingMarkers = [];
        window.trackingPolylines = [];

        var selBP = document.getElementById('trackingBpSelect');
        var targetFilter = selBP ? selBP.value : 'all';

        var users = window.rawTrackingData || [];
        var cAktif = 0, cDelay = 0, cOffline = 0;

        users.forEach(function (u) {
            if (u.diffMins < 5) cAktif++;
            else if (u.diffMins <= 30) cDelay++;
            else cOffline++;
        });

        var elAktif = document.getElementById('countAktif');
        var elDelay = document.getElementById('countDelay');
        var elOffline = document.getElementById('countOffline');
        if (elAktif) elAktif.textContent = cAktif;
        if (elDelay) elDelay.textContent = cDelay;
        if (elOffline) elOffline.textContent = cOffline;

        if (selBP && selBP.options.length <= 1) {
            var optHtml = '<option value="all">🌐 Tampilkan Semua BP</option>';
            users.forEach(function (u) {
                optHtml += '<option value="' + u.nik + '">' + u.name + ' (' + u.point + ')</option>';
            });
            selBP.innerHTML = optHtml;
        }

        var filteredUsers = (targetFilter === 'all') ? users : users.filter(function (u) { return u.nik === targetFilter; });

        var bounds = [];
        filteredUsers.forEach(function (u) {
            if (!u.lastLat || !u.lastLng) return;

            var iconHtml = '<div style="background:' + u.statusColor + ';width:18px;height:18px;border-radius:50%;border:3px solid #ffffff;box-shadow:0 3px 10px rgba(0,0,0,0.5);"></div>';
            var customIcon = L.divIcon({ html: iconHtml, className: 'leaflet-marker-bp', iconSize: [18, 18] });

            var marker = L.marker([u.lastLat, u.lastLng], { icon: customIcon }).addTo(window.trackingMap);

            var popupContent = '<div style="font-family:Inter,sans-serif;font-size:11px;min-width:170px;">' +
                '<strong>' + u.name + '</strong> (' + u.point + ')<br>' +
                '<span style="color:' + u.statusColor + ';font-weight:750;">' + u.statusText + '</span><br>' +
                'Jarak Tempuh: <strong>' + (u.totalDistanceKm || 0) + ' km</strong><br>' +
                '<button type="button" style="background:#1d4ed8;color:white;border:none;padding:3px 8px;border-radius:5px;font-size:10px;cursor:pointer;margin-top:5px;" onclick="window.openStreetView(' + u.lastLat + ', ' + u.lastLng + ', \'' + u.name + '\')">🗺️ Street View</button>' +
                '</div>';

            marker.bindPopup(popupContent);
            window.trackingMarkers.push(marker);
            bounds.push([u.lastLat, u.lastLng]);

            if (u.history && u.history.length > 1) {
                var latLngs = u.history.map(function (h) { return [h.lat, h.lng]; });
                var polyline = L.polyline(latLngs, { color: u.statusColor, weight: 3, opacity: 0.75, dashArray: '4, 6' }).addTo(window.trackingMap);
                window.trackingPolylines.push(polyline);
            }
        });

        if (bounds.length > 0 && targetFilter !== 'all') {
            window.trackingMap.fitBounds(bounds, { maxZoom: 16, padding: [40, 40] });
        }
    };

    window.filterTrackingMap = function () {
        window.renderTrackingMarkers();
    };

    window.openStreetView = function (lat, lng, name) {
        var modal = document.getElementById('streetViewModal');
        var iframe = document.getElementById('streetViewIframe');
        var title = document.getElementById('svModalTitle');
        var coords = document.getElementById('svModalCoords');
        var btnExt = document.getElementById('btnOpenExternalStreetView');
        if (!modal || !iframe) return;

        if (title) title.textContent = 'Street View Lokasi: ' + name;
        if (coords) coords.textContent = lat + ', ' + lng;

        var svUrl = 'https://www.google.com/maps?q=&layer=c&cbll=' + lat + ',' + lng + '&cbp=11,0,0,0,0&output=svembed';
        iframe.src = svUrl;

        if (btnExt) {
            btnExt.href = 'https://www.google.com/maps?q=&layer=c&cbll=' + lat + ',' + lng;
        }

        modal.style.display = 'flex';
    };

    window.closeStreetViewModal = function () {
        var modal = document.getElementById('streetViewModal');
        var iframe = document.getElementById('streetViewIframe');
        if (iframe) iframe.src = '';
        if (modal) modal.style.display = 'none';
    };

    window.openVisitDetailModal = function (rowIndex) {
        var row = (window.filteredData || [])[rowIndex];
        if (!row) return;

        var modal = document.getElementById('visitDetailModal');
        if (!modal) return;

        var tgl = window.getCellValue(row, 'tanggal') || row['_raw_12'] || '-';
        var wkt = window.getCellValue(row, 'waktu') || row['_raw_13'] || '';
        var bp = window.getCellValue(row, 'bpbm') || window.getCellValue(row, 'bp') || '-';
        var ar = window.getCellValue(row, 'area') || '-';
        var pt = window.getCellValue(row, 'point') || window.getCellValue(row, 'branch') || '-';
        var act = window.getCellValue(row, 'aktivitas') || '-';
        var maj = window.getCellValue(row, 'majelis') || '-';
        var lId = window.getCellValue(row, 'idloan') || window.getCellValue(row, 'loan_id') || '-';
        var mit = window.getCellValue(row, 'namamitra') || window.getCellValue(row, 'customer_name') || '-';
        var hst = window.getCellValue(row, 'hasilvisit') || window.getCellValue(row, 'keterangan') || '-';
        var foto = window.getCellValue(row, 'dokumentasifoto') || window.getCellValue(row, 'bukti_url') || '';

        var elTgl = document.getElementById('vdTanggalWaktu');
        var elBp = document.getElementById('vdPetugas');
        var elArPt = document.getElementById('vdAreaPoint');
        var elAct = document.getElementById('vdAktivitas');
        var elMaj = document.getElementById('vdMajelis');
        var elLMit = document.getElementById('vdLoanMitra');
        var elKet = document.getElementById('vdKeterangan');
        var btnFoto = document.getElementById('vdBtnPhoto');

        if (elTgl) elTgl.textContent = tgl + ' ' + wkt;
        if (elBp) elBp.textContent = bp;
        if (elArPt) elArPt.textContent = ar + ' • ' + pt;
        if (elAct) elAct.textContent = act;
        if (elMaj) elMaj.textContent = maj;
        if (elLMit) elLMit.textContent = lId + ' • ' + mit;
        if (elKet) elKet.textContent = hst;

        window.activeVisitDetailPhotoUrl = window.cleanGoogleDriveUrl(foto);
        if (btnFoto) {
            btnFoto.style.display = (window.activeVisitDetailPhotoUrl && window.activeVisitDetailPhotoUrl !== '-') ? 'inline-flex' : 'none';
        }

        modal.style.display = 'flex';
    };

    window.closeVisitDetailModal = function () {
        var modal = document.getElementById('visitDetailModal');
        if (modal) modal.style.display = 'none';
    };

    window.openVisitBuktiFoto = function () {
        if (window.activeVisitDetailPhotoUrl) {
            window.openPhotoViewerModal(window.activeVisitDetailPhotoUrl, 'Bukti Dokumentasi Kunjungan');
        }
    };

    // REVISI BATCH 3 POINT 6: Universal Media Player Frame (Video, Audio, Iframe & Foto)
    window.openPhotoViewerModal = function (url, title) {
        var modal = document.getElementById('photoViewerModal');
        var img = document.getElementById('photoViewerImg');
        var video = document.getElementById('photoViewerVideo');
        var audioWrapper = document.getElementById('photoViewerAudioWrapper');
        var audio = document.getElementById('photoViewerAudio');
        var audioTitle = document.getElementById('photoViewerAudioTitle');
        var iframe = document.getElementById('photoViewerIframe');
        var tEl = document.getElementById('photoViewerTitle');
        var actBar = document.getElementById('photoViewerActionsBar');
        if (!modal) return;

        // Reset semua player sebelumnya
        if (img) { img.style.display = 'none'; img.src = ''; }
        if (video) { video.style.display = 'none'; video.pause(); video.src = ''; }
        if (audioWrapper) { audioWrapper.style.display = 'none'; }
        if (audio) { audio.pause(); audio.src = ''; }
        if (iframe) { iframe.style.display = 'none'; iframe.src = ''; }

        var rawUrl = String(url || '').trim();
        var lower = rawUrl.toLowerCase();
        var lowerTitle = String(title || '').toLowerCase();

        // Deteksi Google Drive ID untuk pemutar native video & audio Drive
        var driveIdMatch = rawUrl.match(/\/file\/d\/([a-zA-Z0-9_-]{20,})/) ||
            rawUrl.match(/id=([a-zA-Z0-9_-]{20,})/) ||
            rawUrl.match(/\/d\/([a-zA-Z0-9_-]{20,})/);
        var driveFileId = driveIdMatch ? driveIdMatch[1] : null;

        var isDirectVideo = (lower.indexOf('.mp4') !== -1 || lower.indexOf('.webm') !== -1 || lower.indexOf('.mov') !== -1 || lower.indexOf('data:video') === 0);
        var isDirectAudio = (lower.indexOf('.mp3') !== -1 || lower.indexOf('.m4a') !== -1 || lower.indexOf('.wav') !== -1 || lower.indexOf('data:audio') === 0 || lowerTitle.indexOf('rekaman') !== -1 || lowerTitle.indexOf('audio') !== -1 || lowerTitle.indexOf('suara') !== -1);
        var isDrivePreview = (lower.indexOf('/preview') !== -1 || lower.indexOf('drive.google.com') !== -1);
        var isDocOrPdf = (lower.indexOf('.pdf') !== -1 || lower.indexOf('.doc') !== -1 || lower.indexOf('.xls') !== -1);

        if (tEl) tEl.textContent = title || 'Bukti Verifikasi & Dokumentasi';

        if (isDirectVideo) {
            if (video) {
                video.src = rawUrl;
                video.style.display = 'block';
                try { video.play(); } catch (e) { }
            }
        } else if (isDirectAudio) {
            if (audioWrapper && audio) {
                audio.src = rawUrl;
                if (audioTitle) audioTitle.textContent = title || 'Pemutar Rekaman Suara / Audio Konfirmasi';
                audioWrapper.style.display = 'block';
                try { audio.play(); } catch (e) { }
            }
        } else if (driveFileId) {
            // Putar video, audio, dan dokumen Google Drive secara native dalam iframe preview
            if (iframe) {
                iframe.src = 'https://drive.google.com/file/d/' + driveFileId + '/preview';
                iframe.style.display = 'block';
            }
        } else if (isDrivePreview || isDocOrPdf) {
            if (iframe) {
                iframe.src = rawUrl;
                iframe.style.display = 'block';
            }
        } else {
            var clean = window.cleanGoogleDriveUrl(rawUrl);
            if (img) {
                img.src = clean || rawUrl;
                img.style.display = 'block';
            }
        }

        if (actBar) {
            actBar.innerHTML = '<a href="' + rawUrl + '" target="_blank" class="auth-btn" style="background:#1d4ed8;text-decoration:none;font-size:11px;padding:6px 14px;">Buka Resolusi Penuh ↗</a>' +
                '<button type="button" class="auth-btn" style="background:#64748b;font-size:11px;padding:6px 14px;" onclick="window.closePhotoViewerModal()">Tutup</button>';
        }

        modal.style.display = 'flex';
    };

    window.closePhotoViewerModal = function () {
        var modal = document.getElementById('photoViewerModal');
        var video = document.getElementById('photoViewerVideo');
        var audio = document.getElementById('photoViewerAudio');
        var iframe = document.getElementById('photoViewerIframe');
        var img = document.getElementById('photoViewerImg');

        if (video) { video.pause(); video.src = ''; }
        if (audio) { audio.pause(); audio.src = ''; }
        if (iframe) { iframe.src = ''; }
        if (img) { img.src = ''; }

        if (modal) modal.style.display = 'none';
    };

    window.assistantMode = 'offline';
    window.assistantHistory = [];

    window.setAssistantMode = function (mode) {
        window.assistantMode = mode || 'offline';
        var btnOff = document.getElementById('btnModeOffline');
        var btnOn = document.getElementById('btnModeOnline');
        var subTitle = document.getElementById('assistantSubtitle');
        var qBtns = document.getElementById('assistantQuickBtns');
        var offWelcome = document.getElementById('assistantOfflineWelcome');

        if (window.assistantMode === 'online') {
            if (btnOn) { btnOn.style.background = '#059669'; btnOn.style.color = '#ffffff'; }
            if (btnOff) { btnOff.style.background = 'transparent'; btnOff.style.color = 'var(--text-muted)'; }
            if (subTitle) subTitle.textContent = '🤖 Mode Online AI (Interaktif 2 Arah)';
            if (qBtns) qBtns.style.display = 'none';
            if (offWelcome) offWelcome.style.display = 'none';

            var body = document.getElementById('assistantBody');
            if (body && !document.getElementById('onlineAiNotice')) {
                var infoDiv = document.createElement('div');
                infoDiv.id = 'onlineAiNotice';
                infoDiv.style.cssText = 'background:#eff6ff;border:1px solid #bfdbfe;color:#1e40af;padding:8px 12px;border-radius:8px;font-size:11px;margin:6px 0;';
                infoDiv.innerHTML = '🤖 <strong>Mode Online AI Aktif:</strong> Anda kini dapat berdiskusi 2 arah seputar seluruh alur sistem, data approval operasional, serta diarahkan langsung ke menu terkait.';
                body.appendChild(infoDiv);
                body.scrollTop = body.scrollHeight;
            }
        } else {
            if (btnOff) { btnOff.style.background = '#059669'; btnOff.style.color = '#ffffff'; }
            if (btnOn) { btnOn.style.background = 'transparent'; btnOn.style.color = 'var(--text-muted)'; }
            if (subTitle) subTitle.textContent = '⚡ Mode Offline (Cepat & Instan 0ms)';
            if (qBtns) qBtns.style.display = 'flex';
            if (offWelcome) offWelcome.style.display = 'block';
            var onlineNotice = document.getElementById('onlineAiNotice');
            if (onlineNotice) onlineNotice.remove();
        }
    };

    window.assistantNavigate = function (menuKey) {
        var modal = document.getElementById('assistantModal');
        if (modal) modal.style.display = 'none';

        var keyMap = {
            'kunjunganeligible': 'kunjunganWL',
            'kunjungan_eligible': 'kunjunganWL',
            'kunjunganwl': 'kunjunganWL',
            'eligible': 'kunjunganWL',
            'kunjungando': 'kunjunganDO',
            'kunjungan_do': 'kunjunganDO',
            'do': 'kunjunganDO',
            'postdisb': 'postDisb',
            'konfirmasipostdisb': 'postDisb',
            'kpdaily': 'approvalPerhari',
            'approvalperhari': 'approvalPerhari',
            'performakpperweek': 'performaKpWeek',
            'performakpweek': 'performaKpWeek',
            'kpweek': 'performaKpWeek',
            'pencapaianbp': 'pencapaian',
            'pencapaian': 'pencapaian',
            'pencapaianpoint': 'pencapaianPoint',
            'pencapaianarea': 'pencapaianArea',
            'performapencapaian': 'performaPencapaian',
            'absensi': 'absensi',
            'laporanabsensi': 'laporanAbsensi',
            'dashboardkpifo': 'kpiFO',
            'kpifo': 'kpiFO',
            'sosialisasi': 'sosialisasi',
            'pelayanan': 'pelayanan',
            'newpar': 'newPar',
            'dpd830': 'dpd830',
            'dpd3160': 'dpd3160',
            'dpd6190': 'dpd6190',
            'wob': 'wob',
            'validasi': 'validasi',
            'suprise': 'suprise',
            'bahankunjungan': 'cohort7',
            'cohort7': 'cohort7',
            'renewal': 'renewal',
            'kunjunganplan': 'kunjunganPlan',
            'kunjungan_plan': 'kunjunganPlan',
            'plan': 'kunjunganPlan'
        };

        var cleanKey = String(menuKey || '').trim();
        var targetKey = keyMap[cleanKey.toLowerCase()] || cleanKey;

        if (targetKey === 'kpiFO' && typeof window.openKpiFoLink === 'function') {
            var kpiEl = document.querySelector('[data-key="kpiFO"]');
            window.openKpiFoLink(kpiEl);
            return;
        }

        if (typeof window.openMenu === 'function') {
            var el = document.querySelector('[data-key="' + targetKey + '"]');
            if (el) {
                var parentSubmenu = el.closest('.submenu-container');
                if (parentSubmenu && parentSubmenu.style.display === 'none') {
                    parentSubmenu.style.display = 'block';
                }
            }
            window.openMenu(targetKey, el);
        }
    };

    window.toggleAssistantModal = function () {
        var modal = document.getElementById('assistantModal');
        if (!modal) return;
        var isHidden = (modal.style.display === 'none' || modal.style.display === '');
        modal.style.display = isHidden ? 'flex' : 'none';
        if (isHidden && window.assistantMode === 'online') {
            var offWelcome = document.getElementById('assistantOfflineWelcome');
            if (offWelcome) offWelcome.style.display = 'none';
        }
    };

    window.handleAssistantKey = function (event) {
        if (event.key === 'Enter') {
            window.sendAssistantQuery();
        }
    };

    window.sendAssistantQuery = function () {
        var inp = document.getElementById('assistantInput');
        if (!inp || !inp.value.trim()) return;
        var q = inp.value.trim();
        inp.value = '';
        window.askAssistant(q);
    };

    window.askAssistant = function (query, forceOnline) {
        var body = document.getElementById('assistantBody');
        if (!body) return;

        var uMsg = document.createElement('div');
        uMsg.style.cssText = 'background:#10b981;color:white;padding:8px 12px;border-radius:10px;align-self:flex-end;max-width:85%;font-size:11.5px;';
        uMsg.textContent = query;
        body.appendChild(uMsg);

        var qLower = query.toLowerCase().trim();
        var userName = window.currentUser ? window.currentUser.name : 'Rekan';

        var linkSosialisasi = 'https://formlending.lendingformamartha.workers.dev/';
        var linkAktivitas = 'https://tally.so/r/RGyGBj';

        var isOnline = (forceOnline || window.assistantMode === 'online');

        if (isOnline) {
            var loadingId = 'aiLoading_' + Date.now();
            var lMsg = document.createElement('div');
            lMsg.id = loadingId;
            lMsg.style.cssText = 'background:#f0fdf4;border:1px solid #bbf7d0;color:#166534;padding:10px 14px;border-radius:10px;align-self:flex-start;max-width:88%;font-size:11.5px;line-height:1.5;';
            lMsg.innerHTML = '🤖 <em>AsistanAktivity sedang menyusun jawaban...</em>';
            body.appendChild(lMsg);
            body.scrollTop = body.scrollHeight;

            var isAnswerDelivered = false;
            var timeoutTimer = setTimeout(function () {
                if (!isAnswerDelivered) {
                    var el = document.getElementById(loadingId);
                    if (el) {
                        el.innerHTML = '🤖 Halo ' + userName + '! Server Google AI sedang memproses jawaban Anda. Tautan resmi operasional tetap aktif:<br><br>' +
                            '• <strong>Link Aktivitas:</strong> <a href="' + linkAktivitas + '" target="_blank">' + linkAktivitas + '</a><br>' +
                            '• <strong>Link Sosialisasi:</strong> <a href="' + linkSosialisasi + '" target="_blank">' + linkSosialisasi + '</a><br>' +
                            '<small style="color:#059669;">⏳ <em>Menghubungkan ke Gemini AI... Balasan interaktif akan otomatis tampil seketika setelah selesai.</em></small>';
                        body.scrollTop = body.scrollHeight;
                    }
                }
            }, 30000);

            if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.askOnlineAiAssistant === 'function') {
                google.script.run.withSuccessHandler(function (res) {
                    clearTimeout(timeoutTimer);

                    var el = document.getElementById(loadingId);
                    if (!el) return;
                    if (res && res.status === 'success' && res.reply) {
                        isAnswerDelivered = true;
                        var formatted = res.reply
                            .replace(/\[(.*?)\]\(action:(.*?)\)/g, '<button onclick="window.assistantNavigate(\'$2\')" style="background:#2563eb;color:#ffffff;border:none;border-radius:6px;padding:4px 10px;font-size:11px;font-weight:600;cursor:pointer;margin:4px 2px;display:inline-flex;align-items:center;gap:4px;">↗️ $1</button>')
                            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                            .replace(/\n/g, '<br>');
                        var hasBotPrefix = formatted.trim().indexOf('🤖') === 0;
                        el.innerHTML = (hasBotPrefix ? '' : '🤖 ') + formatted;
                        window.assistantHistory.push({ role: 'user', text: query });
                        window.assistantHistory.push({ role: 'model', text: res.reply });
                    } else if (!isAnswerDelivered) {
                        isAnswerDelivered = true;
                        el.innerHTML = '🤖 ' + (res && res.message ? res.message : 'Terjadi kendala saat menghubungi AI Online. Menggunakan tautan resmi:') +
                            '<br><br>• <strong>Link Sosialisasi:</strong> <a href="' + linkSosialisasi + '" target="_blank">' + linkSosialisasi + '</a>' +
                            '<br>• <strong>Link Aktivitas:</strong> <a href="' + linkAktivitas + '" target="_blank">' + linkAktivitas + '</a>';
                    }
                    body.scrollTop = body.scrollHeight;
                }).withFailureHandler(function (err) {
                    clearTimeout(timeoutTimer);
                    if (isAnswerDelivered) return;
                    isAnswerDelivered = true;

                    var el = document.getElementById(loadingId);
                    if (el) {
                        var errMsg = (err && (err.message || err.toString())) || 'Koneksi terputus';
                        var isAuthErr = errMsg.toLowerCase().indexOf('authorization') !== -1 || errMsg.toLowerCase().indexOf('permission') !== -1;
                        el.innerHTML = '🤖 ' + (isAuthErr ? '<strong>Izin Diperlukan:</strong> Fitur Google Gemini AI memerlukan otorisasi satu kali. Buka editor Apps Script dan jalankan fungsi <code>testGeminiConnection</code>.' : 'Maaf, terjadi kendala (' + errMsg + ').') +
                            '<br><br>• <strong>Link Sosialisasi:</strong> <a href="' + linkSosialisasi + '" target="_blank">' + linkSosialisasi + '</a>' +
                            '<br>• <strong>Link Aktivitas:</strong> <a href="' + linkAktivitas + '" target="_blank">' + linkAktivitas + '</a>';
                    }
                    body.scrollTop = body.scrollHeight;
                }).askOnlineAiAssistant(query, window.assistantHistory, window.currentUser);
            } else {
                isAnswerDelivered = true;
                clearTimeout(timeoutTimer);
                var el = document.getElementById(loadingId);
                if (el) {
                    el.innerHTML = '🤖 <strong>Tautan Operasional Resmi Lapangan:</strong><br>' +
                        '• <strong>Link Aktivitas Lapangan:</strong> <a href="' + linkAktivitas + '" target="_blank" style="color:#059669;font-weight:750;">' + linkAktivitas + '</a><br>' +
                        '• <strong>Link Inputan Sosialisasi:</strong> <a href="' + linkSosialisasi + '" target="_blank" style="color:#059669;font-weight:750;">' + linkSosialisasi + '</a>';
                }
            }
            return;
        }

        // ==========================================
        // ENGINE OFFLINE (INSTAN 0ms TANPA API)
        // ==========================================
        var ansHtml = '';

        if (qLower.indexOf('sosialisasi') !== -1 || qLower.indexOf('calon mitra') !== -1 || qLower.indexOf('lending') !== -1) {
            ansHtml = '🤖 🌐 <strong>Formulir Inputan Sosialisasi Calon Mitra:</strong><br>' +
                'Gunakan link resmi berikut untuk menginput data sosialisasi calon mitra:<br>' +
                '<a href="' + linkSosialisasi + '" target="_blank" style="color:#059669;font-weight:750;word-break:break-all;">' + linkSosialisasi + '</a>';
        } else if (qLower.indexOf('aktivitas') !== -1 || qLower.indexOf('aktifitas') !== -1 || qLower.indexOf('tally') !== -1 || qLower.indexOf('kegiatan') !== -1 || qLower.indexOf('form aktivitas') !== -1) {
            ansHtml = '🤖 📋 <strong>Formulir Inputan Aktivitas Lapangan:</strong><br>' +
                'Gunakan link resmi Tally berikut untuk menginput laporan aktivitas harian:<br>' +
                '<a href="' + linkAktivitas + '" target="_blank" style="color:#059669;font-weight:750;word-break:break-all;">' + linkAktivitas + '</a>';
        } else if (qLower.indexOf('link') !== -1 || qLower.indexOf('formulir') !== -1 || qLower.indexOf('input') !== -1) {
            ansHtml = '🤖 🔗 <strong>Tautan Operasional Resmi Lapangan:</strong><br>' +
                '• <strong>Link Aktivitas Lapangan:</strong> <a href="' + linkAktivitas + '" target="_blank" style="color:#059669;font-weight:750;">' + linkAktivitas + '</a><br>' +
                '• <strong>Link Inputan Sosialisasi:</strong> <a href="' + linkSosialisasi + '" target="_blank" style="color:#059669;font-weight:750;">' + linkSosialisasi + '</a>';
        } else if (qLower === 'halo' || qLower === 'hai' || qLower === 'haalo' || qLower.indexOf('selamat') !== -1) {
            ansHtml = '👋 Halo ' + userName + '! Senang bisa membantu Anda hari ini. Ada yang bisa saya bantu terkait input aktivitas, kendala absensi GPS, atau monitoring data lapangan Regional Gorontalo? 😊';
        } else if (qLower.indexOf('sayang') !== -1 || qLower.indexOf('cinta') !== -1) {
            ansHtml = '🤖 Tentu saja! Sebagai AsistanAktivity, saya selalu siap mendampingi dan mendukung kelancaran pekerjaan Anda setiap hari di Regional Gorontalo! Tetap semangat ya ' + userName + '! 💪✨';
        } else if (qLower.indexOf('siapa kamu') !== -1 || qLower.indexOf('kamu siapa') !== -1) {
            ansHtml = '🤖 Saya adalah <strong>AsistanAktivity</strong>, asisten cerdas operasional berbasis web app khusus untuk Regional Gorontalo. Saya dirancang untuk membantu menjawab SOP, link formulir, absensi, hingga komparasi performa.';
        } else if (qLower.indexOf('apa kabar') !== -1 || qLower.indexOf('gimana kabar') !== -1) {
            ansHtml = '🤖 Kabar saya selalu luar biasa dan sistem server Regional Gorontalo beroperasi 100% prima! Bagaimana dengan target dan aktivitas Anda hari ini? Semoga lancar dan berkah ya!';
        } else if (qLower.indexOf('capek') !== -1 || qLower.indexOf('lelah') !== -1 || qLower.indexOf('pusing') !== -1) {
            ansHtml = '☕ Istirahat sejenak ya ' + userName + ', jangan lupa minum air putih! Perjuangan tim lapangan sangat berharga demi kemajuan Regional Gorontalo. Tarik napas dalam-dalam, lalu kita lanjutkan kembali saat Anda sudah segar! 😊';
        } else if (qLower.indexOf('terima kasih') !== -1 || qLower.indexOf('makasih') !== -1 || qLower.indexOf('thanks') !== -1) {
            ansHtml = '🙏 Sama-sama ' + userName + '! Senang bisa membantu Anda. Jika butuh panduan link atau analisa angka lainnya, panggil saya kapan saja ya!';
        } else if (qLower.indexOf('absen') !== -1) {
            ansHtml = '🤖 📍 <strong>Panduan Absensi Geofencing Regional Gorontalo:</strong><br>' +
                '1. Pilih <strong>Point Master</strong> penempatan Anda di sebelah kanan.<br>' +
                '2. Klik <strong>Cek Lokasi GPS Saya</strong> untuk memastikan berada di dalam radius point.<br>' +
                '3. Ambil foto presensi (Live Kamera atau Foto HP) yang otomatis diberi watermark waktu WITA & koordinat.<br>' +
                '4. <strong>Jadwal Absen:</strong> Senin-Jumat pukul 06:00 - 10:00 WITA (Status Izin & Sakit s/d 15:30 WITA). Hari Sabtu bebas jam absen!';
        } else if (qLower.indexOf('postdisb') !== -1 || qLower.indexOf('post disb') !== -1) {
            ansHtml = '🤖 💼 <strong>Ketentuan Verifikasi Post Disb:</strong><br>' +
                '• Khusus Role <strong>3-BM</strong>: Wajib mengunggah bukti format <strong>VIDEO</strong> (.mp4/.webm/.mov).<br>' +
                '• Role <strong>1-RM & 2-AM</strong>: Bebas mengunggah Foto (PNG/JPG), Video, atau Rekaman Suara.<br>' +
                '• Verifikasi ditujukan untuk mitra berstatus <em>Sudah Cair</em> dengan pertanyaan kunjungan/video call BM.';
        } else if (qLower.indexOf('kpi') !== -1) {
            ansHtml = '🤖 📊 <strong>Parameter Utama Evaluasi KPI Regional:</strong><br>' +
                '1. NTB & ETB Disbursement NOA.<br>' +
                '2. % Repayment Rate DPD 0 (Target 98%).<br>' +
                '3. % Repayment Rate DPD 1-30 (Target 55%).<br>' +
                '4. % Repayment Rate DPD 31-90 (Target 13%).';
        } else if (qLower.indexOf('gd') !== -1 || qLower.indexOf('monitoring gd') !== -1) {
            ansHtml = '🤖 📦 <strong>Modul Monitoring Group Loan (GD):</strong><br>' +
                'Memantau pengajuan Group Loan (GD 1 & GD 2), Pending, dan Dropout yang disinkronisasi langsung dengan status pencairan di sheet KP Daily.';
        } else if (qLower.indexOf('performa kp') !== -1 || qLower.indexOf('kp per week') !== -1) {
            ansHtml = '🤖 📈 <strong>Performa KP Per Week:</strong><br>' +
                '• Acuan minggu (W1 s/d W4) dan hari diambil murni dari kolom <strong>Tanggal Approve UK</strong>.<br>' +
                '• Menyaring 3 status pencairan resmi: Gagal Dicairkan, Menunggu Pencairan, dan Sudah Cair (seluruh baris dihitung tanpa deduplikasi).';
        } else if (qLower.indexOf('bahan') !== -1 || qLower.indexOf('leads') !== -1) {
            ansHtml = '🤖 📂 <strong>Bahan Kunjungan (WOB 6+ & Master Leads):</strong><br>' +
                '• <strong>WOB 6+:</strong> Data mitra DPD 7+ tersinkronisasi hasil visit WOB.<br>' +
                '• <strong>Master Leads:</strong> Data calon mitra (Renewal, Drawdown, Reactivation) dengan dukungan Drag & Drop file WPS/Excel.';
        } else {
            ansHtml = '🤖 Saya memahami pertanyaan Anda terkait "' + query + '", ' + userName + '.<br><br>' +
                'Ingin jawaban yang lebih luwes dan interaktif? Anda dapat menggunakan fitur Online AI:<br>' +
                '<button type="button" onclick="window.askAssistant(\'' + query.replace(/'/g, "\\'") + '\', true)" style="margin-top:8px;background:#059669;color:#ffffff;border:none;border-radius:6px;padding:6px 12px;font-size:11px;font-weight:700;cursor:pointer;">🤖 Tanyakan ke AI Online Sekarang</button>';
        }

        var bMsg = document.createElement('div');
        bMsg.style.cssText = 'background:#f0fdf4;border:1px solid #bbf7d0;color:#166534;padding:10px 14px;border-radius:10px;align-self:flex-start;max-width:88%;font-size:11.5px;line-height:1.5;';
        bMsg.innerHTML = ansHtml;
        body.appendChild(bMsg);

        body.scrollTop = body.scrollHeight;
    };

    window.toggleChatBox = function () {
        var modal = document.getElementById('chatBoxModal');
        if (!modal) return;
        var isHidden = (modal.style.display === 'none' || modal.style.display === '');
        modal.style.display = isHidden ? 'flex' : 'none';

        if (isHidden) {
            window.unreadChatCount = 0;
            var badge = document.getElementById('chatUnreadBadge');
            if (badge) badge.style.display = 'none';

            window.loadChatMessages();
            if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.markChatMessagesAsRead === 'function') {
                google.script.run.markChatMessagesAsRead(window.currentUser);
            }
        }
    };

    window.handleScopeChange = function () {
        var scopeSel = document.getElementById('chatScopeSelect');
        var targetSel = document.getElementById('chatTargetBPSelect');
        if (!scopeSel || !targetSel) return;

        if (scopeSel.value === 'direct') {
            targetSel.style.display = 'block';
            if (targetSel.options.length <= 1) {
                if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getBPList === 'function') {
                    google.script.run.withSuccessHandler(function (bps) {
                        window.cachedBpList = bps || [];
                        var curVal = targetSel.value;
                        targetSel.innerHTML = '<option value="">-- Pilih BP / User Tujuan --</option>' +
                            window.cachedBpList.map(function (b) { return '<option value="' + b.nik + '">' + b.name + ' (' + b.point + ')</option>'; }).join('');
                        if (curVal) targetSel.value = curVal;
                    }).getBPList();
                }
            }
        } else {
            targetSel.style.display = 'none';
        }
    };

    window.handleChatKey = function (event) {
        if (event.key === 'Enter') {
            window.sendChatMessage();
        }
    };

    window.sendChatMessage = function () {
        var inp = document.getElementById('chatInput');
        var scopeSel = document.getElementById('chatScopeSelect');
        var targetSel = document.getElementById('chatTargetBPSelect');

        if (!inp || !inp.value.trim() || !window.currentUser) return;

        var msg = inp.value.trim();
        inp.value = '';

        var scope = scopeSel ? scopeSel.value : 'all';
        var targetVal = (scope === 'direct' && targetSel) ? targetSel.value : '';

        var payload = {
            senderName: window.currentUser.name,
            senderNik: window.currentUser.nik,
            senderRole: window.currentUser.role,
            senderPoint: window.currentUser.point,
            senderArea: window.currentUser.area,
            scope: scope,
            targetValue: targetVal,
            message: msg
        };

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.sendGlobalMessage === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                if (res && res.status === 'success') {
                    window.loadChatMessages();
                }
            }).sendGlobalMessage(payload);
        }
    };

    window.loadChatMessages = function () {
        var container = document.getElementById('chatMessages');
        if (!container) return;

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getGlobalChatMessages === 'function') {
            google.script.run.withSuccessHandler(function (msgs) {
                if (!msgs || msgs.length === 0) {
                    container.innerHTML = '<div style="text-align:center;color:var(--text-muted);font-size:11px;padding:20px;">Belum ada pesan di obrolan ini.</div>';
                    return;
                }

                var myNik = window.currentUser ? String(window.currentUser.nik).trim() : '';

                container.innerHTML = msgs.map(function (m) {
                    var isMe = (String(m.senderNik).trim() === myNik);
                    var cls = isMe ? 'chat-msg outgoing' : 'chat-msg incoming';

                    var scopeBadge = '';
                    if (m.scope === 'direct') scopeBadge = '<span class="chat-scope-badge" style="background:#fef3c7;color:#b45309;">🔒 Privat</span>';
                    else if (m.scope === 'area') scopeBadge = '<span class="chat-scope-badge area">🏢 Area</span>';
                    else if (m.scope === 'point') scopeBadge = '<span class="chat-scope-badge point">📍 Point</span>';
                    else scopeBadge = '<span class="chat-scope-badge pub">🌐 Publik</span>';

                    var readMark = isMe ? (m.isRead ? ' <span style="font-size:9.5px;color:#86efac;">✓✓ Dibaca</span>' : ' <span style="font-size:9.5px;opacity:0.7;">✓ Terkirim</span>') : '';
                    var deleteBtn = isMe ? ' <button type="button" style="border:none;background:transparent;cursor:pointer;color:#fca5a5;font-size:9px;" onclick="window.confirmDeleteChat(\'' + m.timestamp + '\', \'' + m.senderNik + '\')" title="Tarik Pesan">🗑 Tarik</button>' : '';

                    return '<div class="' + cls + '">' +
                        (!isMe ? '<div style="font-size:10px;font-weight:800;color:#1d4ed8;margin-bottom:2px;">' + m.senderName + ' <small>(' + m.senderRole + ')</small>' + scopeBadge + '</div>' : '') +
                        '<div style="font-size:11.5px;line-height:1.4;">' + m.message + '</div>' +
                        '<div style="font-size:9px;opacity:0.75;text-align:right;margin-top:3px;">' + (m.timestamp ? m.timestamp.substring(11, 16) : '') + readMark + deleteBtn + '</div>' +
                        '</div>';
                }).join('');

                container.scrollTop = container.scrollHeight;
            }).getGlobalChatMessages(window.currentUser);
        }
    };

    window.confirmDeleteChat = function (ts, nik) {
        window.showCustomConfirm('Tarik Pesan', 'Apakah Anda yakin ingin menarik/menghapus pesan ini?', function () {
            if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.deleteGlobalMessage === 'function') {
                google.script.run.withSuccessHandler(function (res) {
                    if (res && res.status === 'success') {
                        window.loadChatMessages();
                    }
                }).deleteGlobalMessage({ timestamp: ts, senderNik: nik });
            }
        });
    };

    window.pollChatUnread = function () {
        if (document.hidden) return;
        if (!window.currentUser || !window.currentUser.nik) return;
        if (typeof google === 'undefined' || !google.script || !google.script.run || typeof google.script.run.getGlobalChatMessages !== 'function') return;

        google.script.run.withSuccessHandler(function (msgs) {
            if (!msgs || msgs.length === 0) return;
            var myNik = String(window.currentUser.nik).trim();
            var unreadCount = 0;
            var latestIncoming = null;

            msgs.forEach(function (m) {
                var sNik = String(m.senderNik || '').trim();
                if (sNik !== myNik && !m.isRead) {
                    unreadCount++;
                    latestIncoming = m;
                }
            });

            var badge = document.getElementById('chatUnreadBadge');
            if (badge) {
                if (unreadCount > 0) {
                    badge.textContent = unreadCount > 99 ? '99+' : unreadCount;
                    badge.style.display = 'inline-flex';
                } else {
                    badge.style.display = 'none';
                }
            }

            if (latestIncoming) {
                var msgId = (latestIncoming.timestamp || '') + '_' + (latestIncoming.senderNik || '');
                if (window.lastNotifiedMsgId === undefined) {
                    window.lastNotifiedMsgId = msgId;
                } else if (window.lastNotifiedMsgId !== msgId) {
                    window.lastNotifiedMsgId = msgId;

                    if (window.soundNotificationEnabled && typeof window.playChimeSound === 'function') {
                        window.playChimeSound('chat');
                    }

                    if (window.toastNotificationEnabled) {
                        var toast = document.getElementById('chatNotifToast');
                        var sEl = document.getElementById('chatNotifSender');
                        var mEl = document.getElementById('chatNotifMsg');
                        if (toast && sEl && mEl) {
                            sEl.textContent = latestIncoming.senderName || 'Rekan Lapangan';
                            mEl.textContent = latestIncoming.message || 'Pesan baru diterima.';
                            toast.classList.add('show');
                            setTimeout(function () { toast.classList.remove('show'); }, 6000);
                        }
                    }
                }
            }
        }).getGlobalChatMessages(window.currentUser);
    };

    window.openAuthModal = function (tab) {
        var modal = document.getElementById('authModal');
        if (!modal) return;
        modal.style.display = 'flex';
        window.switchAuthTab(tab || 'login');
        if (typeof window.initLoginRememberMe === 'function') window.initLoginRememberMe();
    };

    window.initLoginRememberMe = function () {
        try {
            var saved = localStorage.getItem('gorontalo_remember_login');
            if (saved) {
                var creds = JSON.parse(saved);
                if (creds && creds.remember && creds.nik) {
                    var nInp = document.getElementById('loginNik');
                    var pInp = document.getElementById('loginPassword');
                    var rCb = document.getElementById('loginRememberMe');
                    if (nInp && !nInp.value) nInp.value = creds.nik;
                    if (pInp && !pInp.value && creds.password) pInp.value = creds.password;
                    if (rCb) rCb.checked = true;
                }
            }
        } catch (e) { }
    };

    window.closeAuthModal = function () {
        var modal = document.getElementById('authModal');
        if (modal) modal.style.display = 'none';
    };

    window.switchAuthTab = function (tab) {
        var lBtn = document.getElementById('tabLoginBtn');
        var rBtn = document.getElementById('tabRegisterBtn');
        var fBtn = document.getElementById('tabForgotBtn');
        var lForm = document.getElementById('loginForm');
        var rForm = document.getElementById('registerForm');
        var fForm = document.getElementById('forgotForm');
        var sForm = document.getElementById('settingsForm');
        var tabsHeader = document.getElementById('authTabsHeader');

        [lBtn, rBtn, fBtn].forEach(function (b) { if (b) b.classList.remove('active'); });
        [lForm, rForm, fForm, sForm].forEach(function (f) { if (f) f.style.display = 'none'; });
        if (tabsHeader) tabsHeader.style.display = 'flex';

        if (tab === 'register') {
            if (rBtn) rBtn.classList.add('active');
            if (rForm) rForm.style.display = 'block';
        } else if (tab === 'forgot') {
            if (fBtn) fBtn.classList.add('active');
            if (fForm) fForm.style.display = 'block';
        } else if (tab === 'settings') {
            if (tabsHeader) tabsHeader.style.display = 'none';
            if (sForm) sForm.style.display = 'block';
            window.populateSettingsFormData();
        } else {
            if (lBtn) lBtn.classList.add('active');
            if (lForm) lForm.style.display = 'block';
        }
    };

    window.handleLoginSubmit = function (event) {
        event.preventDefault();
        var nik = document.getElementById('loginNik') ? document.getElementById('loginNik').value.trim() : '';
        var pass = document.getElementById('loginPassword') ? document.getElementById('loginPassword').value.trim() : '';

        if (!nik || !pass) return;

        var remCb = document.getElementById('loginRememberMe');
        var isRemember = remCb ? remCb.checked : false;
        if (isRemember) {
            try {
                localStorage.setItem('gorontalo_remember_login', JSON.stringify({ nik: nik, password: pass, remember: true }));
            } catch (e) { }
        } else {
            try {
                localStorage.removeItem('gorontalo_remember_login');
            } catch (e) { }
        }

        window.showGlobalLoader('Memverifikasi akun NIK...');
        window.setButtonSpinner('btnLoginSubmit', true, '<span>Masuk Akun</span>', 'Memverifikasi...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.loginUser === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnLoginSubmit', false, '<span>Masuk Akun</span>');
                if (res && res.status === 'success' && res.user) {
                    res.user.loginTimestamp = Date.now();
                    window.currentUser = res.user;
                    localStorage.setItem('zettbos_user', JSON.stringify(res.user));
                    window.closeAuthModal();
                    window.showToast('👋 Selamat datang, ' + res.user.name + ' (' + res.user.role + ')');
                    if (typeof window.updateUserUI === 'function') window.updateUserUI();
                    var nextRouteKey = window.pendingRouteKey || 'landingPage';
                    window.pendingRouteKey = null;
                    if (typeof window.openMenu === 'function') window.openMenu(nextRouteKey);
                } else {
                    window.showLargeAlert('Login Gagal', (res ? res.message : 'NIK atau Password tidak cocok!'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnLoginSubmit', false, '<span>Masuk Akun</span>');
                window.showLargeAlert('Error Server', err.toString(), false);
            }).loginUser(nik, pass);
        }
    };

    window.handleRegisterSubmit = function (event) {
        event.preventDefault();
        var nik = document.getElementById('regNik') ? document.getElementById('regNik').value.trim() : '';
        var phone = document.getElementById('regPhone') ? document.getElementById('regPhone').value.trim() : '';
        var email = document.getElementById('regEmail') ? document.getElementById('regEmail').value.trim() : '';
        var role = document.getElementById('regRole') ? document.getElementById('regRole').value.trim() : '';
        var pass = document.getElementById('regPassword') ? document.getElementById('regPassword').value.trim() : '';

        window.showGlobalLoader('Memverifikasi NIK dengan database MPP...');
        window.setButtonSpinner('btnSubmitRegister', true, '<span>Daftarkan Akun & Verifikasi MPP</span>', 'Mendaftarkan...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.registerUser === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnSubmitRegister', false, '<span>Daftarkan Akun & Verifikasi MPP</span>');
                if (res && res.status === 'success') {
                    window.showLargeAlert('Pendaftaran Berhasil', res.message, true);
                    window.switchAuthTab('login');
                } else {
                    window.showLargeAlert('Pendaftaran Ditolak', (res ? res.message : 'Gagal verifikasi data MPP'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnSubmitRegister', false, '<span>Daftarkan Akun & Verifikasi MPP</span>');
                window.showLargeAlert('Error', err.toString(), false);
            }).registerUser({ nik: nik, phone: phone, email: email, role: role, password: pass });
        }
    };

    window.handleForgotSubmit = function (event) {
        event.preventDefault();
        var nik = document.getElementById('forgotNik') ? document.getElementById('forgotNik').value.trim() : '';
        var contact = document.getElementById('forgotContact') ? document.getElementById('forgotContact').value.trim() : '';

        window.showGlobalLoader('Mengirim kode OTP ke email...');
        window.setButtonSpinner('btnSendForgotOtp', true, '<span>Kirim Kode OTP Pemulihan</span>', 'Mengirim OTP...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.forgotPassword === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnSendForgotOtp', false, '<span>Kirim Kode OTP Pemulihan</span>');
                if (res && res.status === 'success') {
                    window.showToast('✓ Kode OTP 6-Digit Terkirim!');
                    var s1 = document.getElementById('forgotStep1');
                    var s2 = document.getElementById('forgotStep2');
                    var mask = document.getElementById('forgotEmailMasked');
                    if (s1) s1.style.display = 'none';
                    if (s2) s2.style.display = 'block';
                    if (mask) mask.textContent = res.emailMasked || '-';
                } else {
                    window.showLargeAlert('Gagal', (res ? res.message : 'Data tidak terdaftar'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnSendForgotOtp', false, '<span>Kirim Kode OTP Pemulihan</span>');
                window.showLargeAlert('Error', err.toString(), false);
            }).forgotPassword(nik, contact);
        }
    };

    window.handleVerifyResetOtp = function () {
        var nik = document.getElementById('forgotNik') ? document.getElementById('forgotNik').value.trim() : '';
        var otp = document.getElementById('forgotOtpCode') ? document.getElementById('forgotOtpCode').value.trim() : '';
        var newPass = document.getElementById('forgotNewPassword') ? document.getElementById('forgotNewPassword').value.trim() : '';

        if (!otp || !newPass) {
            window.showToast('Masukkan 6-digit OTP dan kata sandi baru!');
            return;
        }

        window.showGlobalLoader('Memverifikasi OTP & mereset kata sandi...');
        window.setButtonSpinner('btnVerifyResetOtp', true, '<span>Verifikasi OTP & Reset Password</span>', 'Mereset...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.verifyOtpAndResetPassword === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnVerifyResetOtp', false, '<span>Verifikasi OTP & Reset Password</span>');
                if (res && res.status === 'success') {
                    window.showLargeAlert('Berhasil', res.message, true);
                    window.switchAuthTab('login');
                } else {
                    window.showLargeAlert('OTP Salah', (res ? res.message : 'Kode OTP tidak valid'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnVerifyResetOtp', false, '<span>Verifikasi OTP & Reset Password</span>');
                window.showLargeAlert('Error', err.toString(), false);
            }).verifyOtpAndResetPassword({ nik: nik, otp: otp, newPassword: newPass });
        }
    };

    window.populateSettingsFormData = function () {
        if (!window.currentUser) return;
        var pInp = document.getElementById('setPhone');
        var eInp = document.getElementById('setEmail');
        var prev = document.getElementById('settingAvatarPreview');
        var init = document.getElementById('settingAvatarInitial');

        if (pInp) pInp.value = window.currentUser.phone || '';
        if (eInp) eInp.value = window.currentUser.email || '';

        if (window.currentUser.photoUrl && prev) {
            prev.src = window.cleanGoogleDriveUrl(window.currentUser.photoUrl);
            prev.style.display = 'block';
            if (init) init.style.display = 'none';
        } else if (init) {
            init.textContent = (window.currentUser.name ? window.currentUser.name.charAt(0) : 'U').toUpperCase();
            init.style.display = 'flex';
            if (prev) prev.style.display = 'none';
        }
    };

    window.handleProfilePhotoSelect = function (event) {
        var file = event.target.files[0];
        if (!file || !window.currentUser) return;

        window.showGlobalLoader('Mengompresi & menyimpan foto profil...');

        var reader = new FileReader();
        reader.onload = function (e) {
            var img = new Image();
            img.onload = function () {
                var canvas = document.createElement('canvas');
                var maxW = 320;
                var scale = img.width > maxW ? (maxW / img.width) : 1;
                canvas.width = img.width * scale;
                canvas.height = img.height * scale;
                var ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                var base64 = canvas.toDataURL('image/jpeg', 0.85);

                if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.uploadFotoProfil === 'function') {
                    google.script.run.withSuccessHandler(function (res) {
                        window.hideGlobalLoader();
                        if (res && res.status === 'success') {
                            window.currentUser.photoUrl = res.photoUrl;
                            localStorage.setItem('zettbos_user', JSON.stringify(window.currentUser));
                            if (typeof window.updateUserUI === 'function') window.updateUserUI();
                            window.populateSettingsFormData();
                            window.showToast('✓ ' + res.message);
                        } else {
                            window.showToast('Gagal simpan foto profil');
                        }
                    }).uploadFotoProfil({ photoBase64: base64 }, window.currentUser);
                }
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    };

    window.handleRequestProfileOtp = function () {
        window.showGlobalLoader('Mengirim kode OTP konfirmasi profil...');
        window.setButtonSpinner('btnRequestOtp', true, '<span>Kirim Kode OTP Verifikasi Email</span>', 'Mengirim OTP...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.requestOtpForProfileUpdate === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnRequestOtp', false, '<span>Kirim Kode OTP Verifikasi Email</span>');
                if (res && res.status === 'success') {
                    window.showToast('✓ ' + res.message);
                    var sec = document.getElementById('otpSection');
                    var bReq = document.getElementById('btnRequestOtp');
                    var bSave = document.getElementById('btnVerifySave');
                    if (sec) sec.style.display = 'block';
                    if (bReq) bReq.style.display = 'none';
                    if (bSave) bSave.style.display = 'block';
                } else {
                    window.showLargeAlert('Gagal', (res ? res.message : 'Gagal mengirim OTP'), false);
                }
            }).requestOtpForProfileUpdate(window.currentUser);
        }
    };

    window.handleSettingsSubmit = function (event) {
        event.preventDefault();
        var phone = document.getElementById('setPhone') ? document.getElementById('setPhone').value.trim() : '';
        var email = document.getElementById('setEmail') ? document.getElementById('setEmail').value.trim() : '';
        var oldPass = document.getElementById('setOldPassword') ? document.getElementById('setOldPassword').value.trim() : '';
        var newPass = document.getElementById('setNewPassword') ? document.getElementById('setNewPassword').value.trim() : '';
        var otp = document.getElementById('setOtpInput') ? document.getElementById('setOtpInput').value.trim() : '';

        window.showGlobalLoader('Memperbarui profil akun...');
        window.setButtonSpinner('btnVerifySave', true, '<span>Verifikasi OTP & Simpan Profil</span>', 'Menyimpan...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.updateUserProfile === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnVerifySave', false, '<span>Verifikasi OTP & Simpan Profil</span>');
                if (res && res.status === 'success') {
                    window.showLargeAlert('Berhasil Diperbarui', res.message, true);
                    window.currentUser.phone = phone;
                    window.currentUser.email = email;
                    localStorage.setItem('zettbos_user', JSON.stringify(window.currentUser));
                    window.closeAuthModal();
                } else {
                    window.showLargeAlert('Gagal Update', (res ? res.message : 'Gagal memperbarui profil'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.setButtonSpinner('btnVerifySave', false, '<span>Verifikasi OTP & Simpan Profil</span>');
                window.showLargeAlert('Error', err.toString(), false);
            }).updateUserProfile({ phone: phone, email: email, oldPassword: oldPass, newPassword: newPass, otp: otp }, window.currentUser);
        }
    };

    window.handleLogout = function () {
        window.currentUser = null;
        localStorage.removeItem('zettbos_user');
        localStorage.removeItem('zettbos_session_token');
        if (typeof window.clearZettSwrCache === 'function') window.clearZettSwrCache();
        if (typeof window.updateUserUI === 'function') window.updateUserUI();
        window.showToast('🚪 Berhasil logout.');
        if (typeof window.openMenu === 'function') window.openMenu('landingPage');
    };

    window.toggleSidebar = function () {
        var sb = document.getElementById('sidebar');
        var over = document.getElementById('sidebarOverlay');
        if (!sb) return;
        var isShow = sb.classList.contains('show');
        if (isShow) {
            sb.classList.remove('show');
            if (over) over.classList.remove('show');
        } else {
            sb.classList.add('show');
            if (over) over.classList.add('show');
        }
    };

    window.toggleTopOnlinePopup = function () {
        var popup = document.getElementById('topOnlinePopup');
        if (!popup) return;
        var isHidden = (popup.style.display === 'none' || popup.style.display === '');
        popup.style.display = isHidden ? 'block' : 'none';
    };

    window.pollOnlineUsers = function () {
        if (document.hidden) return;
        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getOnlineUsers === 'function') {
            google.script.run.withSuccessHandler(function (users) {
                window.onlineUsersList = users || [];
                var cntEl = document.getElementById('topOnlineCount');
                if (cntEl) cntEl.textContent = (users || []).length;

                var popup = document.getElementById('topOnlinePopup');
                if (popup) {
                    if (!users || users.length === 0) {
                        popup.innerHTML = '<div style="padding:10px;text-align:center;color:#94a3b8;">Tidak ada user lain yang online.</div>';
                        return;
                    }

                    popup.innerHTML = users.map(function (u) {
                        var avatarHtml = u.photoUrl ?
                            '<img src="' + window.cleanGoogleDriveUrl(u.photoUrl) + '" class="online-user-avatar" alt="Avatar" />' :
                            '<div class="online-user-avatar-initial">' + (u.name ? u.name.charAt(0) : 'U').toUpperCase() + '</div>';

                        return '<div class="online-user-item" onclick="window.openUserProfileModal(\'' + u.nik + '\')">' +
                            avatarHtml +
                            '<div class="online-user-text-col">' +
                            '<div class="online-user-name">' + u.name + '</div>' +
                            '<div class="online-user-sub">' + u.role + ' • ' + (u.point || '-') + '</div>' +
                            '</div>' +
                            '</div>';
                    }).join('');
                }
            }).getOnlineUsers();
        }

        if (window.currentUser && typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.updateHeartbeat === 'function') {
            google.script.run.updateHeartbeat(window.currentUser, window.currentLat, window.currentLng);
        }
    };

    // REVISI BATCH 5 POINT 7: Modal Status Kehadiran Tim Real-Time & Live Jam Berjalan
    window.openOnlineStatusModal = function () {
        var modal = document.getElementById('modalOnlineUsersStatus');
        if (!modal) return;

        modal.style.display = 'flex';

        if (window.onlineClockInterval) clearInterval(window.onlineClockInterval);
        var clockEl = document.getElementById('onlineLiveClock');
        var updateClock = function () {
            if (!clockEl) return;
            var now = new Date();
            var timeStr = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            // REVISI BATCH 6 POINT 1: Format jam server bersih tanpa duplikasi teks 'Waktu Server:'
            clockEl.textContent = timeStr + ' WITA';
        };
        updateClock();
        window.onlineClockInterval = setInterval(updateClock, 1000);

        var selPt = document.getElementById('onlineStatusPointFilter') || document.getElementById('onlineFilterPoint');
        if (selPt && window.masterPointsList && selPt.options.length <= 1) {
            var pts = {};
            window.masterPointsList.forEach(function (m) {
                if (m.point) pts[m.point] = true;
            });
            selPt.innerHTML = '<option value="">Semua Point / Area</option>' + Object.keys(pts).sort().map(function (p) {
                return '<option value="' + p + '">' + p + '</option>';
            }).join('');
        }

        window.loadOnlineStatusData();
    };

    window.closeOnlineStatusModal = function () {
        var modal = document.getElementById('modalOnlineUsersStatus');
        if (modal) modal.style.display = 'none';
        if (window.onlineClockInterval) {
            clearInterval(window.onlineClockInterval);
            window.onlineClockInterval = null;
        }
    };

    window.loadOnlineStatusData = function (forceRefresh) {
        var listContainer = document.getElementById('onlineStatusUserList') || document.getElementById('onlineUsersModalList');
        if (listContainer && (!window.allUsersStatusData || forceRefresh)) {
            listContainer.innerHTML = '<div style="padding:30px;text-align:center;color:#94a3b8;"><span class="btn-spinner" style="display:inline-block;width:16px;height:16px;margin-right:8px;"></span>Memuat data status kehadiran personil...</div>';
        }

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getAllUsersOnlineStatus === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                if (res && res.status === 'success') {
                    window.allUsersStatusData = res;
                    var cOn = document.getElementById('onlineMetricCount') || document.getElementById('onlineSummaryCount');
                    var cDel = document.getElementById('delayMetricCount') || document.getElementById('delaySummaryCount');
                    var cOff = document.getElementById('offlineMetricCount') || document.getElementById('offlineSummaryCount');
                    var topCnt = document.getElementById('topOnlineCount');

                    if (cOn) cOn.textContent = res.metrics.onlineCount;
                    if (cDel) cDel.textContent = res.metrics.delayCount;
                    if (cOff) cOff.textContent = res.metrics.offlineCount;
                    if (topCnt) topCnt.textContent = res.metrics.onlineCount;

                    window.renderOnlineStatusList();
                } else if (listContainer) {
                    listContainer.innerHTML = '<div style="padding:20px;text-align:center;color:#ef4444;">Gagal memuat status user: ' + (res ? res.message : 'Error') + '</div>';
                }
            }).withFailureHandler(function (err) {
                if (listContainer) listContainer.innerHTML = '<div style="padding:20px;text-align:center;color:#ef4444;">Koneksi backend error: ' + err.toString() + '</div>';
            }).getAllUsersOnlineStatus();
        } else if (window.allUsersStatusData) {
            window.renderOnlineStatusList();
        }
    };

    window.filterOnlineStatusList = function () {
        window.renderOnlineStatusList();
    };

    window.renderOnlineStatusList = function () {
        var listContainer = document.getElementById('onlineStatusUserList') || document.getElementById('onlineUsersModalList');
        if (!listContainer || !window.allUsersStatusData) return;

        var users = window.allUsersStatusData.users || [];
        var selPt = document.getElementById('onlineStatusPointFilter') || document.getElementById('onlineFilterPoint');
        var fPt = selPt ? selPt.value.toLowerCase().trim() : '';
        var searchInp = document.getElementById('onlineSearchUser');
        var q = searchInp ? searchInp.value.toLowerCase().trim() : '';

        var filtered = users.filter(function (u) {
            var uPt = String(u.point || '').toLowerCase().trim();
            var uAr = String(u.area || '').toLowerCase().trim();
            var uName = String(u.name || '').toLowerCase();
            var uNik = String(u.nik || '').toLowerCase();
            var uRole = String(u.role || '').toLowerCase();

            if (fPt && uPt !== fPt && uAr !== fPt) return false;
            if (q && uName.indexOf(q) === -1 && uNik.indexOf(q) === -1 && uRole.indexOf(q) === -1) return false;
            return true;
        });

        if (filtered.length === 0) {
            listContainer.innerHTML = '<div style="padding:30px;text-align:center;color:#94a3b8;">Tidak ada personil yang sesuai dengan pencarian / filter.</div>';
            return;
        }

        listContainer.innerHTML = filtered.map(function (u) {
            var avatarHtml = u.photoUrl ?
                '<img src="' + window.cleanGoogleDriveUrl(u.photoUrl) + '" class="online-user-avatar" style="width:46px;height:46px;border-radius:12px;object-fit:cover;flex-shrink:0;" alt="Avatar" />' :
                '<div class="online-user-avatar-initial" style="width:46px;height:46px;border-radius:12px;background:#7c3aed;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;">' + (u.name ? u.name.charAt(0) : 'U').toUpperCase() + '</div>';

            var badgeBg = '#22c55e';
            var badgeText = '🟢 Online Sekarang';
            if (u.onlineStatus === 'delay') {
                badgeBg = '#eab308';
                badgeText = '🟡 ' + (u.timeText || 'Delay');
            } else if (u.onlineStatus === 'offline') {
                badgeBg = '#ef4444';
                badgeText = '🔴 ' + (u.timeText || 'Offline');
            }

            var safeName = String(u.name || '').replace(/'/g, "\\'");
            var safeNik = String(u.nik || '').replace(/'/g, "\\'");

            return '<div class="online-user-card" style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;margin-bottom:8px;box-shadow:0 1px 3px rgba(0,0,0,0.03);">' +
                '<div style="display:flex;align-items:center;gap:12px;cursor:pointer;flex:1;min-width:0;" onclick="window.openUserProfileModal(\'' + safeNik + '\')">' +
                avatarHtml +
                '<div style="min-width:0;flex:1;">' +
                '<div style="font-weight:700;font-size:13px;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (u.name || '-') + '</div>' +
                '<div style="font-size:11px;color:#64748b;margin-top:2px;">' + (u.role || '-') + ' • ' + (u.point || u.area || '-') + '</div>' +
                '<div style="margin-top:4px;"><span style="display:inline-block;padding:2px 8px;border-radius:20px;font-size:10px;font-weight:700;background:' + badgeBg + '22;color:' + badgeBg + ';border:1px solid ' + badgeBg + '44;">' + badgeText + '</span></div>' +
                '</div>' +
                '</div>' +
                '<div class="online-user-actions" style="flex-shrink:0;display:flex;gap:6px;">' +
                '<button type="button" class="auth-btn" style="padding:6px 10px;font-size:10.5px;background:#f1f5f9;color:#334155;border:1px solid #cbd5e1;box-shadow:none;" onclick="window.openUserProfileModal(\'' + safeNik + '\')">👤 Profil</button>' +
                '<button type="button" class="auth-btn" style="padding:6px 10px;font-size:10.5px;background:#7c3aed;color:#ffffff;border:none;box-shadow:none;" onclick="window.startDirectChatWithUser(\'' + safeNik + '\', \'' + safeName + '\')">💬 Chat DM</button>' +
                '</div>' +
                '</div>';
        }).join('');
    };

    window.startDirectChatWithUser = function (nik, name) {
        if (typeof window.closeOnlineStatusModal === 'function') window.closeOnlineStatusModal();
        if (typeof window.closeUserProfileModal === 'function') window.closeUserProfileModal();

        var modal = document.getElementById('chatBoxModal');
        if (modal && modal.style.display !== 'flex') {
            window.toggleChatBox();
        }

        var scopeSel = document.getElementById('chatScopeSelect');
        var targetSel = document.getElementById('chatTargetBPSelect');
        var chatInp = document.getElementById('chatInput');

        if (scopeSel && targetSel) {
            scopeSel.value = 'direct';
            targetSel.style.display = 'block';

            var optFound = false;
            for (var i = 0; i < targetSel.options.length; i++) {
                if (targetSel.options[i].value === nik) {
                    optFound = true;
                    break;
                }
            }

            if (!optFound && nik) {
                var opt = document.createElement('option');
                opt.value = nik;
                opt.textContent = (name || nik) + ' (' + nik + ')';
                targetSel.appendChild(opt);
            }

            targetSel.value = nik;

            if (chatInp) {
                setTimeout(function () { chatInp.focus(); }, 150);
            }
        }
    };

    window.openUserProfileModal = function (nik) {
        var modal = document.getElementById('userProfileModal');
        if (!modal) return;

        var cachedProfile = null;
        try {
            var rawCache = localStorage.getItem('mpp_cache_' + nik);
            if (rawCache) cachedProfile = JSON.parse(rawCache);
        } catch (e) { }

        if (cachedProfile) {
            window.renderUserProfileModalData(cachedProfile);
            modal.style.display = 'flex';
            return;
        }

        window.showGlobalLoader('Memuat data profil personil...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getUserMppProfile === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success' && res.profile) {
                    try { localStorage.setItem('mpp_cache_' + nik, JSON.stringify(res.profile)); } catch (e) { }
                    window.renderUserProfileModalData(res.profile);
                    modal.style.display = 'flex';
                } else {
                    window.showToast('Gagal memuat profil personil');
                }
            }).getUserMppProfile(nik);
        }
    };

    window.renderUserProfileModalData = function (p) {
        var elName = document.getElementById('popUserName');
        var elRole = document.getElementById('popUserRole');
        var elNik = document.getElementById('popUserNik');
        var elGen = document.getElementById('popUserGender');
        var elMasa = document.getElementById('popUserMasaKerja');
        var elSt = document.getElementById('popUserStatusKaryawan');
        var elPos = document.getElementById('popUserPosisi');
        var elPt = document.getElementById('popUserPoint');
        var elAr = document.getElementById('popUserArea');
        var elReg = document.getElementById('popUserRegional');
        var img = document.getElementById('popUserAvatar');
        var init = document.getElementById('popUserInitial');

        if (elName) elName.textContent = p.name || '-';
        if (elRole) elRole.textContent = p.posisi || p.role || '-';
        if (elNik) elNik.textContent = p.nik || '-';
        if (elGen) elGen.textContent = p.gender || '-';
        if (elMasa) elMasa.textContent = p.masaKerja || '-';
        if (elSt) elSt.textContent = p.statusKaryawan || '-';
        if (elPos) elPos.textContent = p.posisi || '-';
        if (elPt) elPt.textContent = p.point || '-';
        if (elAr) elAr.textContent = p.area || '-';
        if (elReg) elReg.textContent = p.regional || 'Gorontalo';

        if (p.photoUrl && img) {
            img.src = window.cleanGoogleDriveUrl(p.photoUrl);
            img.style.display = 'block';
            if (init) init.style.display = 'none';
        } else if (init) {
            init.textContent = (p.name ? p.name.charAt(0) : 'U').toUpperCase();
            init.style.display = 'flex';
            if (img) img.style.display = 'none';
        }
    };

    window.closeUserProfileModal = function () {
        var modal = document.getElementById('userProfileModal');
        if (modal) modal.style.display = 'none';
    };

    window.directMessageToUser = function () {
        var elNik = document.getElementById('popUserNik');
        var elName = document.getElementById('popUserName');
        var targetNik = elNik ? elNik.textContent.trim() : '';
        var targetName = elName ? elName.textContent.trim() : targetNik;

        window.closeUserProfileModal();
        window.toggleChatBox();

        var scopeSel = document.getElementById('chatScopeSelect');
        var targetSel = document.getElementById('chatTargetBPSelect');
        var chatInp = document.getElementById('chatInput');

        if (scopeSel && targetSel) {
            scopeSel.value = 'direct';
            targetSel.style.display = 'block';

            var optFound = false;
            for (var i = 0; i < targetSel.options.length; i++) {
                if (targetSel.options[i].value === targetNik) {
                    optFound = true;
                    break;
                }
            }

            if (!optFound && targetNik) {
                var opt = document.createElement('option');
                opt.value = targetNik;
                opt.textContent = targetName + ' (' + targetNik + ')';
                targetSel.appendChild(opt);
            }

            targetSel.value = targetNik;

            if (chatInp) {
                setTimeout(function () { chatInp.focus(); }, 150);
            }
        }
    };

    // ==========================================================================
    // MODUL LANDING PAGE (BERANDA MULTI-AREA & CAROUSEL ANIMASI MULTI-FOTO)
    // ==========================================================================
    window.landingPosts = [];
    window.currentLandingArea = 'Semua Area';
    window.landingPendingImages = [];
    window.landingCarouselState = {}; // { postId: { currentSlide: 0, total: N, timer: ID } }

    window.openKpiFoLink = function (elem) {
        if (elem) {
            document.querySelectorAll('.menu').forEach(function (m) { m.classList.remove('active'); });
            elem.classList.add('active');
        }
        window.open('https://kpi-fo.lifeatamartha.com/', '_blank');
    };

    window.loadLandingPageContent = function (forceRefresh) {
        var newsListEl = document.getElementById('landingNewsList');
        var tickerEl = document.getElementById('landingTickerText');
        var manageBtn = document.getElementById('btnLandingManagePost');

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        if (manageBtn) {
            var canManage = (role === '1-RM' || role === '2-AM' || role === 'Editor' || role === 'Admin');
            manageBtn.style.display = canManage ? 'inline-flex' : 'none';
        }

        if (newsListEl && (!window.landingPosts || window.landingPosts.length === 0 || forceRefresh)) {
            newsListEl.innerHTML = '<div class="landing-loading-placeholder"><div class="spinner-small"></div><span>Memuat berita dan informasi terbaru...</span></div>';
        }

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getLandingPageData === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                if (res && res.status === 'success') {
                    window.landingPosts = res.posts || [];

                    // REVISI BATCH 4 POINT 1 & 4: Render Dynamic Hero Banner & Edit Button
                    if (res.heroConfig) {
                        var hTag = document.getElementById('landingHeroTag');
                        var hTitle = document.getElementById('landingHeroTitle');
                        var hDesc = document.getElementById('landingHeroDesc');
                        if (hTag && res.heroConfig.tag) hTag.textContent = res.heroConfig.tag;
                        if (hTitle && res.heroConfig.title) hTitle.textContent = res.heroConfig.title;
                        if (hDesc && res.heroConfig.desc) hDesc.textContent = res.heroConfig.desc;
                    }
                    var btnEditHero = document.getElementById('btnLandingEditHero');
                    if (btnEditHero) {
                        var isRmRole = (role === '1-RM' || role === 'Editor' || role === 'Admin');
                        btnEditHero.style.display = isRmRole ? 'inline-flex' : 'none';
                    }

                    // Update running text headline marquee
                    if (tickerEl && res.headlines && res.headlines.length > 0) {
                        tickerEl.textContent = res.headlines.join(' ••• ');
                    }

                    // Render posts and metrics according to active area filter
                    window.renderLandingPageUI();
                } else if (newsListEl) {
                    newsListEl.innerHTML = '<div class="landing-empty-sub">Gagal memuat postingan: ' + (res ? res.message : 'Error') + '</div>';
                }
            }).withFailureHandler(function (err) {
                if (newsListEl) newsListEl.innerHTML = '<div class="landing-empty-sub">Koneksi backend gagal: ' + err.toString() + '</div>';
            }).getLandingPageData(window.currentLandingArea, window.currentUser);
        } else {
            // Standalone fallback
            window.renderLandingPageUI();
        }
    };

    window.filterLandingArea = function (areaName) {
        window.currentLandingArea = areaName || 'Semua Area';
        document.querySelectorAll('.area-tab-btn').forEach(function (btn) {
            btn.classList.toggle('active', btn.getAttribute('data-area') === window.currentLandingArea);
        });
        window.renderLandingPageUI();
    };

    // REVISI BATCH 4 POINT 4: Modal Form Edit Hero Banner Khusus Role 1-RM
    window.openLandingHeroModal = function () {
        var modal = document.getElementById('modalLandingHero');
        var tagEl = document.getElementById('landingHeroInputTag');
        var titleEl = document.getElementById('landingHeroInputTitle');
        var descEl = document.getElementById('landingHeroInputDesc');
        var curTag = document.getElementById('landingHeroTag');
        var curTitle = document.getElementById('landingHeroTitle');
        var curDesc = document.getElementById('landingHeroDesc');

        if (tagEl && curTag) tagEl.value = curTag.textContent.trim();
        if (titleEl && curTitle) titleEl.value = curTitle.textContent.trim();
        if (descEl && curDesc) descEl.value = curDesc.textContent.trim();
        if (modal) modal.style.display = 'flex';
    };

    window.closeLandingHeroModal = function () {
        var modal = document.getElementById('modalLandingHero');
        if (modal) modal.style.display = 'none';
    };

    window.submitLandingHeroForm = function (event) {
        if (event) event.preventDefault();
        var tag = document.getElementById('landingHeroInputTag') ? document.getElementById('landingHeroInputTag').value.trim() : '';
        var title = document.getElementById('landingHeroInputTitle') ? document.getElementById('landingHeroInputTitle').value.trim() : '';
        var desc = document.getElementById('landingHeroInputDesc') ? document.getElementById('landingHeroInputDesc').value.trim() : '';

        if (!title) {
            window.showLargeAlert('Validasi', 'Judul banner tidak boleh kosong!', false);
            return;
        }

        window.showGlobalLoader('Menyimpan perubahan Banner Hero...');
        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.saveLandingHeroConfig === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success') {
                    window.closeLandingHeroModal();
                    window.showToast('✓ Banner Hero berhasil diperbarui');
                    window.loadLandingPageContent(true);
                } else {
                    window.showLargeAlert('Gagal', (res ? res.message : 'Gagal menyimpan'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.showLargeAlert('Error', err.toString(), false);
            }).saveLandingHeroConfig({ tag: tag, title: title, desc: desc }, window.currentUser);
        }
    };

    window.renderLandingPageUI = function () {
        var newsListEl = document.getElementById('landingNewsList');
        var countBadge = document.getElementById('landingNewsCountBadge');
        var achieveListEl = document.getElementById('landingAchievementsList');
        var rateSubEl = document.getElementById('landingRepaymentAreaSub');
        var rateNumEl = document.getElementById('landingRateNumber');
        var rateFillEl = document.getElementById('landingRateFill');
        var rateDescEl = document.getElementById('landingRateDesc');
        var rateAmountEl = document.getElementById('landingLoanPaidAmount');
        var flyerWrapper = document.getElementById('landingRegionalFlyerWrapper');
        var flyerImg = document.getElementById('landingRegionalFlyerImg');
        var btnEditRegional = document.getElementById('btnEditRegionalAchievement');

        var posts = window.landingPosts || [];
        var fArea = window.currentLandingArea.toLowerCase();

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var userArea = window.currentUser ? String(window.currentUser.area || '').trim().toLowerCase() : '';
        var isRm = (role === '1-RM' || role === 'Editor' || role === 'Admin');
        var isAm = (role === '2-AM');

        if (rateSubEl) rateSubEl.textContent = 'Regional Gorontalo';

        // =========================================================================
        // JALUR 1 (KANAN): PENCAPAIAN & FLYER REGIONAL (UPDATE KHUSUS OLEH 1-RM)
        // REVISI BATCH 4 POINT 3: Pencapaian HANYA tampil di kartu kanan dan TIDAK masuk ke berita kiri
        // =========================================================================
        var regAch = posts.find(function (p) {
            return p.type === 'PENCAPAIAN' && Array.isArray(p.images) && p.images.length > 0;
        }) || posts.find(function (p) {
            return p.type === 'PENCAPAIAN';
        });

        if (regAch) {
            var hasRate = (regAch.repaymentRate && regAch.repaymentRate !== '-');
            if (rateNumEl) rateNumEl.style.display = hasRate ? 'block' : 'none';
            if (rateFillEl && rateFillEl.parentElement) rateFillEl.parentElement.style.display = hasRate ? 'block' : 'none';
            if (rateAmountEl && rateAmountEl.parentElement) {
                var hasAmount = (regAch.loanPaid && regAch.loanPaid !== '-');
                rateAmountEl.parentElement.style.display = hasAmount ? 'inline-block' : 'none';
                if (hasAmount) rateAmountEl.textContent = regAch.loanPaid;
            }

            if (hasRate) {
                var pctStr = regAch.repaymentRate;
                var num = parseFloat(pctStr.replace(/[^0-9.]/g, '')) || 99.2;
                if (rateNumEl) rateNumEl.textContent = pctStr;
                if (rateFillEl) rateFillEl.style.width = Math.min(100, Math.max(0, num)) + '%';
            }

            if (rateDescEl) {
                rateDescEl.textContent = regAch.content ? regAch.content : 'Apresiasi dan pengawalan produktivitas pencapaian terbaik Regional Gorontalo.';
            }

            // Tampilkan Flyer Apresiasi 3 Point Terbaik Regional (Anti-Terpotong)
            var regImgs = Array.isArray(regAch.images) ? regAch.images : [];
            if (flyerWrapper && flyerImg) {
                if (regImgs.length > 0 && regImgs[0]) {
                    flyerImg.src = regImgs[0];
                    flyerWrapper.style.display = 'flex';
                    window.currentRegionalFlyerUrl = regImgs[0];
                    window.currentRegionalFlyerTitle = regAch.title || 'Pencapaian Terbaik Regional';
                } else {
                    flyerWrapper.style.display = 'none';
                    window.currentRegionalFlyerUrl = '';
                }
            }
        } else {
            if (flyerWrapper) flyerWrapper.style.display = 'none';
        }

        // Tombol Update Flyer & Pencapaian Regional (Hak Eksklusif 1-RM)
        if (btnEditRegional) {
            btnEditRegional.style.display = (window.currentUser && isRm) ? 'inline-flex' : 'none';
        }

        if (achieveListEl) {
            achieveListEl.innerHTML = '';
        }

        // =========================================================================
        // JALUR 2 (KIRI): BERITA & INFORMASI TERKINI (PENCAPAIAN DIKECUALIKAN TOTAL)
        // REVISI BATCH 4 POINT 1 & 2:
        // - Berita Urgent RM menjadi Pinned Banner Highlight teratas & kebal tertimpa AM
        // - Feed multi-area di Semua Area menampilkan berita aktif AM per area tanpa saling menimpa
        // =========================================================================
        var newsPosts = posts.filter(function (p) {
            return p.type !== 'PENCAPAIAN';
        });

        // Cari Berita Urgent RM (Pinned Highlight)
        var urgentPost = newsPosts.find(function (p) {
            var isUrg = (p.type === 'URGENT' || p.isUrgent || (p.title && p.title.indexOf('🚨') !== -1));
            return isUrg && (p.authorRole === '1-RM' || String(p.area).toLowerCase() === 'semua area');
        });

        var displayCards = [];
        if (fArea === 'semua area' || fArea === 'all') {
            // Pinned Urgent RM teratas jika ada
            if (urgentPost) {
                displayCards.push({ post: urgentPost, isPinned: true });
            }
            // Multi-Area Feed: Menampilkan seluruh berita aktif dari seluruh Area
            newsPosts.forEach(function (p) {
                if (urgentPost && p.id === urgentPost.id) return;
                displayCards.push({ post: p, isPinned: false });
            });
        } else {
            // Tampilan Tab Area Spesifik (Bone Bolango, Gorontalo, Boalemo, Gorontalo Utara)
            if (urgentPost) {
                displayCards.push({ post: urgentPost, isPinned: true });
            }
            newsPosts.forEach(function (p) {
                if (urgentPost && p.id === urgentPost.id) return;
                var pArea = String(p.area || '').toLowerCase();
                if (pArea === fArea) {
                    displayCards.push({ post: p, isPinned: false });
                }
            });
        }

        if (countBadge) {
            countBadge.textContent = displayCards.length + (displayCards.length === 1 ? ' Informasi Terkini' : ' Postingan Aktif');
        }

        if (newsListEl) {
            if (displayCards.length === 0) {
                newsListEl.innerHTML = '<div class="landing-empty-sub">Belum ada berita atau informasi untuk area ' + window.currentLandingArea + '.</div>';
                return;
            }

            // Bersihkan timer carousel lama
            Object.keys(window.landingCarouselState).forEach(function (k) {
                if (window.landingCarouselState[k] && window.landingCarouselState[k].timer) {
                    clearInterval(window.landingCarouselState[k].timer);
                }
            });
            window.landingCarouselState = {};

            function renderSinglePostCard(post, isPinned) {
                var canEdit = isRm || (isAm && (String(post.area).toLowerCase() === userArea));

                var rawImgs = Array.isArray(post.images) ? post.images : [];
                var imageFiles = [];
                var otherFiles = [];

                rawImgs.forEach(function (url) {
                    var l = String(url).toLowerCase();
                    if (l.indexOf('.mp4') !== -1 || l.indexOf('.webm') !== -1 || l.indexOf('.mov') !== -1 || l.indexOf('video') !== -1) {
                        otherFiles.push({ type: 'video', url: url });
                    } else if (l.indexOf('.mp3') !== -1 || l.indexOf('.m4a') !== -1 || l.indexOf('.wav') !== -1 || l.indexOf('audio') !== -1) {
                        otherFiles.push({ type: 'audio', url: url });
                    } else if (l.indexOf('.pdf') !== -1 || l.indexOf('/preview') !== -1 || l.indexOf('.doc') !== -1 || l.indexOf('.xls') !== -1) {
                        otherFiles.push({ type: 'doc', url: url });
                    } else {
                        imageFiles.push(url);
                    }
                });

                var carouselHtml = '';
                var safePostId = String(post.id).replace(/[^a-zA-Z0-9]/g, '_');
                var escapedTitle = (post.title || 'Informasi').replace(/'/g, "\\'");

                if (imageFiles.length === 1) {
                    carouselHtml = '<div class="landing-carousel-wrapper" onclick="window.openLandingImageViewer(\'' + imageFiles[0] + '\', \'' + escapedTitle + '\')">' +
                        '<img src="' + imageFiles[0] + '" class="landing-feature-img" alt="Foto Informasi" loading="lazy" />' +
                        '</div>';
                } else if (imageFiles.length > 1) {
                    var slidesHtml = imageFiles.map(function (imgUrl, sIdx) {
                        return '<div class="landing-carousel-slide" onclick="window.openLandingImageViewer(\'' + imgUrl + '\', \'' + escapedTitle + '\')">' +
                            '<img src="' + imgUrl + '" alt="Foto ' + (sIdx + 1) + '" loading="lazy" />' +
                            '</div>';
                    }).join('');

                    var dotsHtml = imageFiles.map(function (_, dIdx) {
                        return '<span class="landing-carousel-dot ' + (dIdx === 0 ? 'active' : '') + '" onclick="window.goLandingSlide(\'' + safePostId + '\', ' + dIdx + ')"></span>';
                    }).join('');

                    var navControls = '<button type="button" class="landing-carousel-btn landing-carousel-prev" onclick="window.prevLandingSlide(\'' + safePostId + '\', ' + imageFiles.length + ')">‹</button>' +
                        '<button type="button" class="landing-carousel-btn landing-carousel-next" onclick="window.nextLandingSlide(\'' + safePostId + '\', ' + imageFiles.length + ')">›</button>' +
                        '<div class="landing-carousel-dots" id="dots_' + safePostId + '">' + dotsHtml + '</div>';

                    carouselHtml = '<div class="landing-carousel-wrapper" id="carousel_' + safePostId + '">' +
                        '<div class="landing-carousel-slides" id="slides_' + safePostId + '">' + slidesHtml + '</div>' +
                        navControls +
                        '</div>';

                    window.landingCarouselState[safePostId] = {
                        currentSlide: 0,
                        total: imageFiles.length,
                        timer: null
                    };

                    setTimeout(function () {
                        window.startLandingAutoSlide(safePostId, imageFiles.length);
                    }, 500);
                }

                var attachmentHtml = '';
                if (otherFiles.length > 0) {
                    attachmentHtml = '<div style="margin-top:14px; display:flex; flex-wrap:wrap; gap:8px;">' +
                        otherFiles.map(function (f) {
                            if (f.type === 'video') {
                                return '<button type="button" class="landing-attachment-chip" onclick="window.openPhotoViewerModal(\'' + f.url + '\', \'Video Informasi Amartha\')">🎥 Putar Video Terlampir</button>';
                            } else if (f.type === 'audio') {
                                return '<button type="button" class="landing-attachment-chip" onclick="window.openPhotoViewerModal(\'' + f.url + '\', \'Rekaman Suara / Audio Terlampir\')">🎙️ Putar Audio Terlampir</button>';
                            } else {
                                return '<a href="' + f.url + '" target="_blank" class="landing-attachment-chip">📄 Buka Berkas / Dokumen Terlampir ↗</a>';
                            }
                        }).join('') +
                        '</div>';
                }

                var actionButtons = '';
                if (canEdit) {
                    actionButtons = '<div class="landing-post-actions">' +
                        '<button type="button" class="btn-post-action-edit" onclick="window.openLandingPostModal(\'' + post.id + '\')">✏️ Edit Informasi</button>' +
                        '<button type="button" class="btn-post-action-delete" onclick="window.deleteLandingPost(\'' + post.id + '\')">🗑️ Hapus</button>' +
                        '</div>';
                }

                var urgentBadge = '';
                var cardStyle = 'margin-bottom: 20px;';
                if (isPinned || post.type === 'URGENT' || post.isUrgent) {
                    urgentBadge = '<span class="landing-urgent-badge">🚨 PENGUMUMAN URGENT REGIONAL (HIGHLIGHT)</span> ';
                    cardStyle = 'border: 2px solid #7c3aed; box-shadow: 0 4px 15px rgba(124, 58, 237, 0.15); margin-bottom: 20px;';
                }

                return '<div class="landing-post-card" id="post_card_' + post.id + '" style="' + cardStyle + '">' +
                    '<div class="landing-post-meta">' +
                    '<div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">' +
                    urgentBadge +
                    '<span class="landing-post-area-badge">📍 ' + (post.area || 'Regional') + '</span>' +
                    '</div>' +
                    '<div class="landing-post-author-time">' +
                    '<span>👤 ' + (post.authorRole ? post.authorRole + ' ' : '') + (post.authorName || 'Pengelola') + '</span>' +
                    '<span>•</span>' +
                    '<span>🕒 ' + (post.createdAt || '-') + ' WITA</span>' +
                    '</div>' +
                    '</div>' +
                    '<h3 class="landing-post-title">' + (post.title || '') + '</h3>' +
                    (post.content ? '<div class="landing-post-content">' + post.content + '</div>' : '') +
                    carouselHtml +
                    attachmentHtml +
                    actionButtons +
                    '</div>';
            }

            var htmlContent = displayCards.map(function (item) {
                return renderSinglePostCard(item.post, item.isPinned);
            }).join('');

            newsListEl.innerHTML = htmlContent;
        }
    };

    // Carousel Slider Handlers
    window.goLandingSlide = function (safePostId, sIdx) {
        var slidesEl = document.getElementById('slides_' + safePostId);
        var dotsEl = document.getElementById('dots_' + safePostId);
        if (!slidesEl) return;

        var state = window.landingCarouselState[safePostId];
        if (!state) return;

        state.currentSlide = sIdx;
        slidesEl.style.transform = 'translateX(-' + (sIdx * 100) + '%)';

        if (dotsEl) {
            dotsEl.querySelectorAll('.landing-carousel-dot').forEach(function (dot, i) {
                dot.classList.toggle('active', i === sIdx);
            });
        }
    };

    window.nextLandingSlide = function (safePostId, total) {
        var state = window.landingCarouselState[safePostId];
        if (!state) return;
        var nextIdx = (state.currentSlide + 1) % total;
        window.goLandingSlide(safePostId, nextIdx);
    };

    window.prevLandingSlide = function (safePostId, total) {
        var state = window.landingCarouselState[safePostId];
        if (!state) return;
        var prevIdx = (state.currentSlide - 1 + total) % total;
        window.goLandingSlide(safePostId, prevIdx);
    };

    window.startLandingAutoSlide = function (safePostId, total) {
        var state = window.landingCarouselState[safePostId];
        if (!state) return;
        if (state.timer) clearInterval(state.timer);
        state.timer = setInterval(function () {
            window.nextLandingSlide(safePostId, total);
        }, 4500);
    };

    window.openLandingImageViewer = function (imgUrl, caption) {
        var modal = document.getElementById('modalLandingImageViewer');
        var fullImg = document.getElementById('landingFullImage');
        var capEl = document.getElementById('landingFullImageCaption');
        if (modal && fullImg) {
            fullImg.src = imgUrl;
            if (capEl) capEl.textContent = caption || '';
            modal.style.display = 'flex';
        }
    };

    window.closeLandingImageViewer = function () {
        var modal = document.getElementById('modalLandingImageViewer');
        if (modal) modal.style.display = 'none';
    };

    // Handler Preview Flyer Regional
    window.openRegionalFlyerPreview = function () {
        if (window.currentRegionalFlyerUrl) {
            window.openLandingImageViewer(window.currentRegionalFlyerUrl, window.currentRegionalFlyerTitle || 'Pencapaian Terbaik Regional');
        }
    };

    // REVISI BATCH 3 POINT 2 & 4: Modal Khusus Role 1-RM untuk Update Pencapaian & Upload Flyer Regional
    window.openRegionalAchievementModal = function () {
        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var isRm = (role === '1-RM' || role === 'Editor' || role === 'Admin');
        if (!isRm) {
            window.showToast('⚠️ Akses Ditolak: Hanya Role 1-RM yang diizinkan memperbarui Pencapaian & Flyer Regional!');
            return;
        }

        var posts = window.landingPosts || [];
        var achPost = posts.find(function (p) {
            return (p.type === 'PENCAPAIAN' || p.type === 'URGENT' || String(p.area).toLowerCase() === 'semua area' || p.authorRole === '1-RM') && Array.isArray(p.images) && p.images.length > 0;
        });

        window.openLandingPostModal(achPost ? achPost.id : null);

        var typeEl = document.getElementById('landingPostType');
        var areaEl = document.getElementById('landingPostArea');
        var modalTitle = document.getElementById('landingPostModalTitle');
        if (typeEl) {
            typeEl.value = 'PENCAPAIAN';
        }
        if (areaEl) {
            areaEl.value = 'Semua Area';
            areaEl.disabled = false;
        }
        if (modalTitle) {
            modalTitle.textContent = '🏆 Update Flyer & Arahan Pencapaian Regional (Khusus RM)';
        }
    };

    // Modal Form & Multi-Format Upload Handlers (Gambar, Video, Audio, Dokumen)
    window.openLandingPostModal = function (editId) {
        var modal = document.getElementById('modalLandingPost');
        var titleEl = document.getElementById('landingPostModalTitle');
        var editIdEl = document.getElementById('landingPostEditId');
        var typeEl = document.getElementById('landingPostType');
        var areaEl = document.getElementById('landingPostArea');
        var postTitleEl = document.getElementById('landingPostTitle');
        var contentEl = document.getElementById('landingPostContent');
        var previewEl = document.getElementById('landingPostImagePreviews');
        var areaNotice = document.getElementById('landingPostAreaNotice');
        var urgentEl = document.getElementById('landingPostIsUrgent');

        window.landingPendingImages = [];
        if (previewEl) previewEl.innerHTML = '';
        if (urgentEl) urgentEl.checked = false;

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var isAm = (role === '2-AM');
        var isRm = (role === '1-RM' || role === 'Editor' || role === 'Admin');
        var userArea = window.currentUser ? (window.currentUser.area || 'Bone Bolango') : 'Bone Bolango';

        // REVISI BATCH 4 POINT 1: Pilihan Urgent HANYA untuk Role 1-RM
        var urgentWrap = document.getElementById('landingPostUrgentWrapper');
        if (urgentWrap) {
            urgentWrap.style.display = isRm ? 'block' : 'none';
        }
        if (!isRm && urgentEl) {
            urgentEl.checked = false;
        }

        // RBAC Form Modal
        if (isAm) {
            if (areaEl) {
                areaEl.value = userArea;
                areaEl.disabled = true;
            }
            if (areaNotice) {
                areaNotice.style.display = 'block';
                areaNotice.textContent = '*Role 2-AM dikunci otomatis untuk Area ' + userArea + '.';
            }
            if (typeEl) {
                var optPencapaian = typeEl.querySelector('option[value="PENCAPAIAN"]');
                if (optPencapaian) optPencapaian.style.display = 'none';
                typeEl.value = 'BERITA';
            }
        } else if (areaEl) {
            areaEl.disabled = false;
            if (areaNotice) areaNotice.style.display = 'none';
            if (typeEl) {
                var optPencapaian = typeEl.querySelector('option[value="PENCAPAIAN"]');
                if (optPencapaian) optPencapaian.style.display = 'block';
            }
        }

        if (editId) {
            var post = (window.landingPosts || []).find(function (p) { return p.id === editId; });
            if (post) {
                if (titleEl) titleEl.textContent = '✏️ Edit Konten Beranda';
                if (editIdEl) editIdEl.value = post.id;
                if (typeEl) typeEl.value = (post.type === 'URGENT') ? 'BERITA' : (post.type || 'BERITA');
                if (areaEl && !isAm) areaEl.value = post.area || 'Semua Area';
                if (postTitleEl) postTitleEl.value = (post.title || '').replace(/^🚨\s*/, '');
                if (contentEl) contentEl.value = post.content || '';
                if (urgentEl) {
                    urgentEl.checked = (post.type === 'URGENT' || post.isUrgent || (post.title && post.title.indexOf('🚨') !== -1));
                }

                if (Array.isArray(post.images)) {
                    post.images.forEach(function (imgUrl) {
                        window.landingPendingImages.push(imgUrl);
                    });
                    window.renderLandingImagePreviews();
                }
            }
        } else {
            if (titleEl) titleEl.textContent = isAm ? ('➕ Buat Berita Area ' + userArea) : '➕ Buat Info / Update Pencapaian';
            if (editIdEl) editIdEl.value = '';
            if (typeEl) typeEl.value = 'BERITA';
            if (postTitleEl) postTitleEl.value = '';
            if (contentEl) contentEl.value = '';
        }

        if (modal) modal.style.display = 'flex';
    };

    window.closeLandingPostModal = function () {
        var modal = document.getElementById('modalLandingPost');
        if (modal) modal.style.display = 'none';
    };

    window.onLandingPostTypeChange = function () {
        // Tipe postingan switch handler
    };

    window.handleLandingImagesSelected = function (event) {
        var files = event.target.files;
        if (!files || files.length === 0) return;

        window.showGlobalLoader('Membaca berkas terpilih...');
        var count = files.length;
        var loaded = 0;

        for (var i = 0; i < files.length; i++) {
            (function (file) {
                var reader = new FileReader();
                reader.onload = function (e) {
                    window.landingPendingImages.push({
                        name: file.name,
                        base64: e.target.result
                    });
                    loaded++;
                    if (loaded >= count) {
                        window.hideGlobalLoader();
                        window.renderLandingImagePreviews();
                    }
                };
                reader.readAsDataURL(file);
            })(files[i]);
        }
    };

    window.renderLandingImagePreviews = function () {
        var previewEl = document.getElementById('landingPostImagePreviews');
        if (!previewEl) return;

        previewEl.innerHTML = window.landingPendingImages.map(function (item, idx) {
            var isObj = (typeof item === 'object');
            var src = isObj ? item.base64 : item;
            var name = isObj ? (item.name || 'Berkas') : 'Berkas ' + (idx + 1);
            var lower = (name + ' ' + src).toLowerCase();

            if (lower.indexOf('video') !== -1 || lower.indexOf('.mp4') !== -1 || lower.indexOf('.webm') !== -1) {
                return '<div class="landing-thumb-box" style="display:flex;flex-direction:column;align-items:center;justify-content:center;background:#1e293b;color:white;font-size:9.5px;text-align:center;padding:4px;word-break:break-all;">' +
                    '<span style="font-size:16px;">🎥</span><span>' + name.substring(0, 12) + '...</span>' +
                    '<button type="button" class="landing-thumb-remove" onclick="window.removeLandingImagePreview(' + idx + ')">✕</button>' +
                    '</div>';
            }
            if (lower.indexOf('audio') !== -1 || lower.indexOf('.mp3') !== -1 || lower.indexOf('.m4a') !== -1 || lower.indexOf('.wav') !== -1) {
                return '<div class="landing-thumb-box" style="display:flex;flex-direction:column;align-items:center;justify-content:center;background:#0f766e;color:white;font-size:9.5px;text-align:center;padding:4px;word-break:break-all;">' +
                    '<span style="font-size:16px;">🎙️</span><span>' + name.substring(0, 12) + '...</span>' +
                    '<button type="button" class="landing-thumb-remove" onclick="window.removeLandingImagePreview(' + idx + ')">✕</button>' +
                    '</div>';
            }
            if (lower.indexOf('pdf') !== -1 || lower.indexOf('.doc') !== -1 || lower.indexOf('.xls') !== -1 || lower.indexOf('officedocument') !== -1) {
                return '<div class="landing-thumb-box" style="display:flex;flex-direction:column;align-items:center;justify-content:center;background:#b45309;color:white;font-size:9.5px;text-align:center;padding:4px;word-break:break-all;">' +
                    '<span style="font-size:16px;">📄</span><span>' + name.substring(0, 12) + '...</span>' +
                    '<button type="button" class="landing-thumb-remove" onclick="window.removeLandingImagePreview(' + idx + ')">✕</button>' +
                    '</div>';
            }

            return '<div class="landing-thumb-box">' +
                '<img src="' + src + '" alt="Preview ' + (idx + 1) + '" />' +
                '<button type="button" class="landing-thumb-remove" onclick="window.removeLandingImagePreview(' + idx + ')">✕</button>' +
                '</div>';
        }).join('');
    };

    window.removeLandingImagePreview = function (idx) {
        window.landingPendingImages.splice(idx, 1);
        window.renderLandingImagePreviews();
    };

    window.submitLandingPostForm = function (event) {
        event.preventDefault();

        var editId = document.getElementById('landingPostEditId') ? document.getElementById('landingPostEditId').value : '';
        var type = document.getElementById('landingPostType') ? document.getElementById('landingPostType').value : 'BERITA';
        var areaSelect = document.getElementById('landingPostArea');
        var area = areaSelect ? areaSelect.value : 'Semua Area';
        var title = document.getElementById('landingPostTitle') ? document.getElementById('landingPostTitle').value.trim() : '';
        var content = document.getElementById('landingPostContent') ? document.getElementById('landingPostContent').value.trim() : '';
        var urgentCheckbox = document.getElementById('landingPostIsUrgent');
        var isUrgent = urgentCheckbox ? urgentCheckbox.checked : false;

        var role = window.currentUser ? String(window.currentUser.role || '').trim() : '';
        var isAm = (role === '2-AM');
        var isRm = (role === '1-RM' || role === 'Editor' || role === 'Admin');

        // REVISI BATCH 4 POINT 1: Validasi ketat sisi client untuk postingan urgent
        if (!isRm) {
            isUrgent = false;
            if (type === 'URGENT') type = 'BERITA';
        } else if (isUrgent) {
            type = 'URGENT';
        }

        // REVISI BATCH 3 POINT 2: RM fokus pada update kata-kata motivasi dan upload foto tanpa angka manual
        var repRate = '-';
        var loanPaid = '-';

        // RBAC Validasi AM
        if (isAm && window.currentUser && window.currentUser.area) {
            area = window.currentUser.area;
            type = 'BERITA'; // AM hanya boleh update Berita
        }

        if (!title) {
            window.showLargeAlert('Validasi', 'Judul informasi wajib diisi!', false);
            return;
        }

        var existingUrls = [];
        var newBase64s = [];

        window.landingPendingImages.forEach(function (item) {
            if (typeof item === 'string') existingUrls.push(item);
            else if (typeof item === 'object' && item.base64) newBase64s.push(item);
        });

        window.showGlobalLoader('Menyimpan konten ke database...');

        var payload = {
            id: editId,
            type: type,
            isUrgent: isUrgent,
            area: area,
            title: title,
            content: content,
            repaymentRate: repRate,
            loanPaid: loanPaid,
            existingImages: existingUrls,
            imagesBase64: newBase64s
        };

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.saveLandingPagePost === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success') {
                    window.showLargeAlert('Berhasil', res.message, true);
                    window.closeLandingPostModal();
                    window.loadLandingPageContent(true);
                } else {
                    window.showLargeAlert('Gagal Menyimpan', (res ? res.message : 'Terjadi kendala'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.showLargeAlert('Error', err.toString(), false);
            }).saveLandingPagePost(payload, window.currentUser);
        } else {
            window.hideGlobalLoader();
            window.showLargeAlert('Info', 'Simulasi tersimpan lokal.', true);
            window.closeLandingPostModal();
        }
    };

    window.deleteLandingPost = function (postId) {
        if (!confirm('Apakah Anda yakin ingin menghapus postingan informasi ini?')) return;

        window.showGlobalLoader('Menghapus postingan...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.deleteLandingPagePost === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success') {
                    window.showToast('✓ Postingan berhasil dihapus.');
                    window.loadLandingPageContent(true);
                } else {
                    window.showLargeAlert('Gagal', (res ? res.message : 'Kendala sistem'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.showLargeAlert('Error', err.toString(), false);
            }).deleteLandingPagePost(postId, window.currentUser);
        }
    };

    /* ============================================================================
     * MODUL BAHAN KUNJUNGAN: KUNJUNGAN PLAN (RENCANA KUNJUNGAN HARIAN & HISTORIS)
     * ============================================================================
     */

    window.kunjunganPlanState = {
        allRows: [],
        items: [],
        filteredItems: [],
        summary: { totalPlan: 0, totalPlafond: 0, sudahDikunjungi: 0, belumDikunjungi: 0, berhasilProses: 0, sedangProses: 0, tidakProses: 0, persenVisit: '0.0' },
        bpMetrics: [],
        leadsCache: {},
        bpListCache: {},
        currentDatePreset: 'today',
        activeSummaryTier: 'area',
        pendingDeleteId: null,
        selectedDate: (function () {
            var d = new Date();
            var y = d.getFullYear();
            var m = String(d.getMonth() + 1).padStart(2, '0');
            var day = String(d.getDate()).padStart(2, '0');
            return y + '-' + m + '-' + day;
        })(),
        isLoaded: false
    };

    window.formatCurrencyInput = function (input) {
        if (!input) return;
        var val = String(input.value || '').replace(/[^0-9]/g, '');
        if (!val) {
            input.value = '';
            return;
        }
        input.value = parseInt(val, 10).toLocaleString('id-ID');
    };

    window.selectSelectOptionInsensitive = function (selEl, targetVal) {
        if (!selEl || !targetVal) return false;
        var normTarget = String(targetVal).trim().toLowerCase();
        for (var i = 0; i < selEl.options.length; i++) {
            if (String(selEl.options[i].value || '').trim().toLowerCase() === normTarget) {
                selEl.value = selEl.options[i].value;
                return true;
            }
        }
        return false;
    };

    window.populatePlanFilterDropdowns = function () {
        var user = window.currentUser || {};
        var role = String(user.role || '').trim();
        var uArea = String(user.area || '').trim().toLowerCase();
        var uPoint = String(user.point || '').trim().toLowerCase();

        var selArea = document.getElementById('filterPlanArea');
        var selPoint = document.getElementById('filterPlanPoint');

        if (selArea) {
            var areaMap = {};
            (window.masterPointsList || []).forEach(function (p) {
                if (p.area && p.area !== '-') areaMap[String(p.area).trim()] = true;
            });
            if (role === '2-AM' && user.area && !areaMap[String(user.area).trim()]) {
                areaMap[String(user.area).trim()] = true;
            }
            var areaList = Object.keys(areaMap).sort();
            var curAreaVal = selArea.value;
            selArea.innerHTML = '<option value="">Semua Area</option>' + areaList.map(function (a) {
                return '<option value="' + a + '">' + a + '</option>';
            }).join('');
            if (role === '2-AM' && user.area) {
                window.selectSelectOptionInsensitive(selArea, user.area);
                selArea.disabled = true;
            } else if (curAreaVal) {
                window.selectSelectOptionInsensitive(selArea, curAreaVal);
            }
        }

        if (selPoint) {
            var filteredPts = (window.masterPointsList || []).filter(function (p) {
                if (!p.point || p.point === '-') return false;
                if (role === '2-AM' && uArea && p.area && String(p.area).trim().toLowerCase() !== uArea) return false;
                if ((role === '3-BM' || role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer') && uPoint) {
                    return String(p.point).trim().toLowerCase() === uPoint;
                }
                return true;
            }).map(function (p) { return String(p.point).trim(); }).sort();
            if ((role === '3-BM' || role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer') && user.point && filteredPts.length === 0) {
                filteredPts.push(String(user.point).trim());
            }

            var curPtVal = selPoint.value;
            selPoint.innerHTML = '<option value="">Semua Point</option>' + filteredPts.map(function (pt) {
                return '<option value="' + pt + '">' + pt + '</option>';
            }).join('');

            if ((role === '3-BM' || role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer') && user.point) {
                window.selectSelectOptionInsensitive(selPoint, user.point);
                selPoint.disabled = true;
            } else if (curPtVal) {
                window.selectSelectOptionInsensitive(selPoint, curPtVal);
            }
        }
    };

    window.loadKunjunganPlan = function (forceRefresh) {
        if (!window.populatePlanFilterDropdowns) return;
        window.populatePlanFilterDropdowns();

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getMasterPoints === 'function') {
            google.script.run.withSuccessHandler(function (pts) {
                if (pts && pts.length > 0) {
                    window.masterPointsList = pts;
                    window.populatePlanFilterDropdowns();
                }
            }).getMasterPoints();
        }

        var dateInput = document.getElementById('filterPlanDate');
        if (dateInput && !dateInput.value) {
            dateInput.value = window.kunjunganPlanState.selectedDate;
        }

        // Jika data sudah dimuat di browser dan bukan forceRefresh, filter langsung di memori client (0ms!)
        if (!forceRefresh && window.kunjunganPlanState.isLoaded && window.kunjunganPlanState.allRows && window.kunjunganPlanState.allRows.length > 0) {
            window.applyPlanFilters();
            return;
        }

        var user = window.currentUser || {};
        var role = String(user.role || '').trim();
        var selArea = document.getElementById('filterPlanArea');
        var selPoint = document.getElementById('filterPlanPoint');

        var filterArea = selArea ? selArea.value : '';
        var filterPoint = selPoint ? selPoint.value : '';
        var filterBP = (role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer') ? (user.name || user.nik) : '';

        window.showGlobalLoader('Memuat data Kunjungan Plan...');
        if (forceRefresh) window.__zettBypassSwrOnce = true;

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getKunjunganPlanData === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success') {
                    window.kunjunganPlanState.allRows = res.rows || [];
                    window.kunjunganPlanState.items = res.rows || [];
                    window.kunjunganPlanState.summary = res.summary || {};
                    window.kunjunganPlanState.bpMetrics = res.bpMetrics || [];
                    window.kunjunganPlanState.isLoaded = true;

                    window.applyPlanFilters();
                } else {
                    window.showLargeAlert('Gagal', (res ? res.message : 'Kendala server memuat plan'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.showLargeAlert('Error', 'Gagal memuat Kunjungan Plan: ' + err.toString(), false);
            }).getKunjunganPlanData(window.currentUser, 'all', filterPoint, filterArea, filterBP);
        } else {
            window.hideGlobalLoader();
            window.showLargeAlert('Offline Simulation', 'Mode simulasi offline (Google Script Run tidak tersedia).', true);
        }
    };

    window.updateKunjunganPlanKpiCards = function (summary) {
        var s = summary || {};
        var totalPlan = s.totalPlan || 0;
        var totalPlafond = s.totalPlafond || 0;
        var sudah = s.sudahDikunjungi || 0;
        var belum = s.belumDikunjungi || 0;
        var cair = s.berhasilProses || 0;
        var sedang = s.sedangProses || 0;
        var gagal = s.tidakProses || 0;
        var realDone = s.realisasiDone || 0;
        var realTidak = s.tidakRealisasi || 0;
        var pct = s.persenVisit || (totalPlan > 0 ? ((sudah / totalPlan) * 100).toFixed(1) : '0.0');

        var elTotal = document.getElementById('kpPlanTotalMitra');
        var elPlafond = document.getElementById('kpPlanTotalPlafond');
        var elSudah = document.getElementById('kpPlanSudahVisit');
        var elPct = document.getElementById('kpPlanPersenVisit');
        var elBelum = document.getElementById('kpPlanBelumVisit');
        var elDone = document.getElementById('kpPlanRealDoneCount');
        var elTidak = document.getElementById('kpPlanRealTidakCount');
        var elCair = document.getElementById('kpPlanBerhasilCair');
        var elDetail = document.getElementById('kpPlanStatusProsesDetail');

        if (elTotal) elTotal.textContent = totalPlan + ' Mitra';
        if (elPlafond) elPlafond.textContent = 'Target Plafond: Rp ' + Number(totalPlafond).toLocaleString('id-ID');
        if (elSudah) elSudah.textContent = sudah + ' Mitra';
        if (elPct) elPct.textContent = pct + '% dari total plan';
        if (elBelum) elBelum.textContent = belum + ' Mitra';
        if (elDone) elDone.textContent = realDone + ' Mitra';
        if (elTidak) elTidak.textContent = realTidak + ' Mitra';
        if (elCair) elCair.textContent = cair + ' Mitra';
        if (elDetail) elDetail.textContent = realDone + ' Done Real • ' + realTidak + ' Tidak Real • ' + sedang + ' Sedang Proses';
    };

    window.changePlanDate = function (dateVal) {
        window.kunjunganPlanState.selectedDate = dateVal;
        window.kunjunganPlanState.currentDatePreset = 'custom';
        window.highlightPlanPresetButtons('');
        window.applyPlanFilters(); // Filter instan di client tanpa loading!
    };

    window.setPlanDatePreset = function (preset) {
        window.kunjunganPlanState.currentDatePreset = preset;
        window.highlightPlanPresetButtons(preset);

        var dateInput = document.getElementById('filterPlanDate');
        var d = new Date();

        if (preset === 'today') {
            var y = d.getFullYear();
            var m = String(d.getMonth() + 1).padStart(2, '0');
            var day = String(d.getDate()).padStart(2, '0');
            window.kunjunganPlanState.selectedDate = y + '-' + m + '-' + day;
            if (dateInput) dateInput.value = window.kunjunganPlanState.selectedDate;
        } else if (preset === 'yesterday') {
            d.setDate(d.getDate() - 1);
            var y = d.getFullYear();
            var m = String(d.getMonth() + 1).padStart(2, '0');
            var day = String(d.getDate()).padStart(2, '0');
            window.kunjunganPlanState.selectedDate = y + '-' + m + '-' + day;
            if (dateInput) dateInput.value = window.kunjunganPlanState.selectedDate;
        } else if (preset === 'all') {
            window.kunjunganPlanState.selectedDate = '';
            if (dateInput) dateInput.value = '';
        }

        window.applyPlanFilters(); // Filter instan di client tanpa loading!
    };

    window.highlightPlanPresetButtons = function (activePreset) {
        var bToday = document.getElementById('btnPlanToday');
        var bYest = document.getElementById('btnPlanYesterday');
        var bAll = document.getElementById('btnPlanAllDates');

        if (bToday) bToday.classList.toggle('active', activePreset === 'today');
        if (bYest) bYest.classList.toggle('active', activePreset === 'yesterday');
        if (bAll) bAll.classList.toggle('active', activePreset === 'all');
    };

    window.resetPlanFilters = function () {
        window.setPlanDatePreset('today');

        var selArea = document.getElementById('filterPlanArea');
        var selPoint = document.getElementById('filterPlanPoint');
        var selVisit = document.getElementById('filterPlanVisitStatus');
        var selCair = document.getElementById('filterPlanCairStatus');
        var searchInput = document.getElementById('filterPlanSearch');

        if (selArea && !selArea.disabled) selArea.value = '';
        if (selPoint && !selPoint.disabled) selPoint.value = '';
        if (selVisit) selVisit.value = 'all';
        if (selCair) selCair.value = 'all';
        if (searchInput) searchInput.value = '';

        window.applyPlanFilters();
        window.showToast('✓ Filter Kunjungan Plan direset ke default.');
    };

    window.applyPlanFilters = function () {
        var allItems = window.kunjunganPlanState.allRows || window.kunjunganPlanState.items || [];
        var selArea = document.getElementById('filterPlanArea');
        var selPoint = document.getElementById('filterPlanPoint');
        var selVisit = document.getElementById('filterPlanVisitStatus');
        var selCair = document.getElementById('filterPlanCairStatus');
        var searchInput = document.getElementById('filterPlanSearch');

        var fArea = selArea ? selArea.value.toLowerCase().trim() : '';
        var fPoint = selPoint ? selPoint.value.toLowerCase().trim() : '';
        var fVisit = selVisit ? selVisit.value : 'all';
        var fCair = selCair ? selCair.value : 'all';
        var fQuery = searchInput ? searchInput.value.toLowerCase().trim() : '';

        var targetDate = window.kunjunganPlanState.selectedDate || '';
        var isAllDates = (window.kunjunganPlanState.currentDatePreset === 'all' || !targetDate);
        var normPlanDateIso = function (val) {
            var s = String(val || '').trim();
            if (!s) return '';
            if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.substring(0, 10);
            var m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
            if (m) return m[3] + '-' + m[2].padStart(2, '0') + '-' + m[1].padStart(2, '0');
            return s;
        };

        var filtered = allItems.filter(function (it) {
            if (!it || (it.status && String(it.status).toLowerCase() === 'deleted')) return false;
            if (!isAllDates) {
                var rowDate = normPlanDateIso(it.dateIso || it.tanggal || '');
                if (rowDate && rowDate !== targetDate) return false;
            }

            if (fArea && String(it.area || '').toLowerCase().trim() !== fArea) return false;
            if (fPoint && String(it.point || '').toLowerCase().trim() !== fPoint) return false;

            if (fVisit === 'sudah' && !it.isVisited) return false;
            if (fVisit === 'belum' && it.isVisited) return false;

            if (fCair !== 'all') {
                var cat = String(it.kpDailyCategory || '');
                if (cat !== fCair) return false;
            }

            if (fQuery) {
                var matchName = String(it.namaMitra || '').toLowerCase().indexOf(fQuery) !== -1;
                var matchBp = String(it.namaBp || '').toLowerCase().indexOf(fQuery) !== -1;
                var matchMajelis = String(it.namaMajelis || '').toLowerCase().indexOf(fQuery) !== -1;
                var matchLoan = String(it.idLoan || '').toLowerCase().indexOf(fQuery) !== -1;
                var matchCust = String(it.customerNumber || '').toLowerCase().indexOf(fQuery) !== -1;
                if (!matchName && !matchBp && !matchMajelis && !matchLoan && !matchCust) return false;
            }

            return true;
        });

        // Hitung metrik dinamis secara instan di browser (0ms)
        var totalPlan = filtered.length;
        var totalPlafond = 0;
        var sudah = 0;
        var belum = 0;
        var cair = 0;
        var sedang = 0;
        var gagal = 0;
        var realDone = 0;
        var realTidak = 0;
        var realBelum = 0;

        filtered.forEach(function (it) {
            totalPlafond += Number(it.estimasiPlafond || 0);
            if (it.isVisited) sudah++; else belum++;
            var cat = String(it.kpDailyCategory || '');
            if (cat === 'Berhasil') cair++;
            else if (cat === 'Sedang') sedang++;
            else if (cat === 'Gagal') gagal++;

            var stR = String(it.statusRealisasi || '').toLowerCase();
            if (stR.indexOf('done') !== -1 || stR.indexOf('deal') !== -1 || stR.indexOf('berhasil') !== -1) realDone++;
            else if (stR.indexOf('tidak') !== -1 || stR.indexOf('gagal') !== -1 || stR.indexOf('batal') !== -1) realTidak++;
            else realBelum++;
        });

        var pct = totalPlan > 0 ? ((sudah / totalPlan) * 100).toFixed(1) : '0.0';

        var dynamicSummary = {
            totalPlan: totalPlan,
            totalPlafond: totalPlafond,
            sudahDikunjungi: sudah,
            belumDikunjungi: belum,
            berhasilProses: cair,
            sedangProses: sedang,
            tidakProses: gagal,
            realisasiDone: realDone,
            tidakRealisasi: realTidak,
            belumFeedback: realBelum,
            persenVisit: pct
        };

        window.updateKunjunganPlanKpiCards(dynamicSummary);
        window.kunjunganPlanState.filteredItems = filtered;
        window.kunjunganPlanState.filteredData = filtered;
        window.kunjunganPlanState.items = filtered;
        window.renderKunjunganPlanTable(filtered);
    };

    window.renderKunjunganPlanTable = function (items) {
        var tbody = document.getElementById('kunjunganPlanTableBody');
        if (!tbody) return;

        if (!items || items.length === 0) {
            tbody.innerHTML = '<tr><td colspan="14" class="empty" style="text-align:center; padding:30px; color:var(--text-muted); font-size:12px;">' +
                'Tidak ada data Rencana Kunjungan (Plan) yang sesuai dengan filter.' +
                '</td></tr>';
            window.renderPlanPaginationBar(0, 1, 1, 20, 0, 0);
            return;
        }

        var user = window.currentUser || {};
        var role = String(user.role || '').trim();
        var isPrivileged = (role === '1-RM' || role === '2-AM' || role === '3-BM' || role.indexOf('Admin') !== -1);
        var uName = String(user.name || '').trim().toLowerCase();
        var uNik = String(user.nik || '').trim();

        // LOGIKA PAGINASI (20, 50, 100, SEMUA DATA)
        var totalCount = items.length;
        var pSize = window.kunjunganPlanState.pageSize || 20;
        var curPage = window.kunjunganPlanState.currentPage || 1;

        var displayItems = items;
        var startIdx = 0;

        if (pSize !== 'all') {
            var numSize = parseInt(pSize, 10) || 20;
            var totalPages = Math.ceil(totalCount / numSize) || 1;
            if (curPage > totalPages) curPage = totalPages;
            if (curPage < 1) curPage = 1;
            window.kunjunganPlanState.currentPage = curPage;

            startIdx = (curPage - 1) * numSize;
            var endIdx = startIdx + numSize;
            displayItems = items.slice(startIdx, endIdx);

            window.renderPlanPaginationBar(totalCount, curPage, totalPages, numSize, startIdx + 1, Math.min(endIdx, totalCount));
        } else {
            window.kunjunganPlanState.currentPage = 1;
            window.renderPlanPaginationBar(totalCount, 1, 1, totalCount, 1, totalCount);
        }

        // Hitung riwayat frekuensi Plan & Tidak Realisasi per Mitra secara dinamis dari seluruh baris aktif
        var clientMitraHistory = {};
        var addClientHist = function (key, pid, isGagal) {
            if (!key) return;
            if (!clientMitraHistory[key]) clientMitraHistory[key] = { plans: {}, gagal: {} };
            clientMitraHistory[key].plans[pid] = true;
            if (isGagal) clientMitraHistory[key].gagal[pid] = true;
        };
        (window.kunjunganPlanState.allRows || []).forEach(function (ar) {
            if (ar.status && String(ar.status).toLowerCase() === 'deleted') return;
            var sReal = String(ar.statusRealisasi || '').toLowerCase();
            var isG = (sReal.indexOf('tidak') !== -1 || sReal.indexOf('gagal') !== -1 || sReal.indexOf('batal') !== -1);
            var hLoan = String(ar.idLoan || '').replace(/[^0-9]/g, '');
            var hCust = String(ar.customerNumber || '').replace(/[^0-9]/g, '');
            var hName = String(ar.namaMitra || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
            var hPt = String(ar.point || '').trim().toLowerCase();
            var pid = ar.idPlan || (ar.tanggal + '_' + hName);
            if (hLoan && !/^0+$/.test(hLoan)) addClientHist('LOAN_' + hLoan, pid, isG);
            if (hCust && !/^0+$/.test(hCust)) addClientHist('CUST_' + hCust, pid, isG);
            if (hName) addClientHist('NAME_' + hPt + '_' + hName, pid, isG);
        });

        var html = displayItems.map(function (row, idx) {
            var tglDisplay = row.tanggal || '-';

            // Gabungkan riwayat plan client & server agar langsung akurat real-time
            var mPlans = {};
            var mGagal = {};
            var mergeClientHist = function (key) {
                var obj = clientMitraHistory[key];
                if (!obj) return;
                Object.keys(obj.plans).forEach(function (k) { mPlans[k] = true; });
                Object.keys(obj.gagal).forEach(function (k) { mGagal[k] = true; });
            };
            var rLoanCln = String(row.idLoan || '').replace(/[^0-9]/g, '');
            var rCustCln = String(row.customerNumber || '').replace(/[^0-9]/g, '');
            var rNameCln = String(row.namaMitra || '').trim().toLowerCase().replace(/[^a-z0-9]/g, '');
            var rPtCln = String(row.point || '').trim().toLowerCase();
            if (rLoanCln && !/^0+$/.test(rLoanCln)) mergeClientHist('LOAN_' + rLoanCln);
            if (rCustCln && !/^0+$/.test(rCustCln)) mergeClientHist('CUST_' + rCustCln);
            if (rNameCln) mergeClientHist('NAME_' + rPtCln + '_' + rNameCln);
            var totalPlanFreq = Math.max(row.mitraPlanCount || 0, Object.keys(mPlans).length, 1);
            var totalGagalFreq = Math.max(row.mitraTidakRealisasiCount || 0, Object.keys(mGagal).length, 0);

            var repeatPlanBadge = '';
            if (totalPlanFreq >= 2) {
                if (totalGagalFreq > 0) {
                    repeatPlanBadge = '<div style="margin-top:3px;"><span class="badge" style="background:#fee2e2; color:#b91c1c; border:1px solid #fecaca; font-size:9.5px; font-weight:750;" title="Mitra sudah masuk ke dalam plan sebanyak ' + totalPlanFreq + ' kali (' + totalGagalFreq + 'x Tidak Realisasi)">⚠️ Masuk ' + totalPlanFreq + 'x Plan (' + totalGagalFreq + 'x Tidak Realisasi)</span></div>';
                } else {
                    repeatPlanBadge = '<div style="margin-top:3px;"><span class="badge" style="background:#e0f2fe; color:#0369a1; border:1px solid #bae6fd; font-size:9.5px; font-weight:750;" title="Mitra sudah masuk ke dalam plan sebanyak ' + totalPlanFreq + ' kali">🔁 Masuk ' + totalPlanFreq + 'x Plan</span></div>';
                }
            }

            var kesiapanBadge = '';
            if (row.kesiapan === 'Proyeksi') {
                var pengganti = row.mitraPengganti && row.mitraPengganti !== '-' ? row.mitraPengganti : 'Belum diisi';
                kesiapanBadge = '<span class="badge" style="background:#fef3c7; color:#b45309; font-weight:700; border:1px solid rgba(245,158,11,0.3);" title="Cadangan: ' + pengganti.replace(/"/g, '&quot;') + '">⚡ Proyeksi</span>' +
                    '<div style="font-size:10px; color:#b45309; margin-top:2px;">Cadangan: ' + pengganti + '</div>';
            } else {
                kesiapanBadge = '<span class="badge" style="background:#dcfce7; color:#15803d; font-weight:700; border:1px solid rgba(34,197,94,0.3);">✓ Siap Proses</span>';
            }

            // STATUS KUNJUNGAN FOTO (SINKRONISASI FOTO WL/DO, KESESUAIAN TANGGAL, & CADANGAN VS PLAN INTI)
            var visitBadge = '';
            if (row.isVisited) {
                var isCadangan = !!row.isCadangan;
                var isDateMatch = (typeof row.isDateMatch !== 'undefined') ? row.isDateMatch : true;
                var rDate = row.realVisitDate || '';

                if (isDateMatch) {
                    var labelText = isCadangan ? '✓ Sudah Dikunjungi [Cadangan]' : '✓ Sudah Dikunjungi [Sesuai Plan]';
                    var bgCol = isCadangan ? '#fef3c7' : '#dcfce7';
                    var txtCol = isCadangan ? '#b45309' : '#15803d';
                    visitBadge = '<span class="badge" style="background:' + bgCol + '; color:' + txtCol + '; font-weight:700; border:1px solid ' + (isCadangan ? 'rgba(245,158,11,0.3)' : 'rgba(34,197,94,0.3)') + ';">' + labelText + '</span>';
                } else {
                    var labelText = '⚠️ Tanggal Beda (' + (rDate || 'Visit') + ')' + (isCadangan ? ' [Cadangan]' : ' [Sesuai Plan]');
                    visitBadge = '<span class="badge" style="background:#ffedd5; color:#c2410c; font-weight:700; border:1px solid rgba(249,115,22,0.3); font-size:10px;">' + labelText + '</span>';
                }

                if (row.visitPhoto) {
                    var safeMitraName = (row.namaMitra || 'Mitra').replace(/'/g, "\\'");
                    visitBadge += '<div style="margin-top:4px;"><button type="button" class="table-photo-btn" style="padding:2px 8px; font-size:10px; font-weight:700;" onclick="window.openPhotoViewerModal(\'' + row.visitPhoto + '\', \'Bukti Kunjungan: ' + safeMitraName + '\')">📷 Lihat Foto</button></div>';
                }
            } else {
                visitBadge = '<span class="badge" style="background:#fef3c7; color:#d97706; font-weight:700; border:1px solid rgba(245,158,11,0.3);">⏳ Belum Dikunjungi</span>';
            }

            // FEEDBACK HASIL VISIT (DONE REALISASI / TIDAK REALISASI + ALASAN)
            var feedbackBadge = '';
            var stReal = String(row.statusRealisasi || '').toLowerCase();
            if (stReal.indexOf('done') !== -1 || stReal.indexOf('deal') !== -1 || stReal.indexOf('berhasil') !== -1) {
                feedbackBadge = '<span class="badge-feedback-done">🟢 Done Realisasi</span>';
            } else if (stReal.indexOf('tidak') !== -1 || stReal.indexOf('gagal') !== -1 || stReal.indexOf('batal') !== -1) {
                var alasanTxt = row.alasanTidakRealisasi && row.alasanTidakRealisasi !== '-' ? row.alasanTidakRealisasi : 'Alasan belum diisi';
                feedbackBadge = '<span class="badge-feedback-gagal">🔴 Tidak Realisasi</span>' +
                    '<div style="font-size:10px; color:#dc2626; margin-top:2px; max-width:140px; word-break:break-word;" title="' + alasanTxt.replace(/"/g, '&quot;') + '">' + alasanTxt + '</div>';
            } else {
                feedbackBadge = '<span class="badge-feedback-none">⚪ Belum Ada</span>';
            }

            var cairBadge = '';
            if (row.kpDailyCategory === 'Berhasil') {
                cairBadge = '<span class="badge" style="background:#dcfce7; color:#16a34a; font-weight:700; border:1px solid rgba(22,163,74,0.3);">✓ Cair (KP Daily)</span>';
            } else if (row.kpDailyCategory === 'Sedang') {
                cairBadge = '<span class="badge" style="background:#fef3c7; color:#d97706; font-weight:700; border:1px solid rgba(245,158,11,0.3);">⏳ Sedang Menunggu</span>';
            } else if (row.kpDailyCategory === 'Gagal') {
                cairBadge = '<span class="badge" style="background:#fee2e2; color:#dc2626; font-weight:700; border:1px solid rgba(239,68,68,0.3);">✕ Gagal Cair</span>';
            } else {
                cairBadge = '<span class="badge" style="background:#f1f5f9; color:#64748b; font-weight:700;">- Belum Ada</span>';
            }
            var canDelete = isPrivileged || (row.namaBp && row.namaBp.toLowerCase() === uName) || (row.nikBp && row.nikBp === uNik);

            var aksiBtns = '<div style="display:flex; gap:4px; justify-content:center; align-items:center;">' +
                '<button type="button" class="table-action-btn" style="background:#8b5cf6; color:white; border:none; border-radius:6px; padding:3px 7px; font-size:10px; font-weight:700; cursor:pointer;" onclick="window.openModalFeedbackKunjunganPlan(\'' + row.idPlan + '\')" title="Isi Feedback Hasil Kunjungan">📝 Hasil</button>';

            // RBAC EDIT: Khusus Supervisi RM, AM, BM, Admin (Role BP Terkunci)
            if (isPrivileged) {
                aksiBtns += '<button type="button" class="table-action-btn" style="background:#0284c7; color:white; border:none; border-radius:6px; padding:3px 7px; font-size:10px; font-weight:700; cursor:pointer;" onclick="window.openEditKunjunganPlanModal(\'' + row.idPlan + '\')" title="Edit Data Plan">✏️ Edit</button>';
            }

            // HAPUS: Menggunakan Modal CSS Custom (Bukan Alert Windows)
            if (canDelete) {
                aksiBtns += '<button type="button" class="table-action-btn" style="background:#fee2e2; color:#dc2626; border:1px solid rgba(239,68,68,0.3); border-radius:6px; padding:3px 7px; font-size:10px; cursor:pointer;" onclick="window.openConfirmDeletePlanModal(\'' + row.idPlan + '\')" title="Batalkan / Hapus Plan">🗑️</button>';
            }
            aksiBtns += '</div>';

            var plafondFormatted = 'Rp ' + Number(row.estimasiPlafond || 0).toLocaleString('id-ID');

            return '<tr style="border-bottom:1px solid var(--border-color);">' +
                '<td style="padding:8px; text-align:center; font-size:11px; font-weight:700;">' + (startIdx + idx + 1) + '</td>' +
                '<td style="padding:8px; font-size:11px; white-space:nowrap; font-weight:600;">' + tglDisplay + '</td>' +
                '<td style="padding:8px; font-size:11px;"><strong>' + (row.point || '-') + '</strong><br><span style="font-size:10px; color:var(--text-muted);">' + (row.area || '-') + '</span></td>' +
                '<td style="padding:8px; font-size:11px; font-weight:700; color:var(--text-main);">' + (row.namaBp || '-') + '</td>' +
                '<td style="padding:8px; font-size:11px;"><span class="badge" style="background:rgba(2,132,199,0.1); color:#0284c7; font-weight:700;">' + (row.tipeBahan || 'Renewal') + '</span></td>' +
                '<td style="padding:8px; font-size:11px;"><strong>' + (row.namaMitra || '-') + '</strong><br><span style="font-size:10px; color:var(--text-muted);">Majelis: ' + (row.namaMajelis || '-') + '</span>' + repeatPlanBadge + '</td>' +
                '<td style="padding:8px; font-size:10.5px; font-family:monospace;">CN: ' + (row.customerNumber || '-') + '<br>Loan: ' + (row.idLoan || '-') + '</td>' +
                '<td style="padding:8px; text-align:center; font-size:11px;"><span class="badge" style="background:#e0f2fe; color:#0369a1; font-weight:700;">🕒 ' + (row.jamPlan || '09:00') + '</span></td>' +
                '<td style="padding:8px; text-align:right; font-size:11px; font-weight:750; color:#0284c7;">' + plafondFormatted + '</td>' +
                '<td style="padding:8px; text-align:center; font-size:11px;">' + kesiapanBadge + '</td>' +
                '<td style="padding:8px; text-align:center; font-size:11px;">' + visitBadge + '</td>' +
                '<td style="padding:8px; text-align:center; font-size:11px;">' + feedbackBadge + '</td>' +
                '<td style="padding:8px; text-align:center; font-size:11px;">' + cairBadge + '</td>' +
                '<td style="padding:8px; text-align:center;">' + aksiBtns + '</td>' +
                '</tr>';
        }).join('');

        tbody.innerHTML = html;
    };

    window.renderPlanPaginationBar = function (total, page, totalPages, size, from, to) {
        var pInfo = document.getElementById('kpPlanPaginationInfo');
        var pControls = document.getElementById('kpPlanPaginationControls');
        if (pInfo) {
            if (total === 0) {
                pInfo.textContent = 'Menampilkan 0 data';
            } else {
                pInfo.textContent = 'Menampilkan ' + from + ' - ' + to + ' dari ' + total + ' data';
            }
        }
        if (!pControls) return;

        if (totalPages <= 1) {
            pControls.innerHTML = '';
            return;
        }

        var html = '';
        html += '<button type="button" class="tab-btn" style="height:28px; padding:0 8px; font-size:11px;" ' +
            (page <= 1 ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : 'onclick="window.changePlanPage(' + (page - 1) + ')"') + '>◀</button>';

        for (var p = 1; p <= totalPages; p++) {
            if (totalPages > 7 && Math.abs(p - page) > 2 && p !== 1 && p !== totalPages) {
                if (p === 2 || p === totalPages - 1) html += '<span style="padding:0 4px; color:var(--text-muted);">...</span>';
                continue;
            }
            var activeClass = (p === page) ? ' style="background:#0284c7; color:white; font-weight:800;"' : '';
            html += '<button type="button" class="tab-btn" style="height:28px; min-width:28px; padding:0 6px; font-size:11px;"' + activeClass + ' onclick="window.changePlanPage(' + p + ')">' + p + '</button>';
        }

        html += '<button type="button" class="tab-btn" style="height:28px; padding:0 8px; font-size:11px;" ' +
            (page >= totalPages ? 'disabled style="opacity:0.5; cursor:not-allowed;"' : 'onclick="window.changePlanPage(' + (page + 1) + ')"') + '>▶</button>';

        pControls.innerHTML = html;
    };

    window.changePlanPageSize = function (val) {
        window.kunjunganPlanState.pageSize = (val === 'all') ? 'all' : (parseInt(val, 10) || 20);
        window.kunjunganPlanState.currentPage = 1;
        window.renderKunjunganPlanTable(window.kunjunganPlanState.filteredData || window.kunjunganPlanState.filteredItems || []);
    };

    window.changePlanPage = function (page) {
        window.kunjunganPlanState.currentPage = page;
        window.renderKunjunganPlanTable(window.kunjunganPlanState.filteredData || window.kunjunganPlanState.filteredItems || []);
    };

    window.savePlanFormDraft = function () {
        try {
            if (window.kunjunganPlanState && window.kunjunganPlanState.isRestoringDraft) return;
            var form = document.getElementById('formInputKunjunganPlan');
            if (!form) return;
            var tgl = document.getElementById('planFormTanggal') ? document.getElementById('planFormTanggal').value : '';
            var jam = document.getElementById('planFormJam') ? document.getElementById('planFormJam').value : '';
            var pt = document.getElementById('planFormPoint') ? document.getElementById('planFormPoint').value : '';
            var bp = document.getElementById('planFormBp') ? document.getElementById('planFormBp').value : '';
            var camp = document.getElementById('planFormCampaign') ? document.getElementById('planFormCampaign').value : '';
            var mSelEl = document.getElementById('planFormMitraSelect');
            var mSel = mSelEl ? mSelEl.value : '';
            var mOpt = (mSelEl && mSel !== '' && mSelEl.selectedOptions && mSelEl.selectedOptions.length > 0) ? mSelEl.selectedOptions[0] : null;
            var mitraCustNum = mOpt ? (mOpt.getAttribute('data-custnum') || '') : '';
            var mitraLoanId = mOpt ? (mOpt.getAttribute('data-loanid') || '') : '';
            var mitraName = mOpt ? (mOpt.getAttribute('data-name') || '') : '';
            var mSearch = document.getElementById('planFormMitraSearch') ? document.getElementById('planFormMitraSearch').value : '';
            var manNama = document.getElementById('planFormManualNama') ? document.getElementById('planFormManualNama').value : '';
            var manMaj = (document.getElementById('planFormManualMajelisSearch') ? document.getElementById('planFormManualMajelisSearch').value : '') || (document.getElementById('planFormManualMajelis') ? document.getElementById('planFormManualMajelis').value : '');
            var manCust = document.getElementById('planFormManualCustNum') ? document.getElementById('planFormManualCustNum').value : '';
            var manLoan = document.getElementById('planFormManualIdLoan') ? document.getElementById('planFormManualIdLoan').value : '';
            var plf = document.getElementById('planFormPlafond') ? document.getElementById('planFormPlafond').value : '';
            var kes = document.getElementById('planFormKesiapan') ? document.getElementById('planFormKesiapan').value : '';
            var pengganti = document.getElementById('planFormMitraPengganti') ? document.getElementById('planFormMitraPengganti').value : '';
            var penggantiMaj = (document.getElementById('planFormPenggantiMajelisSearch') ? document.getElementById('planFormPenggantiMajelisSearch').value : '') || (document.getElementById('planFormPenggantiMajelis') ? document.getElementById('planFormPenggantiMajelis').value : '');

            var hasDraft = !!(
                pt || bp || (camp && camp !== 'Renewal') || mSel || mSearch ||
                manNama || manMaj || manCust || manLoan ||
                (plf && plf !== 'Rp 0' && plf !== '0') ||
                pengganti || penggantiMaj ||
                (jam && jam !== '09:00') || (kes && kes !== 'Siap Proses')
            );

            if (hasDraft) {
                var draft = {
                    tanggal: tgl,
                    jam: jam,
                    point: pt,
                    bp: bp,
                    campaign: camp,
                    mitraSelect: mSel,
                    mitraCustNum: mitraCustNum,
                    mitraLoanId: mitraLoanId,
                    mitraName: mitraName,
                    mitraSearch: mSearch,
                    manualNama: manNama,
                    manualMajelis: manMaj,
                    manualCustNum: manCust,
                    manualLoanId: manLoan,
                    plafond: plf,
                    kesiapan: kes,
                    mitraPengganti: pengganti,
                    penggantiMajelis: penggantiMaj,
                    timestamp: Date.now()
                };
                localStorage.setItem('kunjungan_plan_draft_data', JSON.stringify(draft));
                var notice = document.getElementById('planDraftNotice');
                if (notice) notice.style.display = 'flex';
            }
        } catch (e) { }
    };

    window.clearPlanFormDraft = function (silent) {
        try {
            localStorage.removeItem('kunjungan_plan_draft_data');
            if (window.kunjunganPlanState) window.kunjunganPlanState.pendingDraftRestore = null;
            var notice = document.getElementById('planDraftNotice');
            if (notice) notice.style.display = 'none';
        } catch (e) { }
    };

    window.resetPlanFormAndDraft = function () {
        window.clearPlanFormDraft(true);
        var form = document.getElementById('formInputKunjunganPlan');
        if (form) form.reset();
        var tglInput = document.getElementById('planFormTanggal');
        if (tglInput) {
            var d = new Date();
            tglInput.value = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        }
        var manualMaj = document.getElementById('planFormManualMajelisSearch');
        if (manualMaj) manualMaj.value = '';
        var manualMajHid = document.getElementById('planFormManualMajelis');
        if (manualMajHid) manualMajHid.value = '';
        var penggantiMaj = document.getElementById('planFormPenggantiMajelisSearch');
        if (penggantiMaj) penggantiMaj.value = '';
        var penggantiMajHid = document.getElementById('planFormPenggantiMajelis');
        if (penggantiMajHid) penggantiMajHid.value = '';
        var detailsBox = document.getElementById('planLeadsMitraDetails');
        if (detailsBox) detailsBox.style.display = 'none';
        window.openModalInputKunjunganPlan();
        if (typeof window.showToast === 'function') {
            window.showToast('Draf isian berhasil dibersihkan.');
        }
    };

    window.openModalInputKunjunganPlan = function () {
        var user = window.currentUser || {};
        var role = String(user.role || '').trim();
        var uArea = String(user.area || '').trim().toLowerCase();
        var uPoint = String(user.point || '').trim().toLowerCase();
        var isBpRole = (role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer');

        var savedDraft = null;
        try {
            var raw = localStorage.getItem('kunjungan_plan_draft_data');
            if (raw) savedDraft = JSON.parse(raw);
        } catch (e) { }

        if (window.kunjunganPlanState) {
            window.kunjunganPlanState.isRestoringDraft = true;
            window.kunjunganPlanState.pendingDraftRestore = savedDraft ? Object.assign({}, savedDraft) : null;
        }

        var form = document.getElementById('formInputKunjunganPlan');
        if (!savedDraft && form) form.reset();

        var tglInput = document.getElementById('planFormTanggal');
        if (tglInput) {
            var d = new Date();
            var y = d.getFullYear();
            var m = String(d.getMonth() + 1).padStart(2, '0');
            var day = String(d.getDate()).padStart(2, '0');
            var todayIso = y + '-' + m + '-' + day;
            // Wajib selalu hari berjalan agar inputan hari yang sama tidak terpisah ke tanggal lain
            tglInput.value = todayIso;
            tglInput.min = todayIso;
            tglInput.max = todayIso;
            tglInput.disabled = true;
        }

        var jamInput = document.getElementById('planFormJam');
        if (jamInput) jamInput.value = (savedDraft && savedDraft.jam) ? savedDraft.jam : '09:00';

        var kesiapanSel = document.getElementById('planFormKesiapan');
        var curKesiapan = (savedDraft && savedDraft.kesiapan) ? savedDraft.kesiapan : 'Siap Proses';
        if (kesiapanSel) kesiapanSel.value = curKesiapan;
        window.onPlanKesiapanChange(curKesiapan);

        var pointSel = document.getElementById('planFormPoint');
        if (pointSel) {
            var allowedPts = (window.masterPointsList || []).filter(function (p) {
                var pPoint = String(p.point || p || '').trim();
                var pArea = String(p.area || '').trim().toLowerCase();
                if (!pPoint || pPoint === '-') return false;
                if (role === '1-RM' || role === 'Admin' || role === 'Super Admin') return true;
                if (role === '2-AM' && uArea && pArea && pArea !== uArea) return false;
                if ((role === '3-BM' || isBpRole) && uPoint) {
                    return pPoint.toLowerCase() === uPoint;
                }
                return true;
            }).map(function (p) { return String(p.point || p || '').trim(); }).sort();
            if ((role === '3-BM' || isBpRole) && user.point && allowedPts.length === 0) {
                allowedPts.push(String(user.point).trim());
            }

            pointSel.innerHTML = '<option value="">Pilih Point</option>' + allowedPts.map(function (pt) {
                return '<option value="' + pt + '">' + pt + '</option>';
            }).join('');

            if ((role === '3-BM' || isBpRole) && user.point) {
                window.selectSelectOptionInsensitive(pointSel, user.point);
                pointSel.disabled = true;
            } else {
                pointSel.disabled = false;
                if (savedDraft && savedDraft.point) window.selectSelectOptionInsensitive(pointSel, savedDraft.point);
            }
        }

        // Pulihkan isian teks/angka dari draf sebelum & sesudah point load
        if (savedDraft) {
            var notice = document.getElementById('planDraftNotice');
            if (notice) notice.style.display = 'flex';
            if (savedDraft.manualNama !== undefined) {
                var elManNama = document.getElementById('planFormManualNama');
                if (elManNama) elManNama.value = savedDraft.manualNama || '';
            }
            if (savedDraft.manualMajelis !== undefined) {
                var elManMaj = document.getElementById('planFormManualMajelisSearch');
                if (elManMaj) elManMaj.value = savedDraft.manualMajelis || '';
                var elManMajHid = document.getElementById('planFormManualMajelis');
                if (elManMajHid) elManMajHid.value = savedDraft.manualMajelis || '';
            }
            if (savedDraft.manualCustNum !== undefined) {
                var elManCust = document.getElementById('planFormManualCustNum');
                if (elManCust) elManCust.value = savedDraft.manualCustNum || '';
            }
            if (savedDraft.manualLoanId !== undefined) {
                var elManLoan = document.getElementById('planFormManualIdLoan');
                if (elManLoan) elManLoan.value = savedDraft.manualLoanId || '';
            }
            if (savedDraft.plafond !== undefined) {
                var elPlf = document.getElementById('planFormPlafond');
                if (elPlf) elPlf.value = savedDraft.plafond || '';
            }
            if (savedDraft.mitraPengganti !== undefined) {
                var elPeng = document.getElementById('planFormMitraPengganti');
                if (elPeng) elPeng.value = savedDraft.mitraPengganti || '';
            }
            if (savedDraft.penggantiMajelis !== undefined) {
                var elPengMaj = document.getElementById('planFormPenggantiMajelisSearch');
                if (elPengMaj) elPengMaj.value = savedDraft.penggantiMajelis || '';
                var elPengMajHid = document.getElementById('planFormPenggantiMajelis');
                if (elPengMajHid) elPengMajHid.value = savedDraft.penggantiMajelis || '';
            }
        } else {
            var notice = document.getElementById('planDraftNotice');
            if (notice) notice.style.display = 'none';
        }

        var defaultPoint = ((role === '3-BM' || isBpRole) && user.point) ? (pointSel && pointSel.value ? pointSel.value : String(user.point).trim()) : (pointSel ? pointSel.value : '');
        if (defaultPoint) {
            window.onPlanPointChange(defaultPoint, { isDraftRestore: !!savedDraft });
        } else {
            var bpSel = document.getElementById('planFormBp');
            if (bpSel) bpSel.innerHTML = '<option value="">Pilih Point terlebih dahulu</option>';
            var campSel = document.getElementById('planFormCampaign');
            if (campSel) campSel.innerHTML = '<option value="">Pilih Point terlebih dahulu</option>';
        }

        if (window.kunjunganPlanState) {
            window.kunjunganPlanState.isRestoringDraft = false;
        }

        // Pasang event listener auto-save pada form
        if (form && !form._draftListenerAttached) {
            form.addEventListener('input', window.savePlanFormDraft);
            form.addEventListener('change', window.savePlanFormDraft);
            form._draftListenerAttached = true;
        }

        var modal = document.getElementById('modalInputKunjunganPlan');
        if (modal) modal.style.display = 'flex';
    };

    window.closeModalInputKunjunganPlan = function () {
        if (typeof window.savePlanFormDraft === 'function') {
            window.savePlanFormDraft();
        }
        ['planFormMitraSuggestions', 'planFormManualMajelisSuggestions', 'planFormPenggantiMajelisSuggestions'].forEach(function (id) {
            var el = document.getElementById(id);
            if (el) el.style.display = 'none';
        });
        var modal = document.getElementById('modalInputKunjunganPlan');
        if (modal) modal.style.display = 'none';
    };

    window.onPlanPointChange = function (pointName, opts) {
        var isDraftRestore = !!(opts && opts.isDraftRestore);
        if (!isDraftRestore && window.kunjunganPlanState) {
            window.kunjunganPlanState.pendingDraftRestore = null;
        }
        if (!pointName) {
            var bpEmpty = document.getElementById('planFormBp');
            if (bpEmpty) bpEmpty.innerHTML = '<option value="">Pilih Point terlebih dahulu</option>';
            var campEmpty = document.getElementById('planFormCampaign');
            if (campEmpty) campEmpty.innerHTML = '<option value="">Pilih Point terlebih dahulu</option>';
            return;
        }

        var user = window.currentUser || {};
        var role = String(user.role || '').trim();
        var isBpRole = (role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer');
        var bpSel = document.getElementById('planFormBp');

        if (isBpRole && user.name) {
            if (bpSel) {
                bpSel.innerHTML = '<option value="' + user.name + '" data-nik="' + (user.nik || '') + '">' + user.name + ' (' + role + ')</option>';
                bpSel.value = user.name;
                bpSel.disabled = true;
            }
        } else {
            if (bpSel) {
                bpSel.disabled = false;
                bpSel.innerHTML = '<option value="">Memuat daftar BP...</option>';
            }

            if (window.kunjunganPlanState.bpListCache[pointName]) {
                window.renderBpSelectOptions(window.kunjunganPlanState.bpListCache[pointName]);
            } else {
                if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getBPListByPoint === 'function') {
                    google.script.run.withSuccessHandler(function (bps) {
                        window.kunjunganPlanState.bpListCache[pointName] = bps || [];
                        window.renderBpSelectOptions(bps || []);
                    }).getBPListByPoint(pointName);
                }
            }
        }

        var campSel = document.getElementById('planFormCampaign');
        if (campSel) {
            campSel.innerHTML = '<option value="">Memuat campaign leads...</option>';
        }

        if (window.kunjunganPlanState.leadsCache[pointName]) {
            window.applyLeadsOptionsToForm(window.kunjunganPlanState.leadsCache[pointName]);
        } else {
            if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getLeadsMitraOptions === 'function') {
                google.script.run.withSuccessHandler(function (res) {
                    if (res && res.status === 'success') {
                        window.kunjunganPlanState.leadsCache[pointName] = res;
                        window.applyLeadsOptionsToForm(res);
                    } else {
                        window.applyLeadsOptionsToForm({ mitras: [], campaigns: [] });
                    }
                }).getLeadsMitraOptions(window.currentUser, pointName);
            }
        }
    };

    window.renderBpSelectOptions = function (bps) {
        var bpSel = document.getElementById('planFormBp');
        if (!bpSel) return;
        if (!bps || bps.length === 0) {
            bpSel.innerHTML = '<option value="">Tidak ada BP terdaftar di point ini</option>';
            return;
        }

        var html = '<option value="">-- Pilih BP --</option>' + bps.map(function (b) {
            return '<option value="' + b.name + '" data-nik="' + (b.nik || '') + '" data-phone="' + (b.phone || '') + '">' + b.name + ' (' + (b.role || 'BP') + ')</option>';
        }).join('');
        bpSel.innerHTML = html;

        var draft = window.kunjunganPlanState ? window.kunjunganPlanState.pendingDraftRestore : null;
        if (draft && draft.bp) {
            window.selectSelectOptionInsensitive(bpSel, draft.bp);
        }
    };

    window.applyLeadsOptionsToForm = function (leadsData) {
        var campSel = document.getElementById('planFormCampaign');
        if (!campSel) return;

        // Sesuai revisi ZettBOT: Opsi disederhanakan murni menjadi 5 kategori
        var html = '';
        html += '<option value="Renewal">Renewal</option>';
        html += '<option value="Drawdown">Drawdown</option>';
        html += '<option value="Reactivation">Reactivation</option>';
        html += '<option value="Eligible Di luar Leads">Eligible Di luar Leads (Input Manual)</option>';
        html += '<option value="Mitra TS">Mitra TS (Input Manual)</option>';

        campSel.innerHTML = html;

        var draft = window.kunjunganPlanState ? window.kunjunganPlanState.pendingDraftRestore : null;
        var targetCampaign = (draft && draft.campaign) ? draft.campaign : 'Renewal';
        if (!window.selectSelectOptionInsensitive(campSel, targetCampaign)) {
            campSel.value = 'Renewal';
        }

        // Populasi Majelis dari Master Leads ke Dropdown Proyeksi & Input Manual
        var majelisList = (leadsData && leadsData.majelisList) ? leadsData.majelisList : [];
        window.kunjunganPlanState.lastMajelisList = majelisList;

        var sSearch1 = document.getElementById('planFormPenggantiMajelisSearch');
        if (sSearch1) sSearch1.value = (draft && draft.penggantiMajelis) ? draft.penggantiMajelis : '';
        var sSearch2 = document.getElementById('planFormManualMajelisSearch');
        if (sSearch2) sSearch2.value = (draft && draft.manualMajelis) ? draft.manualMajelis : '';

        var selPengganti = document.getElementById('planFormPenggantiMajelisSelect');
        if (selPengganti) {
            var pOpt = '<option value="">-- Pilih Majelis dari Master Leads --</option>';
            majelisList.forEach(function (mj) {
                pOpt += '<option value="' + mj.replace(/"/g, '&quot;') + '">' + mj + '</option>';
            });
            pOpt += '<option value="__manual__">+ Ketik Majelis Baru Manual...</option>';
            selPengganti.innerHTML = pOpt;
        }

        var selManual = document.getElementById('planFormManualMajelisSelect');
        if (selManual) {
            var mOpt = '<option value="">-- Pilih Majelis dari Master Leads --</option>';
            majelisList.forEach(function (mj) {
                mOpt += '<option value="' + mj.replace(/"/g, '&quot;') + '">' + mj + '</option>';
            });
            mOpt += '<option value="__manual__">+ Ketik Majelis Baru Manual...</option>';
            selManual.innerHTML = mOpt;
        }

        window.onPlanCampaignChange(campSel.value, { isDraftRestore: !!draft });
    };

    window.getMajelisSuggestionList = function () {
        var set = {};
        if (window.kunjunganPlanState && window.kunjunganPlanState.lastMajelisList) {
            window.kunjunganPlanState.lastMajelisList.forEach(function (m) {
                if (m && m !== '-' && m !== '__manual__') set[String(m).trim()] = true;
            });
        }
        if (window.allData && window.allData.length > 0) {
            window.allData.forEach(function (r) {
                var m = window.getCellValue(r, 'majelis') || r.majelis || r['Majelis'] || r['Nama Majelis'] || r['nama_majelis'] || '';
                if (m && m !== '-' && m !== '__manual__') set[String(m).trim()] = true;
            });
        }
        if (window.kunjunganPlanState && window.kunjunganPlanState.allRows) {
            window.kunjunganPlanState.allRows.forEach(function (r) {
                if (r.namaMajelis && r.namaMajelis !== '-' && r.namaMajelis !== '__manual__') set[String(r.namaMajelis).trim()] = true;
                if (r.majelisPengganti && r.majelisPengganti !== '-' && r.majelisPengganti !== '__manual__') set[String(r.majelisPengganti).trim()] = true;
            });
        }
        return Object.keys(set).sort();
    };

    window.filterMajelisAutocomplete = function (type, query) {
        var inputId = (type === 'manual') ? 'planFormManualMajelisSearch' : ((type === 'pengganti') ? 'planFormPenggantiMajelisSearch' : 'editPlanMajelisSearch');
        var suggId = (type === 'manual') ? 'planFormManualMajelisSuggestions' : ((type === 'pengganti') ? 'planFormPenggantiMajelisSuggestions' : 'editPlanMajelisSuggestions');
        var hiddenId = (type === 'manual') ? 'planFormManualMajelis' : ((type === 'pengganti') ? 'planFormPenggantiMajelis' : 'editPlanMajelisPengganti');

        var input = document.getElementById(inputId);
        var suggBox = document.getElementById(suggId);
        var hiddenInput = document.getElementById(hiddenId);
        if (!input || !suggBox) return;

        if (hiddenInput) hiddenInput.value = input.value;

        var q = String(query || '').trim().toLowerCase();
        var allList = window.getMajelisSuggestionList();

        var matched = allList.filter(function (m) {
            if (!q) return true;
            return m.toLowerCase().indexOf(q) !== -1;
        });

        // Batasi saran maksimal 25 item agar ringan & presisi
        var displayList = matched.slice(0, 25);

        var html = '';
        if (displayList.length === 0 && !q) {
            suggBox.style.display = 'none';
            return;
        }

        displayList.forEach(function (mj) {
            var escaped = mj.replace(/"/g, '&quot;').replace(/'/g, "\\'");
            html += '<div class="autocomplete-suggestion-item" onclick="window.selectMajelisAutocomplete(\'' + type + '\', \'' + escaped + '\')">' +
                '<strong>🏢 ' + mj + '</strong>' +
                '</div>';
        });

        if (q) {
            var escapedQ = input.value.replace(/"/g, '&quot;').replace(/'/g, "\\'");
            var exactMatch = allList.some(function (m) { return m.toLowerCase() === q; });
            if (!exactMatch) {
                html += '<div class="autocomplete-suggestion-item" style="border-top:1px dashed var(--border-color); color:var(--primary-color); font-weight:700; background:rgba(2,132,199,0.04);" onclick="window.selectMajelisAutocomplete(\'' + type + '\', \'' + escapedQ + '\')">' +
                    '➕ Gunakan Majelis Baru: "' + input.value + '"' +
                    '</div>';
            }
        }

        suggBox.innerHTML = html;
        suggBox.style.display = 'block';
    };

    window.selectMajelisAutocomplete = function (type, val) {
        var inputId = (type === 'manual') ? 'planFormManualMajelisSearch' : ((type === 'pengganti') ? 'planFormPenggantiMajelisSearch' : 'editPlanMajelisSearch');
        var suggId = (type === 'manual') ? 'planFormManualMajelisSuggestions' : ((type === 'pengganti') ? 'planFormPenggantiMajelisSuggestions' : 'editPlanMajelisSuggestions');
        var hiddenId = (type === 'manual') ? 'planFormManualMajelis' : ((type === 'pengganti') ? 'planFormPenggantiMajelis' : 'editPlanMajelisPengganti');

        var input = document.getElementById(inputId);
        var suggBox = document.getElementById(suggId);
        var hiddenInput = document.getElementById(hiddenId);

        if (input) input.value = val;
        if (hiddenInput) hiddenInput.value = val;
        if (suggBox) suggBox.style.display = 'none';

        if (typeof window.savePlanFormDraft === 'function') {
            window.savePlanFormDraft();
        }
    };

    window.filterMajelisSelect = function (selectId, query) {
        var sel = document.getElementById(selectId);
        if (!sel) return;
        var q = String(query || '').trim().toLowerCase();
        var options = sel.querySelectorAll('option');
        options.forEach(function (opt) {
            if (!opt.value || opt.value === '__manual__') {
                opt.style.display = '';
                return;
            }
            var text = opt.textContent.toLowerCase();
            opt.style.display = (q === '' || text.indexOf(q) !== -1) ? '' : 'none';
        });
    };

    window.onManualMajelisSelectChange = function (val) {
        var input = document.getElementById('planFormManualMajelis');
        if (!input) return;
        if (val === '__manual__') {
            input.style.display = 'block';
            input.value = '';
            input.focus();
        } else {
            input.style.display = 'none';
            input.value = val;
        }
    };

    window.onPenggantiMajelisSelectChange = function (val) {
        var input = document.getElementById('planFormPenggantiMajelis');
        if (!input) return;
        if (val === '__manual__') {
            input.style.display = 'block';
            input.value = '';
            input.focus();
        } else {
            input.style.display = 'none';
            input.value = val;
        }
    };

    window.onPlanCampaignChange = function (campaignVal, opts) {
        var isDraftRestore = !!(opts && opts.isDraftRestore);
        var draft = (isDraftRestore && window.kunjunganPlanState) ? window.kunjunganPlanState.pendingDraftRestore : null;
        var groupLeads = document.getElementById('planGroupLeadsMitra');
        var groupManual = document.getElementById('planGroupManualMitra');
        var pointSel = document.getElementById('planFormPoint');
        var curPoint = pointSel ? pointSel.value : '';

        if (campaignVal === 'Eligible Di luar Leads' || campaignVal === 'Mitra TS') {
            if (groupLeads) groupLeads.style.display = 'none';
            if (groupManual) groupManual.style.display = 'block';

            var mitraSel = document.getElementById('planFormMitraSelect');
            if (mitraSel) mitraSel.innerHTML = '<option value="">-</option>';
            var detailsBox = document.getElementById('planLeadsMitraDetails');
            if (detailsBox) detailsBox.style.display = 'none';
            if (draft && window.kunjunganPlanState) window.kunjunganPlanState.pendingDraftRestore = null;
            return;
        }

        if (groupLeads) groupLeads.style.display = 'block';
        if (groupManual) groupManual.style.display = 'none';

        var leadsData = window.kunjunganPlanState.leadsCache[curPoint];
        var mitras = (leadsData && leadsData.mitras) ? leadsData.mitras : [];

        var filteredMitras = [];
        if (campaignVal === 'Renewal' || campaignVal === 'Renewal (Semua Kategori)') {
            filteredMitras = mitras.filter(function (m) {
                var camp = String(m.campaign || '').toLowerCase();
                var grp = String(m.campaignGroup || '').toLowerCase();
                return grp === 'renewal' || camp.indexOf('renewal') !== -1;
            });
        } else if (campaignVal === 'Drawdown') {
            filteredMitras = mitras.filter(function (m) {
                var camp = String(m.campaign || '').toLowerCase();
                var grp = String(m.campaignGroup || '').toLowerCase();
                return grp === 'drawdown' || camp.indexOf('drawdown') !== -1;
            });
        } else if (campaignVal === 'Reactivation') {
            filteredMitras = mitras.filter(function (m) {
                var camp = String(m.campaign || '').toLowerCase();
                var grp = String(m.campaignGroup || '').toLowerCase();
                return grp === 'reactivation' || camp.indexOf('reactivation') !== -1;
            });
        } else {
            filteredMitras = mitras.filter(function (m) {
                return String(m.campaign || '').toLowerCase() === campaignVal.toLowerCase();
            });
        }

        window.kunjunganPlanState.currentFilteredMitras = filteredMitras;

        var sInp = document.getElementById('planFormMitraSearch');
        if (sInp) sInp.value = (draft && draft.mitraSearch) ? draft.mitraSearch : '';
        var badge = document.getElementById('planMitraCountBadge');
        if (badge) badge.textContent = filteredMitras.length + ' Mitra';

        var mitraSel = document.getElementById('planFormMitraSelect');
        if (mitraSel) {
            if (filteredMitras.length === 0) {
                mitraSel.innerHTML = '<option value="">Tidak ada mitra untuk kategori ' + campaignVal + '</option>';
            } else {
                mitraSel.innerHTML = '<option value="">-- Pilih Mitra (' + filteredMitras.length + ' Mitra Tersedia) --</option>' +
                    filteredMitras.map(function (m, idx) {
                        return '<option value="' + idx + '" ' +
                            'data-name="' + (m.name || '').replace(/"/g, '&quot;') + '" ' +
                            'data-majelis="' + (m.majelis || '').replace(/"/g, '&quot;') + '" ' +
                            'data-custnum="' + (m.customerNumber || '') + '" ' +
                            'data-loanid="' + (m.idLoan || '') + '" ' +
                            'data-phone="' + (m.phone || '') + '" ' +
                            'data-plafond="' + (m.plafond || 0) + '">' +
                            m.name + ' - ' + (m.majelis || '-') + ' (' + (m.campaign || 'Renewal') + ')' +
                            '</option>';
                    }).join('');
            }
        }

        var detailsBox = document.getElementById('planLeadsMitraDetails');
        if (detailsBox) detailsBox.style.display = 'none';

        if (draft) {
            if (draft.mitraSearch && typeof window.filterPlanMitraOptions === 'function') {
                window.filterPlanMitraOptions(draft.mitraSearch, { hideSuggestions: true });
            }
            if (mitraSel && filteredMitras.length > 0) {
                var matchedIdx = '';
                var dCust = String(draft.mitraCustNum || '').trim();
                var dLoan = String(draft.mitraLoanId || '').trim();
                var dName = String(draft.mitraName || '').trim().toLowerCase();
                for (var oi = 0; oi < mitraSel.options.length; oi++) {
                    var o = mitraSel.options[oi];
                    if (!o.value) continue;
                    var oCust = String(o.getAttribute('data-custnum') || '').trim();
                    var oLoan = String(o.getAttribute('data-loanid') || '').trim();
                    var oName = String(o.getAttribute('data-name') || '').trim().toLowerCase();
                    if ((dCust && oCust === dCust) || (dLoan && oLoan === dLoan) || (dName && oName === dName) || (draft.mitraSelect !== '' && draft.mitraSelect !== undefined && String(o.value) === String(draft.mitraSelect))) {
                        matchedIdx = o.value;
                        break;
                    }
                }
                if (matchedIdx !== '') {
                    mitraSel.value = matchedIdx;
                    window.onPlanMitraSelected(matchedIdx, { keepExistingPlafond: !!(draft.plafond && String(draft.plafond).trim()) });
                }
            }
            if (draft.plafond) {
                var elPlfRestore = document.getElementById('planFormPlafond');
                if (elPlfRestore) elPlfRestore.value = draft.plafond;
            }
            if (window.kunjunganPlanState) window.kunjunganPlanState.pendingDraftRestore = null;
        }
    };

    window.filterPlanMitraOptions = function (searchVal, opts) {
        var mitraSel = document.getElementById('planFormMitraSelect');
        var suggBox = document.getElementById('planFormMitraSuggestions');
        if (!mitraSel) return;
        var list = window.kunjunganPlanState.currentFilteredMitras || [];
        var query = String(searchVal || '').trim().toLowerCase();

        var matched = list.filter(function (m) {
            if (!query) return true;
            var n = String(m.name || '').toLowerCase();
            var mj = String(m.majelis || '').toLowerCase();
            var c = String(m.customerNumber || '').toLowerCase();
            var l = String(m.idLoan || '').toLowerCase();
            return n.indexOf(query) !== -1 || mj.indexOf(query) !== -1 || c.indexOf(query) !== -1 || l.indexOf(query) !== -1;
        });

        var badge = document.getElementById('planMitraCountBadge');
        if (badge) badge.textContent = matched.length + ' dari ' + list.length + ' Mitra';

        if (matched.length === 0) {
            mitraSel.innerHTML = '<option value="">Tidak ada mitra sesuai pencarian "' + searchVal + '"</option>';
            if (suggBox) {
                suggBox.innerHTML = '<div style="padding:10px; font-size:11px; color:var(--text-muted); text-align:center;">Tidak ada mitra sesuai pencarian "' + searchVal + '"</div>';
                suggBox.style.display = query ? 'block' : 'none';
            }
            return;
        }

        var html = '<option value="">-- Pilih Mitra (' + matched.length + ' Mitra Tersaring) --</option>' +
            matched.map(function (m) {
                var origIdx = list.indexOf(m);
                return '<option value="' + origIdx + '" ' +
                    'data-name="' + (m.name || '').replace(/"/g, '&quot;') + '" ' +
                    'data-majelis="' + (m.majelis || '').replace(/"/g, '&quot;') + '" ' +
                    'data-custnum="' + (m.customerNumber || '') + '" ' +
                    'data-loanid="' + (m.idLoan || '') + '" ' +
                    'data-phone="' + (m.phone || '') + '" ' +
                    'data-plafond="' + (m.plafond || 0) + '">' +
                    m.name + ' - ' + (m.majelis || '-') + ' (' + (m.campaign || 'Renewal') + ')' +
                    '</option>';
            }).join('');
        mitraSel.innerHTML = html;

        // Tampilkan autocomplete suggestions interaktif di bawah kolom pencarian
        if (suggBox) {
            if (!query || (opts && opts.hideSuggestions)) {
                suggBox.style.display = 'none';
                suggBox.innerHTML = '';
            } else {
                var maxShow = matched.slice(0, 15);
                suggBox.innerHTML = maxShow.map(function (m) {
                    var origIdx = list.indexOf(m);
                    return '<div class="autocomplete-suggestion-item" onclick="window.selectMitraFromSuggestion(' + origIdx + ')">' +
                        '<div class="autocomplete-item-name">' +
                        '<span>👤 ' + (m.name || '-') + '</span>' +
                        '<span style="font-size:10px; color:#0284c7; font-weight:700;">' + (m.campaign || 'Renewal') + '</span>' +
                        '</div>' +
                        '<div class="autocomplete-item-sub">' +
                        '<span>🏢 ' + (m.majelis || '-') + '</span> • <span>CN: ' + (m.customerNumber || '-') + '</span>' +
                        '</div>' +
                        '</div>';
                }).join('');
                if (matched.length > 15) {
                    suggBox.innerHTML += '<div style="padding:6px 12px; font-size:10px; color:var(--text-muted); text-align:center; background:rgba(0,0,0,0.02);">+ ' + (matched.length - 15) + ' mitra lainnya (ketik lebih spesifik)...</div>';
                }
                suggBox.style.display = 'block';
            }
        }
    };

    window.selectMitraFromSuggestion = function (origIdx) {
        var mitraSel = document.getElementById('planFormMitraSelect');
        var searchInput = document.getElementById('planFormMitraSearch');
        var suggBox = document.getElementById('planFormMitraSuggestions');
        if (suggBox) {
            suggBox.style.display = 'none';
            suggBox.innerHTML = '';
        }
        if (mitraSel) {
            mitraSel.value = String(origIdx);
            window.onPlanMitraSelected(String(origIdx));
            if (mitraSel.selectedOptions && mitraSel.selectedOptions[0]) {
                var mName = mitraSel.selectedOptions[0].getAttribute('data-name');
                if (searchInput && mName) searchInput.value = mName;
            }
        }
    };

    window.showMitraSuggestionsIfAny = function () {
        var searchInput = document.getElementById('planFormMitraSearch');
        if (searchInput && searchInput.value.trim()) {
            window.filterPlanMitraOptions(searchInput.value.trim());
        }
    };

    document.addEventListener('click', function (e) {
        var suggBox = document.getElementById('planFormMitraSuggestions');
        var searchInput = document.getElementById('planFormMitraSearch');
        if (suggBox && searchInput && suggBox.style.display !== 'none') {
            if (!suggBox.contains(e.target) && e.target !== searchInput) {
                suggBox.style.display = 'none';
            }
        }

        ['manual', 'pengganti', 'edit'].forEach(function (t) {
            var sId = (t === 'manual') ? 'planFormManualMajelisSuggestions' : ((t === 'pengganti') ? 'planFormPenggantiMajelisSuggestions' : 'editPlanMajelisSuggestions');
            var inId = (t === 'manual') ? 'planFormManualMajelisSearch' : ((t === 'pengganti') ? 'planFormPenggantiMajelisSearch' : 'editPlanMajelisSearch');
            var sb = document.getElementById(sId);
            var inp = document.getElementById(inId);
            if (sb && inp && sb.style.display !== 'none') {
                if (!sb.contains(e.target) && e.target !== inp) {
                    sb.style.display = 'none';
                }
            }
        });
    });

    window.onPlanMitraSelected = function (val, opts) {
        var mitraSel = document.getElementById('planFormMitraSelect');
        var detailsBox = document.getElementById('planLeadsMitraDetails');
        var plafondInput = document.getElementById('planFormPlafond');

        if (!mitraSel || val === '' || !mitraSel.selectedOptions || mitraSel.selectedOptions.length === 0) {
            if (detailsBox) detailsBox.style.display = 'none';
            return;
        }

        var opt = mitraSel.selectedOptions[0];
        var name = opt.getAttribute('data-name') || '-';
        var majelis = opt.getAttribute('data-majelis') || '-';
        var custNum = opt.getAttribute('data-custnum') || '-';
        var loanId = opt.getAttribute('data-loanid') || '-';
        var phone = opt.getAttribute('data-phone') || '-';
        var plafond = parseFloat(opt.getAttribute('data-plafond') || 0);

        var elMajelis = document.getElementById('planDetailMajelis');
        var elPhone = document.getElementById('planDetailPhone');
        var elCust = document.getElementById('planDetailCustNum');
        var elLoan = document.getElementById('planDetailLoanId');

        if (elMajelis) elMajelis.textContent = majelis;
        if (elPhone) elPhone.textContent = phone || '-';
        if (elCust) elCust.textContent = custNum;
        if (elLoan) elLoan.textContent = loanId;
        if (detailsBox) detailsBox.style.display = 'block';

        if (plafondInput && plafond > 0 && !(opts && opts.keepExistingPlafond && String(plafondInput.value || '').trim())) {
            plafondInput.value = plafond.toLocaleString('id-ID');
        }
    };

    window.onPlanKesiapanChange = function (val) {
        var groupPengganti = document.getElementById('planGroupMitraPengganti');
        var inputPengganti = document.getElementById('planFormMitraPengganti');
        var selMajelis = document.getElementById('planFormPenggantiMajelisSelect');

        if (val === 'Proyeksi') {
            if (groupPengganti) groupPengganti.style.display = 'block';
            if (inputPengganti) inputPengganti.required = true;
        } else {
            if (groupPengganti) groupPengganti.style.display = 'none';
            if (inputPengganti) {
                inputPengganti.required = false;
                inputPengganti.value = '';
            }
            if (selMajelis) selMajelis.value = '';
            var inputMajelis = document.getElementById('planFormPenggantiMajelis');
            if (inputMajelis) {
                inputMajelis.style.display = 'none';
                inputMajelis.value = '';
            }
        }
    };

    window.handlePlanSubmit = function (e) {
        if (e && e.preventDefault) e.preventDefault();

        // Paksa selalu menggunakan tanggal hari berjalan (Today) agar data hari yang sama tidak terpisah
        var dNow = new Date();
        var tgl = dNow.getFullYear() + '-' + String(dNow.getMonth() + 1).padStart(2, '0') + '-' + String(dNow.getDate()).padStart(2, '0');
        var tglEl = document.getElementById('planFormTanggal');
        if (tglEl) tglEl.value = tgl;
        var pointSel = document.getElementById('planFormPoint');
        var point = pointSel ? String(pointSel.value || '').trim() : '';
        var bpSel = document.getElementById('planFormBp');
        var bpName = bpSel ? String(bpSel.value || '').trim() : '';
        if (!point) {
            window.showLargeAlert('Perhatian', 'Point Cabang wajib dipilih terlebih dahulu!', false);
            return;
        }
        if (!bpName) {
            window.showLargeAlert('Perhatian', 'Petugas BP wajib dipilih terlebih dahulu!', false);
            return;
        }
        var bpNik = (bpSel && bpSel.selectedOptions && bpSel.selectedOptions[0]) ? (bpSel.selectedOptions[0].getAttribute('data-nik') || '') : '';
        var campaign = document.getElementById('planFormCampaign') ? document.getElementById('planFormCampaign').value : 'Renewal';
        var jamPlan = document.getElementById('planFormJam') ? document.getElementById('planFormJam').value : '09:00';
        var plafondRaw = document.getElementById('planFormPlafond') ? document.getElementById('planFormPlafond').value.replace(/[^0-9]/g, '') : '0';
        var plafond = parseFloat(plafondRaw) || 0;
        var kesiapan = document.getElementById('planFormKesiapan') ? document.getElementById('planFormKesiapan').value : 'Siap Proses';
        var mitraPengganti = document.getElementById('planFormMitraPengganti') ? document.getElementById('planFormMitraPengganti').value.trim() : '';

        var majelisPengganti = '';
        var searchPenggantiMaj = document.getElementById('planFormPenggantiMajelisSearch');
        var inputMajelisPengganti = document.getElementById('planFormPenggantiMajelis');
        var selMajelisPengganti = document.getElementById('planFormPenggantiMajelisSelect');
        if (searchPenggantiMaj && searchPenggantiMaj.value.trim()) {
            majelisPengganti = searchPenggantiMaj.value.trim();
        } else if (inputMajelisPengganti && inputMajelisPengganti.value.trim()) {
            majelisPengganti = inputMajelisPengganti.value.trim();
        } else if (selMajelisPengganti && selMajelisPengganti.value && selMajelisPengganti.value !== '__manual__') {
            majelisPengganti = selMajelisPengganti.value.trim();
        }

        var namaMitra = '';
        var namaMajelis = '';
        var custNum = '';
        var idLoan = '';
        var noHpMitra = '';

        if (campaign === 'Eligible Di luar Leads' || campaign === 'Mitra TS') {
            namaMitra = document.getElementById('planFormManualNama') ? document.getElementById('planFormManualNama').value.trim() : '';
            var searchManualMaj = document.getElementById('planFormManualMajelisSearch');
            var inputManualMajelis = document.getElementById('planFormManualMajelis');
            var selManualMajelis = document.getElementById('planFormManualMajelisSelect');
            if (searchManualMaj && searchManualMaj.value.trim()) {
                namaMajelis = searchManualMaj.value.trim();
            } else if (inputManualMajelis && inputManualMajelis.value.trim()) {
                namaMajelis = inputManualMajelis.value.trim();
            } else if (selManualMajelis && selManualMajelis.value && selManualMajelis.value !== '__manual__') {
                namaMajelis = selManualMajelis.value.trim();
            } else {
                namaMajelis = inputManualMajelis ? inputManualMajelis.value.trim() : '';
            }
            custNum = document.getElementById('planFormManualCustNum') ? document.getElementById('planFormManualCustNum').value.trim() : '';
            idLoan = document.getElementById('planFormManualIdLoan') ? document.getElementById('planFormManualIdLoan').value.trim() : '';

            // Validasi wajib input manual
            if (!namaMitra) {
                window.showLargeAlert('Perhatian', 'Nama Mitra wajib diisi untuk input manual!', false);
                return;
            }
            if (!namaMajelis || namaMajelis === '-') {
                window.showLargeAlert('Perhatian', 'Nama Majelis wajib dipilih atau diisi untuk input manual!', false);
                return;
            }

            // Aturan khusus Customer Number & ID Loan:
            if (campaign === 'Eligible Di luar Leads') {
                // Opsional antara 2: Jika ID Loan sudah diisi, CustNum tidak wajib. Jika CustNum sudah diisi, ID Loan tidak wajib.
                // Minimal salah satu harus terisi!
                if (!idLoan && !custNum) {
                    window.showLargeAlert('Perhatian', 'Untuk "Eligible Di luar Leads", wajib mengisi salah satu: ID Loan atau Customer Number!', false);
                    return;
                }
            } else if (campaign === 'Mitra TS') {
                // Mitra TS: Tidak perlu input Customer Number atau ID Loan (keduanya bebas/opsional)
                if (!custNum) custNum = '-';
                if (!idLoan) idLoan = '-';
            }
        } else {
            var mitraSel = document.getElementById('planFormMitraSelect');
            if (!mitraSel || !mitraSel.value || !mitraSel.selectedOptions || mitraSel.selectedOptions.length === 0) {
                window.showLargeAlert('Perhatian', 'Silakan pilih Mitra dari daftar leads terlebih dahulu!', false);
                return;
            }
            var opt = mitraSel.selectedOptions[0];
            namaMitra = opt.getAttribute('data-name') || '';
            namaMajelis = opt.getAttribute('data-majelis') || '-';
            custNum = opt.getAttribute('data-custnum') || '';
            idLoan = opt.getAttribute('data-loanid') || '';
            noHpMitra = opt.getAttribute('data-phone') || '';
        }

        if (kesiapan === 'Proyeksi') {
            if (!mitraPengganti) {
                window.showLargeAlert('Perhatian', 'Untuk status Proyeksi, Nama Mitra Pengganti wajib diisi sebagai cadangan!', false);
                return;
            }
            if (!majelisPengganti) {
                window.showLargeAlert('Perhatian', 'Untuk status Proyeksi, Majelis Mitra Pengganti juga wajib dipilih / diisi!', false);
                return;
            }
        }

        if (!jamPlan) {
            window.showLargeAlert('Perhatian', 'Jam Kunjungan (Plan) wajib diisi!', false);
            return;
        }

        if (plafond <= 0) {
            window.showLargeAlert('Perhatian', 'Estimasi Plafond wajib diisi dan harus lebih dari Rp 0!', false);
            return;
        }

        var area = '';
        var ptObj = (window.masterPointsList || []).find(function (p) { return p.point.toLowerCase() === point.toLowerCase(); });
        if (ptObj) area = ptObj.area || '';
        if (!area && window.currentUser && window.currentUser.area) area = window.currentUser.area;

        var planObj = {
            tanggal: tgl,
            point: point,
            area: area,
            namaBp: bpName,
            nikBp: bpNik,
            tipeBahan: campaign,
            namaMitra: namaMitra,
            namaMajelis: namaMajelis,
            customerNumber: custNum,
            idLoan: idLoan,
            jamPlan: jamPlan,
            estimasiPlafond: plafond,
            kesiapan: kesiapan,
            mitraPengganti: mitraPengganti,
            majelisPengganti: majelisPengganti,
            noHpMitra: noHpMitra
        };

        window.setButtonSpinner('btnSubmitKunjunganPlan', true, '<span>💾 Simpan Plan Kunjungan</span>', 'Menyimpan...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.saveKunjunganPlan === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.setButtonSpinner('btnSubmitKunjunganPlan', false, '<span>💾 Simpan Plan Kunjungan</span>');
                if (res && res.status === 'success') {
                    window.clearPlanFormDraft(true);
                    window.closeModalInputKunjunganPlan();
                    window.showToast('✓ ' + (res.message || 'Rencana kunjungan berhasil disimpan!'));
                    if (res.planRow && window.kunjunganPlanState && Array.isArray(window.kunjunganPlanState.allRows)) {
                        window.kunjunganPlanState.allRows.push(res.planRow);
                        if (typeof window.applyPlanFilters === 'function') window.applyPlanFilters();
                    } else {
                        window.loadKunjunganPlan(true);
                    }
                } else if (res && res.status === 'duplicate') {
                    window.showLargeAlert('Duplikasi Terdeteksi', res.message, false);
                } else {
                    window.showLargeAlert('Gagal', (res ? res.message : 'Gagal menyimpan plan'), false);
                }
            }).withFailureHandler(function (err) {
                window.setButtonSpinner('btnSubmitKunjunganPlan', false, '<span>💾 Simpan Plan Kunjungan</span>');
                window.showLargeAlert('Error', 'Kendala server: ' + err.toString(), false);
            }).saveKunjunganPlan(planObj, window.currentUser);
        } else {
            window.setButtonSpinner('btnSubmitKunjunganPlan', false, '<span>💾 Simpan Plan Kunjungan</span>');
            window.clearPlanFormDraft(true);
            window.closeModalInputKunjunganPlan();
            window.showToast('✓ [Simulasi Offline] Rencana kunjungan tersimpan lokal.');
        }
    };

    /* ============================================================================
     * MODAL CSS CUSTOM: KONFIRMASI HAPUS / BATALKAN PLAN KUNJUNGAN
     * ============================================================================
     */
    window.openConfirmDeletePlanModal = function (planId) {
        if (!planId) return;
        var allRows = window.kunjunganPlanState.allRows || window.kunjunganPlanState.items || [];
        var row = allRows.find(function (r) { return r.idPlan === planId; });
        if (!row) return;

        window.kunjunganPlanState.pendingDeleteId = planId;

        var detailEl = document.getElementById('confirmDeletePlanDetails');
        if (detailEl) {
            detailEl.innerHTML = '<strong>Mitra:</strong> ' + (row.namaMitra || 'Mitra') + ' (' + (row.tipeBahan || 'Renewal') + ')<br>' +
                '<strong>Petugas BP:</strong> ' + (row.namaBp || '-') + ' • <strong>Point:</strong> ' + (row.point || '-') + '<br>' +
                '<strong>Tanggal Plan:</strong> ' + (row.tanggal || '-') + ' • <strong>Jam:</strong> ' + (row.jamPlan || '-') + '<br>' +
                '<strong>Estimasi Plafond:</strong> Rp ' + Number(row.estimasiPlafond || 0).toLocaleString('id-ID');
        }

        var modal = document.getElementById('modalConfirmDeletePlan');
        if (modal) modal.style.display = 'flex';
    };

    window.closeConfirmDeletePlanModal = function () {
        window.kunjunganPlanState.pendingDeleteId = null;
        var modal = document.getElementById('modalConfirmDeletePlan');
        if (modal) modal.style.display = 'none';
    };

    window.executeConfirmedDeletePlan = function () {
        var planId = window.kunjunganPlanState.pendingDeleteId;
        if (!planId) return;

        window.closeConfirmDeletePlanModal();
        window.showGlobalLoader('Menghapus rencana kunjungan...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.deleteKunjunganPlan === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success') {
                    window.showToast('✓ Rencana kunjungan berhasil dihapus.');

                    var delIdStr = String(planId || '').trim();
                    var keepRow = function (r) {
                        var rid = String((r && (r.idPlan || r.id_plan)) || '').trim();
                        return rid !== delIdStr;
                    };

                    if (Array.isArray(window.kunjunganPlanState.allRows)) {
                        window.kunjunganPlanState.allRows = window.kunjunganPlanState.allRows.filter(keepRow);
                    }
                    if (Array.isArray(window.kunjunganPlanState.filteredItems)) {
                        window.kunjunganPlanState.filteredItems = window.kunjunganPlanState.filteredItems.filter(keepRow);
                    }
                    if (Array.isArray(window.kunjunganPlanState.filteredData)) {
                        window.kunjunganPlanState.filteredData = window.kunjunganPlanState.filteredData.filter(keepRow);
                    }
                    if (Array.isArray(window.kunjunganPlanState.items)) {
                        window.kunjunganPlanState.items = window.kunjunganPlanState.items.filter(keepRow);
                    }
                    window.kunjunganPlanState.isLoaded = true;
                    window.applyPlanFilters();
                } else {
                    window.showLargeAlert('Gagal', (res ? res.message : 'Gagal menghapus plan'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.showLargeAlert('Error', 'Kendala server: ' + err.toString(), false);
            }).deleteKunjunganPlan(planId, window.currentUser);
        } else {
            window.hideGlobalLoader();
            window.showToast('✓ [Simulasi Offline] Rencana terhapus.');
        }
    };

    /* ============================================================================
     * MODAL EDIT DATA PLAN KUNJUNGAN (KHUSUS ROLE RM, AM, BM)
     * ============================================================================
     */
    window.openEditKunjunganPlanModal = function (planId) {
        if (!planId) return;
        var allRows = window.kunjunganPlanState.allRows || window.kunjunganPlanState.items || [];
        var row = allRows.find(function (r) { return r.idPlan === planId; });
        if (!row) {
            window.showLargeAlert('Data Tidak Ditemukan', 'Data rencana kunjungan tidak ditemukan di sistem.', false);
            return;
        }

        var idInput = document.getElementById('editPlanId');
        var titleEl = document.getElementById('editPlanMitraTitle');
        var subEl = document.getElementById('editPlanSubTitle');
        var jamInput = document.getElementById('editPlanJam');
        var plfInput = document.getElementById('editPlanPlafond');
        var kesiapanSel = document.getElementById('editPlanKesiapan');
        var penggantiInput = document.getElementById('editPlanMitraPengganti');
        var majelisInput = document.getElementById('editPlanMajelisPengganti');
        var phoneInput = document.getElementById('editPlanNoHp');
        var majelisSel = document.getElementById('editPlanMajelisPenggantiSelect');
        var majelisSearch = document.getElementById('editPlanMajelisSearch');

        if (idInput) idInput.value = row.idPlan;
        if (titleEl) titleEl.textContent = (row.namaMitra || 'Mitra') + ' (' + (row.tipeBahan || 'Renewal') + ')';
        if (subEl) subEl.textContent = (row.point || '-') + ' • BP: ' + (row.namaBp || '-') + ' • Tanggal: ' + (row.tanggal || '-');
        if (jamInput) jamInput.value = row.jamPlan || '09:00';
        if (plfInput) plfInput.value = Number(row.estimasiPlafond || 0).toLocaleString('id-ID');
        if (kesiapanSel) kesiapanSel.value = row.kesiapan || 'Siap Proses';
        if (penggantiInput) penggantiInput.value = (row.mitraPengganti && row.mitraPengganti !== '-') ? row.mitraPengganti : '';
        if (phoneInput) phoneInput.value = (row.noHpMitra && row.noHpMitra !== '-') ? row.noHpMitra : '';
        if (majelisSearch) majelisSearch.value = '';

        // Populasi Majelis Pengganti di modal Edit (sesuai Master Leads & Data Eksisting)
        var currentMj = (row.majelisPengganti && row.majelisPengganti !== '-') ? row.majelisPengganti : '';
        var editMajSearch = document.getElementById('editPlanMajelisSearch');
        if (editMajSearch) editMajSearch.value = currentMj;
        var editMajHidden = document.getElementById('editPlanMajelisPengganti');
        if (editMajHidden) editMajHidden.value = currentMj;

        if (majelisSel) {
            var mList = window.kunjunganPlanState.lastMajelisList || [];
            if (mList.length === 0 && window.kunjunganPlanState.allRows) {
                var set = {};
                window.kunjunganPlanState.allRows.forEach(function (r) {
                    if (r.namaMajelis && r.namaMajelis !== '-') set[r.namaMajelis] = true;
                    if (r.majelisPengganti && r.majelisPengganti !== '-') set[r.majelisPengganti] = true;
                });
                mList = Object.keys(set).sort();
            }

            var mOpt = '<option value="">-- Pilih Majelis dari Master Leads --</option>';
            var found = false;
            mList.forEach(function (mj) {
                var isSel = (currentMj && mj.toLowerCase() === currentMj.toLowerCase());
                if (isSel) found = true;
                mOpt += '<option value="' + mj.replace(/"/g, '&quot;') + '" ' + (isSel ? 'selected' : '') + '>' + mj + '</option>';
            });
            mOpt += '<option value="__manual__">+ Ketik Majelis Baru Manual...</option>';
            majelisSel.innerHTML = mOpt;

            if (currentMj && !found) {
                majelisSel.value = '__manual__';
                if (majelisInput) {
                    majelisInput.style.display = 'block';
                    majelisInput.value = currentMj;
                }
            } else {
                if (majelisInput) {
                    majelisInput.style.display = (majelisSel.value === '__manual__') ? 'block' : 'none';
                    majelisInput.value = currentMj;
                }
            }
        }

        window.toggleEditProyeksiFields(row.kesiapan || 'Siap Proses');

        var modal = document.getElementById('modalEditKunjunganPlan');
        if (modal) modal.style.display = 'flex';
    };

    window.closeEditKunjunganPlanModal = function () {
        var modal = document.getElementById('modalEditKunjunganPlan');
        if (modal) modal.style.display = 'none';
    };

    window.toggleEditProyeksiFields = function (val) {
        var box = document.getElementById('editProyeksiBox');
        if (box) box.style.display = (val === 'Proyeksi') ? 'block' : 'none';
    };

    window.onEditMajelisSelectChange = function (val) {
        var input = document.getElementById('editPlanMajelisPengganti');
        if (!input) return;
        if (val === '__manual__') {
            input.style.display = 'block';
            input.value = '';
            input.focus();
        } else {
            input.style.display = 'none';
            input.value = val;
        }
    };

    window.handlePlanEditSubmit = function (event) {
        event.preventDefault();
        var planId = document.getElementById('editPlanId') ? document.getElementById('editPlanId').value : '';
        var jam = document.getElementById('editPlanJam') ? document.getElementById('editPlanJam').value : '09:00';
        var plfRaw = document.getElementById('editPlanPlafond') ? document.getElementById('editPlanPlafond').value : '0';
        var kesiapan = document.getElementById('editPlanKesiapan') ? document.getElementById('editPlanKesiapan').value : 'Siap Proses';
        var pengganti = document.getElementById('editPlanMitraPengganti') ? document.getElementById('editPlanMitraPengganti').value.trim() : '';

        var majelisPengganti = '';
        var searchEditMajelis = document.getElementById('editPlanMajelisSearch');
        var selEditMajelis = document.getElementById('editPlanMajelisPenggantiSelect');
        var inputEditMajelis = document.getElementById('editPlanMajelisPengganti');
        if (searchEditMajelis && searchEditMajelis.value.trim()) {
            majelisPengganti = searchEditMajelis.value.trim();
        } else if (inputEditMajelis && inputEditMajelis.value.trim()) {
            majelisPengganti = inputEditMajelis.value.trim();
        } else if (selEditMajelis && selEditMajelis.value && selEditMajelis.value !== '__manual__') {
            majelisPengganti = selEditMajelis.value.trim();
        }

        var phone = document.getElementById('editPlanNoHp') ? document.getElementById('editPlanNoHp').value.trim() : '';

        if (!planId) return;

        if (kesiapan === 'Proyeksi' && !pengganti) {
            window.showLargeAlert('Perhatian', 'Jika status kesiapan adalah Proyeksi, wajib mengisi Nama Mitra Pengganti!', false);
            return;
        }

        var plfNum = parseFloat(String(plfRaw).replace(/[^0-9]/g, '')) || 0;

        var planObj = {
            idPlan: planId,
            jamPlan: jam,
            estimasiPlafond: plfNum,
            kesiapan: kesiapan,
            mitraPengganti: pengganti || '-',
            majelisPengganti: majelisPengganti || '-',
            noHpMitra: phone || '-'
        };

        window.showGlobalLoader('Menyimpan perubahan rencana kunjungan...');

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.updateKunjunganPlan === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                window.hideGlobalLoader();
                if (res && res.status === 'success') {
                    window.closeEditKunjunganPlanModal();
                    window.showToast('✓ Rencana kunjungan berhasil diperbarui.');

                    var allRows = window.kunjunganPlanState.allRows || [];
                    var targetRow = allRows.find(function (r) { return r.idPlan === planId; });
                    if (targetRow) {
                        targetRow.jamPlan = jam;
                        targetRow.estimasiPlafond = plfNum;
                        targetRow.kesiapan = kesiapan;
                        targetRow.mitraPengganti = pengganti || '-';
                        targetRow.majelisPengganti = majelisPengganti || '-';
                        targetRow.noHpMitra = phone || '-';
                    }
                    window.applyPlanFilters();
                } else {
                    window.showLargeAlert('Gagal', (res ? res.message : 'Gagal memperbarui plan'), false);
                }
            }).withFailureHandler(function (err) {
                window.hideGlobalLoader();
                window.showLargeAlert('Error', 'Kendala server: ' + err.toString(), false);
            }).updateKunjunganPlan(planObj, window.currentUser);
        } else {
            window.hideGlobalLoader();
            window.closeEditKunjunganPlanModal();
            window.showToast('✓ [Simulasi Offline] Perubahan tersimpan.');
        }
    };

    /* ============================================================================
     * MODAL EXECUTIVE SUMMARY (REKAPITULASI) TIERED BREAKDOWN
     * ============================================================================
     */
    window.setSummaryTier = function (tier) {
        window.kunjunganPlanState.activeSummaryTier = tier;
        var bArea = document.getElementById('btnSumTierArea');
        var bPoint = document.getElementById('btnSumTierPoint');
        var bBp = document.getElementById('btnSumTierBp');

        if (bArea) bArea.classList.toggle('active', tier === 'area');
        if (bPoint) bPoint.classList.toggle('active', tier === 'point');
        if (bBp) bBp.classList.toggle('active', tier === 'bp');

        window.renderSummaryTable();
    };

    window.openModalSummaryKunjunganPlan = function () {
        var user = window.currentUser || {};
        var role = String(user.role || '').trim();

        var bArea = document.getElementById('btnSumTierArea');
        var bPoint = document.getElementById('btnSumTierPoint');
        var bBp = document.getElementById('btnSumTierBp');

        // RBAC Tiers:
        // RM / Admin: melihat Area, Point, BP (default Area)
        // AM: melihat Point, BP (default Point)
        // BM / Point: melihat BP (default BP)
        if (role === '1-RM' || role.indexOf('Admin') !== -1) {
            if (bArea) bArea.style.display = 'inline-block';
            if (bPoint) bPoint.style.display = 'inline-block';
            if (bBp) bBp.style.display = 'inline-block';
            window.kunjunganPlanState.activeSummaryTier = 'area';
        } else if (role === '2-AM') {
            if (bArea) bArea.style.display = 'none';
            if (bPoint) bPoint.style.display = 'inline-block';
            if (bBp) bBp.style.display = 'inline-block';
            window.kunjunganPlanState.activeSummaryTier = 'point';
        } else {
            if (bArea) bArea.style.display = 'none';
            if (bPoint) bPoint.style.display = 'none';
            if (bBp) bBp.style.display = 'inline-block';
            window.kunjunganPlanState.activeSummaryTier = 'bp';
        }

        window.setSummaryTier(window.kunjunganPlanState.activeSummaryTier);

        var modal = document.getElementById('modalSummaryKunjunganPlan');
        if (modal) modal.style.display = 'flex';
    };

    window.closeModalSummaryKunjunganPlan = function () {
        var modal = document.getElementById('modalSummaryKunjunganPlan');
        if (modal) modal.style.display = 'none';
    };

    window.renderSummaryTable = function () {
        var items = window.kunjunganPlanState.filteredItems && window.kunjunganPlanState.filteredItems.length > 0 ?
            window.kunjunganPlanState.filteredItems : (window.kunjunganPlanState.allRows || window.kunjunganPlanState.items || []);

        var tier = window.kunjunganPlanState.activeSummaryTier || 'bp';
        var thGroup = document.getElementById('thSummaryGroupCol');
        if (thGroup) {
            thGroup.textContent = (tier === 'area') ? 'NAMA AREA' : ((tier === 'point') ? 'NAMA POINT' : 'NAMA PETUGAS BP');
        }

        var groups = {};
        var grandTotal = {
            renewalCount: 0, renewalAmount: 0,
            drawdownCount: 0, drawdownAmount: 0,
            reactCount: 0, reactAmount: 0,
            totalPlan: 0, totalAmount: 0,
            sudah: 0, belum: 0,
            realDone: 0, realTidak: 0,
            cair: 0, gagal: 0
        };

        items.forEach(function (r) {
            var gKey = '';
            if (tier === 'area') gKey = r.area || 'Tanpa Area';
            else if (tier === 'point') gKey = r.point || 'Tanpa Point';
            else gKey = (r.namaBp || 'BP Lapangan') + (r.point ? ' (' + r.point + ')' : '');

            if (!groups[gKey]) {
                groups[gKey] = {
                    name: gKey,
                    renewalCount: 0, renewalAmount: 0,
                    drawdownCount: 0, drawdownAmount: 0,
                    reactCount: 0, reactAmount: 0,
                    totalPlan: 0, totalAmount: 0,
                    sudah: 0, belum: 0,
                    realDone: 0, realTidak: 0,
                    cair: 0, gagal: 0
                };
            }

            var plf = parseFloat(r.estimasiPlafond || 0) || 0;
            var camp = String(r.tipeBahan || '').trim().toLowerCase();

            if (camp.indexOf('drawdown') !== -1) {
                groups[gKey].drawdownCount++;
                groups[gKey].drawdownAmount += plf;
                grandTotal.drawdownCount++;
                grandTotal.drawdownAmount += plf;
            } else if (camp.indexOf('reactivation') !== -1) {
                groups[gKey].reactCount++;
                groups[gKey].reactAmount += plf;
                grandTotal.reactCount++;
                grandTotal.reactAmount += plf;
            } else {
                groups[gKey].renewalCount++;
                groups[gKey].renewalAmount += plf;
                grandTotal.renewalCount++;
                grandTotal.renewalAmount += plf;
            }

            groups[gKey].totalPlan++;
            groups[gKey].totalAmount += plf;
            grandTotal.totalPlan++;
            grandTotal.totalAmount += plf;

            if (r.isVisited) {
                groups[gKey].sudah++;
                grandTotal.sudah++;
            } else {
                groups[gKey].belum++;
                grandTotal.belum++;
            }

            // Realisasi Lapangan (Done vs Tidak Realisasi)
            var stR = String(r.statusRealisasi || '').toLowerCase();
            if (stR.indexOf('done') !== -1 || stR.indexOf('deal') !== -1 || stR.indexOf('berhasil') !== -1) {
                groups[gKey].realDone++;
                grandTotal.realDone++;
            } else if (stR.indexOf('tidak') !== -1 || stR.indexOf('gagal') !== -1 || stR.indexOf('batal') !== -1) {
                groups[gKey].realTidak++;
                grandTotal.realTidak++;
            }

            var cat = String(r.kpDailyCategory || '');
            if (cat === 'Berhasil') {
                groups[gKey].cair++;
                grandTotal.cair++;
            } else if (cat === 'Gagal') {
                groups[gKey].gagal++;
                grandTotal.gagal++;
            }
        });

        // Update Modal Summary KPI Tiles
        var elTotal = document.getElementById('modalSumTotalMitra');
        var elPlafond = document.getElementById('modalSumTotalPlafond');
        var elSudah = document.getElementById('modalSumSudahVisit');
        var elPct = document.getElementById('modalSumPersenVisit');
        var elBelum = document.getElementById('modalSumBelumVisit');
        var elCair = document.getElementById('modalSumBerhasilCair');
        var elTidak = document.getElementById('modalSumTidakCair');

        var grandPct = grandTotal.totalPlan > 0 ? ((grandTotal.sudah / grandTotal.totalPlan) * 100).toFixed(1) : '0.0';

        if (elTotal) elTotal.textContent = grandTotal.totalPlan + ' Mitra';
        if (elPlafond) elPlafond.textContent = 'Rp ' + Number(grandTotal.totalAmount).toLocaleString('id-ID');
        if (elSudah) elSudah.textContent = grandTotal.sudah + ' Mitra';
        if (elPct) elPct.textContent = grandPct + '% Rasio Visit';
        if (elBelum) elBelum.textContent = grandTotal.belum + ' Mitra';
        if (elCair) elCair.textContent = grandTotal.cair + ' Mitra Cair';
        if (elTidak) elTidak.textContent = grandTotal.realDone + ' Done Real • ' + grandTotal.realTidak + ' Tidak Real';

        var tbody = document.getElementById('modalSummaryBpTableBody');
        var tfoot = document.getElementById('modalSummaryTableFoot');

        var groupKeys = Object.keys(groups);
        if (groupKeys.length === 0) {
            if (tbody) tbody.innerHTML = '<tr><td colspan="12" class="empty" style="text-align:center; padding:18px; color:var(--text-muted);">Belum ada data untuk periode filter ini.</td></tr>';
            if (tfoot) tfoot.innerHTML = '';
            return;
        }

        groupKeys.sort(function (a, b) { return groups[b].totalPlan - groups[a].totalPlan; });

        if (tbody) {
            tbody.innerHTML = groupKeys.map(function (k) {
                var g = groups[k];
                var pct = g.totalPlan > 0 ? ((g.sudah / g.totalPlan) * 100).toFixed(1) : '0.0';
                return '<tr style="border-bottom:1px solid var(--border-color);">' +
                    '<td style="padding:8px; font-weight:700;">' + g.name + '</td>' +
                    '<td style="padding:8px; text-align:center;"><strong>' + g.renewalCount + '</strong><br><span style="font-size:10px; color:#0284c7;">Rp ' + Number(g.renewalAmount).toLocaleString('id-ID') + '</span></td>' +
                    '<td style="padding:8px; text-align:center;"><strong>' + g.drawdownCount + '</strong><br><span style="font-size:10px; color:#0284c7;">Rp ' + Number(g.drawdownAmount).toLocaleString('id-ID') + '</span></td>' +
                    '<td style="padding:8px; text-align:center;"><strong>' + g.reactCount + '</strong><br><span style="font-size:10px; color:#0284c7;">Rp ' + Number(g.reactAmount).toLocaleString('id-ID') + '</span></td>' +
                    '<td style="padding:8px; text-align:center; font-weight:800;"><strong>' + g.totalPlan + '</strong><br><span style="font-size:10.5px; color:#0284c7;">Rp ' + Number(g.totalAmount).toLocaleString('id-ID') + '</span></td>' +
                    '<td style="padding:8px; text-align:center; font-weight:700; color:#10b981;">' + g.sudah + '</td>' +
                    '<td style="padding:8px; text-align:center; font-weight:700; color:#f59e0b;">' + g.belum + '</td>' +
                    '<td style="padding:8px; text-align:center; font-weight:800;">' + pct + '%</td>' +
                    '<td style="padding:8px; text-align:center; font-weight:700; color:#16a34a;">' + (g.realDone || 0) + '</td>' +
                    '<td style="padding:8px; text-align:center; font-weight:700; color:#dc2626;">' + (g.realTidak || 0) + '</td>' +
                    '<td style="padding:8px; text-align:center; font-weight:700; color:#16a34a;">' + g.cair + '</td>' +
                    '<td style="padding:8px; text-align:center; font-weight:700; color:#dc2626;">' + g.gagal + '</td>' +
                    '</tr>';
            }).join('');
        }

        if (tfoot) {
            tfoot.innerHTML = '<tr>' +
                '<td style="padding:10px 8px; font-weight:850; color:var(--text-main);">TOTAL KESELURUHAN</td>' +
                '<td style="padding:10px 8px; text-align:center; color:#0284c7;"><strong>' + grandTotal.renewalCount + '</strong><br><span style="font-size:10.5px;">Rp ' + Number(grandTotal.renewalAmount).toLocaleString('id-ID') + '</span></td>' +
                '<td style="padding:10px 8px; text-align:center; color:#0284c7;"><strong>' + grandTotal.drawdownCount + '</strong><br><span style="font-size:10.5px;">Rp ' + Number(grandTotal.drawdownAmount).toLocaleString('id-ID') + '</span></td>' +
                '<td style="padding:10px 8px; text-align:center; color:#0284c7;"><strong>' + grandTotal.reactCount + '</strong><br><span style="font-size:10.5px;">Rp ' + Number(grandTotal.reactAmount).toLocaleString('id-ID') + '</span></td>' +
                '<td style="padding:10px 8px; text-align:center; font-weight:850;"><strong>' + grandTotal.totalPlan + '</strong><br><span style="font-size:11px; color:#0284c7;">Rp ' + Number(grandTotal.totalAmount).toLocaleString('id-ID') + '</span></td>' +
                '<td style="padding:10px 8px; text-align:center; font-weight:800; color:#10b981;">' + grandTotal.sudah + '</td>' +
                '<td style="padding:10px 8px; text-align:center; font-weight:800; color:#f59e0b;">' + grandTotal.belum + '</td>' +
                '<td style="padding:10px 8px; text-align:center; font-weight:850;">' + grandPct + '%</td>' +
                '<td style="padding:10px 8px; text-align:center; font-weight:800; color:#16a34a;">' + (grandTotal.realDone || 0) + '</td>' +
                '<td style="padding:10px 8px; text-align:center; font-weight:800; color:#dc2626;">' + (grandTotal.realTidak || 0) + '</td>' +
                '<td style="padding:10px 8px; text-align:center; font-weight:800; color:#16a34a;">' + grandTotal.cair + '</td>' +
                '<td style="padding:10px 8px; text-align:center; font-weight:800; color:#dc2626;">' + grandTotal.gagal + '</td>' +
                '</tr>';
        }
    };

    /* ============================================================================
     * ENGINE FEEDBACK HASIL KUNJUNGAN PLAN (DONE REALISASI / TIDAK REALISASI + ALASAN)
     * ============================================================================
     */
    window.currentFeedbackStatus = 'Done Realisasi';

    window.openModalFeedbackKunjunganPlan = function (idPlan) {
        var items = window.kunjunganPlanState.allRows || window.kunjunganPlanState.items || [];
        var plan = null;
        for (var i = 0; i < items.length; i++) {
            if (String(items[i].idPlan) === String(idPlan)) {
                plan = items[i];
                break;
            }
        }
        if (!plan) {
            window.showToast('Data rencana kunjungan tidak ditemukan!');
            return;
        }

        document.getElementById('fbPlanId').value = plan.idPlan;
        document.getElementById('fbPlanNamaMitra').textContent = plan.namaMitra || '-';
        document.getElementById('fbPlanMajelis').textContent = plan.namaMajelis || '-';
        document.getElementById('fbPlanNamaBp').textContent = plan.namaBp || '-';
        document.getElementById('fbPlanPoint').textContent = plan.point || '-';
        document.getElementById('fbPlanPlafond').textContent = 'Rp ' + Number(plan.estimasiPlafond || 0).toLocaleString('id-ID');

        var initialStatus = plan.statusRealisasi && plan.statusRealisasi !== '-' ? plan.statusRealisasi : 'Done Realisasi';
        window.selectFeedbackStatus(initialStatus);

        var alasanSelect = document.getElementById('fbPlanAlasanSelect');
        var customInput = document.getElementById('fbPlanAlasanCustom');
        var catatanInput = document.getElementById('fbPlanCatatan');

        if (alasanSelect) alasanSelect.value = '';
        if (customInput) { customInput.value = ''; customInput.style.display = 'none'; }
        if (catatanInput) catatanInput.value = (plan.catatanRealisasi && plan.catatanRealisasi !== '-') ? plan.catatanRealisasi : '';

        if (plan.alasanTidakRealisasi && plan.alasanTidakRealisasi !== '-') {
            var foundOption = false;
            if (alasanSelect) {
                for (var o = 0; o < alasanSelect.options.length; o++) {
                    if (alasanSelect.options[o].value === plan.alasanTidakRealisasi) {
                        alasanSelect.value = plan.alasanTidakRealisasi;
                        foundOption = true;
                        break;
                    }
                }
                if (!foundOption) {
                    alasanSelect.value = 'Alasan Lainnya';
                    if (customInput) {
                        customInput.style.display = 'block';
                        customInput.value = plan.alasanTidakRealisasi;
                    }
                }
            }
        }

        var modal = document.getElementById('modalFeedbackKunjunganPlan');
        if (modal) modal.style.display = 'flex';
    };

    window.closeModalFeedbackKunjunganPlan = function () {
        var modal = document.getElementById('modalFeedbackKunjunganPlan');
        if (modal) modal.style.display = 'none';
    };

    window.selectFeedbackStatus = function (status) {
        window.currentFeedbackStatus = status;
        var btnDone = document.getElementById('btnFbDoneRealisasi');
        var btnTidak = document.getElementById('btnFbTidakRealisasi');
        var alasanBox = document.getElementById('fbAlasanContainer');

        if (status === 'Done Realisasi') {
            if (btnDone) {
                btnDone.style.background = '#f0fdf4';
                btnDone.style.borderColor = '#16a34a';
                btnDone.style.color = '#16a34a';
            }
            if (btnTidak) {
                btnTidak.style.background = 'var(--bg-input)';
                btnTidak.style.borderColor = 'var(--border-color)';
                btnTidak.style.color = 'var(--text-main)';
            }
            if (alasanBox) alasanBox.style.display = 'none';
        } else {
            if (btnDone) {
                btnDone.style.background = 'var(--bg-input)';
                btnDone.style.borderColor = 'var(--border-color)';
                btnDone.style.color = 'var(--text-main)';
            }
            if (btnTidak) {
                btnTidak.style.background = '#fef2f2';
                btnTidak.style.borderColor = '#dc2626';
                btnTidak.style.color = '#dc2626';
            }
            if (alasanBox) alasanBox.style.display = 'block';
        }
    };

    window.onFbAlasanChange = function (val) {
        var customInput = document.getElementById('fbPlanAlasanCustom');
        if (customInput) {
            customInput.style.display = (val === 'Alasan Lainnya') ? 'block' : 'none';
            if (val === 'Alasan Lainnya') customInput.focus();
        }
    };

    window.submitFeedbackKunjunganPlan = function () {
        var idPlan = document.getElementById('fbPlanId').value;
        if (!idPlan) return;

        var status = window.currentFeedbackStatus || 'Done Realisasi';
        var alasan = '-';
        if (status === 'Tidak Realisasi') {
            var sel = document.getElementById('fbPlanAlasanSelect').value;
            if (!sel) {
                window.showToast('Silakan pilih alasan tidak realisasi!');
                return;
            }
            if (sel === 'Alasan Lainnya') {
                alasan = document.getElementById('fbPlanAlasanCustom').value.trim();
                if (!alasan) {
                    window.showToast('Silakan tuliskan detail alasan lainnya!');
                    return;
                }
            } else {
                alasan = sel;
            }
        }

        var catatan = document.getElementById('fbPlanCatatan').value.trim() || '-';
        var btnSave = document.getElementById('btnSaveFeedbackPlan');
        if (btnSave) {
            btnSave.disabled = true;
            btnSave.textContent = 'Menyimpan...';
        }

        var user = window.currentUser || {};
        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.updateKunjunganPlanFeedback === 'function') {
            google.script.run
                .withSuccessHandler(function (res) {
                    if (btnSave) {
                        btnSave.disabled = false;
                        btnSave.textContent = '💾 Simpan Feedback';
                    }
                    if (res && res.status === 'success') {
                        // Update in-memory data instan 0ms
                        var allItems = window.kunjunganPlanState.allRows || window.kunjunganPlanState.items || [];
                        allItems.forEach(function (r) {
                            if (String(r.idPlan) === String(idPlan)) {
                                r.statusRealisasi = status;
                                r.alasanTidakRealisasi = alasan;
                                r.catatanRealisasi = catatan;
                            }
                        });
                        window.closeModalFeedbackKunjunganPlan();
                        window.applyPlanFilters();
                        window.showToast('✓ ' + res.message);
                    } else {
                        window.showToast('Gagal: ' + (res ? res.message : 'Terjadi kesalahan sistem'));
                    }
                })
                .withFailureHandler(function (err) {
                    if (btnSave) {
                        btnSave.disabled = false;
                        btnSave.textContent = '💾 Simpan Feedback';
                    }
                    window.showToast('Error koneksi: ' + err.toString());
                })
                .updateKunjunganPlanFeedback(idPlan, status, alasan, catatan, user);
        } else {
            if (btnSave) {
                btnSave.disabled = false;
                btnSave.textContent = '💾 Simpan Feedback';
            }
            var allItems = window.kunjunganPlanState.allRows || window.kunjunganPlanState.items || [];
            allItems.forEach(function (r) {
                if (String(r.idPlan) === String(idPlan)) {
                    r.statusRealisasi = status;
                    r.alasanTidakRealisasi = alasan;
                    r.catatanRealisasi = catatan;
                }
            });
            window.closeModalFeedbackKunjunganPlan();
            window.applyPlanFilters();
            window.showToast('✓ [Simulasi Offline] Feedback tersimpan lokal.');
        }
    };

    /* ============================================================================
     * ENGINE PENGIRIMAN WHATSAPP RENCANA KUNJUNGAN KE BP
     * ============================================================================
     */

    window.cleanPhoneForWa = function (rawPhone) {
        if (!rawPhone) return '';
        var p = String(rawPhone).replace(/[^0-9]/g, '');
        if (p.startsWith('08')) {
            p = '628' + p.substring(2);
        } else if (p.startsWith('8')) {
            p = '628' + p.substring(1);
        }
        return p;
    };

    window.formatKunjunganPlanWaMessage = function (bpName, dateStr, items) {
        if (!items || items.length === 0) return '';

        var totalMitra = items.length;
        var totalPlafond = items.reduce(function (sum, it) { return sum + (parseFloat(it.estimasiPlafond) || 0); }, 0);
        var pt = items[0].point || '-';
        var ar = items[0].area || '-';

        var msg = '*RENCANA KUNJUNGAN HARIAN (PLAN VISIT)*\n' +
            '*Regional Gorontalo - PT Amartha Mikro Fintek*\n' +
            '=========================================\n' +
            '👤 *Petugas BP :* ' + bpName + '\n' +
            '📍 *Point / Area :* ' + pt + ' / ' + ar + '\n' +
            '📅 *Tanggal Tugas:* ' + (dateStr || 'Hari Ini') + '\n' +
            '🎯 *Total Target :* ' + totalMitra + ' Mitra (Rp ' + Number(totalPlafond).toLocaleString('id-ID') + ')\n' +
            '=========================================\n\n' +
            '*DAFTAR MITRA WAJIB DIKUNJUNGI HARI INI:*\n\n';

        items.forEach(function (it, idx) {
            var jam = it.jamPlan || '09:00';
            var kesiapan = it.kesiapan || 'Siap Proses';
            var cadanganStr = (kesiapan === 'Proyeksi' && it.mitraPengganti && it.mitraPengganti !== '-') ?
                ' [Cadangan: ' + it.mitraPengganti + (it.majelisPengganti && it.majelisPengganti !== '-' ? ' (Majelis: ' + it.majelisPengganti + ')' : '') + ']' : '';
            var phoneStr = (it.noHpMitra && it.noHpMitra !== '-') ? ('\n   • 📞 No. HP Mitra: ' + it.noHpMitra) : '';

            msg += (idx + 1) + '. 🕒 Jam: *' + jam + '* - *' + (it.namaMitra || '-') + '*\n' +
                '   • Majelis: ' + (it.namaMajelis || '-') + '\n' +
                '   • Bahan: ' + (it.tipeBahan || 'Renewal') + '\n' +
                '   • Plafond: Rp ' + Number(it.estimasiPlafond || 0).toLocaleString('id-ID') + '\n' +
                '   • Kesiapan: ' + kesiapan + cadanganStr +
                phoneStr + '\n' +
                '   • ID Loan / CN: ' + (it.idLoan || '-') + ' / ' + (it.customerNumber || '-') + '\n\n';
        });

        msg += '=========================================\n' +
            '⚠️ *Instruksi Operasional:*\n' +
            '1. Lakukan kunjungan tepat waktu sesuai target di atas.\n' +
            '2. Pastikan melakukan verifikasi foto kunjungan (otomatis tersinkron di dashboard Eligible & DO).\n' +
            '3. Selalu patuhi SOP & jaga integritas Amartha.\n\n' +
            'Semangat bertugas & sukses pencairan berkah! 🚀';

        return msg;
    };

    window.sendKunjunganPlanWaToBp = function (targetBpName, targetPhone) {
        if (!targetBpName) {
            window.showToast('Nama BP tidak valid!');
            return;
        }

        var targetDate = window.kunjunganPlanState.selectedDate || '';
        var allItems = window.kunjunganPlanState.items || [];
        var bpItems = allItems.filter(function (it) {
            return String(it.namaBp || '').toLowerCase().trim() === targetBpName.toLowerCase().trim();
        });

        if (bpItems.length === 0) {
            window.showLargeAlert('Info', 'Tidak ada daftar rencana kunjungan untuk BP ' + targetBpName + ' pada tanggal terpilih (' + (targetDate || 'Semua Tanggal') + ').', true);
            return;
        }

        var phone = targetPhone || '';
        if (!phone) {
            var bpMetric = (window.kunjunganPlanState.bpMetrics || []).find(function (b) {
                return String(b.namaBp || '').toLowerCase().trim() === targetBpName.toLowerCase().trim();
            });
            if (bpMetric && bpMetric.phone) phone = bpMetric.phone;
        }

        if (!phone) {
            var cachedBp = (window.cachedBpList || []).find(function (b) {
                return String(b.name || '').toLowerCase().trim() === targetBpName.toLowerCase().trim();
            });
            if (cachedBp && cachedBp.phone) phone = cachedBp.phone;
        }

        if (!phone) {
            phone = prompt('Nomor WhatsApp BP ' + targetBpName + ' belum terdaftar otomatis.\nMasukkan nomor WhatsApp BP:', '08');
        }

        var cleanPhone = window.cleanPhoneForWa(phone);
        if (!cleanPhone || cleanPhone.length < 9) {
            window.showToast('Nomor WhatsApp tidak valid atau dibatalkan.');
            return;
        }

        var msg = window.formatKunjunganPlanWaMessage(targetBpName, targetDate, bpItems);
        var waUrl = 'https://api.whatsapp.com/send?phone=' + cleanPhone + '&text=' + encodeURIComponent(msg);
        window.open(waUrl, '_blank');
        window.showToast('✓ Membuka WhatsApp untuk BP ' + targetBpName);
    };

    window.sendSingleMitraWa = function (planId) {
        if (!planId) return;
        var allItems = window.kunjunganPlanState.items || [];
        var row = allItems.find(function (it) { return it.idPlan === planId; });
        if (!row) return;

        var phone = row.phoneBp || '';
        if (!phone) {
            var cachedBp = (window.cachedBpList || []).find(function (b) {
                return String(b.name || '').toLowerCase().trim() === String(row.namaBp || '').toLowerCase().trim();
            });
            if (cachedBp && cachedBp.phone) phone = cachedBp.phone;
        }

        if (!phone) {
            phone = prompt('Masukkan nomor WhatsApp BP ' + row.namaBp + ':', '08');
        }

        var cleanPhone = window.cleanPhoneForWa(phone);
        if (!cleanPhone || cleanPhone.length < 9) {
            window.showToast('Nomor WhatsApp tidak valid atau dibatalkan.');
            return;
        }

        var msg = window.formatKunjunganPlanWaMessage(row.namaBp, row.tanggal, [row]);
        var waUrl = 'https://api.whatsapp.com/send?phone=' + cleanPhone + '&text=' + encodeURIComponent(msg);
        window.open(waUrl, '_blank');
        window.showToast('✓ Membuka WhatsApp untuk Mitra ' + row.namaMitra);
    };

    window.openModalSendWaPlan = function () {
        var items = window.kunjunganPlanState.items || [];
        var bpMap = {};

        items.forEach(function (it) {
            var name = it.namaBp || 'BP Lapangan';
            if (!bpMap[name]) {
                bpMap[name] = {
                    name: name,
                    phone: it.phoneBp || '',
                    point: it.point || '',
                    count: 0
                };
            }
            bpMap[name].count++;
        });

        var bpList = Object.keys(bpMap).map(function (k) { return bpMap[k]; }).sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });

        var sel = document.getElementById('sendWaBpSelect');
        if (sel) {
            if (bpList.length === 0) {
                sel.innerHTML = '<option value="">Tidak ada BP yang memiliki plan di tanggal ini</option>';
            } else {
                sel.innerHTML = '<option value="">-- Pilih BP (' + bpList.length + ' BP Terjadwal) --</option>' +
                    bpList.map(function (b) {
                        return '<option value="' + b.name.replace(/"/g, '&quot;') + '" data-phone="' + (b.phone || '') + '">' +
                            b.name + ' (' + b.count + ' Mitra - ' + b.point + ')' +
                            '</option>';
                    }).join('');
            }
        }

        var phoneInput = document.getElementById('sendWaPhoneInput');
        if (phoneInput) phoneInput.value = '';

        var previewArea = document.getElementById('sendWaMessagePreview');
        if (previewArea) previewArea.value = 'Silakan pilih BP terlebih dahulu untuk melihat preview pesan WhatsApp.';

        var modal = document.getElementById('modalSendWaPlan');
        if (modal) modal.style.display = 'flex';
    };

    window.closeModalSendWaPlan = function () {
        var modal = document.getElementById('modalSendWaPlan');
        if (modal) modal.style.display = 'none';
    };

    window.onSendWaBpChange = function (bpName) {
        var sel = document.getElementById('sendWaBpSelect');
        var phoneInput = document.getElementById('sendWaPhoneInput');
        var previewArea = document.getElementById('sendWaMessagePreview');

        if (!bpName || !sel || !sel.selectedOptions || sel.selectedOptions.length === 0) {
            if (phoneInput) phoneInput.value = '';
            if (previewArea) previewArea.value = '';
            return;
        }

        var opt = sel.selectedOptions[0];
        var detectedPhone = opt.getAttribute('data-phone') || '';

        if (!detectedPhone) {
            var cachedBp = (window.cachedBpList || []).find(function (b) {
                return String(b.name || '').toLowerCase().trim() === bpName.toLowerCase().trim();
            });
            if (cachedBp && cachedBp.phone) detectedPhone = cachedBp.phone;
        }

        if (phoneInput) phoneInput.value = detectedPhone;
        window.updateWaPreviewText();
    };

    window.updateWaPreviewText = function () {
        var sel = document.getElementById('sendWaBpSelect');
        var bpName = sel ? sel.value : '';
        var previewArea = document.getElementById('sendWaMessagePreview');

        if (!bpName) {
            if (previewArea) previewArea.value = '';
            return;
        }

        var targetDate = window.kunjunganPlanState.selectedDate || 'Hari Ini';
        var allItems = window.kunjunganPlanState.items || [];
        var bpItems = allItems.filter(function (it) {
            return String(it.namaBp || '').toLowerCase().trim() === bpName.toLowerCase().trim();
        });

        var msg = window.formatKunjunganPlanWaMessage(bpName, targetDate, bpItems);
        if (previewArea) previewArea.value = msg;
    };

    window.executeSendWaToBp = function () {
        var sel = document.getElementById('sendWaBpSelect');
        var bpName = sel ? sel.value : '';
        var phoneInput = document.getElementById('sendWaPhoneInput');
        var rawPhone = phoneInput ? phoneInput.value : '';

        if (!bpName) {
            window.showLargeAlert('Perhatian', 'Silakan pilih BP tujuan terlebih dahulu!', false);
            return;
        }

        var cleanPhone = window.cleanPhoneForWa(rawPhone);
        if (!cleanPhone || cleanPhone.length < 9) {
            window.showLargeAlert('Nomor Tidak Valid', 'Silakan isi nomor WhatsApp BP dengan format yang valid (contoh: 081234567890).', false);
            return;
        }

        var previewArea = document.getElementById('sendWaMessagePreview');
        var msg = previewArea ? previewArea.value : '';
        if (!msg) {
            window.showToast('Pesan WhatsApp kosong.');
            return;
        }

        var waUrl = 'https://api.whatsapp.com/send?phone=' + cleanPhone + '&text=' + encodeURIComponent(msg);
        window.open(waUrl, '_blank');
        window.showToast('✓ Membuka WhatsApp untuk BP ' + bpName);
        window.closeModalSendWaPlan();
    };

    window.exportKunjunganPlanExcel = function () {
        var items = window.kunjunganPlanState.filteredData || window.kunjunganPlanState.filteredItems || window.kunjunganPlanState.items || [];

        if (!items || items.length === 0) {
            window.showToast('Tidak ada data Kunjungan Plan untuk diekspor!');
            return;
        }

        if (typeof XLSX === 'undefined') {
            window.exportKunjunganPlanCsv();
            return;
        }

        var aoa = [
            [
                'No', 'Tanggal Plan', 'Point', 'Area', 'Nama BP', 'Campaign / Bahan',
                'Nama Mitra', 'Cadangan', 'Nama Majelis', 'Customer Number', 'ID Loan', 'No HP Mitra',
                'Jam Plan', 'Estimasi Plafond (Rp)', 'Kesiapan',
                'Status Kunjungan (Foto)', 'Feedback Realisasi', 'Alasan Tidak Realisasi', 'Catatan Feedback',
                'Kesesuaian Tanggal Kunjungan', 'Tanggal Kunjungan Riil',
                'Link Foto Bukti', 'Realisasi KP Daily', 'Input Oleh'
            ]
        ];

        items.forEach(function (r, idx) {
            var vStatusLabel = r.isVisited ? (r.isCadangan ? 'Sudah Dikunjungi [Cadangan]' : 'Sudah Dikunjungi [Sesuai Plan]') : 'Belum Dikunjungi';
            var tglKesesuaian = r.isVisited ? (r.isDateMatch ? 'Sesuai Tanggal Plan' : 'Tanggal Kunjungan Beda') : '-';

            aoa.push([
                idx + 1,
                r.tanggal || '-',
                r.point || '-',
                r.area || '-',
                r.namaBp || '-',
                r.tipeBahan || '-',
                r.namaMitra || '-',
                r.mitraPengganti || '-',
                r.namaMajelis || '-',
                r.customerNumber || '-',
                r.idLoan || '-',
                r.noHpMitra || '-',
                r.jamPlan || '-',
                r.estimasiPlafond || 0,
                r.kesiapan || '-',
                vStatusLabel,
                r.statusRealisasi || '-',
                r.alasanTidakRealisasi || '-',
                r.catatanRealisasi || '-',
                tglKesesuaian,
                r.realVisitDate || '-',
                r.visitPhoto || '-',
                r.kpDailyStatus || '-',
                r.inputBy || '-'
            ]);
        });

        var wb = XLSX.utils.book_new();
        var ws = XLSX.utils.aoa_to_sheet(aoa);
        XLSX.utils.book_append_sheet(wb, ws, 'Kunjungan Plan');

        var filename = 'Kunjungan_Plan_' + (window.kunjunganPlanState.selectedDate || 'Semua') + '_' + Date.now() + '.xlsx';
        XLSX.writeFile(wb, filename);
        window.showToast('✓ Berhasil mendownload Excel Kunjungan Plan (' + items.length + ' data)!');
    };

    window.exportKunjunganPlanCsv = function () {
        var items = window.kunjunganPlanState.filteredData || window.kunjunganPlanState.filteredItems || window.kunjunganPlanState.items || [];

        if (!items || items.length === 0) {
            window.showToast('Tidak ada data Kunjungan Plan untuk diekspor!');
            return;
        }

        var headers = [
            'No', 'Tanggal Plan', 'Point', 'Area', 'Nama BP', 'Campaign / Bahan',
            'Nama Mitra', 'Cadangan', 'Nama Majelis', 'Customer Number', 'ID Loan', 'No HP Mitra',
            'Jam Plan', 'Estimasi Plafond', 'Kesiapan',
            'Status Kunjungan (Foto)', 'Feedback Realisasi', 'Alasan Tidak Realisasi', 'Catatan Feedback',
            'Kesesuaian Tanggal Kunjungan', 'Tanggal Kunjungan Riil',
            'Link Foto Bukti', 'Realisasi KP Daily', 'Input Oleh'
        ];

        var csvContent = "\uFEFF" + headers.map(function (h) { return '"' + h + '"'; }).join(",") + "\r\n";

        items.forEach(function (r, idx) {
            var vStatusLabel = r.isVisited ? (r.isCadangan ? 'Sudah Dikunjungi [Cadangan]' : 'Sudah Dikunjungi [Sesuai Plan]') : 'Belum Dikunjungi';
            var tglKesesuaian = r.isVisited ? (r.isDateMatch ? 'Sesuai Tanggal Plan' : 'Tanggal Kunjungan Beda') : '-';

            var rowVals = [
                idx + 1,
                r.tanggal || '-',
                r.point || '-',
                r.area || '-',
                r.namaBp || '-',
                r.tipeBahan || '-',
                r.namaMitra || '-',
                r.mitraPengganti || '-',
                r.namaMajelis || '-',
                r.customerNumber || '-',
                r.idLoan || '-',
                r.noHpMitra || '-',
                r.jamPlan || '-',
                r.estimasiPlafond || 0,
                r.kesiapan || '-',
                vStatusLabel,
                r.statusRealisasi || '-',
                r.alasanTidakRealisasi || '-',
                r.catatanRealisasi || '-',
                tglKesesuaian,
                r.realVisitDate || '-',
                r.visitPhoto || '-',
                r.kpDailyStatus || '-',
                r.inputBy || '-'
            ];
            csvContent += rowVals.map(function (v) { return '"' + String(v).replace(/"/g, '""') + '"'; }).join(",") + "\r\n";
        });

        var blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", 'Kunjungan_Plan_' + (window.kunjunganPlanState.selectedDate || 'Semua') + '_' + Date.now() + '.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        setTimeout(function () { URL.revokeObjectURL(url); }, 200);
        window.showToast('✓ Berhasil mendownload CSV Kunjungan Plan (' + items.length + ' data)!');
    };

    // ============================================================================
    // MASTER LEADS WHATSAPP DISPATCHER (REVISI BATCH 26 - IMAGE 4 FORMAT)
    // ============================================================================
    window.openModalSendWaMasterLeads = function () {
        var user = window.currentUser || {};
        var role = String(user.role || '').trim();
        var userPt = String(user.point || '').trim();

        // Populasi Dropdown Point Sesuai Kelolaan Role User & Penegakan RBAC
        var ptSel = document.getElementById('waLeadsPoint');
        if (ptSel) {
            var userArea = String(user.area || '').trim().toLowerCase();
            var allPointsMap = {};

            // 1. Ambil dari masterPointsList
            (window.masterPointsList || []).forEach(function (mp) {
                var pPoint = mp.point || mp;
                var pArea = String(mp.area || '').toLowerCase();
                if (pPoint && pPoint !== '-') {
                    allPointsMap[pPoint] = { point: pPoint, area: pArea };
                }
            });

            // 2. Ambil dinamis dari data Master Leads aktif (window.allData)
            (window.allData || []).forEach(function (r) {
                var pPoint = window.getCellValue(r, 'point') || window.getCellValue(r, 'branch') || r['_raw_2'] || r['_raw_7'] || '';
                var pArea = window.getCellValue(r, 'area') || r['_raw_3'] || r['_raw_6'] || r['_raw_1'] || '';
                if (pPoint && pPoint !== '-' && !allPointsMap[pPoint]) {
                    allPointsMap[pPoint] = { point: pPoint, area: String(pArea || '').toLowerCase() };
                }
            });

            var pointKeys = Object.keys(allPointsMap);
            var filteredPoints = pointKeys.filter(function (pName) {
                var pObj = allPointsMap[pName];
                var pArea = pObj ? pObj.area : '';
                // 1-RM & Admin: Akses SELURUH POINT se-regional Gorontalo tanpa terkecuali
                if (role === '1-RM' || role === 'Admin' || role === 'Super Admin') return true;
                // 2-AM: Sesuai Area penempatan
                if (role === '2-AM' && userArea) {
                    if (pArea && pArea !== userArea) return false;
                }
                // 3-BM, 4-BP, 5-BPR, 6-BP Buffer: Terkunci di Point penempatannya
                if ((role === '3-BM' || role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer') && userPt) {
                    return pName.toLowerCase() === userPt.toLowerCase();
                }
                return true;
            }).sort();

            var html = '<option value="">-- Pilih Point --</option>';
            filteredPoints.forEach(function (pName) {
                html += '<option value="' + pName + '">' + pName + '</option>';
            });
            ptSel.innerHTML = html;

            if ((role === '3-BM' || role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer') && userPt) {
                window.selectSelectOptionInsensitive(ptSel, userPt);
                ptSel.disabled = true;
            } else {
                ptSel.disabled = false;
            }
        }

        // Default Hari Kumpulan Hari Ini
        var hariSel = document.getElementById('waLeadsHari');
        if (hariSel) {
            var dayNames = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
            var curDay = dayNames[new Date().getDay()];
            hariSel.value = (curDay === 'Minggu') ? 'Senin' : curDay;
        }

        var activePt = ptSel ? ptSel.value : '';
        window.onMasterLeadsWaPointChange(activePt);

        var modal = document.getElementById('modalSendWaMasterLeads');
        if (modal) modal.style.display = 'flex';
    };

    window.closeModalSendWaMasterLeads = function () {
        var modal = document.getElementById('modalSendWaMasterLeads');
        if (modal) modal.style.display = 'none';
    };

    window.onMasterLeadsWaPointChange = function (pointName) {
        var bpSel = document.getElementById('waLeadsBp');
        var phoneInput = document.getElementById('waLeadsPhone');
        if (!bpSel) return;

        if (!pointName) {
            bpSel.innerHTML = '<option value="">Pilih Point terlebih dahulu</option>';
            if (phoneInput) phoneInput.value = '';
            window.onMasterLeadsWaFilterChange();
            return;
        }

        bpSel.innerHTML = '<option value="">Memuat BP...</option>';

        if (window.kunjunganPlanState && window.kunjunganPlanState.bpListCache && window.kunjunganPlanState.bpListCache[pointName]) {
            window.renderMasterLeadsWaBpOptions(window.kunjunganPlanState.bpListCache[pointName]);
        } else {
            if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getBPListByPoint === 'function') {
                google.script.run.withSuccessHandler(function (bps) {
                    if (window.kunjunganPlanState && window.kunjunganPlanState.bpListCache) {
                        window.kunjunganPlanState.bpListCache[pointName] = bps || [];
                    }
                    window.renderMasterLeadsWaBpOptions(bps || []);
                }).getBPListByPoint(pointName);
            } else {
                window.renderMasterLeadsWaBpOptions([]);
            }
        }
    };

    window.renderMasterLeadsWaBpOptions = function (bps) {
        var bpSel = document.getElementById('waLeadsBp');
        var phoneInput = document.getElementById('waLeadsPhone');
        if (!bpSel) return;

        if (!bps || bps.length === 0) {
            bpSel.innerHTML = '<option value="">Tidak ada BP terdaftar di point ini</option>';
            if (phoneInput) phoneInput.value = '';
            window.onMasterLeadsWaFilterChange();
            return;
        }

        var html = '<option value="">-- Pilih Petugas BP --</option>';
        bps.forEach(function (b) {
            html += '<option value="' + b.name + '" data-nik="' + (b.nik || '') + '" data-phone="' + (b.phone || '') + '">' + b.name + ' (' + (b.role || 'BP') + ')</option>';
        });
        bpSel.innerHTML = html;

        var user = window.currentUser || {};
        var role = String(user.role || '').trim();
        var uNik = String(user.nik || '').trim();
        var uName = String(user.name || '').trim().toLowerCase();

        if ((role === '4-BP' || role === '5-BPR' || role === '6-BP Buffer') && (uNik || uName)) {
            // Pencocokan presisi: NIK terlebih dahulu, lalu kesamaan nama
            var matchedBp = null;
            for (var bi = 0; bi < bps.length; bi++) {
                var b = bps[bi];
                var bNik = String(b.nik || '').trim();
                var bName = String(b.name || '').trim().toLowerCase();
                if (uNik && bNik && bNik === uNik) {
                    matchedBp = b;
                    break;
                }
                if (bName && uName && (bName === uName || bName.indexOf(uName) !== -1 || uName.indexOf(bName) !== -1)) {
                    matchedBp = b;
                    break;
                }
            }
            if (matchedBp) {
                bpSel.value = matchedBp.name;
                bpSel.disabled = true;
                window.onMasterLeadsWaBpChange(matchedBp.name);
            } else if (user.name) {
                bpSel.value = user.name;
                window.onMasterLeadsWaBpChange(user.name);
            } else {
                if (phoneInput) phoneInput.value = '';
                window.onMasterLeadsWaFilterChange();
            }
        } else {
            bpSel.disabled = false;
            if (phoneInput) phoneInput.value = '';
            window.onMasterLeadsWaFilterChange();
        }
    };

    window.onMasterLeadsWaBpChange = function (bpName) {
        var bpSel = document.getElementById('waLeadsBp');
        var phoneInput = document.getElementById('waLeadsPhone');
        if (bpSel && bpSel.selectedOptions && bpSel.selectedOptions[0]) {
            var phone = bpSel.selectedOptions[0].getAttribute('data-phone') || '';
            if (phoneInput) phoneInput.value = phone;
        }
        window.onMasterLeadsWaFilterChange();
    };

    window.onMasterLeadsWaFilterChange = function () {
        var pt = document.getElementById('waLeadsPoint') ? document.getElementById('waLeadsPoint').value : '';
        var camp = document.getElementById('waLeadsCampaign') ? document.getElementById('waLeadsCampaign').value : '';
        var hari = document.getElementById('waLeadsHari') ? document.getElementById('waLeadsHari').value : '';
        var bp = document.getElementById('waLeadsBp') ? document.getElementById('waLeadsBp').value : '';
        var stProses = document.getElementById('waLeadsStatusProses') ? document.getElementById('waLeadsStatusProses').value : 'belum';
        var tanggapan = document.getElementById('waLeadsTanggapanMitra') ? document.getElementById('waLeadsTanggapanMitra').value : '';
        var preview = document.getElementById('waLeadsPreviewText');

        if (!pt) {
            if (preview) preview.value = 'Silakan pilih Point Cabang untuk memuat bahan leads...';
            var summaryCard = document.getElementById('waLeadsSummaryCard');
            if (summaryCard) summaryCard.style.display = 'none';
            return;
        }

        if (preview) preview.value = 'Memuat dan menyusun bahan WhatsApp...';

        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getMasterLeadsWaData === 'function') {
            google.script.run.withSuccessHandler(function (res) {
                if (res && res.status === 'success') {
                    // Update pilihan dropdown Tanggapan Mitra secara dinamis dari database
                    if (res.uniqueTanggapans && res.uniqueTanggapans.length > 0) {
                        var waTanggapanSel = document.getElementById('waLeadsTanggapanMitra');
                        if (waTanggapanSel) {
                            var curVal = waTanggapanSel.value;
                            var optHtml = '<option value="">Semua Tanggapan</option><option value="belum_ada_feedback">Belum Ada Feedback (-)</option>';
                            res.uniqueTanggapans.forEach(function (t) {
                                optHtml += '<option value="' + t.replace(/"/g, '&quot;') + '">' + t + '</option>';
                            });
                            waTanggapanSel.innerHTML = optHtml;
                            waTanggapanSel.value = curVal;
                        }
                    }
                    window.renderMasterLeadsWaMessage(res);
                } else {
                    if (preview) preview.value = 'Gagal memuat data: ' + (res ? res.message : 'Error server');
                }
            }).withFailureHandler(function (err) {
                if (preview) preview.value = 'Kendala server: ' + err.toString();
            }).getMasterLeadsWaData(window.currentUser, pt, hari, bp, camp, stProses, tanggapan);
        } else {
            window.renderMasterLeadsWaMessage({
                point: pt,
                day: hari || 'Semua Hari',
                bpName: bp || 'Petugas Lapangan',
                campaignFilter: camp || 'Semua Kategori',
                summary: { renewalCount: 0, renewalAmount: 0, reactivationCount: 0, reactivationAmount: 0, drawdownCount: 0, drawdownAmount: 0, totalCount: 0, totalAmount: 0 },
                mitras: []
            });
        }
    };

    window.formatPlafondShortClient = function (val) {
        var num = parseFloat(String(val || 0).replace(/[^0-9]/g, '')) || 0;
        if (num <= 0) return '0 Jt';
        if (num >= 1000000) {
            var jt = num / 1000000;
            if (jt % 1 === 0) return jt + ' Jt';
            return jt.toFixed(1).replace('.0', '') + ' Jt';
        } else if (num >= 1000) {
            return Math.round(num / 1000) + ' Rb';
        }
        return String(num);
    };

    window.renderMasterLeadsWaMessage = function (data) {
        var pt = data.point || '-';
        var day = data.day || 'Semua Hari';
        var bp = data.bpName || '-';
        var sum = data.summary || {};
        var mitras = data.mitras || [];

        var summaryCard = document.getElementById('waLeadsSummaryCard');
        var badgeCount = document.getElementById('waLeadsBadgeCount');
        var breakdownText = document.getElementById('waLeadsBreakdownText');

        if (summaryCard) summaryCard.style.display = 'block';
        if (badgeCount) badgeCount.textContent = (sum.totalCount || 0) + ' Mitra';
        if (breakdownText) {
            breakdownText.innerHTML = '• <strong>Renewal:</strong> ' + (sum.renewalCount || 0) + ' Mitra (Rp' + Number(sum.renewalAmount || 0).toLocaleString('en-US') + ')<br>' +
                '• <strong>Reactivation:</strong> ' + (sum.reactivationCount || 0) + ' Mitra (Rp' + Number(sum.reactivationAmount || 0).toLocaleString('en-US') + ')<br>' +
                ((sum.drawdownCount > 0) ? ('• <strong>Drawdown:</strong> ' + sum.drawdownCount + ' Mitra (Rp' + Number(sum.drawdownAmount || 0).toLocaleString('en-US') + ')<br>') : '') +
                '• <strong>Total Potensial:</strong> ' + (sum.totalCount || 0) + ' Mitra (Rp' + Number(sum.totalAmount || 0).toLocaleString('en-US') + ')';
        }

        // Format Identik Gambar 4 (Standar Operasional):
        var msg = '📋 *BAHAN POTENSIAL DISBURSEMENT*\n' +
            '🏦 *POINT ' + pt + '*\n' +
            '*Hari Kumpulan: ' + day + '*\n\n' +
            '👤 *BP: ' + (bp !== '-' ? bp : 'Petugas Lapangan') + '*\n' +
            'Renewal: ' + (sum.renewalCount || 0) + ' Mitra | Rp' + Number(sum.renewalAmount || 0).toLocaleString('en-US') + '\n' +
            'Reactivation: ' + (sum.reactivationCount || 0) + ' Mitra | Rp' + Number(sum.reactivationAmount || 0).toLocaleString('en-US') + '\n';

        if (sum.drawdownCount > 0) {
            msg += 'Drawdown: ' + sum.drawdownCount + ' Mitra | Rp' + Number(sum.drawdownAmount || 0).toLocaleString('en-US') + '\n';
        }

        msg += 'Total: ' + (sum.totalCount || 0) + ' Mitra | Rp' + Number(sum.totalAmount || 0).toLocaleString('en-US') + '\n\n';

        if (mitras.length === 0) {
            msg += '_(Tidak ada mitra untuk kombinasi filter ini)_\n';
        } else {
            mitras.forEach(function (m, idx) {
                var campName = m.campaignGroup || m.campaign || 'Renewal';
                var plfShort = window.formatPlafondShortClient(m.plafond);
                var numStr = (idx + 1) + '. *' + (m.name || '-') + '*';
                var majelisStr = m.majelis || '-';
                var campPlfStr = campName + ' | ' + plfShort;

                msg += numStr + '\n' +
                    majelisStr + '\n' +
                    campPlfStr + '\n';

                if (m.phone && m.phone !== '-') {
                    msg += m.phone + '\n';
                }

                if (m.idLoan || m.customerNumber) {
                    var idParts = [];
                    if (m.idLoan && m.idLoan !== '-') idParts.push('Loan: ' + m.idLoan);
                    if (m.customerNumber && m.customerNumber !== '-') idParts.push('CN: ' + m.customerNumber);
                    if (idParts.length > 0) {
                        msg += idParts.join(' / ') + '\n';
                    }
                }

                msg += '\n';
            });
        }

        var preview = document.getElementById('waLeadsPreviewText');
        if (preview) preview.value = msg;
    };

    window.copyMasterLeadsWaText = function () {
        var preview = document.getElementById('waLeadsPreviewText');
        if (!preview || !preview.value) {
            window.showToast('Tidak ada teks untuk disalin!');
            return;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(preview.value).then(function () {
                window.showToast('✓ Format WhatsApp berhasil disalin ke clipboard!');
            });
        } else {
            preview.select();
            document.execCommand('copy');
            window.showToast('✓ Format WhatsApp berhasil disalin!');
        }
    };

    window.executeSendMasterLeadsWa = function () {
        var phoneInput = document.getElementById('waLeadsPhone');
        var preview = document.getElementById('waLeadsPreviewText');

        var rawPhone = phoneInput ? phoneInput.value.trim() : '';
        var msg = preview ? preview.value.trim() : '';

        if (!rawPhone) {
            window.showLargeAlert('Nomor WhatsApp Belum Diisi', 'Silakan masukkan nomor WhatsApp Petugas BP terlebih dahulu!', false);
            if (phoneInput) phoneInput.focus();
            return;
        }

        if (!msg) {
            window.showLargeAlert('Pesan Kosong', 'Tidak ada data bahan untuk dikirim.', false);
            return;
        }

        var cleanPhone = rawPhone.replace(/[^0-9]/g, '');
        if (cleanPhone.startsWith('0')) {
            cleanPhone = '62' + cleanPhone.substring(1);
        } else if (!cleanPhone.startsWith('62')) {
            cleanPhone = '62' + cleanPhone;
        }

        var waUrl = 'https://api.whatsapp.com/send?phone=' + cleanPhone + '&text=' + encodeURIComponent(msg);
        window.open(waUrl, '_blank');
        window.showToast('🚀 Membuka WhatsApp untuk pengiriman bahan...');
    };

    window.addEventListener('DOMContentLoaded', function () {
        try {
            var savedUser = localStorage.getItem('zettbos_user');
            if (savedUser) {
                window.currentUser = JSON.parse(savedUser);
            }
        } catch (e) { }

        var savedTheme = localStorage.getItem('zettbos_theme');
        if (savedTheme === 'dark' && document.body) {
            document.body.classList.add('dark-mode');
        }

        // Pengambilan Lokasi GPS Otomatis Seketika Saat Aplikasi Dibuka
        if (typeof window.triggerImmediateLocationFetch === 'function') {
            window.triggerImmediateLocationFetch();
        }

        if (typeof window.initLoginRememberMe === 'function') window.initLoginRememberMe();
        if (typeof window.updateUserUI === 'function') window.updateUserUI();
        if (typeof window.initDraggableAssistant === 'function') window.initDraggableAssistant();
        if (typeof google !== 'undefined' && google.script && google.script.run && typeof google.script.run.getMasterPoints === 'function') {
            google.script.run.withSuccessHandler(function (pts) {
                if (pts && pts.length > 0) window.masterPointsList = pts;
            }).getMasterPoints();
        }

        // Resolving rute awal dari URL (Opsi A GitHub Pages / 404 redirect / ?r=)
        var initialKey = 'landingPage';
        try {
            var redirectSlug = '';
            try {
                redirectSlug = sessionStorage.getItem('zettbos_redirect_route') || '';
                if (redirectSlug) sessionStorage.removeItem('zettbos_redirect_route');
            } catch (e) { }
            if (!redirectSlug && window.location.search) {
                var sp = new URLSearchParams(window.location.search);
                redirectSlug = sp.get('r') || '';
            }
            if (!redirectSlug && window.location.pathname) {
                var bp = window.getAppBasePath();
                if (window.location.pathname.indexOf(bp) === 0) {
                    redirectSlug = window.location.pathname.slice(bp.length);
                }
            }
            if (redirectSlug && typeof window.resolveMenuKeyFromSlug === 'function') {
                initialKey = window.resolveMenuKeyFromSlug(redirectSlug);
            }
        } catch (e) { }

        if (typeof window.openMenu === 'function') {
            window.openMenu(initialKey, null, { skipPushState: initialKey === 'landingPage' && window.location.pathname === window.getAppBasePath() });
        }

        window.addEventListener('popstate', function (ev) {
            if (typeof window.openMenu !== 'function') return;
            var popKey = (ev && ev.state && ev.state.menuKey) ? ev.state.menuKey : null;
            if (!popKey && window.location.pathname) {
                var bp2 = window.getAppBasePath();
                var slug2 = window.location.pathname.indexOf(bp2) === 0 ? window.location.pathname.slice(bp2.length) : '';
                popKey = window.resolveMenuKeyFromSlug(slug2);
            }
            window.openMenu(popKey || 'landingPage', null, { skipPushState: true });
        });

        if (typeof window.pollOnlineUsers === 'function') {
            setInterval(window.pollOnlineUsers, 30000);
            window.pollOnlineUsers();
        }
        if (typeof window.pollChatUnread === 'function') {
            setInterval(window.pollChatUnread, 20000);
            setTimeout(window.pollChatUnread, 3000);
        }
        document.addEventListener('visibilitychange', function () {
            if (!document.hidden) {
                if (typeof window.pollOnlineUsers === 'function') window.pollOnlineUsers();
                if (typeof window.pollChatUnread === 'function') window.pollChatUnread();
                if (window.currentKey === 'trackingMaps' && typeof window.loadTrackingData === 'function') window.loadTrackingData();
            }
        });
    });

    window.addEventListener('click', function (e) {
        var topPopup = document.getElementById('topOnlinePopup');
        var topBtn = document.getElementById('topOnlineCountBadge');
        if (topPopup && topPopup.style.display === 'block') {
            if (!topPopup.contains(e.target) && (!topBtn || !topBtn.contains(e.target))) {
                topPopup.style.display = 'none';
            }
        }
    });

