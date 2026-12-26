(function () {
  if (window.__kjConsentInit) return;
  window.__kjConsentInit = true;

  var STORAGE_KEY = 'kj_consent_v1';
  var DEFAULT_STATE = {
    v: 1,
    analytics_storage: 'denied',
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };

  function readConsent() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return {
        v: 1,
        analytics_storage: parsed.analytics_storage === 'granted' ? 'granted' : 'denied',
        ad_storage: parsed.ad_storage === 'granted' ? 'granted' : 'denied',
        ad_user_data: parsed.ad_user_data === 'granted' ? 'granted' : 'denied',
        ad_personalization: parsed.ad_personalization === 'granted' ? 'granted' : 'denied',
        updatedAt: parsed.updatedAt || null,
      };
    } catch (e) {
      return null;
    }
  }

  function applyGtagUpdate(state) {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () { window.dataLayer.push(arguments); };
    }
    window.gtag('consent', 'update', {
      analytics_storage: state.analytics_storage,
      ad_storage: state.ad_storage,
      ad_user_data: state.ad_user_data,
      ad_personalization: state.ad_personalization,
    });
  }

  function saveConsent(state) {
    var payload = {
      v: 1,
      analytics_storage: state.analytics_storage === 'granted' ? 'granted' : 'denied',
      ad_storage: state.ad_storage === 'granted' ? 'granted' : 'denied',
      ad_user_data: state.ad_user_data === 'granted' ? 'granted' : 'denied',
      ad_personalization: state.ad_personalization === 'granted' ? 'granted' : 'denied',
      updatedAt: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) { /* private browsing */ }
    applyGtagUpdate(payload);
    try {
      window.dispatchEvent(new CustomEvent('koyjabo:consent-changed', { detail: payload }));
    } catch (e) { /* older browsers */ }
    return payload;
  }

  var STRINGS = {
    en: {
      bannerTitle: 'Your Privacy & Cookie Choices',
      bannerDesc: 'KoyJabo uses necessary storage to keep routes and offline features working. Optional analytics and advertising storage stay off unless you choose to allow them.',
      policyLink: 'Privacy & Cookie Policy',
      acceptAll: 'Accept all',
      rejectAll: 'Reject optional',
      customize: 'Customize',
      modalTitle: 'Cookie & Consent Preferences',
      modalIntro: 'Manage optional storage categories below. Necessary storage is always active so transport search and offline features work reliably.',
      necessaryTitle: 'Necessary storage',
      necessaryDesc: 'Required for core site navigation, offline route cache, language settings, and security.',
      alwaysOn: 'Always active',
      analyticsTitle: 'Analytics storage (analytics_storage)',
      analyticsDesc: 'Helps us understand which transport routes and destination guides are most useful via Google Analytics 4.',
      adStorageTitle: 'Advertising storage (ad_storage)',
      adStorageDesc: 'Allows Google AdSense to store cookies or local identifiers for ad delivery and frequency capping.',
      adUserDataTitle: 'Advertising user data (ad_user_data)',
      adUserDataDesc: 'Controls whether aggregated usage signals may be sent to Google for advertising purposes.',
      adPersTitle: 'Advertising personalization (ad_personalization)',
      adPersDesc: 'Allows ads to be personalized based on your interests. When off, only non-personalized ads may be shown.',
      savePrefs: 'Save preferences',
      close: 'Close',
    },
    bn: {
      bannerTitle: 'আপনার গোপনীয়তা ও কুকি পছন্দ',
      bannerDesc: 'রুট ও অফলাইন ফিচার চালু রাখতে কই যাবো প্রয়োজনীয় স্টোরেজ ব্যবহার করে। আপনি অনুমতি না দেওয়া পর্যন্ত অ্যানালিটিক্স ও বিজ্ঞাপন স্টোরেজ বন্ধ থাকে।',
      policyLink: 'গোপনীয়তা ও কুকি নীতি',
      acceptAll: 'সব গ্রহণ করুন',
      rejectAll: 'ঐচ্ছিক প্রত্যাখ্যান',
      customize: 'কাস্টমাইজ',
      modalTitle: 'কুকি ও সম্মতি সেটিংস',
      modalIntro: 'নিচের ঐচ্ছিক স্টোরেজ বিভাগগুলো নিয়ন্ত্রণ করুন। পরিবহন অনুসন্ধান ও অফলাইন সুবিধার জন্য প্রয়োজনীয় স্টোরেজ সবসময় চালু থাকে।',
      necessaryTitle: 'প্রয়োজনীয় স্টোরেজ',
      necessaryDesc: 'মূল নেভিগেশন, অফলাইন রুট ক্যাশ, ভাষা সেটিংস ও নিরাপত্তার জন্য আবশ্যক।',
      alwaysOn: 'সবসময় সক্রিয়',
      analyticsTitle: 'অ্যানালিটিক্স স্টোরেজ (analytics_storage)',
      analyticsDesc: 'Google Analytics 4-এর মাধ্যমে কোন রুট ও ভ্রমণ গাইড বেশি উপকারী তা বুঝতে সাহায্য করে।',
      adStorageTitle: 'বিজ্ঞাপন স্টোরেজ (ad_storage)',
      adStorageDesc: 'Google AdSense-কে বিজ্ঞাপন প্রদর্শনের জন্য কুকি বা লোকাল আইডেন্টিফায়ার ব্যবহারের অনুমতি দেয়।',
      adUserDataTitle: 'বিজ্ঞাপন ইউজার ডেটা (ad_user_data)',
      adUserDataDesc: 'বিজ্ঞাপনের উদ্দেশ্যে Google-এ সম্মিলিত ব্যবহারের তথ্য পাঠানো যাবে কি না তা নিয়ন্ত্রণ করে।',
      adPersTitle: 'বিজ্ঞাপন পার্সোনালাইজেশন (ad_personalization)',
      adPersDesc: 'আগ্রহ অনুযায়ী বিজ্ঞাপন দেখানোর অনুমতি দেয়। বন্ধ থাকলে কেবল সাধারণ বিজ্ঞাপন দেখানো হতে পারে।',
      savePrefs: 'পছন্দ সংরক্ষণ করুন',
      close: 'বন্ধ করুন',
    },
    ar: {
      bannerTitle: 'خيارات الخصوصية وملفات تعريف الارتباط',
      bannerDesc: 'يستخدم كوي جابو التخزين الضروري لتشغيل المسارات والميزات دون اتصال. تبقى تحليلات الزوار والإعلانات الاختيارية معطلة ما لم توافق عليها.',
      policyLink: 'سياسة الخصوصية وملفات الارتباط',
      acceptAll: 'قبول الكل',
      rejectAll: 'رفض الاختيارية',
      customize: 'تخصيص',
      modalTitle: 'تفضيلات ملفات الارتباط والموافقة',
      modalIntro: 'تحكم في فئات التخزين الاختيارية أدناه. يبقى التخزين الضروري نشطاً دائماً لضمان عمل البحث والميزات دون اتصال.',
      necessaryTitle: 'التخزين الضروري',
      necessaryDesc: 'مطلوب للتنقل الأساسي وذاكرة المسارات دون اتصال وإعدادات اللغة والأمان.',
      alwaysOn: 'نشط دائماً',
      analyticsTitle: 'تخزين التحليلات (analytics_storage)',
      analyticsDesc: 'يساعدنا على فهم المسارات والأدلة الأكثر فائدة عبر Google Analytics 4.',
      adStorageTitle: 'تخزين الإعلانات (ad_storage)',
      adStorageDesc: 'يتيح لـ Google AdSense تخزين ملفات تعريف الارتباط لعرض الإعلانات.',
      adUserDataTitle: 'بيانات مستخدم الإعلانات (ad_user_data)',
      adUserDataDesc: 'يتحكم في إمكانية إرسال إشارات الاستخدام المجمعة إلى Google لأغراض الإعلان.',
      adPersTitle: 'تخصيص الإعلانات (ad_personalization)',
      adPersDesc: 'يسمح بعرض إعلانات مخصصة وفق اهتماماتك. عند الإيقاف، قد تظهر إعلانات غير مخصصة فقط.',
      savePrefs: 'حفظ التفضيلات',
      close: 'إغلاق',
    },
  };

  function getLang() {
    var docLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if (docLang.indexOf('ar') === 0) return 'ar';
    if (docLang.indexOf('bn') === 0) return 'bn';
    try {
      var savedLang = localStorage.getItem('kj-language');
      if (savedLang === 'bn' && docLang !== 'en') return 'bn';
    } catch (e) {}
    return 'en';
  }

  function injectStyles() {
    if (document.getElementById('kj-consent-styles')) return;
    var style = document.createElement('style');
    style.id = 'kj-consent-styles';
    style.textContent = [
      '#kj-consent-banner{position:fixed;inset-inline:12px;bottom:calc(12px + var(--kj-native-ad-h,0px) + env(safe-area-inset-bottom,var(--safe-area-inset-bottom,0px)));z-index:10040;max-width:680px;margin-inline:auto;background:#ffffff;color:#0f1f17;border:1px solid #cfe3d8;border-radius:16px;box-shadow:0 16px 40px rgba(10,46,34,.18);padding:16px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans Bengali",sans-serif;box-sizing:border-box}',
      '#kj-consent-banner[hidden],#kj-consent-modal[hidden]{display:none!important}',
      '#kj-consent-banner *{box-sizing:border-box}',
      '.kj-cb-title{margin:0 0 6px;font-size:15px;font-weight:800;color:#0f1f17}',
      '.kj-cb-desc{margin:0 0 12px;font-size:13px;line-height:1.5;color:#3f5549}',
      '.kj-cb-desc a{color:#084f34;font-weight:600;text-decoration:underline}',
      '.kj-cb-actions{display:flex;flex-wrap:wrap;gap:8px}',
      '.kj-c-btn{min-height:44px;padding:8px 14px;border-radius:10px;font-size:13px;font-weight:700;cursor:pointer;border:1px solid #cfe3d8;background:#f4f8f6;color:#0f1f17}',
      '.kj-c-btn:focus-visible{outline:3px solid #0c6b47;outline-offset:2px}',
      '.kj-c-btn-primary{background:#0c6b47;color:#ffffff;border-color:#0c6b47}',
      '.kj-c-btn-primary:hover{background:#084f34}',
      '#kj-consent-modal{position:fixed;inset:0;z-index:10050;background:rgba(10,25,18,.62);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;padding:16px;padding-bottom:calc(16px + env(safe-area-inset-bottom,var(--safe-area-inset-bottom,0px)));font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans Bengali",sans-serif}',
      '.kj-cm-card{width:100%;max-width:540px;max-height:90vh;overflow-y:auto;background:#ffffff;color:#0f1f17;border-radius:18px;border:1px solid #cfe3d8;padding:20px;box-shadow:0 24px 60px rgba(0,0,0,.28)}',
      '.kj-cm-head{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:8px}',
      '.kj-cm-head h2{margin:0;font-size:18px;font-weight:800}',
      '.kj-cm-intro{margin:0 0 14px;font-size:13px;line-height:1.5;color:#3f5549}',
      '.kj-cm-row{border:1px solid #dce9e2;border-radius:12px;padding:12px;margin-bottom:10px;display:flex;align-items:flex-start;justify-content:space-between;gap:12px;background:#f9fcfa}',
      '.kj-cm-row strong{display:block;font-size:14px;margin-bottom:3px}',
      '.kj-cm-row span{display:block;font-size:12px;line-height:1.45;color:#42594d}',
      '.kj-cm-badge{font-size:11px;font-weight:700;color:#084f34;background:#d8efe2;padding:4px 8px;border-radius:999px;white-space:nowrap}',
      '.kj-cm-switch{width:20px;height:20px;accent-color:#0c6b47;cursor:pointer;flex-shrink:0;margin-top:2px}',
      '.kj-cm-foot{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;justify-content:flex-end}',
      '@media(max-width:480px){.kj-cb-actions .kj-c-btn,.kj-cm-foot .kj-c-btn{flex:1 1 auto;text-align:center}}'
    ].join('');
    document.head.appendChild(style);
  }

  var bannerEl = null;
  var modalEl = null;

  function hideBanner() {
    if (bannerEl) bannerEl.hidden = true;
  }

  function showBanner() {
    if (bannerEl) bannerEl.hidden = false;
  }

  var prefOpener = null; // element to refocus when the preferences dialog closes
  function openPreferences() {
    if (!modalEl) buildUi();
    var current = readConsent() || DEFAULT_STATE;
    var fields = ['analytics_storage', 'ad_storage', 'ad_user_data', 'ad_personalization'];
    for (var i = 0; i < fields.length; i++) {
      var cb = document.getElementById('kj-cm-' + fields[i]);
      if (cb) cb.checked = current[fields[i]] === 'granted';
    }
    prefOpener = document.activeElement;
    modalEl.hidden = false;
    var closeBtn = document.getElementById('kj-consent-close');
    if (closeBtn) closeBtn.focus();
  }

  function closePreferences() {
    if (modalEl) modalEl.hidden = true;
    if (prefOpener && prefOpener.focus) prefOpener.focus();
    prefOpener = null;
  }

  function buildUi() {
    if (bannerEl) return;
    injectStyles();
    var lang = getLang();
    var t = STRINGS[lang] || STRINGS.en;
    var dir = lang === 'ar' ? 'rtl' : (document.documentElement.getAttribute('dir') || 'ltr');

    bannerEl = document.createElement('aside');
    bannerEl.id = 'kj-consent-banner';
    bannerEl.setAttribute('role', 'region');
    bannerEl.setAttribute('aria-label', t.bannerTitle);
    bannerEl.setAttribute('dir', dir);
    bannerEl.hidden = true;
    bannerEl.innerHTML =
      '<p class="kj-cb-title">' + t.bannerTitle + '</p>' +
      '<p class="kj-cb-desc">' + t.bannerDesc + ' <a href="/privacy">' + t.policyLink + '</a>.</p>' +
      '<div class="kj-cb-actions">' +
        '<button type="button" id="kj-consent-accept" class="kj-c-btn kj-c-btn-primary">' + t.acceptAll + '</button>' +
        '<button type="button" id="kj-consent-reject" class="kj-c-btn">' + t.rejectAll + '</button>' +
        '<button type="button" id="kj-consent-customize" class="kj-c-btn">' + t.customize + '</button>' +
      '</div>';

    modalEl = document.createElement('div');
    modalEl.id = 'kj-consent-modal';
    modalEl.setAttribute('role', 'dialog');
    modalEl.setAttribute('aria-modal', 'true');
    modalEl.setAttribute('aria-labelledby', 'kj-consent-modal-title');
    modalEl.setAttribute('dir', dir);
    modalEl.hidden = true;
    modalEl.innerHTML =
      '<div class="kj-cm-card">' +
        '<div class="kj-cm-head">' +
          '<h2 id="kj-consent-modal-title">' + t.modalTitle + '</h2>' +
          '<button type="button" id="kj-consent-close" class="kj-c-btn" aria-label="' + t.close + '">✕</button>' +
        '</div>' +
        '<p class="kj-cm-intro">' + t.modalIntro + ' <a href="/privacy">' + t.policyLink + '</a>.</p>' +
        '<div class="kj-cm-row"><div><strong>' + t.necessaryTitle + '</strong><span>' + t.necessaryDesc + '</span></div><span class="kj-cm-badge">' + t.alwaysOn + '</span></div>' +
        '<label class="kj-cm-row" for="kj-cm-analytics_storage"><div><strong>' + t.analyticsTitle + '</strong><span>' + t.analyticsDesc + '</span></div><input id="kj-cm-analytics_storage" class="kj-cm-switch" type="checkbox" /></label>' +
        '<label class="kj-cm-row" for="kj-cm-ad_storage"><div><strong>' + t.adStorageTitle + '</strong><span>' + t.adStorageDesc + '</span></div><input id="kj-cm-ad_storage" class="kj-cm-switch" type="checkbox" /></label>' +
        '<label class="kj-cm-row" for="kj-cm-ad_user_data"><div><strong>' + t.adUserDataTitle + '</strong><span>' + t.adUserDataDesc + '</span></div><input id="kj-cm-ad_user_data" class="kj-cm-switch" type="checkbox" /></label>' +
        '<label class="kj-cm-row" for="kj-cm-ad_personalization"><div><strong>' + t.adPersTitle + '</strong><span>' + t.adPersDesc + '</span></div><input id="kj-cm-ad_personalization" class="kj-cm-switch" type="checkbox" /></label>' +
        '<div class="kj-cm-foot">' +
          '<button type="button" id="kj-consent-modal-reject" class="kj-c-btn">' + t.rejectAll + '</button>' +
          '<button type="button" id="kj-consent-save" class="kj-c-btn">' + t.savePrefs + '</button>' +
          '<button type="button" id="kj-consent-modal-accept" class="kj-c-btn kj-c-btn-primary">' + t.acceptAll + '</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(bannerEl);
    document.body.appendChild(modalEl);

    function acceptAll() {
      saveConsent({
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted',
      });
      hideBanner();
      closePreferences();
    }

    function rejectAll() {
      saveConsent(DEFAULT_STATE);
      hideBanner();
      closePreferences();
    }

    function saveGranular() {
      saveConsent({
        analytics_storage: document.getElementById('kj-cm-analytics_storage').checked ? 'granted' : 'denied',
        ad_storage: document.getElementById('kj-cm-ad_storage').checked ? 'granted' : 'denied',
        ad_user_data: document.getElementById('kj-cm-ad_user_data').checked ? 'granted' : 'denied',
        ad_personalization: document.getElementById('kj-cm-ad_personalization').checked ? 'granted' : 'denied',
      });
      hideBanner();
      closePreferences();
    }

    document.getElementById('kj-consent-accept').addEventListener('click', acceptAll);
    document.getElementById('kj-consent-modal-accept').addEventListener('click', acceptAll);
    document.getElementById('kj-consent-reject').addEventListener('click', rejectAll);
    document.getElementById('kj-consent-modal-reject').addEventListener('click', rejectAll);
    document.getElementById('kj-consent-customize').addEventListener('click', openPreferences);
    document.getElementById('kj-consent-save').addEventListener('click', saveGranular);
    document.getElementById('kj-consent-close').addEventListener('click', closePreferences);
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closePreferences();
    });
    document.addEventListener('keydown', function (e) {
      if (!modalEl || modalEl.hidden) return;
      // stopPropagation: the app's window-level Escape = "go back" must not also fire
      if (e.key === 'Escape') { e.stopPropagation(); closePreferences(); return; }
      if (e.key !== 'Tab') return;
      // keep Tab / Shift+Tab inside the modal dialog
      var f = Array.prototype.filter.call(modalEl.querySelectorAll('button,input,a[href]'), function (x) { return x.offsetWidth > 0; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (!modalEl.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
      else if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  function init() {
    buildUi();
    var saved = readConsent();
    if (!saved) {
      showBanner();
    } else {
      applyGtagUpdate(saved);
      hideBanner();
    }
  }

  window.openConsentPreferences = openPreferences;
  window.getKoyJaboConsent = function () { return readConsent() || DEFAULT_STATE; };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
