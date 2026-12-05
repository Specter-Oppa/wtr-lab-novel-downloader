// ==UserScript==
// @name         WTR LAB Mobile and PC Updated V7 Chapter Download + Word Replace
// @namespace    Violentmonkey Scripts
// @version      7.9.5
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAKuElEQVR42u2aeXRU1R3H3733LfNmyWSZCVlkC1v2BIOQEAMJQRDQgFAVoXiQHKDi0p6eU4+2bpRjT61VW7Rqq21VkCpqBQHZAhhCICEkRAiSlZCQhCST2fPmzZt33739Y8QDtHrIJCD25P75trmfd7+/3/3+fm/A2AlJzI95QOZHPoYBhgGGAYYB/q8AIAQAgMuPAAAghFcdvBkBKGUQgqqKNU27fLqEEFVVCaHXiWHIADiOtdudOdnZSUmJXq8XQgghxKpqtVoK8meMGhUvyzKEQ69YFBFlHYKnICRJvvS0lA3rnzMZjVXVNYQQjuPcHk9udvaG55+NjIisrjmJsTrk6zAErwQAQAiJioxYtXJlRnoahJDnOUopwzCUUkEniKK4aFHRgvl3ulxujmODp24WAEopx3Eej/fee5fMnJGLMcZYI4R+exoh1NHRKfX3L1+2NHf6dIfDxXHcTQTA87zD4Zg5M2918cqq6ppTp88YTUZKyeXrAyBobWu3Rkc/tHJFfHxcQB1KIcHBJU0o+/0JCWMfW7dWVdQT1TUa0eCVk9M0LcwUVlv71f59B4ruWrB40cJAQGFZ9qYAQAghhNYUr5o8OfPTbdvb2ttNRqNGyJUiYyCEARUfKi2tb2hcvnxpTna2w+EYKiHBkKUvCEJPT2/hrPyFRXcfLis/UV2DIPqfFxNC9Dqhp7f385279DpxTfFDY8eMGaqsGuIjWJb1eryTMzPWrV3T2dlVUnIQY8xdSj7fBXz6dN2Onbtysqc+uGIZyyKE0A8DEMyb5gjzL3/xWFxMzPadO3t6ewVBIFeJ5wodMcGtreJ4Vd2Zs/f9ZEn2tGk2Wx8/aCHB0KQv+/33LVkydeqUnbt3f/31WY7jKKUAgO9KL4BhKCGCIEiS74vde32yvLq4eMKEcb5BC2nANyMIfT7f1Kxbly+7v7GxufL4iSASAAxWMcaYaNqlpaAMwxBKMMbBFSCE8Dzf1NKybduOjPSUtauLyfdiDz0AAICBgBCyZPEiUS8e+rLU6/XyPE8pxZjEx8fFxIxwud0+n4wQopQilnW7PSrGoigqihKcKoKw+uTJqurq3Nyc1JRkRfHfUACs4lGjR2ZlZdXVnW093waDE0XI4/UkjBkDAWhoaFQUBUJICMNz3MWL3U6Hc9KkCRaLBWMc3PtkWa6pqTXojTnTpnk8/YOJ5gED+P1KRlq6Xi+erquTJInnOACAoiixsTFTsrKamlrO1jfwPM8wDKVEFMXmlpbDR8rGjU3ISE+TZTk4Vwih0+XWNJyRkc4LfDB+bhCApuGYmBEAAI/HE9R6UNyzCwri4mI+3bat9XybyWQihBBCEEIAgC9Lyzo6OgpnFURbrbLsZwDD85ytz9bU1BwdbQ03mzVNu3FBDCGU+iVR1JmMxmD8SZI0evTovLzc8orK3Xv29fT0eDyeoMnz+/0BVa2tPbX103/HxcXm588AEEAGEkJFnS4qKopoWJIkCGHIFnVgAIQQQRDOnPlakQMTJ4w3GAyapukN+tmFBZIkvfP3d2022yPr1t455w4AgNPpihkx4qcPLE0Yl7D5gw+rqk7MKSwcM3qUJEkY4/j4+NGjRlbX1A4ykw6soAm+147OruTkxLS01KbmlvPn27KnTr13yeKXX/nT4bIjL2x4PnHSxMmZGaqKz7W2rlldvGD+vJSkJEnq/2LPvtTk5OSkxJO1XyEICwpmhpnNb/717T5bH8uGXiQMuCKDEPr9iuyX582dCyFwuVyLFxaZzeajFZUL5s9LSkz6/UsvcyxbWJA/f95cnSi+9bd3BEFY/sD9qSkper04duwYt8erado9i4oOlR7+10dbRZ34PVv4dSkpRVHX2taWlpp6W1ZWekaaTuD/8MdXY2NjBF548aWX6xsa6+sbRo68JSMt7d33Nn32+Y6W5nMsy06enFly8KDL5cqdnm0yhVktlmfWb7D32XmeHwwACKG9DiHEGBuNptc3vpI/I++Z53772htvpqWmOuz2iz090Var0+UaeUt8WFjYhQsdDMMoikIpNZvN3T09OdlTX1i/XhR1b//jn+9u+iDCbFZV9QdwoxBCTVONBsOXpWU7du4yGgxtbW0+WbZaLIqihJlMvb22+voGrGmapvE8LwiCJElhJlNt7aktH36oE0WsYg1jwAy2NAsFgGVZWZaf/vVTo0aOeu/9zQ6HQy+KOp0u2AJiWRZjzPOcwaAHl5ycqqoAAJ0gaJq2a/eeujNnfv74o5npaW63e5DV2YABOJa12WyFswryZ+Rt/fiTI+XlAELZ7/d4PBZLFKXU6/WyLCKEahoJGm+312s2h/E819nVZTKZ7HbH+5u2IAgfXruGF/hBLsLAghgAQCgNM5nWP/c01rRXN27s7unlOG5EdHTR3XctW3p/wtgx7e0XXC73JTdBWZadmXd78UMrp+dk+/3+Cx2dHMd1dHXxLHf3gvkdF7uOVVSGh4djTQM3AIDjOJfb/ei6n80qyH/9jbcqKo6LouhwOFasWPbkE79KmjTp9tund3Z2VdfU8DwPIfT55KSkxN88+cQdhYWZmenxcXGlh8sCgYBPli9e7M7NzU1LST5w8FBAURCE9HpLCCEkSVLipIn3LCw6eqxif8mBQEBFCGGMo6KiKKVd3d0IoYjIiODGBACDMQ43m3mB77XZXC43YlFMtDUY5d09Pe9v/mDi+PGPP/JwQFVDNqRwQPphEXp47RqE2C0fbfV4vXq9DmNsMBiOHas8dfp0VGRk+4WOmpqTsuwPOjxR1LWcO1d1olovigyllcerms+1CoJAKdE07cDBQ3v3l9y1YH5mRrrL7WZZdB0lhBDyer1z5sxetfLBTZu3fLFnD6U0OEuO43p7befb2vrs9s+2bz9WUYkQBABQ+s2idXR2OZzOsvKjH3/ymdPl4jlO0wjPc/39/Xanc0ZeXnxsbOmRstCi+VoBgpvXU08+4fV6//zaXxwOp06n+9bAaJp2rrV1776SpubmoIW+/MbeXlvJwUPHq05QSgRB+Lb/jhDq6+vjeW7+vLmtbW319Q2CIAzUFMFrnL2iKLdNyUpJTt72+c4+u10UrzAwAACDwRAbGxMeHn5VaRJsqMSMGBFttSKECCHBC4J1nCRJe/eXtLW3z8zLUwKhtBzhNapfCQQy0tMIIafr6vol6aqYo5RqmqaqKsb4v19hcINTVfWqU5RSnSBIkq+7u+fWzEyjwRBCacZeewQrisIiZA4L41j2mwJ/sN+jIGUYnyR5vV6/309IKHXZNQFQSgWOq29sEgRhzpzZVSeqHQ6HKIqD/KxANM2vKClJSZmZmc0tLU6n02gwDLS8vFYAxLKdnZ1l5eWLFxY1NjQerajEGGtYC80HAAYQSiEEE8ePX128yhIV8erGXREREdrAffW12mkIYSAQiIqMfP7Zp6dk3dp5scveZyeEhqojoGmaThTGJ4xzuly/e/GlkgMHo63WYN/letUDCCElELBaLWkpqdNzpiVOmshzIdYilFKO5+x2R9mRo0eOlJ9tqLdYLH5/KB2ugRU0wZ1LURSfLAcCAUppyF6SMhRBpNeLol7kOV4N9bPNwLx4MIvr9XqjwQAgYAbnhCmllFJCCMY45JzGhvCr2mAaUUM9hv8rMQwwDDAMMAwwDDAMMAwwDPAjHv8BPiVmk628N1QAAAAASUVORK5CYII=
// @description  Advanced text replacer that preserves the site glossary, PC and mobile friendly and full JSON import/export compatibility. Works for beta site, but does not download from beta site. Can blacklist terms and remove watermarks. Comment feedback if not good. 
// @author       lieflatandsleep (saltedfish)
// @match        https://wtr-lab.com/en/*
// @match        https://beta.wtr-lab.com/*
// @grant        none
// @run-at       document-end
// @downloadURL https://update.greasyfork.org/scripts/552952/WTR%20LAB%20Mobile%20and%20PC%20Updated%20V7%20Chapter%20Download%20%2B%20Word%20Replace.user.js
// @updateURL https://update.greasyfork.org/scripts/552952/WTR%20LAB%20Mobile%20and%20PC%20Updated%20V7%20Chapter%20Download%20%2B%20Word%20Replace.meta.js
// ==/UserScript==

// ==========================================
// ASYNC EPUB DOWNLOADER (TABBED UI + V7 REPLACEMENTS)
// ==========================================
(async function () {
  "use strict";

  // --- 1. SETTINGS & THEMING ---
  const SETTINGS_KEY = 'wtrDownloaderSettingsV2';
const defaultSettings = {
    theme: 'Dark',
    themeColor: '#007bff',
    autoResume: true,
    resumeDelay: 9,
  chapterDelay: 0.6,
  autofillRangeEnd: false
  };

function loadSettings() {
  const raw = localStorage.getItem(SETTINGS_KEY);
  if (!raw) return JSON.parse(JSON.stringify(defaultSettings));
  try {
    const loaded = JSON.parse(raw);
    // Always force flags to match defaultSettings on page refresh
    return {
      ...defaultSettings,
      ...loaded,
    };
  } catch {
    return JSON.parse(JSON.stringify(defaultSettings));
  }
}
  function saveSettings(obj) { localStorage.setItem(SETTINGS_KEY, JSON.stringify(obj)); }
  let settings = loadSettings();

// --- 2. AUTO-RESUME BOOTLOADER (SMART CLOUDFLARE BYPASS) ---
  const rawResume = sessionStorage.getItem('wtrAutoResume');
  if (rawResume) {
    const [ts, autoResumeId] = rawResume.split('|');

    // If the refresh flag is older than 5 minutes, it's a stale/stuck session. Ignore and clear it!
    if (Date.now() - parseInt(ts) > 5 * 60 * 1000) {
      sessionStorage.removeItem('wtrAutoResume');
    } else {
      // Look for Cloudflare markers
      const isCloudflareActive = document.title.includes("Just a moment") ||
                                 document.querySelector('#cf-wrapper') ||
                                 document.querySelector('.cf-browser-verification') ||
                                 document.querySelector('#challenge-running');

      if (isCloudflareActive) {
        console.info("[AUTO-RESUME] Cloudflare challenge active. Waiting for clearance...");
      } else {
        sessionStorage.removeItem('wtrAutoResume');
        console.info(`[AUTO-RESUME] Page loaded. Resuming download in ${settings.resumeDelay} seconds...`);

        const overlay = document.createElement('div');
        // Added pointer-events:auto so we can click the new Cancel button
        overlay.style.cssText = `position:fixed; top:20px; left:50%; transform:translateX(-50%); background:#28a745; color:#fff; padding:10px 20px; border-radius:8px; box-shadow:0 4px 12px rgba(0,0,0,0.3); z-index:9999999; font-size:14px; font-weight:bold; font-family:sans-serif; text-align:center; display:flex; align-items:center; gap:12px;`;

        overlay.innerHTML = `
          <span>✅ Cloudflare Cleared! Resuming in ${settings.resumeDelay}s...</span>
          <button id="cancelResumeBtn" style="background:#dc3545; color:white; border:none; padding:4px 8px; border-radius:4px; cursor:pointer; font-size:12px; font-weight:bold;">Cancel</button>
        `;
        document.body.appendChild(overlay);

        const resumeTimer = setTimeout(async () => {
          overlay.remove();
          const temp = await loadTempProgress();
          if (temp && temp.id === autoResumeId) {
            const remaining = (temp.selectedOrders || []).map(o => ({ order: o }));
            if (remaining.length > 0) {
              executeDownloadLoop(temp.id, temp.title, temp.coverUrl, remaining, true, temp.selectedOrders);
            }
          }
        }, settings.resumeDelay * 1000);

        // Allow the user to abort the countdown and stop the loop
        document.getElementById('cancelResumeBtn').onclick = () => {
          clearTimeout(resumeTimer);
          overlay.remove();
          console.info("[AUTO-RESUME] User manually cancelled the auto-resume.");
        };
      }
    }
  }

  // --- 3. V7 REPLACEMENT ENGINE (PLAIN TEXT) ---
  const STORAGE_KEY = 'wordReplacerPairsV3';
  const data = (() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    try { return raw ? JSON.parse(raw) : {}; } catch { return {}; }
  })();

  function escapeRegex(str) { return str.replace(/[.*+?^${}()|[\]\\",]/g, '\\$&'); }

  function applyReplacementsV(text, replacements) {
    let replacedText = text;
    for (const entry of replacements) {
      if (!entry.from || !entry.to || !entry.enabled) continue;
      const variations = entry.from.split('≈');
      for (let rawPattern of variations) {
        if (!rawPattern) continue;
        let cleanCoreTerm = rawPattern;
        let negBehind = null, negAhead = null, posBehind = null, posAhead = null;

        const nbMatch = cleanCoreTerm.match(/^\|(.*?)\|\s*(.+)$/);
        if (nbMatch) { negBehind = nbMatch[1]; cleanCoreTerm = nbMatch[2]; }
        const naMatch = cleanCoreTerm.match(/^(.*?)\s*\|(.*?)\|$/);
        if (naMatch) { negAhead = naMatch[2]; cleanCoreTerm = naMatch[1]; }
        const pbMatch = cleanCoreTerm.match(/^(.*?)«\s*(.+)$/);
        if (pbMatch) { posBehind = pbMatch[1]; cleanCoreTerm = pbMatch[2]; }
        const paMatch = cleanCoreTerm.match(/^(.*?)\s*»(.*)$/);
        if (paMatch) { posAhead = paMatch[2]; cleanCoreTerm = paMatch[1]; }

        let patternStr = escapeRegex(cleanCoreTerm)
          .replace(/€/g, '[\\s\\•\\.\\,]*').replace(/₽/g, '([A-Za-z0-9\\s])')
          .replace(/§/g, '([A-Za-z0-9_-]+)').replace(/Ø/g, '([A-Za-z0-9])')
          .replace(/Þ/g, '([A-Za-z0-9_-]+)');

        if (negBehind) patternStr = `(?<!${escapeRegex(negBehind)}\\s*)${patternStr}`;
        if (posBehind) patternStr = `(?<=${escapeRegex(posBehind)}\\s*)${patternStr}`;
        if (negAhead) patternStr = `${patternStr}(?!\\s*${escapeRegex(negAhead)})`;
        if (posAhead) patternStr = `${patternStr}(?=\\s*${escapeRegex(posAhead)})`;

        const regex = new RegExp(patternStr, entry.ignoreCapitalization || entry.ignoreCapital ? 'gi' : 'g');

        replacedText = replacedText.replace(regex, (matchStr, ...args) => {
          const offset = args[args.length - 2];
          const fullText = args[args.length - 1];
          let rep = entry.to;
          if (rep === '€') return '';
          if (rep.includes('‰') && !rep.includes('¢')) rep = rep.replace(/‰/g, '¢');

          if (rep.includes('¢')) {
            const parts = rep.split('¢');
            const prefix = parts[0] || '', suffix = parts[parts.length - 1] || '';
            const textBefore = fullText.slice(Math.max(0, offset - prefix.length), offset);
            const textAfter = fullText.slice(offset + matchStr.length, offset + matchStr.length + suffix.length);
            if ((prefix && textBefore.toLowerCase() === prefix.toLowerCase()) || (suffix && textAfter.toLowerCase() === suffix.toLowerCase())) {
              return matchStr;
            }
            rep = parts.join(matchStr);
          }
          if (entry.preserveCapitalization && matchStr[0] >= 'A' && matchStr[0] <= 'Z') {
            rep = rep.charAt(0).toUpperCase() + rep.slice(1);
          }
          return rep;
        });
      }
    }
    return replacedText;
  }

  function applyReplacementsVToText(text, seriesIdParam = null) {
    let replacements = [];
    for (const key in data) {
      if (key === 'global' || key === `series-${seriesIdParam}`) {
        replacements = replacements.concat(data[key].filter(e => e.enabled));
      }
    }
    return replacements.length ? applyReplacementsV(text, replacements) : text;
  }

  // --- 4. DATA FETCHING & STATE ---
  const dom = document;
  const leaves = dom.baseURI.split("/");
  const novelIndex = leaves.indexOf("novel");
  const language = leaves[novelIndex - 1];
  const id = leaves[novelIndex + 1];

  const novelLink = document.querySelector('a[href*="/novel/"]');
  const novelTitle = novelLink ? novelLink.textContent.trim().replace(/[\/\\?%*:|"<>]/g, '-') : leaves[leaves.length - 1].split("?")[0];

  const chaptersResp = await fetch(`https://wtr-lab.com/api/chapters/${id}`, { credentials: "include" });
  const chaptersJson = await chaptersResp.json();
  const chapters = chaptersJson.chapters.map(ch => ({ ...ch, selected: true })); // Add selected state

  const currentChapterOrder = parseInt(location.pathname.match(/chapter-(\d+)/)?.[1] ?? "1");
  let stopDownloadFlag = false;

  function getNovelTitleFromBreadcrumb() {
    const a = document.querySelector(".breadcrumb-item.active a");
    return (a && a.textContent.trim()) ? a.textContent.trim() : novelTitle;
  }
  function getRenderedText(container) {
    return Array.from(container.querySelectorAll("p[data-line], p")).map(p => p.textContent).join("\n").trim();
  }

// --- 5. STORAGE HELPERS (INDEXEDDB FOR TEMP STORAGE) ---
  const DB_NAME = "WtrDownloaderDB";
  const STORE_NAME = "tempStorage";
  const DB_VERSION = 1;
  const TEMP_KEY = "currentTempDownload";
  const LIBRARY_KEY = "epubLibraryV1";

  function getDownloaderDB() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveTempProgress(entry, successfulChapters, successfulOrders, targetSelectedOrders) {
    try {
      const db = await getDownloaderDB();
      return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put({
          id: entry.id,
          title: entry.title,
          coverUrl: entry.coverUrl,
          chapters: successfulChapters,
          orders: successfulOrders,
          selectedOrders: targetSelectedOrders
        }, TEMP_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
    } catch (err) {
      console.error("[EPUB] Error saving temp progress to IDB:", err);
    }
  }

  async function loadTempProgress() {
    try {
      const db = await getDownloaderDB();
      const idbData = await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).get(TEMP_KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
      if (idbData) return idbData;

      // Backward compatibility: migrate old localStorage temp data if found
      const legacyRaw = localStorage.getItem("epubDownloadTemp");
      if (legacyRaw) {
        try {
          const parsed = JSON.parse(legacyRaw);
          await saveTempProgress(parsed, parsed.chapters || [], parsed.orders || [], parsed.selectedOrders || []);
          localStorage.removeItem("epubDownloadTemp");
          return parsed;
        } catch {
          localStorage.removeItem("epubDownloadTemp");
        }
      }
      return null;
    } catch (err) {
      console.error("[EPUB] Error loading temp progress from IDB:", err);
      return null;
    }
  }

  async function clearTempProgress() {
    try {
      localStorage.removeItem("epubDownloadTemp"); // Clear legacy key if present
      const db = await getDownloaderDB();
      return new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(TEMP_KEY);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      });
    } catch (err) {
      console.error("[EPUB] Error clearing temp progress in IDB:", err);
    }
  }

  function loadLibrary() { const raw = localStorage.getItem(LIBRARY_KEY); try { return raw ? JSON.parse(raw) : []; } catch { return []; } }
  function saveLibrary(data) { localStorage.setItem(LIBRARY_KEY, JSON.stringify(data)); }

  function addToLibrary(novelId, novelTitle, coverUrl, totalChapters, latestChapter, downloadedOrders = [], file = null) {
    const library = loadLibrary();
    const existing = library.find(e => e.id === novelId);
    const normalizedTitle = novelTitle.replace(/:/g, "-").trim();
    const mergedOrders = existing && existing.downloadedOrders ? [...new Set([...existing.downloadedOrders, ...downloadedOrders])] : downloadedOrders;

    if (existing) {
      existing.totalChapters = totalChapters;
      existing.latestChapter = Math.max(...mergedOrders, latestChapter);
      existing.downloadedOrders = mergedOrders;
      existing.lastDownloaded = Date.now();
      if (coverUrl) existing.coverUrl = coverUrl;
      if (file) existing.file = file;
    } else {
      library.push({ id: novelId, title: normalizedTitle, coverUrl: coverUrl || '', totalChapters, latestChapter, downloadedOrders: mergedOrders, lastDownloaded: Date.now(), file });
    }
    saveLibrary(library);
  }

  // --- 6. JSZIP & EPUB GENERATION ---
  async function ensureJSZip() {
    if (window.JSZip) return window.JSZip;
    return new Promise((res, rej) => {
      const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
      s.onload = () => res(window.JSZip); s.onerror = rej; document.head.appendChild(s);
    });
  }
  function escapeXml(str) { return (str+"").replace(/[<>&'"]/g, c => ({'<':'&lt;','>':'&gt;','&':'&amp;',"'":'&apos;','"':'&quot;'})[c]); }
  function sanitizeFilename(name) { return (name||"book").replace(/[\/\\?%*:|"<>]/g,"-").slice(0,200); }

function findCoverImageUrl() {
    // 1. First, check the `<head>` meta tags (social media embeds almost always use the raw CDN link)
    const metaImg = document.querySelector('meta[property="og:image"], meta[name="twitter:image"]');
    if (metaImg && metaImg.content && metaImg.content.includes("img.wtr-lab.com/cdn/")) {
      console.info("[EPUB] Found cover URL via Meta Tag:", metaImg.content);
      return metaImg.content;
    }

    // 2. Nuclear Option: Regex scan the entire raw HTML string for the direct link
    const rawHTML = document.documentElement.innerHTML;
    // Matches: https://img.wtr-lab.com/cdn/serie/ [ANY_ID_STRING] . [jpg|jpeg|png|webp]
    const regexMatch = rawHTML.match(/https?:\/\/img\.wtr-lab\.com\/cdn\/(?:serie|series)\/[a-zA-Z0-9_-]+\.(?:jpg|jpeg|png|webp)/i);

    if (regexMatch && regexMatch[0]) {
      console.info("[EPUB] Found cover URL via raw HTML regex:", regexMatch[0]);
      return regexMatch[0];
    }

    console.warn("[EPUB] Could not find an img.wtr-lab.com/cdn/ URL anywhere in the HTML.");
    return null;
  }

const EPUB_CSS = `
body { margin: 0; padding: 0 6%; font-family: Georgia, "Times New Roman", serif; line-height: 1.7; text-align: justify; hyphens: auto; }
h1 { font-size: 1.45em; font-weight: bold; text-align: center; line-height: 1.3; margin: 1.6em 0 1.5em; break-after: avoid; page-break-after: avoid; }
p { margin: 0; padding: 0; text-indent: 1.25em; orphans: 2; widows: 2; }
p:first-of-type { text-indent: 0; }
.titlepage { text-align: center; margin-top: 30%; }
.titlepage h1 { font-size: 1.8em; margin-bottom: 0.6em; }
.titlepage p { font-style: italic; opacity: 0.8; }
.cover { text-align: center; }
.cover img { max-width: 100%; max-height: 95vh; height: auto; }
`;

function xhtmlDoc(title, bodyInner, bodyClass = "") {
  return `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE html>
<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" xml:lang="en" lang="en">
<head><meta charset="utf-8"/><title>${escapeXml(title)}</title><link rel="stylesheet" type="text/css" href="style.css"/></head>
<body${bodyClass ? ` class="${bodyClass}"` : ""}>
${bodyInner}
</body>
</html>`;
}

async function downloadAsEPUB(novelTitle, allContent, chapterOrders) {
    await ensureJSZip();
    const zip = new JSZip();
    zip.file("mimetype", "application/epub+zip", { compression: "STORE" });
    const metaInf = zip.folder("META-INF");
    const oebps = zip.folder("OEBPS");
    const bookUuid = `urn:uuid:${crypto.randomUUID()}`;
    const bookTitle = cleanBookText(novelTitle) || "Untitled";

    metaInf.file("container.xml", `<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`);
    oebps.file("style.css", EPUB_CSS);

    // ---- Cover (optional) ----
    let coverHref = null, coverMime = "image/jpeg";
    try {
      const coverUrl = findCoverImageUrl();
      if (coverUrl) {
        const resp = await fetch(new URL(coverUrl, location.href).href);
        if (resp.ok) {
          const buf = await resp.arrayBuffer();
          const ct = resp.headers.get("content-type") || "";
          const ext = ct.includes("png") ? "png" : (ct.includes("webp") ? "webp" : "jpg");
          coverMime = ext === "png" ? "image/png" : (ext === "webp" ? "image/webp" : "image/jpeg");
          coverHref = `images/cover.${ext}`;
          oebps.folder("images").file(`cover.${ext}`, new Uint8Array(buf));
        } else {
          console.error("[EPUB] Cover image download failed. HTTP Status:", resp.status);
        }
      }
    } catch (err) {
      console.error("[EPUB] Error processing cover image:", err);
      coverHref = null;
    }

    // ---- Chapter titles (decode entities; they get re-escaped where used) ----
    const chapterTitles = chapterOrders.map((num, i) => {
      const html = allContent[i] || "";
      const m = html.match(/<h[1-3][^>]*>([^<]+)<\/h[1-3]>/i);
      if (m && m[1]) return unescapeXml(m[1]).trim();
      const found = chapters.find(c => String(c.order) === String(num));
      return found ? found.title : `Chapter ${num}`;
    });

    // ---- Navigation (EPUB3 nav + EPUB2 NCX for older readers) ----
    const tocEntries = chapterOrders.map((num, i) => `<li><a href="ch${num}.xhtml">${escapeXml(chapterTitles[i])}</a></li>`).join("\n");
    oebps.file("nav.xhtml", xhtmlDoc("Table of Contents", `<nav epub:type="toc" id="toc"><h1>Contents</h1><ol>\n${tocEntries}\n</ol></nav>`));

    const navPoints = chapterOrders.map((num, i) =>
      `<navPoint id="np${num}" playOrder="${i + 1}"><navLabel><text>${escapeXml(chapterTitles[i])}</text></navLabel><content src="ch${num}.xhtml"/></navPoint>`
    ).join("\n");
    oebps.file("toc.ncx", `<?xml version="1.0" encoding="UTF-8"?>
<ncx xmlns="http://www.daisy.org/z3986/2005/ncx/" version="2005-1"><head><meta name="dtb:uid" content="${bookUuid}"/><meta name="dtb:depth" content="1"/><meta name="dtb:totalPageCount" content="0"/><meta name="dtb:maxPageNumber" content="0"/></head><docTitle><text>${escapeXml(bookTitle)}</text></docTitle><navMap>
${navPoints}
</navMap></ncx>`);

    // ---- Front matter ----
    if (coverHref) {
      oebps.file("cover.xhtml", xhtmlDoc("Cover", `<div class="cover"><img src="${coverHref}" alt="Cover"/></div>`));
    }
    oebps.file("titlepage.xhtml", xhtmlDoc(bookTitle, `<div class="titlepage"><h1>${escapeXml(bookTitle)}</h1><p>${chapterOrders.length} chapters</p></div>`));

    // ---- Chapters ----
    allContent.forEach((html, idx) => {
      oebps.file(`ch${chapterOrders[idx]}.xhtml`, xhtmlDoc(chapterTitles[idx], html));
    });

    // ---- Package ----
    const manifestItems = [
      `<item id="nav" href="nav.xhtml" properties="nav" media-type="application/xhtml+xml"/>`,
      `<item id="ncx" href="toc.ncx" media-type="application/x-dtbncx+xml"/>`,
      `<item id="css" href="style.css" media-type="text/css"/>`,
      ...(coverHref ? [
        `<item id="cover-image" href="${coverHref}" media-type="${coverMime}" properties="cover-image"/>`,
        `<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>`
      ] : []),
      `<item id="titlepage" href="titlepage.xhtml" media-type="application/xhtml+xml"/>`,
      ...chapterOrders.map(num => `<item id="ch${num}" href="ch${num}.xhtml" media-type="application/xhtml+xml"/>`)
    ];
    const spineItems = [
      ...(coverHref ? [`<itemref idref="cover"/>`] : []),
      `<itemref idref="titlepage"/>`,
      ...chapterOrders.map(num => `<itemref idref="ch${num}"/>`)
    ];
    const modified = new Date().toISOString().replace(/\.\d+Z$/, "Z");
    const metaCoverTag = coverHref ? `<meta name="cover" content="cover-image"/>` : "";

    oebps.file("content.opf", `<?xml version="1.0" encoding="utf-8"?>
<package version="3.0" xmlns="http://www.idpf.org/2007/opf" unique-identifier="BookId" xml:lang="en"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>${escapeXml(bookTitle)}</dc:title><dc:language>en</dc:language><dc:identifier id="BookId">${bookUuid}</dc:identifier><meta property="dcterms:modified">${modified}</meta>${metaCoverTag}</metadata>
<manifest>
${manifestItems.join("\n")}
</manifest>
<spine toc="ncx">
${spineItems.join("\n")}
</spine></package>`);

    const blob = await zip.generateAsync({ type: "blob", mimeType: "application/epub+zip" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${sanitizeFilename(bookTitle)}.epub`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }

function chooseExportFormat() {
  return new Promise(resolve => {
    const tc = getThemeColors();
    const overlay = document.createElement('div');
    Object.assign(overlay.style, {
      position: 'fixed', inset: '0', zIndex: '2147483647',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '16px', background: 'rgba(0,0,0,0.72)', fontFamily: 'sans-serif'
    });

    const dialog = document.createElement('div');
    Object.assign(dialog.style, {
      width: '100%', maxWidth: '360px', padding: '20px',
      color: tc.fg, background: tc.bg, border: `2px solid ${tc.border}`,
      borderRadius: '10px', boxShadow: '0 8px 32px rgba(0,0,0,0.7)'
    });
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');
    dialog.setAttribute('aria-labelledby', 'wtr-export-title');

    const heading = document.createElement('h2');
    heading.id = 'wtr-export-title';
    heading.textContent = 'Choose download format';
    Object.assign(heading.style, { margin: '0 0 8px', fontSize: '18px' });

    const description = document.createElement('p');
    description.textContent = 'PDF opens the print dialog. Choose Save as PDF to create the file.';
    Object.assign(description.style, { margin: '0 0 16px', lineHeight: '1.45' });

    const buttons = document.createElement('div');
    Object.assign(buttons.style, { display: 'flex', gap: '8px' });
    const buttonStyle = {
      flex: '1', padding: '10px 8px', border: '0',
      borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'
    };
    const epubButton = document.createElement('button');
    epubButton.type = 'button';
    epubButton.textContent = 'EPUB';
    Object.assign(epubButton.style, buttonStyle, { background: tc.border, color: '#000' });

    const pdfButton = document.createElement('button');
    pdfButton.type = 'button';
    pdfButton.textContent = 'PDF';
    Object.assign(pdfButton.style, buttonStyle, { background: '#dc3545', color: '#fff' });

    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.textContent = 'Cancel';
    Object.assign(cancelButton.style, {
      display: 'block', margin: '12px auto 0', padding: '6px 12px',
      color: tc.fg, background: 'transparent', border: `1px solid ${tc.fg}`,
      borderRadius: '4px', cursor: 'pointer'
    });

    const previousFocus = document.activeElement;
    let settled = false;
    const finish = result => {
      if (settled) return;
      settled = true;
      document.removeEventListener('keydown', onKeyDown);
      overlay.remove();
      if (previousFocus && previousFocus.isConnected) previousFocus.focus();
      resolve(result);
    };
    const onKeyDown = event => {
      if (event.key === 'Escape') finish(null);
    };

    epubButton.onclick = () => finish({ format: 'epub' });
    pdfButton.onclick = () => {
      const printWindow = window.open('', '_blank');
      if (!printWindow) {
        alert('Allow pop-ups for WTR-LAB to create a PDF.');
        return;
      }
      finish({ format: 'pdf', printWindow });
    };
    cancelButton.onclick = () => finish(null);
    overlay.onclick = event => {
      if (event.target === overlay) finish(null);
    };
    buttons.append(epubButton, pdfButton);
    dialog.append(heading, description, buttons, cancelButton);
    overlay.appendChild(dialog);
    document.addEventListener('keydown', onKeyDown);
    document.body.appendChild(overlay);
    epubButton.focus();
  });
}

async function downloadAsPDF(novelTitle, allContent, chapterOrders, printWindow) {
  if (!printWindow || printWindow.closed) {
    throw new Error('The PDF print window was closed before export.');
  }

  const bookTitle = cleanBookText(novelTitle) || 'Untitled';
  const chapterSections = allContent.map(html => `<section class="chapter">${html}</section>`).join('\n');
  const printHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeXml(bookTitle)}</title>
<style>
@page { margin: 22mm 20mm; }
body { margin: 0; color: #111; font-family: Georgia, "Times New Roman", serif; font-size: 11pt; line-height: 1.7; }
.titlepage { min-height: 80vh; display: flex; flex-direction: column; justify-content: center; text-align: center; page-break-after: always; break-after: page; }
.titlepage h1 { font-size: 24pt; line-height: 1.3; }
.titlepage p { font-style: italic; }
.chapter { page-break-before: always; break-before: page; }
.chapter:first-of-type { page-break-before: auto; break-before: auto; }
.chapter h1 { margin: 0 0 1.8em; text-align: center; font-size: 16pt; line-height: 1.3; page-break-after: avoid; break-after: avoid; }
.chapter p { margin: 0; text-align: justify; text-indent: 1.25em; orphans: 2; widows: 2; }
.chapter p:first-of-type { text-indent: 0; }
@media screen {
  body { max-width: 760px; margin: 32px auto; padding: 0 24px; }
  .titlepage { min-height: 75vh; }
}
</style>
</head>
<body>
<header class="titlepage"><h1>${escapeXml(bookTitle)}</h1><p>${chapterOrders.length} chapters</p></header>
${chapterSections}
</body>
</html>`;

  return new Promise((resolve, reject) => {
    let poll;
    const finish = () => {
      if (poll) clearInterval(poll);
      resolve();
    };
    printWindow.onafterprint = () => printWindow.close();
    let printStarted = false;
    const startPrint = () => {
      if (printStarted) return;
      printStarted = true;
      setTimeout(() => {
        if (printWindow.closed) return;
        try {
          printWindow.focus();
          printWindow.print();
        } catch (error) {
          if (poll) clearInterval(poll);
          printWindow.close();
          reject(error);
        }
      }, 250);
    };
    printWindow.onload = startPrint;
    poll = setInterval(() => {
      if (printWindow.closed) finish();
    }, 250);

    try {
      printWindow.document.open();
      printWindow.document.write(printHtml);
      printWindow.document.close();
      setTimeout(startPrint, 1000);
    } catch (error) {
      if (poll) clearInterval(poll);
      printWindow.close();
      reject(error);
    }
  });
}

  // --- 7. FETCH ENGINE ---
// --- Chapter HTML helpers ---
function escapeText(str) { return (str + "").replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]); }
function unescapeXml(str) { return (str + "").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&'); }

function cleanBookText(text) {
  return String(text || "")
    .replace(/([\p{L}\p{N}])['’]([\p{L}\p{N}])/gu, "$1$2")
    .replace(/[^\p{L}\p{N}\s,.]/gu, " ")
    .replace(/\s+([,.])/g, "$1")
    .replace(/([,.]){2,}/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function formatChapterTitle(order, title) {
  const t = String(title || "").replace(/\s+/g, " ").trim();
  if (!t) return `Chapter ${order}`;
  // Title already starts with "Chapter 12", "Ch. 12", "12:" etc. -> don't prefix again
  if (/^(chapter|ch\.?|episode|vol(ume)?)\s*\d+/i.test(t) || /^\d+\s*[:.\-–—]/.test(t)) return t;
  return `Chapter ${order}: ${t}`;
}

function buildChapterHtml(order, title, text) {
  const isBlocked = (typeof window.wtrIsBlockedLine === "function") ? window.wtrIsBlockedLine : () => false;
  const lines = String(text || "")
    .split(/\r?\n/)
    .map(cleanBookText)
    .filter(l => /[\p{L}\p{N}]/u.test(l) && !isBlocked(l));
  const body = lines.map(l => `<p>${escapeText(l)}</p>`).join("\n");
  return `<h1>${escapeText(cleanBookText(formatChapterTitle(order, title)))}</h1>\n${body}`;
}

// --- 7. FETCH ENGINE ---
async function fetchChapterContent(order) {
  // 1. Get metadata and content_url from main API
  const res = await fetch("https://wtr-lab.com/api/reader/get", {
    method: "POST",
    headers: { "Content-Type": "application/json;charset=UTF-8" },
    body: JSON.stringify({ translate: "ai", language, raw_id: id, chapter_no: order }),
    credentials: "include"
  });

  if (!res.ok) throw new Error(`Metadata request failed: HTTP ${res.status}`);

  let json;
  try {
    json = await res.json();
  } catch {
    throw new Error("Invalid JSON in metadata response");
  }

  if (!json?.content_url) throw new Error("Missing content_url in API response");

  // 2. Fetch the actual content payload from content_url
  const contentUrl = new URL(json.content_url, "https://wtr-lab.com").href;
  const contentRes = await fetch(contentUrl, { credentials: "include" });
  if (!contentRes.ok) throw new Error(`Content request failed: HTTP ${contentRes.status}`);

  const contentRaw = await contentRes.text();
  let contentData;
  try {
    contentData = JSON.parse(contentRaw);
  } catch {
    contentData = contentRaw;
  }

  // 3. Drill down into the payload
  const innerPayload = contentData?.data?.data || contentData?.data || contentData;
  const bodyArray = Array.isArray(innerPayload?.body)
    ? innerPayload.body
    : Array.isArray(innerPayload)
    ? innerPayload
    : [];

  // 4. Extract glossary terms, images, and raw title
  const glossaryTerms = innerPayload?.glossary_data?.terms || [];
  const images = innerPayload?.images || [];
  let rawTitle = innerPayload?.title || json.chapter?.title || "Untitled";

  // FIX 1: Apply glossary placeholders (※0⛬, ※0〓) to the chapter title!
// 1. Separate any adjacent glossary tokens (e.g. ※0⛬※1⛬ -> ※0⛬ ※1⛬)
  rawTitle = rawTitle.replace(/([⛬〓])(?=※)/g, '$1 ');

  // 2. Replace tokens directly with raw term (no surrounding spaces)
  for (let i = 0; i < glossaryTerms.length; i++) {
    const term = glossaryTerms[i]?.[0];
    if (!term) continue;
    rawTitle = rawTitle.replaceAll(`※${i}⛬`, term);
    rawTitle = rawTitle.replaceAll(`※${i}〓`, term);
  }

  // 3. Clean up whitespace, punctuation spacing, and quotes
  rawTitle = rawTitle
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/[ \t]+([,.:;!?])/g, '$1')
    .replace(/([“"‘'(\[{<])\s+/g, '$1')
    .trim();

  // FIX 2: Apply custom word replacements to the title as well
  const processedTitle = applyReplacementsVToText(rawTitle, id);
  // Fallback: If contentData is raw HTML or plain text string
  if (!bodyArray.length && typeof contentData === "string") {
    const processedText = applyReplacementsVToText(contentData, id);
    // Use self-closing <br/> for XHTML compliance
    return buildChapterHtml(order, processedTitle, processedText);
  }

  if (!bodyArray.length) {
    throw new Error(`Failed to extract body content for chapter ${order}`);
  }

  // 5. Parse body nodes and replace glossary terms
  const tempDiv = document.createElement("div");
  let imgCounter = 0;

bodyArray.forEach((el) => {
    if (el === "[image]") {
      const src = images[imgCounter++] ?? "";
      if (src) {
        const img = document.createElement("img");
        img.src = src;
        tempDiv.appendChild(img);
      }
    } else {
      const pnode = document.createElement("p");
      const wrapper = document.createElement("div");
      wrapper.innerHTML = el;

      let text = wrapper.textContent;

      // 1. Separate adjacent glossary tokens before replacement
      text = text.replace(/([⛬〓])(?=※)/g, '$1 ');

      // 2. Replace tokens directly without adding artificial spaces
      for (let i = 0; i < glossaryTerms.length; i++) {
        const term = glossaryTerms[i]?.[0];
        if (!term) continue;
        text = text.replaceAll(`※${i}⛬`, term);
        text = text.replaceAll(`※${i}〓`, term);
      }

      // 3. Clean up spaces, punctuation gaps, and spaces after quotes/brackets
      pnode.textContent = text
        .replace(/[ \t]{2,}/g, ' ')
        .replace(/[ \t]+([,.:;!?])/g, '$1')
        .replace(/([“"‘'(\[{<])\s+/g, '$1')
        .trim();

      tempDiv.appendChild(pnode);
    }
  });

  const rawText = getRenderedText(tempDiv);
  const processedText = applyReplacementsVToText(rawText, id);

  // FIX 3: Use self-closing <br/> and escape the title for valid XHTML parsing
  return buildChapterHtml(order, processedTitle, processedText);
}
  async function executeDownloadLoop(novelId, title, coverUrl, selectedArr, isContinue = false, storedTargetOrders = null) {
    stopDownloadFlag = false;
    const totalChapters = chapters.length;
    const temp = await loadTempProgress(); // <-- await

    let successfulChapters = isContinue && temp && temp.id === novelId ? temp.chapters : [];
    let successfulOrders = isContinue && temp && temp.id === novelId ? temp.orders : [];

    const targetOrders = storedTargetOrders || selectedArr.map(c => c.order);

    for (let ch of selectedArr) {
      if (successfulOrders.includes(ch.order)) continue;

      if (stopDownloadFlag) {
        updateStatusBar("⏹️ Download manually stopped. Progress saved.", "#ffcc00");
        await saveTempProgress({ id: novelId, title, coverUrl }, successfulChapters, successfulOrders, targetOrders); // <-- await
        return;
      }
      try {
        const chapterContent = await fetchChapterContent(ch.order);
        if (!chapterContent) throw new Error("Empty content");

        successfulChapters.push(chapterContent);
        successfulOrders.push(ch.order);

        await saveTempProgress({ id: novelId, title, coverUrl }, successfulChapters, successfulOrders, targetOrders); // <-- await
        updateStatusBar(`Downloading: ${ch.order} / ${totalChapters}...`, "#28a745");

        const delayMs = Math.max(0, (settings.chapterDelay ?? 0.6) * 1000);
        await new Promise(r => setTimeout(r, delayMs));
      } catch (err) {
        if (settings.autoResume) {
          sessionStorage.setItem('wtrAutoResume', Date.now() + '|' + novelId);
          updateStatusBar("⚠️ Cloudflare block! Auto-refreshing to bypass...", "#dc3545");
          setTimeout(() => location.reload(), 1500);
          return;
        } else {
          updateStatusBar("⚠️ Download paused due to Cloudflare. Refresh to continue.", "#dc3545");
          return;
        }
      }
    }

    if (successfulChapters.length > 0) {
      const minO = Math.min(...successfulOrders);
      const maxO = Math.max(...successfulOrders);
      const rangeTag = minO === maxO ? `[Ch ${minO}]` : `[Ch ${minO}-${maxO}]`;
      const fullTitle = `${title} ${rangeTag}`;

      const output = await chooseExportFormat();
      if (!output) {
        updateStatusBar("Export canceled. Chapters remain in temporary storage; export them later from Library.", "#ffcc00");
        return;
      }

      try {
        if (output.format === 'pdf') {
          updateStatusBar("Preparing PDF. Choose Save as PDF in Chrome's print dialog...", "#17a2b8");
          await downloadAsPDF(fullTitle, successfulChapters, successfulOrders, output.printWindow);
        } else {
          updateStatusBar("Packaging EPUB...", "#17a2b8");
          await downloadAsEPUB(fullTitle, successfulChapters, successfulOrders);
        }
      } catch (error) {
        console.error("[EXPORT] Book export failed:", error);
        updateStatusBar(`Export failed: ${error instanceof Error ? error.message : String(error)}`, "#dc3545");
        return;
      }
      addToLibrary(novelId, fullTitle, coverUrl, totalChapters, maxO, successfulOrders);
      await clearTempProgress(); // <-- await
      updateStatusBar(`✅ ${output.format.toUpperCase()} export complete!`, "#28a745");
      if (activeTab === 'library') renderBody();
    }
  }

 async function continueDownload(entry) {
    const novelId = entry.id;
    const title = entry.title;
    const coverUrl = entry.coverUrl || findCoverImageUrl(document);

    let successfulOrders = [];
    const temp = await loadTempProgress(); // <-- await
    if (temp && temp.id === novelId) successfulOrders = temp.orders;

    const startChapter = successfulOrders.length > 0 ? Math.max(...successfulOrders) + 1 : (entry.latestChapter + 1);

    const remainingToDownload = [];
    for (let i = startChapter; i <= entry.totalChapters; i++) {
      remainingToDownload.push({ order: i });
    }

    const targetOrders = remainingToDownload.map(r => r.order);
    await executeDownloadLoop(novelId, title, coverUrl, remainingToDownload, true, targetOrders);
  }
  // --- 8. UI CONSTRUCTION (TABBED MODAL) ---
  let managerModal = null, activeTab = 'chapters';

  function getThemeColors() {
    const isWhite = settings.theme === 'White';
    const isGray = settings.theme === 'Gray';
    return {
      bg: isWhite ? '#fff' : (isGray ? '#2e2e2e' : '#121212'),
      fg: isWhite ? '#000' : '#fff',
      border: settings.themeColor,
      navBg: isWhite ? '#f0f0f0' : '#1a1a1a',
      inputBg: isWhite ? '#fff' : '#000'
    };
  }

  const mainToggleBtn = document.createElement('button');
  mainToggleBtn.innerHTML = `<img src="data:image/png;base64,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" alt="WTR" style="width:22px;height:22px;display:block;border-radius:4px;">`;
  Object.assign(mainToggleBtn.style, {
    position: 'fixed', top: '10px', right: '10px', zIndex: '100001',
    padding: '6px 12px', fontSize: '14px', backgroundColor: '#222', color: '#fff',
    border: '2px solid #808080', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold'
  });
  document.body.appendChild(mainToggleBtn);

  mainToggleBtn.onclick = () => {
    if (managerModal) { managerModal.remove(); managerModal = null; }
    else { openDownloaderManager(); }
  };

  let statusBar = null;
  function updateStatusBar(text, color = settings.themeColor) {
    if (statusBar) {
      statusBar.textContent = text;
      statusBar.style.color = color;
      statusBar.style.display = 'block';
    }
  }

  function openDownloaderManager() {
    const tc = getThemeColors();
    managerModal = document.createElement('div');
    Object.assign(managerModal.style, {
      position: 'fixed', top: '60px', right: '10px', width: '95vw', maxWidth: '400px', maxHeight: '85vh',
      backgroundColor: tc.bg, color: tc.fg, border: `2px solid ${tc.border}`,
      borderRadius: '8px', zIndex: '100002', boxShadow: '0 8px 32px rgba(0,0,0,0.8)',
      fontFamily: 'sans-serif', fontSize: '13px', display: 'flex', flexDirection: 'column'
    });


    const navRow = document.createElement('div');
    navRow.style.display = 'flex'; navRow.style.background = tc.navBg;
    [{id:'chapters', l:'📑 Chapters'}, {id:'library', l:'📚 Library'}, {id:'settings', l:'⚙️ Settings'}, {id:'info', l:'ℹ️ Info'}].forEach(t => {
      const btn = document.createElement('button'); btn.textContent = `${t.l}`;
      Object.assign(btn.style, { flex:'1', padding:'8px 2px', background: activeTab === t.id ? tc.border : 'transparent', color: activeTab === t.id ? '#000' : tc.fg, border:'none', cursor:'pointer', fontSize: '12px', fontWeight: activeTab === t.id ? 'bold' : 'normal' });
      btn.onclick = () => { activeTab = t.id; navRow.childNodes.forEach(b => { b.style.background = 'transparent'; b.style.color = tc.fg; b.style.fontWeight = 'normal'; }); btn.style.background = tc.border; btn.style.color = '#000'; btn.style.fontWeight = 'bold'; renderBody(); };
      navRow.appendChild(btn);
    });
    managerModal.appendChild(navRow);

    // Persistent Status Bar
    statusBar = document.createElement('div');
    Object.assign(statusBar.style, { padding: '6px 10px', background: tc.navBg, borderBottom: `1px solid ${tc.border}`, fontSize: '12px', fontWeight: 'bold', display: 'none', textAlign: 'center' });
    managerModal.appendChild(statusBar);

    const bodyContainer = document.createElement('div');
    bodyContainer.id = 'dl-manager-body';
    Object.assign(bodyContainer.style, { padding: '10px', overflowY: 'auto', flex: '1', display: 'flex', flexDirection: 'column' });
    managerModal.appendChild(bodyContainer);

    document.body.appendChild(managerModal);
    renderBody();
  }

  async function renderBody() {
    const body = managerModal.querySelector('#dl-manager-body');
    body.innerHTML = '';
    const tc = getThemeColors();

    if (activeTab === 'info') {
      body.innerHTML = `
        <h3 style="margin-top:0; color:${tc.border};">How to Use</h3>
        <p><b>1. Start from a Chapter:</b> Downloads must be initiated from inside a chapter page, not the novel index, to bypass security.</p>
        <p><b>2. Auto-Resume:</b> If Cloudflare blocks the script, it will reload the page and wait for your configured Resume Delay (default 9 seconds, see Settings) after clearance before automatically continuing.</p>
        <p><b>3. Export format:</b> Choose EPUB or PDF after chapters download. PDF opens Chrome's print dialog; select Save as PDF.</p>
        <p><b>4. V7 Replacements:</b> Your active word replacer rules (including lookarounds and ¢ logic) are applied before export.</p>
      `;
    }
    else if (activeTab === 'settings') {
      body.innerHTML = `<h3 style="margin-top:0; color:${tc.border};">Settings</h3>`;

      // Theme Selector
      const themeSel = document.createElement('select');
      ['Dark', 'White', 'Gray'].forEach(o => { const opt = document.createElement('option'); opt.value = o; opt.textContent = `Theme: ${o}`; if (o === settings.theme) opt.selected = true; themeSel.appendChild(opt); });
      Object.assign(themeSel.style, { width: '100%', padding: '6px', marginBottom: '12px', background: tc.inputBg, color: tc.fg, border: `1px solid ${tc.border}` });
      themeSel.onchange = () => { settings.theme = themeSel.value; saveSettings(settings); if(managerModal) { managerModal.remove(); openDownloaderManager(); } };
      body.appendChild(themeSel);

      // Auto-Resume Checkbox
      const autoLbl = document.createElement('label'); autoLbl.style.cssText = `display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:bold;`;
      const autoChk = document.createElement('input'); autoChk.type = 'checkbox'; autoChk.checked = settings.autoResume;
      autoChk.onchange = () => { settings.autoResume = autoChk.checked; saveSettings(settings); };
      autoLbl.append(autoChk, 'Enable Cloudflare Auto-Resume');
      body.appendChild(autoLbl);

      // NEW: Delay Setting Input
// Chapter Download Delay Setting Input
// 1. Cloudflare Auto-Resume Delay Input (Restored)
      const delayLbl = document.createElement('label');
      delayLbl.style.cssText = `display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:bold; margin-top: 12px;`;
      const delayInp = document.createElement('input');
      delayInp.type = 'number'; delayInp.min = '1'; delayInp.max = '60'; delayInp.value = settings.resumeDelay ?? 9;
      Object.assign(delayInp.style, { width: '60px', padding: '4px', background: tc.inputBg, color: tc.fg, border: `1px solid ${tc.border}`, borderRadius: '4px' });

      delayInp.onchange = () => {
        let val = parseInt(delayInp.value, 10);
        if (isNaN(val) || val < 1) val = 1;
        settings.resumeDelay = val;
        delayInp.value = val;
        saveSettings(settings);
      };

      delayLbl.append('Cloudflare Resume Delay (seconds): ', delayInp);
      body.appendChild(delayLbl);

      // 2. Chapter Download Delay Setting Input
      const chDelayLbl = document.createElement('label');
      chDelayLbl.style.cssText = `display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:bold; margin-top: 12px;`;

      const chDelayInp = document.createElement('input');
      chDelayInp.type = 'number';
      chDelayInp.min = '0';
      chDelayInp.max = '60';
      chDelayInp.step = '0.1';
      chDelayInp.value = settings.chapterDelay ?? 0.6;
      Object.assign(chDelayInp.style, {
        width: '60px',
        padding: '4px',
        background: tc.inputBg,
        color: tc.fg,
        border: `1px solid ${tc.border}`,
        borderRadius: '4px'
      });
// ITEM 3: Autofill Range End Checkbox
      const autofillLbl = document.createElement('label');
      autofillLbl.style.cssText = `display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:bold; margin-top: 12px;`;
      const autofillChk = document.createElement('input');
      autofillChk.type = 'checkbox';
      autofillChk.checked = settings.autofillRangeEnd || false;
      autofillChk.onchange = () => {
        settings.autofillRangeEnd = autofillChk.checked;
        saveSettings(settings);
      };
      autofillLbl.append(autofillChk, 'Autofill Chapter Range End');
      body.appendChild(autofillLbl);
      chDelayInp.onchange = () => {
        let val = parseFloat(chDelayInp.value);
        if (isNaN(val) || val < 0) val = 0;
        settings.chapterDelay = val;
        chDelayInp.value = val;
        saveSettings(settings);
      };

      chDelayLbl.append('Chapter Download Delay (seconds): ', chDelayInp);
      body.appendChild(chDelayLbl);
    }
else if (activeTab === 'library') {
      const temp = await loadTempProgress();
if (activeTab !== 'library') return; // Abort if user navigated away while waiting for IDB
      const tempBar = document.createElement('div');
      Object.assign(tempBar.style, { background: tc.navBg, padding: '8px', borderRadius: '6px', marginBottom: '10px', fontSize: '12px', border: `1px solid ${tc.border}` });

      const lastCh = temp && temp.orders && temp.orders.length > 0 ? Math.max(...temp.orders) : '?';
      tempBar.innerHTML = `<b>Temp Storage:</b> ${temp ? `Chap ${lastCh} saved (${temp.orders?.length||0} total) — "${escapeXml(temp.title)}"` : 'None'}<br>`;

      const btnRow = document.createElement('div'); btnRow.style.marginTop = '6px';
      const dlSaved = document.createElement('button'); dlSaved.textContent = 'Export Saved';
      dlSaved.onclick = async () => {
        const savedTemp = await loadTempProgress();
        if(!savedTemp) return alert('No saved progress.');
        const output = await chooseExportFormat();
        if (!output) return;
        try {
          if (output.format === 'pdf') {
            updateStatusBar("Preparing saved PDF. Choose Save as PDF in Chrome's print dialog...", "#17a2b8");
            await downloadAsPDF(savedTemp.title, savedTemp.chapters, savedTemp.orders, output.printWindow);
          } else {
            updateStatusBar("Packaging Saved EPUB...", "#17a2b8");
            await downloadAsEPUB(savedTemp.title, savedTemp.chapters, savedTemp.orders);
          }
        } catch (error) {
          console.error("[EXPORT] Saved book export failed:", error);
          updateStatusBar(`Saved export failed: ${error instanceof Error ? error.message : String(error)}`, "#dc3545");
          return;
        }
        await clearTempProgress();
        renderBody();
        updateStatusBar(`Saved ${output.format.toUpperCase()} export complete!`, "#28a745");
      };
      const clrSaved = document.createElement('button'); clrSaved.textContent = 'Clear Temp';
      clrSaved.onclick = async () => { await clearTempProgress(); renderBody(); };
      [dlSaved, clrSaved].forEach(b => Object.assign(b.style, { padding: '4px 8px', marginRight: '6px', cursor: 'pointer', background: tc.inputBg, color: tc.fg, border: `1px solid #888` }));
      btnRow.append(dlSaved, clrSaved); tempBar.appendChild(btnRow);
      body.appendChild(tempBar);

      // --- Search & Sort Controls ---
      const controls = document.createElement('div');
      Object.assign(controls.style, { display: 'flex', gap: '8px', marginBottom: '10px' });

      const searchInp = document.createElement('input');
      searchInp.placeholder = "🔍 Search library...";
      Object.assign(searchInp.style, { flex: '1', padding: '6px', background: tc.inputBg, color: tc.fg, border: `1px solid ${tc.border}`, borderRadius: '4px' });

      const sortSel = document.createElement('select');
      ['Recent', 'Title'].forEach(o => { const op = document.createElement('option'); op.value = o; op.textContent = o; sortSel.appendChild(op); });
      Object.assign(sortSel.style, { padding: '6px', background: tc.inputBg, color: tc.fg, border: `1px solid ${tc.border}`, borderRadius: '4px' });

      controls.append(searchInp, sortSel);
      body.appendChild(controls);

      const listContainer = document.createElement('div');
      body.appendChild(listContainer);

      const renderLibList = () => {
        const query = searchInp.value.toLowerCase();
        let lib = loadLibrary();

        // Apply Sort
        if (sortSel.value === 'Recent') lib.sort((a,b) => b.lastDownloaded - a.lastDownloaded);
        else lib.sort((a,b) => a.title.localeCompare(b.title));

        // Apply Search Filter
        if (query) lib = lib.filter(e => e.title.toLowerCase().includes(query));

        listContainer.innerHTML = lib.map(entry => `
          <div style="display:flex; gap:10px; align-items:center; padding:8px; border-bottom:1px solid #444;">
            <img src="${escapeXml(entry.coverUrl||'')}" style="width:50px; height:70px; object-fit:cover; border:1px solid #888;"/>
            <div style="flex:1; min-width:0;">
              <div style="font-weight:bold; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeXml(entry.title)}</div>
              <div style="font-size:11px; opacity:0.8;">Latest: ${entry.latestChapter||0} / ${entry.totalChapters||0}</div>
            </div>
            <div style="display:flex; flex-direction:column; gap:4px;">
              <button class="libContBtn" data-id="${escapeXml(entry.id)}" style="padding:4px; font-size:10px; cursor:pointer;">Continue</button>
              <button class="libDelBtn" data-id="${escapeXml(entry.id)}" style="padding:4px; font-size:10px; cursor:pointer;">Delete</button>
            </div>
          </div>
        `).join("");

        // Re-attach button click handlers after each re-render
        listContainer.querySelectorAll('.libContBtn').forEach(b => b.onclick = () => {
          const e = loadLibrary().find(x => x.id === b.dataset.id); if(e) continueDownload(e);
        });
        listContainer.querySelectorAll('.libDelBtn').forEach(b => b.onclick = () => {
          if(!confirm('Delete novel from library?')) return;
          saveLibrary(loadLibrary().filter(x => x.id !== b.dataset.id)); renderLibList();
        });
      };

      searchInp.oninput = renderLibList;
      sortSel.onchange = renderLibList;
      renderLibList(); // Initial list render
    }
    else if (activeTab === 'chapters') {
      const topActions = document.createElement('div');
      Object.assign(topActions.style, { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', marginBottom: '10px' });

      const selAll = document.createElement('label'); selAll.innerHTML = `<input type="checkbox"> Select All`;
      const selFrom = document.createElement('button'); selFrom.textContent = 'From Current Chp Onward';
      const jmpCur = document.createElement('button'); jmpCur.textContent = 'Jump to Current Chp';
      const contLat = document.createElement('button'); contLat.textContent = 'Continue Latest';

      [selFrom, jmpCur, contLat].forEach(b => Object.assign(b.style, { padding: '4px', cursor: 'pointer', background: tc.inputBg, color: tc.fg, border: '1px solid #888', fontSize: '11px' }));
      topActions.append(selAll, selFrom, jmpCur, contLat);
      body.appendChild(topActions);
// --- CHAPTER RANGE SELECTOR ---
      const rangeRow = document.createElement('div');
      Object.assign(rangeRow.style, {
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        marginBottom: '10px',
        boxSizing: 'border-box'
      });

      const startChInp = document.createElement('input');
      startChInp.type = 'number';
      startChInp.placeholder = 'Start';
      startChInp.min = '1';

      const endChInp = document.createElement('input');
      endChInp.type = 'number';
      endChInp.placeholder = 'End';
      endChInp.min = '1';

      // Autofill End Chapter after endChInp has been created
      const maxChOrder = chapters.length > 0 ? Math.max(...chapters.map(c => c.order)) : '';
      if (settings.autofillRangeEnd && maxChOrder !== '') {
        endChInp.value = maxChOrder;
      }

      [startChInp, endChInp].forEach(inp => {
        Object.assign(inp.style, {
          flex: '1',
          minWidth: '0',
          padding: '6px',
          background: tc.inputBg,
          color: tc.fg,
          border: `1px solid ${tc.border}`,
          borderRadius: '4px',
          fontSize: '12px',
          textAlign: 'center',
          boxSizing: 'border-box'
        });
      });

      const applyRangeBtn = document.createElement('button');
      applyRangeBtn.textContent = 'Select Range';
      Object.assign(applyRangeBtn.style, {
        padding: '6px 12px',
        cursor: 'pointer',
        background: tc.border,
        color: '#000',
        fontWeight: 'bold',
        border: 'none',
        borderRadius: '4px',
        fontSize: '11px',
        whiteSpace: 'nowrap'
      });

      applyRangeBtn.onclick = () => {
        const startVal = parseInt(startChInp.value, 10);
        const endVal = parseInt(endChInp.value, 10);

        if (isNaN(startVal) || isNaN(endVal)) {
          alert('Please enter both valid start and end chapter numbers.');
          return;
        }

        const min = Math.min(startVal, endVal);
        const max = Math.max(startVal, endVal);

        // Sets checked state inclusive of both numbers
        chapters.forEach(c => {
          c.selected = c.order >= min && c.order <= max;
        });

        // Re-render the visual checkbox list and synchronize "Select All"
        renderChList();
        const allChecked = chapters.length > 0 && chapters.every(c => c.selected);
        const selAllChk = selAll.querySelector('input');
        if (selAllChk) selAllChk.checked = allChecked;
      };

      rangeRow.append(startChInp, document.createTextNode('—'), endChInp, applyRangeBtn);
      body.appendChild(rangeRow);
      const primaryActions = document.createElement('div');
      Object.assign(primaryActions.style, { display: 'flex', gap: '6px', marginBottom: '10px' });
      const dlBtn = document.createElement('button'); dlBtn.textContent = '▶ Download';
      Object.assign(dlBtn.style, { flex: '1', padding: '8px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' });
      const stopBtn = document.createElement('button'); stopBtn.textContent = '⏹ Stop';
      Object.assign(stopBtn.style, { padding: '8px', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' });
      primaryActions.append(dlBtn, stopBtn);
      body.appendChild(primaryActions);

      const chList = document.createElement('div');
      Object.assign(chList.style, { border: `1px solid ${tc.border}`, borderRadius: '4px', overflowY: 'auto', flex: '1', padding: '6px', background: tc.inputBg });

      const renderChList = () => {
        chList.innerHTML = '';
        chapters.forEach(ch => {
          const lbl = document.createElement('label');
          Object.assign(lbl.style, { display: 'block', padding: '9px 2px', borderBottom: '1px solid #444', cursor: 'pointer' });
          const chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = ch.selected; chk.dataset.order = ch.order;
          chk.onchange = () => { ch.selected = chk.checked; };
          lbl.append(chk, ` ${ch.order}: ${ch.title}`);
          chList.appendChild(lbl);
        });
      };
      renderChList();
      body.appendChild(chList);

      // Button Logic
      selAll.querySelector('input').onchange = (e) => { chapters.forEach(c => c.selected = e.target.checked); renderChList(); };
      selFrom.onclick = () => { chapters.forEach(c => c.selected = c.order >= currentChapterOrder); renderChList(); };
      jmpCur.onclick = () => { const target = chList.querySelector(`input[data-order="${currentChapterOrder}"]`); if (target) { target.scrollIntoView({ behavior: 'smooth', block: 'center' }); target.parentElement.style.background = '#555'; } };
      stopBtn.onclick = () => { stopDownloadFlag = true; };

contLat.onclick = async () => {
        const temp = await loadTempProgress(); // <-- await
        if (temp) {
          const remaining = (temp.selectedOrders || []).map(o => ({ order: o }));
          if (remaining.length > 0) {
            executeDownloadLoop(temp.id, temp.title, temp.coverUrl, remaining, true, temp.selectedOrders);
          } else {
             alert('No interrupted batch found. Nothing to resume.');
          }
        } else {
          alert('No saved temp progress found.');
        }
      };

      dlBtn.onclick = async () => {
        const selectedArr = chapters.filter(c => c.selected);
        if(!selectedArr.length) return alert('No chapters selected.');
        const novelId = id; // same ID parsed from the URL at startup
        const title = getNovelTitleFromBreadcrumb();
        const coverUrl = findCoverImageUrl(document) || "";

        // Pass the explicit array of targets to memory
        const targetOrders = selectedArr.map(c => c.order);
        await executeDownloadLoop(novelId, title, coverUrl, selectedArr, false, targetOrders);
      };
    }
  }

})();

(function () {
  'use strict';

  const STORAGE_KEY = 'wordReplacerPairsV3';
  const SETTINGS_KEY = 'wordReplacerSettingsV7';

  const defaultSettings = {
    theme: 'Dark',
    themeColor: '#808080',
    defaultListSort: 'Newest-Oldest',
    defaultListFilter: 'Current Series',
    defaultSearchMode: 'Ignore Diacritic',
    defaultReplacementOrder: 'Series Replace First',
    defaultWordBoundary: 1,
    highlightGlobalEnabled: true,
    notesGlobalEnabled: true,
    flagsOpenByDefault: false,
    symbolsOpenByDefault: false,
    rememberActiveTab: false,
    listPageSize: 100,
    autosuggestMinChars: 2,
    autosuggestScope: 'Global',
    noteStyle: 'Collapsible Footnotes List',
    flags: {
      replaceAtStart: false, replaceNotAtStart: false, startSentenceCapital: false,
      ignoreCapitalization: false, fuzzyMatch: false, ignoreDiacritics: false,
      onlyInDialogue: false, onlyOutsideDialogue: false, removeTrailingSpaces: false,
      matchRaw: false,
      global: false, preserveCapitalization: false,
      includeApostropheQuote: false, includeAllQuotes: false, preservePunctuation: false,
      highlight: false, highlightColor: '#ffeb3b'
    }
  };

  let settings = loadSettings();
  let data = loadData();
  let pendingNote = '';
let pendingImagePayload = null; // Holds { type: 'url'|'blob', data: ... }

const IDB_NAME = 'WordReplacerDB';
const IDB_STORE = 'termImages';
const IDB_VERSION = 1;

function getDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(IDB_NAME, IDB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function saveImageToIDB(blobOrUrl) {
  const db = await getDB();
  const id = 'img_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7);
  return new Promise((resolve, reject) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).put({ id, data: blobOrUrl });
    tx.oncomplete = () => resolve(id);
    tx.onerror = () => reject(tx.error);
  });
}

async function getImageFromIDB(id) {
  if (!id) return null;
  const db = await getDB();
  return new Promise((resolve) => {
    const tx = db.transaction(IDB_STORE, 'readonly');
    const req = tx.objectStore(IDB_STORE).get(id);
    req.onsuccess = () => resolve(req.result ? req.result.data : null);
    req.onerror = () => resolve(null);
  });
}

async function deleteImageFromIDB(id) {
  if (!id) return;
  const db = await getDB();
  return new Promise((resolve) => {
    const tx = db.transaction(IDB_STORE, 'readwrite');
    tx.objectStore(IDB_STORE).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => resolve();
  });
}

// 1. Dynamic Word Boundary: Drops boundary checks if term edges are non-alphanumeric
function getWordBoundaryRegex(boundaryType, term = '') {
  const cleanTerm = term.replace(/\\/g, '');
  const startsWithLetter = /^[A-Za-z0-9]/.test(cleanTerm);
  const endsWithLetter = /[A-Za-z0-9]$/.test(cleanTerm);

  let startB = '', endB = '';

  switch (parseInt(boundaryType)) {
    case 2:
      startB = '(?<=^|[^A-Za-z0-9])';
      endB = '(?=[^A-Za-z0-9]|$)';
      break;
    case 3:
      startB = '(?<=^|\\s)';
      endB = '(?=\\s|$)';
      break;
    case 1:
    default:
      startB = '(?<=^|[^A-Za-z])';
      endB = '(?=[^A-Za-z]|$)';
      break;
  }

  return {
    start: startsWithLetter ? startB : '',
    end: endsWithLetter ? endB : ''
  };
}

// Maps V3 legacy keys to V7 keys when reading from storage/JSON
  function normalizeFlagsIn(entry) {
    if (!entry) return entry;
    return {
      ...entry,
      ignoreCapitalization: entry.ignoreCapitalization ?? entry.ignoreCapital ?? false,
      replaceAtStart: entry.replaceAtStart ?? entry.startOfSentence ?? false,
      preserveCapitalization: entry.preserveCapitalization ?? entry.preserveFirstCapital ?? false,
      removeTrailingSpaces: entry.removeTrailingSpaces ?? entry.noTrailingSpace ?? false,
      onlyInDialogue: entry.onlyInDialogue ?? entry.insideDialogueOnly ?? false,
      onlyOutsideDialogue: entry.onlyOutsideDialogue ?? entry.outsideDialogueOnly ?? false
    };
  }

  // Ensures V3 legacy keys are written alongside V7 keys when saving
  function normalizeFlagsOut(entry) {
    const norm = normalizeFlagsIn(entry);
    return {
      ...norm,
      ignoreCapital: norm.ignoreCapitalization,
      startOfSentence: norm.replaceAtStart,
      preserveFirstCapital: norm.preserveCapitalization,
      noTrailingSpace: norm.removeTrailingSpaces,
      insideDialogueOnly: norm.onlyInDialogue,
      outsideDialogueOnly: norm.onlyOutsideDialogue,
      allInstances: false
    };
  }

  function loadData() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { global: [] };
    try {
      const parsed = JSON.parse(raw);
      for (let key in parsed) {
        if (Array.isArray(parsed[key])) {
          parsed[key] = parsed[key].map(normalizeFlagsIn);
        }
      }
      return parsed;
    } catch { return { global: [] }; }
  }

  function saveData(obj) {
    const toSave = {};
    for (let key in obj) {
      if (Array.isArray(obj[key])) {
        toSave[key] = obj[key].map(normalizeFlagsOut);
      } else {
        toSave[key] = obj[key];
      }
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
  }

  function loadSettings() {
    const base = JSON.parse(JSON.stringify(defaultSettings)); // never share the defaults object
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return base;
    try {
      // flags are per-session, so they always start from defaults
      return { ...base, ...JSON.parse(raw), flags: base.flags };
    } catch { return base; }
  }
  function saveSettings(obj) { localStorage.setItem(SETTINGS_KEY, JSON.stringify(obj)); }

  const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\",]/g, '\\$&');
  const escapeHtml = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const removeDiacritics = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  function getCurrentSeriesId() {
    const urlMatch = location.href.match(/\/novel\/(\d+)\//i);
    if (urlMatch) return urlMatch[1];
    const crumb = document.querySelector('.breadcrumb li.breadcrumb-item a[href*="/novel/"]');
    if (crumb) {
      const crumbMatch = crumb.href.match(/\/novel\/(\d+)\//i);
      if (crumbMatch) return crumbMatch[1];
    }
    return '';
  }

  function isInsideDialogueAtIndex(text, index, includeApostrophe, includeAllQuotes) {
    let quoteChars = ['"', '“', '”', '„', '‟', '【', '】', '「', '」', '『', '』', '《', '》', '〈', '〉'];
    if (includeApostrophe) quoteChars.push("'", '‘', '’');
    if (includeAllQuotes) quoteChars.push('`', '«', '»');
    let count = 0;
    for (let i = 0; i < index; i++) { if (quoteChars.includes(text[i])) count++; }
    return count % 2 === 1;
  }

  function isStartOfSentence(index, fullText) {
    if (index === 0) return true;
    const before = fullText.slice(0, index);
    if (/^\s*$/.test(before)) return true;
    const trimmed = before.replace(/\s+$/, '');
    if (/[.!?…]["”’')\]\】]*$/.test(trimmed)) return true;
    if (/[\n\r]\s*$/.test(before)) return true;
    if (/[【（［("“”‘']\s*$/.test(before)) return true;
    if (/["“”]$/.test(before)) return true;
    if (/:\s*$/.test(before)) return true;
    if (/Chapter\s+\d+:\s*,?\s*$/.test(before)) return true;
    return false;
  }

  function checkExactDuplicate(arr, newEntry) {
    return arr.some(e => {
      return e.from === newEntry.from &&
             e.to === newEntry.to &&
             e.global === newEntry.global &&
             e.fuzzyMatch === newEntry.fuzzyMatch &&
             e.ignoreCapitalization === newEntry.ignoreCapitalization &&
             e.matchRaw === newEntry.matchRaw;
    });
  }

  // ===============================
  // CORE REPLACEMENT & DOM ENGINE
  // ===============================

function applyRawReplacements(nodesToProcess, entry, featuresTracker) {
    if (!entry.from || entry.enabled === false) return false;

    let replacedAny = false;
    nodesToProcess.forEach(node => {
      const parentSpan = node.parentElement;
      const rawContainer = parentSpan ? parentSpan.closest('[data-hash], .text-patch') : null;
      if (!rawContainer) return;

      const hash = rawContainer.getAttribute('data-hash');
      if (!hash) return;

      // 1. Split variations on '≈'
      const variations = entry.from.split('≈');
      for (let rawPattern of variations) {
        if (!rawPattern) continue;

        let cleanCoreTerm = rawPattern;
        let negBehind = null, negAhead = null, posBehind = null, posAhead = null;

        // 2. Parse Lookarounds (|, «, »)
        const negBehindMatch = cleanCoreTerm.match(/^\|(.*?)\|\s*(.+)$/);
        if (negBehindMatch) { negBehind = negBehindMatch[1]; cleanCoreTerm = negBehindMatch[2]; }

        const negAheadMatch = cleanCoreTerm.match(/^(.*?)\s*\|(.*?)\|$/);
        if (negAheadMatch) { negAhead = negAheadMatch[2]; cleanCoreTerm = negAheadMatch[1]; }

        const posBehindMatch = cleanCoreTerm.match(/^(.*?)«\s*(.+)$/);
        if (posBehindMatch) { posBehind = posBehindMatch[1]; cleanCoreTerm = posBehindMatch[2]; }

        const posAheadMatch = cleanCoreTerm.match(/^(.*?)\s*»(.*)$/);
        if (posAheadMatch) { posAhead = posAheadMatch[2]; cleanCoreTerm = posAheadMatch[1]; }

        let escapedTerm = escapeRegex(cleanCoreTerm);

// If the From term starts and ends with quotes, allow optional internal punctuation before the closing quote
if (/^["“«]/.test(cleanCoreTerm) && /["”»]$/.test(cleanCoreTerm)) {
  escapedTerm = escapedTerm.replace(/(["”»])$/, '[.,!?]?$1');
}

let patternStr = entry.fuzzyMatch
  ? cleanCoreTerm.split('').map(c => escapeRegex(c)).join('.?')
  : escapedTerm;

        // 3. Apply Lookarounds
        if (negBehind) patternStr = `(?<!${escapeRegex(negBehind)}\\s*)${patternStr}`;
        if (posBehind) patternStr = `(?<=${escapeRegex(posBehind)}\\s*)${patternStr}`;
        if (negAhead) patternStr = `${patternStr}(?!\\s*${escapeRegex(negAhead)})`;
        if (posAhead) patternStr = `${patternStr}(?=\\s*${escapeRegex(posAhead)})`;

        const isCaseInsensitive = entry.ignoreCapitalization || entry.ignoreCapitalizations;

        try {
          const rx = new RegExp(patternStr, isCaseInsensitive ? 'i' : '');
          if (rx.test(hash)) {
            node.nodeValue = entry.to;
            if ((settings.highlightGlobalEnabled && entry.highlight) || (settings.notesGlobalEnabled && entry.note)) {
               featuresTracker.push({ term: entry.to, highlight: settings.highlightGlobalEnabled ? entry.highlight : false, highlightColor: entry.highlightColor, note: settings.notesGlobalEnabled ? entry.note : null, imageId: settings.notesGlobalEnabled ? entry.imageId : null });
            }
            replacedAny = true;
            break;
          }
        } catch(e) {}
      }
    });
    return replacedAny;
  }

function applyCrossNodeReplacements(textNodes, entry, featuresTracker) {
  if (!entry.from || entry.enabled === false || !Array.isArray(textNodes) || textNodes.length === 0) {
    return false;
  }

  const variations = entry.from.split('≈');
  let replacedAny = false;

  // Build flatText and exact character-to-node lookup
  let flatText = '';
  const map = [];

for (let i = 0; i < textNodes.length; i++) {
    const node = textNodes[i];
    if (!node || typeof node.nodeValue !== 'string') continue;

if (i > 0) {
      const prevNode = textNodes[i - 1];
      const prevChar = prevNode.nodeValue.slice(-1);
      const nextChar = node.nodeValue.charAt(0);
      const isDoubledSuffix =
        /[A-Za-z]/.test(prevChar) &&
        prevChar.toLowerCase() === nextChar.toLowerCase() &&
        /^[a-z]{1,2}(?=[\s.,!?;:…"'”’»)\]]|$)/.test(node.nodeValue);
      const isAdjacentDelimiter =
        /[{\[【("“‘«]/.test(prevChar) || /[}\]】)"”’».,!?;:…]/.test(nextChar);

      if (
        !isDoubledSuffix &&
        !isAdjacentDelimiter &&
        prevNode.parentElement !== node.parentElement &&
        /\S/.test(prevChar) &&
        /\S/.test(nextChar)
      ) {
        flatText += ' ';
      }
    }

    const start = flatText.length;
    flatText += node.nodeValue;
    const end = flatText.length;
    map.push({ node, start, end });
  }

  if (!flatText || map.length === 0) return false;

  // Helper: map any flatText offset to { nodeIdx, localOffset }
  const locateOffset = (flatIdx, preferEndOfPrev = false) => {
    const clamped = Math.max(0, Math.min(flatText.length, flatIdx));
    for (let i = 0; i < map.length; i++) {
      const m = map[i];
      if (!preferEndOfPrev && clamped >= m.start && clamped < m.end) {
        return { nodeIdx: i, localOffset: clamped - m.start };
      }
      if (preferEndOfPrev && clamped > m.start && clamped <= m.end) {
        return { nodeIdx: i, localOffset: clamped - m.start };
      }
    }
    if (clamped <= map[0].start) return { nodeIdx: 0, localOffset: 0 };
    for (let i = map.length - 1; i >= 0; i--) {
      if (map[i].end <= clamped) {
        return { nodeIdx: i, localOffset: map[i].node.nodeValue.length };
      }
    }
    return { nodeIdx: map.length - 1, localOffset: map[map.length - 1].node.nodeValue.length };
  };

  for (const rawPattern of variations) {
    if (!rawPattern) continue;

    let cleanCoreTerm = rawPattern;
    let negBehind = null, negAhead = null, posBehind = null, posAhead = null;

    const negBehindMatch = cleanCoreTerm.match(/^\|(.*?)\|\s*(.+)$/);
    if (negBehindMatch) { negBehind = negBehindMatch[1]; cleanCoreTerm = negBehindMatch[2]; }

    const negAheadMatch = cleanCoreTerm.match(/^(.*?)\s*\|(.*?)\|$/);
    if (negAheadMatch) { negAhead = negAheadMatch[2]; cleanCoreTerm = negAheadMatch[1]; }

    const posBehindMatch = cleanCoreTerm.match(/^(.*?)«\s*(.+)$/);
    if (posBehindMatch) { posBehind = posBehindMatch[1]; cleanCoreTerm = posBehindMatch[2]; }

    const posAheadMatch = cleanCoreTerm.match(/^(.*?)\s*»(.*)$/);
    if (posAheadMatch) { posAhead = posAheadMatch[2]; cleanCoreTerm = posAheadMatch[1]; }

    const core = cleanCoreTerm;
    const quotedMatch = !entry.fuzzyMatch
      ? core.match(/^(['"“«‘])(.+?)(['"”»’])$/)
      : null;

    let patternStr = '';
    if (quotedMatch) {
      const openQ = escapeRegex(quotedMatch[1]);
      const inner = escapeRegex(quotedMatch[2]);
      const closeQ = escapeRegex(quotedMatch[3]);
      // Matches "Term.", "Term". , and "Term"
      patternStr = `${openQ}\\s*${inner}\\s*[.,!?;:…]*${closeQ}[.,!?;:…]*`;
    } else if (entry.fuzzyMatch) {
      patternStr = core.split('').map(c => escapeRegex(c)).join('.?');
    } else {
      patternStr = escapeRegex(core);
    }

    patternStr = patternStr
      .replace(/€/g, '[\\s\\•\\.\\,]*')
      .replace(/₽/g, '([A-Za-z0-9\\s])')
      .replace(/§/g, '([A-Za-z0-9_-]+)')
      .replace(/Ø/g, '([A-Za-z0-9])')
      .replace(/Þ/g, '([A-Za-z0-9_-]+)');

    if (entry.ignoreDiacritics) {
      patternStr = patternStr
        .replace(/a/gi, '[aáàâäãåæ]')
        .replace(/e/gi, '[eéèêë]')
        .replace(/i/gi, '[iíìîï]')
        .replace(/o/gi, '[oóòôöõøœ]')
        .replace(/u/gi, '[uúùûü]')
        .replace(/c/gi, '[cç]')
        .replace(/n/gi, '[nñ]');
    }

// Only apply word boundaries on sides starting/ending with word characters
    const useBoundary = entry.wordBoundary ?? settings.defaultWordBoundary;
    const boundary = getWordBoundaryRegex(useBoundary, cleanCoreTerm);
    const firstChar = cleanCoreTerm.charAt(0);
    const lastChar = cleanCoreTerm.charAt(cleanCoreTerm.length - 1);
    const startBoundary = /[A-Za-z0-9_]/.test(firstChar) ? boundary.start : '';
    const endBoundary = !entry.fuzzyMatch && /[A-Za-z0-9_]/.test(lastChar) ? boundary.end : '';
    patternStr = `${startBoundary}${patternStr}${endBoundary}`;

    if (negBehind) patternStr = `(?<!${escapeRegex(negBehind)}\\s*)${patternStr}`;
    if (posBehind) patternStr = `(?<=${escapeRegex(posBehind)}\\s*)${patternStr}`;
    if (negAhead) patternStr = `${patternStr}(?!\\s*${escapeRegex(negAhead)})`;
    if (posAhead) patternStr = `${patternStr}(?=\\s*${escapeRegex(posAhead)})`;

    const isCaseInsensitive = entry.ignoreCapitalization || entry.ignoreCapital;
    let regex;
    try {
      regex = new RegExp(patternStr, isCaseInsensitive ? 'gi' : 'g');
    } catch {
      continue;
    }

    const matches = [];
    let match;

    while ((match = regex.exec(flatText)) !== null) {
      const idx = match.index;
      const matchStr = match[0];

      // Evaluate dialogue & sentence position at the inner content when wrapped in quotes
      const innerOffset = quotedMatch ? matchStr.search(/\S/) : 0;
      const evalIdx = idx + Math.max(0, innerOffset);

      const insideDialogue = isInsideDialogueAtIndex(flatText, evalIdx, entry.includeApostropheQuote, entry.includeAllQuotes);
      const afterOpenBracket = /[\[【]\s*$/.test(flatText.slice(0, evalIdx)) || /^[\[【]\s*/.test(matchStr);
      const startSentence = isStartOfSentence(evalIdx, flatText) || afterOpenBracket;

      if (entry.onlyInDialogue && !insideDialogue) continue;
      if (entry.onlyOutsideDialogue && insideDialogue) continue;
      if (entry.replaceAtStart && !startSentence) continue;
      if (entry.replaceNotAtStart && startSentence) continue;

      let replacement = entry.to;
      if (replacement.includes('‰') && !replacement.includes('¢')) replacement = replacement.replace(/‰/g, '¢');

      if (replacement === '€') {
        replacement = '';
      } else {
        let capIdx = 1;
        if (cleanCoreTerm.includes('Ø')) {
          while (replacement.includes('Ø') && match[capIdx]) {
            replacement = replacement.replace('Ø', match[capIdx++]);
          }
        }
        if (cleanCoreTerm.includes('Þ')) {
          while (replacement.includes('Þ') && match[capIdx]) {
            replacement = replacement.replace('Þ', match[capIdx++]);
          }
        }

        if (replacement.includes('¢')) {
          const parts = replacement.split('¢');
          const prefix = parts[0] || '';
          const suffix = parts[parts.length - 1] || '';
          const textBefore = flatText.slice(Math.max(0, idx - prefix.length), idx);
          const textAfter = flatText.slice(idx + matchStr.length, idx + matchStr.length + suffix.length);

          const alreadyHasPrefix = prefix.length > 0 && textBefore.toLowerCase() === prefix.toLowerCase();
          const alreadyHasSuffix = suffix.length > 0 && textAfter.toLowerCase() === suffix.toLowerCase();
          if (alreadyHasPrefix || alreadyHasSuffix) continue;

          replacement = parts.join(matchStr);
        }

        if (entry.removeTrailingSpaces || entry.noTrailingSpace) {
          replacement = replacement.trimEnd();
        }
        if (
          (entry.startSentenceCapital && startSentence) ||
          (matchStr[0] >= 'A' && matchStr[0] <= 'Z' && (entry.preserveCapitalization || entry.preserveFirstCapital))
        ) {
          replacement = replacement.replace(
            /^([^A-Za-zÀ-ÖØ-öø-ÿ]*)([A-Za-zÀ-ÖØ-öø-ÿ])/,
            (_, prefix, ch) => prefix + ch.toUpperCase()
          );
        }
        if (entry.preservePunctuation) {
          const punctMatch =
            matchStr.match(/[.,!?;:…]+(?=["”»’']*$)/) ||
            matchStr.match(/[.,!?;:…]+(?=["”»’']*[.,!?;:…]*$)/);

          if (punctMatch) {
            const punct = punctMatch[0];
            if (!replacement.endsWith(punct)) {
              replacement += punct;
            }
          }
        }
      }

      matches.push({ index: idx, length: matchStr.length, rep: replacement });
    }

    // Apply edits from right to left so earlier indices remain valid
    for (let i = matches.length - 1; i >= 0; i--) {
      const m = matches[i];
      const startPos = m.index;
      const endPos = m.index + m.length;

      const startLoc = locateOffset(startPos, false);
      const endLoc = locateOffset(endPos, true);

      const sIdx = startLoc.nodeIdx;
      const eIdx = Math.max(sIdx, endLoc.nodeIdx);

      if (sIdx === eIdx) {
        const node = map[sIdx].node;
        const v = node.nodeValue;
        const a = Math.max(0, Math.min(v.length, startLoc.localOffset));
        const b = Math.max(a, Math.min(v.length, endLoc.localOffset));
        node.nodeValue = v.slice(0, a) + m.rep + v.slice(b);
      } else {
        // Multi-node replacement: preserve leading text before match in start node,
        // preserve trailing text after match in end node, and place replacement cleanly.
        const startNode = map[sIdx].node;
        const endNode = map[eIdx].node;

        const sVal = startNode.nodeValue;
        const eVal = endNode.nodeValue;

        const sCut = Math.max(0, Math.min(sVal.length, startLoc.localOffset));
        const eCut = Math.max(0, Math.min(eVal.length, endLoc.localOffset));

        // If replacement contains the exact inner text of a middle/end node (e.g. .text-patch),
        // keep that inner node intact and put prefix/suffix in outer nodes.
        const innerPatchIdx = (() => {
          for (let j = sIdx + 1; j <= eIdx; j++) {
            if (map[j].node.parentElement?.closest('.text-patch')) return j;
          }
          return -1;
        })();

        if (innerPatchIdx !== -1 && innerPatchIdx < eIdx) {
          const patchNode = map[innerPatchIdx].node;
          const patchText = patchNode.nodeValue;
          const patchPosInRep = m.rep.indexOf(patchText);

          if (patchPosInRep !== -1) {
            const beforePatchRep = m.rep.slice(0, patchPosInRep);
            const afterPatchRep = m.rep.slice(patchPosInRep + patchText.length);

            startNode.nodeValue = sVal.slice(0, sCut) + beforePatchRep;
            for (let j = sIdx + 1; j < innerPatchIdx; j++) {
              map[j].node.nodeValue = '';
            }
            for (let j = innerPatchIdx + 1; j < eIdx; j++) {
              map[j].node.nodeValue = '';
            }
            endNode.nodeValue = afterPatchRep + eVal.slice(eCut);
          } else {
            startNode.nodeValue = sVal.slice(0, sCut) + m.rep;
            for (let j = sIdx + 1; j < eIdx; j++) {
              map[j].node.nodeValue = '';
            }
            endNode.nodeValue = eVal.slice(eCut);
          }
        } else {
          startNode.nodeValue = sVal.slice(0, sCut) + m.rep;
          for (let j = sIdx + 1; j < eIdx; j++) {
            map[j].node.nodeValue = '';
          }
          endNode.nodeValue = eVal.slice(eCut);
        }
      }

      let touchedNativeSpan = null;
      for (let j = sIdx; j <= eIdx; j++) {
        const patchEl = map[j].node.parentElement?.closest('.text-patch');
        if (patchEl) {
          touchedNativeSpan = patchEl;
          break;
        }
      }

      if (touchedNativeSpan && (entry.note || entry.imageId)) {
        if (entry.note) touchedNativeSpan.dataset.dmNote = entry.note;
        if (entry.imageId) touchedNativeSpan.dataset.dmImageId = entry.imageId;
      }

      if (m.rep !== '' && ((settings.highlightGlobalEnabled && entry.highlight) || (settings.notesGlobalEnabled && (entry.note || entry.imageId)))) {
        featuresTracker.push({
          term: m.rep,
          highlight: settings.highlightGlobalEnabled ? entry.highlight : false,
          highlightColor: entry.highlightColor,
          note: settings.notesGlobalEnabled ? entry.note : null,
          imageId: settings.notesGlobalEnabled ? entry.imageId : null,
          hasNativeSpan: !!touchedNativeSpan
        });
      }

      replacedAny = true;
    }
  }

  return replacedAny;
}

  function applyMarkupToTextNode(node, features) {
    if (!features.length || !node.nodeValue) return;

    // Never wrap text nodes that are already inside a native .text-patch
    if (node.parentElement && node.parentElement.closest('.text-patch')) return;

    const uniqueFeatures = [];
    const seen = new Set();
    features
      .filter(f => !f.hasNativeSpan) // Only wrap terms that don't have a native span
      .sort((a,b) => b.term.length - a.term.length)
      .forEach(f => {
        if (!seen.has(f.term)) { seen.add(f.term); uniqueFeatures.push(f); }
      });

    if (!uniqueFeatures.length) return;

    const terms = uniqueFeatures.map(f => escapeRegex(f.term));
    const regex = new RegExp(`(${terms.join('|')})`, 'g');

    let text = node.nodeValue;
    let match;
    let lastIdx = 0;
    let parent = node.parentNode;
    let replacedAny = false;
    let newNodes = [];

    while ((match = regex.exec(text)) !== null) {
      replacedAny = true;
      const matchedTerm = match[0];
      const feature = uniqueFeatures.find(f => f.term === matchedTerm);

      if (match.index > lastIdx) {
        newNodes.push(document.createTextNode(text.slice(lastIdx, match.index)));
      }

      const wrapper = document.createElement('span');
      wrapper.className = 'dm-replaced';
      wrapper.textContent = matchedTerm;

      if (feature.highlight) {
        wrapper.style.backgroundColor = feature.highlightColor || '#ffeb3b';
        wrapper.style.color = '#000';
        wrapper.style.borderRadius = '3px';
      }

      if (feature.note || feature.imageId) {
        wrapper.dataset.note = feature.note || '';
        wrapper.dataset.imageId = feature.imageId || '';
        wrapper.dataset.term = matchedTerm;

        if (settings.noteStyle === 'Term Popovers') {
          // Native-feel indication: subtle dotted underline, pointer cursor
          wrapper.style.borderBottom = `1.5px dotted ${settings.themeColor}`;
          wrapper.style.cursor = 'pointer';

          // Click the word directly!
          wrapper.onclick = async (e) => {
            e.preventDefault();
            e.stopPropagation();

            let oldPop = document.getElementById('dm-mobile-popover');
            if (oldPop) oldPop.remove();

            const pop = document.createElement('div');
            pop.id = 'dm-mobile-popover';
            Object.assign(pop.style, {
              position: 'fixed', bottom: '15vh', left: '5%', right: '5%',
              maxWidth: '380px', margin: 'auto', backgroundColor: '#111', color: '#fff',
              border: `2px solid ${settings.themeColor}`, padding: '12px 16px',
              borderRadius: '8px', zIndex: '2147483647', boxShadow: '0 8px 25px rgba(0,0,0,0.9)',
              fontSize: '14px', textAlign: 'center', wordWrap: 'break-word'
            });

            let imgMarkup = '';
            if (feature.imageId) {
              const record = await getImageFromIDB(feature.imageId);
              if (record) {
                const src = record instanceof Blob ? URL.createObjectURL(record) : record;
                imgMarkup = `<img src="${src}" style="display:block; max-width:100%; max-height:160px; margin:0 auto 8px auto; border-radius:6px; object-fit:contain; border:1px solid ${settings.themeColor};" />`;
              }
            }

            const noteMarkup = feature.note ? `<div style="opacity: 0.9; margin-top: 4px;">${escapeHtml(feature.note)}</div>` : '';
            pop.innerHTML = `${imgMarkup}<strong style="color:${settings.themeColor}; font-size:15px;">${escapeHtml(matchedTerm)}</strong>${noteMarkup}`;
            document.body.appendChild(pop);

            const killPop = () => {
              if (pop.parentNode) pop.remove();
              ['click', 'touchstart', 'scroll'].forEach(evt => document.removeEventListener(evt, killPop));
            };

            setTimeout(() => {
              ['click', 'touchstart', 'scroll'].forEach(evt => document.addEventListener(evt, killPop, { once: true }));
            }, 300);
          };
        }
      }

      newNodes.push(wrapper);
      lastIdx = match.index + matchedTerm.length;
    }

    if (replacedAny) {
      newNodes.forEach(n => parent.insertBefore(n, node));
      const remainingText = text.slice(lastIdx);
      node.nodeValue = remainingText;
      if (!remainingText) parent.removeChild(node);
    }
  }

  async function renderFootnotes() {
    let fnContainer = document.getElementById('dict-footnotes-container');
    if (!fnContainer) {
      fnContainer = document.createElement('div');
      fnContainer.id = 'dict-footnotes-container';
      Object.assign(fnContainer.style, {
        marginTop: '30px', padding: '15px', borderTop: `2px solid ${settings.themeColor || '#ccc'}`,
        backgroundColor: '#111', color: '#fff', fontSize: '14px', fontFamily: 'sans-serif',
        borderRadius: '8px'
      });
      const chapBody = document.querySelector('.chapter-body') || document.body;
      if (chapBody) chapBody.appendChild(fnContainer);
    }

    // Collect all elements with either a note or an imageId
    const noteNodes = document.querySelectorAll('.dm-replaced[data-note], .dm-replaced[data-image-id]');
    const uniqueEntries = new Map();

    noteNodes.forEach(node => {
      const term = node.dataset.term;
      if (!term) return;
      if (!uniqueEntries.has(term)) {
        uniqueEntries.set(term, {
          note: node.dataset.note || '',
          imageId: node.dataset.imageId || ''
        });
      }
    });

    if (uniqueEntries.size === 0) {
      fnContainer.style.display = 'none';
      return;
    }

    fnContainer.style.display = 'block';
    fnContainer.innerHTML = `<h3 style="color:${settings.themeColor}; margin-top:0; border-bottom:1px solid #333; padding-bottom:6px;">Dictionary Footnotes</h3>`;

    const list = document.createElement('ul');
    Object.assign(list.style, {
      listStyle: 'none',
      paddingLeft: '0',
      margin: '0',
      display: 'flex',
      flexDirection: 'column',
      gap: '8px'
    });

    for (const [term, entry] of uniqueEntries) {
      const li = document.createElement('li');
      Object.assign(li.style, {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '6px 8px',
        backgroundColor: '#1a1a1a',
        borderRadius: '5px',
        border: '1px solid #2e2e2e',
        flexWrap: 'wrap'
      });

      // 1. Text segment
      const textSpan = document.createElement('span');
      textSpan.style.flex = '1';
      textSpan.innerHTML = `<b style="color:${settings.themeColor};">${escapeHtml(term)}:</b> ${entry.note ? escapeHtml(entry.note) : '<i style="color:#777;">(Image only)</i>'}`;
      li.appendChild(textSpan);

      // 2. Clickable Image Thumbnail / Badge
      if (entry.imageId) {
        const imgBtn = document.createElement('button');
        imgBtn.innerHTML = '🖼️ View Image';
        Object.assign(imgBtn.style, {
          padding: '3px 8px',
          fontSize: '12px',
          cursor: 'pointer',
          backgroundColor: '#222',
          color: settings.themeColor,
          border: `1px solid ${settings.themeColor}`,
          borderRadius: '4px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px'
        });

        imgBtn.onclick = async (e) => {
          e.preventDefault();
          e.stopPropagation();

          // Resolve from IndexedDB
          const record = await getImageFromIDB(entry.imageId);
          if (!record) return alert('Image not found in storage.');

          const imgSrc = record instanceof Blob ? URL.createObjectURL(record) : record;

          // Open Full-Size Image Popover Modal
          openFootnoteImageModal(term, imgSrc, entry.note);
        };

        li.appendChild(imgBtn);
      }

      list.appendChild(li);
    }

    fnContainer.appendChild(list);
  }

  function openFootnoteImageModal(term, imgSrc, note) {
    const existing = document.getElementById('dm-footnote-img-modal');
    if (existing) existing.remove();

    const overlay = document.createElement('div');
    overlay.id = 'dm-footnote-img-modal';
    Object.assign(overlay.style, {
      position: 'fixed', top: '0', left: '0', width: '100vw', height: '100vh',
      backgroundColor: 'rgba(0,0,0,0.85)', zIndex: '2147483647',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '15px',
      boxSizing: 'border-box'
    });

    const box = document.createElement('div');
    Object.assign(box.style, {
      backgroundColor: '#111', border: `2px solid ${settings.themeColor}`,
      borderRadius: '8px', padding: '12px', maxWidth: '420px', width: '100%',
      maxHeight: '90vh', overflowY: 'auto', textAlign: 'center', color: '#fff',
      boxShadow: '0 8px 30px rgba(0,0,0,0.9)'
    });

    const img = document.createElement('img');
    img.src = imgSrc;
    Object.assign(img.style, {
      maxWidth: '100%', maxHeight: '60vh', objectFit: 'contain',
      borderRadius: '6px', marginBottom: '8px', border: '1px solid #333'
    });

    const title = document.createElement('div');
    title.innerHTML = `<strong style="color:${settings.themeColor}; font-size:13px;">${escapeHtml(term)}</strong>`;

    const noteDiv = document.createElement('div');
    if (note) {
      noteDiv.textContent = note;
      Object.assign(noteDiv.style, { fontSize: '13px', opacity: '0.85', margin: '6px 0 10px 0' });
    }

    const closeBtn = createStyledButton('Close', true);
    closeBtn.style.width = '100%';
    closeBtn.onclick = () => overlay.remove();

    box.append(img, title, noteDiv, closeBtn);
    overlay.appendChild(box);
    overlay.onclick = (e) => { if (e.target === overlay) overlay.remove(); };

    document.body.appendChild(overlay);
  }

  // =========================================================================
  // PARAGRAPH BLACKLIST LOGIC
  // =========================================================================
  const STORAGE_BLACKLIST = 'customContainsBlacklist';

  function getCustomBlacklist() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_BLACKLIST) || '[]');
    } catch {
      return [];
    }
  }

  function saveCustomBlacklist(list) {
    localStorage.setItem(STORAGE_BLACKLIST, JSON.stringify(list));
  }

  function normalizeBlacklistText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  const HARDCODED_BLACKLIST = [
    'taiwan', 'twkan', '.com', 'kanshu',
    'screenshot recommended', 'screenshots recommended', 'screenshot suggested',
    'loss of reading history', 'reading progress', 'sorry for any inconvenience',
    'website will soon be revamped', 'taiwan novel', 'asking for tickets',
    'taiwanese novels', 'novel hub', 'w̆̈̆̈k̆̈̆̈̆̈ă̈̆̈n̆̈̆̈', "site's domain",
    'ƈσɱ', 'c̆̈̆̈ŏ̈̆̈m̆̈̆̈', 'taiwan novels', 'our domain name', '小说网',
    'remember our domain', 'taiwan novel network'
  ];

  const NOVEL_NETWORK_REGEX = /novel\b[\s\w\-_.]{0,40}\bnetwork/i;
  const DOMAIN_NAME_REGEX = /domain\b[\s\w\-_.]{0,40}\bname/i;

  function containsBlockedContent(text) {
    const clean = normalizeBlacklistText(text);
    if (HARDCODED_BLACKLIST.some(kw => clean.includes(kw))) return true;
    if (NOVEL_NETWORK_REGEX.test(clean) || DOMAIN_NAME_REGEX.test(clean)) return true;
    return getCustomBlacklist().some(entry => clean.includes(normalizeBlacklistText(entry)));
  }
  window.wtrIsBlockedLine = containsBlockedContent; // lets the EPUB downloader strip watermark lines too

function removeBlockedParagraphs() {
    document.querySelectorAll('.wtr-line.pr-line-text, .wtr-line.pr-line-array').forEach(el => {
      const blocked = containsBlockedContent(el.textContent || '');
      if (blocked) {
        if (el.getAttribute('data-wtr-removed') !== 'true') {
          el.style.display = 'none';
          el.setAttribute('data-wtr-removed', 'true');
        }
      } else if (el.getAttribute('data-wtr-removed') === 'true') {
        el.style.display = '';
        el.removeAttribute('data-wtr-removed');
      }
    });
  }



let lastConfigHash = '';

  function replaceTextInChapter() {
        removeBlockedParagraphs();
    const seriesId = getCurrentSeriesId();
    const sList = (seriesId && data[`series-${seriesId}`]) ? data[`series-${seriesId}`] : [];
    const gList = data.global || [];

    let replacements = [...sList, ...gList];
    if (replacements.length === 0) return false;

    // --- 1. SNAPSHOT THE GLOSSARY ---
    if (!window.wtrGlossaryCache) {
      window.wtrGlossaryCache = {};
      try {
        const nx = JSON.parse(document.getElementById('__NEXT_DATA__').textContent);
        // WTR-Lab API stores the glossary deep in the chapter body data
        const bodyData = nx?.props?.pageProps?.chapter?.data?.data || nx?.props?.pageProps?.data?.data;
        const terms = bodyData?.glossary_data?.terms || [];
        // Map the Chinese Hash to the Definition HTML
        terms.forEach(t => { window.wtrGlossaryCache[t[0]] = t[2]; });
      } catch(e) { console.warn("[EPUB] Could not snapshot WTR glossary.", e); }
    }

    const currentConfigHash = JSON.stringify(replacements) + settings.highlightGlobalEnabled + settings.notesGlobalEnabled;
    if (currentConfigHash !== lastConfigHash) {
      document.querySelectorAll('[data-wtr-done]').forEach(el => el.removeAttribute('data-wtr-done'));
      lastConfigHash = currentConfigHash;
    }

    const containers = document.querySelectorAll(
      '.chapter-body p:not([data-wtr-done]), .chapter-body div[data-line]:not([data-wtr-done]), h3.chapter-title:not([data-wtr-done]), .post-content p:not([data-wtr-done])'
    );

    let replacedAny = false;

    containers.forEach(container => {

      // --- 2. THE FLATTEN & SEVER FIX ---
      // This regex seeks out and destroys every invisible BaseUI focus guard span.
      // Modifying the innerHTML officially severs React from the paragraph, killing the CPU lag permanently!
      let html = container.innerHTML;
      if (html.includes('clip-path')) {
          html = html.replace(/<span[^>]*clip-path:\s*inset\(50%\)[^>]*><\/span>/gi, '');
          container.innerHTML = html;
      }

      // Tag it so we never scan it again on scroll
      container.dataset.wtrDone = 'true';

      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, null, false);
      const nodesToProcess = [];

      while (walker.nextNode()) {
        if (walker.currentNode.nodeValue.trim().length > 0) {
          const parent = walker.currentNode.parentElement;
          if (parent && parent.closest('.dm-replaced')) continue;
          nodesToProcess.push(walker.currentNode);
        }
      }

      if (nodesToProcess.length === 0) return;

      let featuresForContainer = [];

      nodesToProcess.forEach(node => {
        const parentSpan = node.parentElement;
        const rawContainer = parentSpan ? parentSpan.closest('[data-hash], .text-patch') : null;
        if (rawContainer && !rawContainer.dataset.rawOrig) {
          rawContainer.dataset.rawOrig = node.nodeValue;
        }
      });

      for (const entry of replacements) {
        if (entry.enabled === false) continue;
        if (entry.matchRaw) {
           if (applyRawReplacements(nodesToProcess, entry, featuresForContainer)) replacedAny = true;
        } else {
           if (applyCrossNodeReplacements(nodesToProcess, entry, featuresForContainer)) replacedAny = true;
        }
      }

      nodesToProcess.forEach(node => {
         applyMarkupToTextNode(node, featuresForContainer);
      });
    });

    if (settings.noteStyle === 'Collapsible Footnotes List' && replacedAny) {
      renderFootnotes();
    }
    return replacedAny;

  }

  // ===============================
  // UI CONSTRUCTION & MODALS (DESKTOP PC)
  // ===============================

  let managerModal = null, activeTab = 'main', activeInput = null;
  let selectedTerms = new Set();

  const mainToggleBtn = document.createElement('button');
  mainToggleBtn.textContent = '☰';
  Object.assign(mainToggleBtn.style, {
    position: 'fixed', bottom: '20px', right: '20px', zIndex: '100001',
    padding: '6px 12px', fontSize: '18px', backgroundColor: '#222', color: '#808080',
    border: '2px solid #808080', borderRadius: '8px', cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,0,0,0.5)'
  });
  document.body.appendChild(mainToggleBtn);

mainToggleBtn.onclick = () => {
  if (managerModal) {
    settings.flags = JSON.parse(JSON.stringify(defaultSettings.flags)); // Reset flags on close
    managerModal.remove();
    managerModal = null;
  } else {
    openDictionaryManager();
  }
  replaceTextInChapter();
};

 function openDictionaryManager() {
    managerModal = document.createElement('div');
    if (!settings.rememberActiveTab) {
      activeTab = 'main';
    }
    // Check if device is desktop (screen width > 600px)
    const isDesktop = window.innerWidth > 600;

    Object.assign(managerModal.style, {
      position: 'fixed',
      bottom: '70px',
      maxHeight: isDesktop ? '55vh' : '50vh', // Reduced by 5vh on mobile
      boxSizing: 'border-box',

      // Desktop: Dock to the right side
      // Mobile: Center with equal margins (no edge clipping)
      right: isDesktop ? '1px' : 'auto',
      left: isDesktop ? 'auto' : '50%',
      transform: isDesktop ? 'none' : 'translateX(-50%)',
      width: isDesktop ? '319px' : '95vw',
      maxWidth: '450px',

      backgroundColor: settings.theme === 'White' ? '#fff' : (settings.theme === 'Gray' ? '#2e2e2e' : '#121212'),
      color: settings.theme === 'White' ? '#000' : '#fff',
      border: `2px solid ${settings.themeColor}`,
      borderRadius: '8px',
      zIndex: '100002',
      boxShadow: '0 8px 32px rgba(0,0,0,0.8)',
      fontFamily: 'monospace, sans-serif',
      fontSize: isDesktop ? '12px' : '14px', // Increased by 2px on mobile (12px -> 14px)
      display: 'flex',
      flexDirection: 'column'
    });

    const header = document.createElement('div');
    Object.assign(header.style, {
      padding: '8px 12px', background: '#000', borderBottom: `1px solid ${settings.themeColor}`,
      display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 'bold', color: settings.themeColor,
      fontSize: isDesktop ? '12px' : '14px' // Keeps header text proportional
    });
    header.innerHTML = `<span>Word Replacer</span>`;
    const closeBtn = document.createElement('span');
    closeBtn.textContent = '[X]'; closeBtn.style.cursor = 'pointer';
    closeBtn.onclick = () => {
      settings.flags = JSON.parse(JSON.stringify(defaultSettings.flags)); // Reset flags on close
      managerModal.remove();
      managerModal = null;
      replaceTextInChapter();
    };
    header.appendChild(closeBtn);
    managerModal.appendChild(header);

    const navRow = document.createElement('div');
    navRow.style.display = 'flex'; navRow.style.background = '#1a1a1a';

    [{id:'info', l:'Info'}, {id:'list', l:'List'}, {id:'globalSettings', l:'Settings'}, {id:'seriesSettings', l:'Series'}, {id: 'blacklist', l:'Blacklist'}].forEach(t => {
      const btn = document.createElement('button');
      btn.textContent = `${t.l}`;
      Object.assign(btn.style, {
        flex:'1',
        padding: isDesktop ? '14px 2px' : '10px 2px',
        background: activeTab === t.id ? settings.themeColor : 'transparent',
        color: activeTab === t.id ? '#000' : '#fff',
        border:'none',
        cursor:'pointer',
        fontSize: isDesktop ? '11px' : '13px' // Increased by 2px on mobile (11px -> 13px)
      });
      btn.onclick = () => { activeTab = activeTab === t.id ? 'main' : t.id; renderBody(); };
      navRow.appendChild(btn);
    });
    managerModal.appendChild(navRow);

    const bodyContainer = document.createElement('div');
    bodyContainer.id = 'dict-manager-body';
    Object.assign(bodyContainer.style, { padding: '4px', overflowY: 'auto', flex: '1' });
    managerModal.appendChild(bodyContainer);

    document.body.appendChild(managerModal);
    renderBody();
  }

function renderBody() {
  const body = managerModal.querySelector('#dict-manager-body');
  body.innerHTML = '';

  if (activeTab === 'info') renderInfoTab(body);
  else if (activeTab === 'list') renderListTab(body);
  else if (activeTab === 'globalSettings') renderGlobalSettingsTab(body);
  else if (activeTab === 'seriesSettings') renderSeriesSettingsTab(body);
  else if (activeTab === 'blacklist') {
    const wrap = document.createElement('div');
    Object.assign(wrap.style, {
      display: 'flex',
      flexDirection: 'column',
      gap: '10px'
    });

    const addRow = document.createElement('div');
    Object.assign(addRow.style, { display: 'flex', gap: '6px' });

    const blInput = createStyledInput('Add phrase to block...');
    blInput.style.flex = '1';
    blInput.style.marginBottom = '0';

    const blAddBtn = createStyledButton('Add', true);
    addRow.append(blInput, blAddBtn);

    const countHeader = document.createElement('div');
    Object.assign(countHeader.style, {
      fontSize: '12px',
      color: '#aaa',
      borderBottom: '1px solid #333',
      paddingBottom: '6px'
    });

    const listContainer = document.createElement('div');
    Object.assign(listContainer.style, {
      display: 'flex',
      flexDirection: 'column',
      gap: '5px',
      maxHeight: '300px',
      overflowY: 'auto'
    });

    const renderBlacklistEntries = () => {
      const list = getCustomBlacklist();
      countHeader.textContent = `Custom Blocked Phrases (${list.length}) + ${HARDCODED_BLACKLIST.length} built-in rules`;
      listContainer.innerHTML = '';

      if (list.length === 0) {
        listContainer.innerHTML = '<div style="color:#777; font-size:12px; text-align:center; padding:16px 0;">No custom phrases added</div>';
        return;
      }

      list.forEach((entry, index) => {
        const row = document.createElement('div');
        Object.assign(row.style, {
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          background: '#161618',
          border: '1px solid #2e2e32',
          padding: '6px 8px',
          borderRadius: '6px',
          fontSize: '12px'
        });

        const textSpan = document.createElement('span');
        textSpan.textContent = entry;
        textSpan.style.wordBreak = 'break-word';

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.textContent = '✕';
        Object.assign(delBtn.style, {
          background: 'none',
          border: 'none',
          color: '#ff453a',
          cursor: 'pointer',
          fontSize: '12px',
          marginLeft: '8px',
          padding: '2px 6px'
        });

        delBtn.onclick = () => {
          const currentList = getCustomBlacklist();
          currentList.splice(index, 1);
          saveCustomBlacklist(currentList);
          renderBlacklistEntries();
        };

        row.append(textSpan, delBtn);
        listContainer.appendChild(row);
      });
    };

    const addEntry = () => {
      const val = blInput.value.trim();
      if (!val) return;
      const list = getCustomBlacklist();
      if (!list.includes(val)) {
        list.push(val);
        saveCustomBlacklist(list);
        renderBlacklistEntries();
        removeBlockedParagraphs();
      }
      blInput.value = '';
    };

    blAddBtn.onclick = addEntry;
    blInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') addEntry();
    });

    wrap.append(addRow, countHeader, listContainer);
    body.appendChild(wrap);
    renderBlacklistEntries();
  } else {
    renderMainReplacerTab(body);
  }
}

  // --- MAIN REPLACER TAB ---
  function renderMainReplacerTab(body) {
// Toggle button for Flags
const toggleFlagsBtn = createStyledButton('🚩 Show / Hide Rule Flags');
Object.assign(toggleFlagsBtn.style, { width: '100%', marginTop: '10px', marginBottom: '12px', textAlign: 'center', fontWeight: 'bold' });
body.appendChild(toggleFlagsBtn);

const flagsBox = createSectionBox(body);
const initialFlagsDisplay = settings.flagsOpenByDefault ? 'grid' : 'none';
Object.assign(flagsBox.style, {
  display: initialFlagsDisplay,
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', // Forces exactly 2 equal columns
  gap: '6px 8px',                                   // 6px vertical, 8px horizontal
  boxSizing: 'border-box'
});

toggleFlagsBtn.onclick = () => {
  flagsBox.style.display = flagsBox.style.display === 'none' ? 'grid' : 'none';
};

    const flagKeys = [
      ['ignoreCapitalization', 'Ignore Capitalization'], ['onlyOutsideDialogue', 'Only Outside Dialogue'], ['startSentenceCapital', 'Smart Capitalize'],
      ['onlyInDialogue', 'Only in Dialogue'], ['fuzzyMatch', 'Fuzzy Match'], ['matchRaw', 'Match Raw'],  ['highlight', 'Highlight'],['global', 'Global'],
      ['ignoreDiacritics', 'Ignore Diacritics'],
      ['removeTrailingSpaces', 'Remove Trailing Spaces'], ['replaceAtStart', 'Replace at Start of Sentence'], ['replaceNotAtStart', 'Replace Not at Start'],
      ['preserveCapitalization', 'Preserve Capitalization'],
      ['includeApostropheQuote', 'Include Apostrophe Quotation'], ['includeAllQuotes', 'Include All Quotation Types'],
      ['preservePunctuation', 'Preserve Punctuation Marks']
    ];

    flagKeys.forEach(([key, label]) => {
  const lbl = document.createElement('label');
  lbl.style.display = 'flex'; lbl.style.alignItems = 'center'; lbl.style.gap = '4px';
  const chk = document.createElement('input'); chk.type = 'checkbox'; chk.checked = settings.flags[key];

  // Update in memory ONLY — removed saveSettings(settings) so it won't persist on close/refresh
  chk.onchange = () => { settings.flags[key] = chk.checked; };
  lbl.append(chk, label);

  if (key === 'highlight') {
    const clr = document.createElement('input'); clr.type = 'color'; clr.value = settings.flags.highlightColor;
    clr.style.border = 'none'; clr.style.width = '18px'; clr.style.height = '18px';
    clr.onchange = () => { settings.flags.highlightColor = clr.value; };
    lbl.appendChild(clr);
  }
  flagsBox.appendChild(lbl);
});

// Toggle button for Special Symbols
const toggleSymbolsBtn = createStyledButton('🔽 Show / Hide Special Symbols');
Object.assign(toggleSymbolsBtn.style, { width: '100%', marginBottom: '18px', textAlign: 'center', fontWeight: 'bold' });
body.appendChild(toggleSymbolsBtn);

const symbolBox = createSectionBox(body);
// Uses settings preference to determine initial visibility
const initialSymbolsDisplay = settings.symbolsOpenByDefault ? 'grid' : 'none';
Object.assign(symbolBox.style, {
  display: initialSymbolsDisplay,
  gridTemplateColumns: 'repeat(auto-fit, minmax(90px, 1fr))',
  gap: '6px'
});

toggleSymbolsBtn.onclick = () => {
  symbolBox.style.display = symbolBox.style.display === 'none' ? 'grid' : 'none';
};
    [['₽', 'Wildcard Char'], ['§', 'Wildcard Word'], ['≈', 'Variation Search'], ['€', 'Spaceless'], ['Ø', 'Transfer Char'], ['Þ', 'Transfer Word'], ['«', 'Behind'], ['»', 'In Front'], ['|', 'Not Behind'], ['|', 'Not In Front'], ['¢', 'Transfer Target'], ['‰', 'Add Front'], ['【', ''], ['】', '']].forEach(([sym, desc]) => {
      const btn = createStyledButton(`${sym} ${desc}`); btn.onclick = () => insertSymbolToActiveInput(sym); symbolBox.appendChild(btn);
    });

const entryRow = document.createElement('div');
Object.assign(entryRow.style, {
  display: 'flex',
  flexWrap: 'nowrap',
  gap: '8px',
  alignItems: 'center',
  position: 'sticky',
  bottom: '-12px',
  padding: '12px 0',
  backgroundColor: settings.theme === 'White' ? '#fff' : (settings.theme === 'Gray' ? '#2e2e2e' : '#121212'),
  borderTop: `1px solid ${settings.themeColor}`,
  zIndex: '100'
});

// FROM Input (Forced 50% Share)
const fromInp = createStyledInput('From: ');
Object.assign(fromInp.style, {
  flex: '1 1 0%',
  minWidth: '0', // <--- Prevents input from expanding wider than To
  width: '100%',
  marginBottom: '0',
  boxSizing: 'border-box'
});
fromInp.onfocus = () => { activeInput = fromInp; };

// TO Input Wrapper (Forced 50% Share)
const toInpWrapper = document.createElement('div');
Object.assign(toInpWrapper.style, {
  position: 'relative',
  flex: '1 1 0%',
  minWidth: '0', // <--- Forces wrapper to match From's exact width
  display: 'flex',
  alignItems: 'center',
  marginBottom: '0',
  boxSizing: 'border-box'
});

const toInp = createStyledInput('To: ');
Object.assign(toInp.style, {
  width: '100%',
  marginBottom: '0',
  boxSizing: 'border-box'
});
toInp.onfocus = () => { activeInput = toInp; };
toInpWrapper.appendChild(toInp);



const suggestBox = document.createElement('ul');
Object.assign(suggestBox.style, {
  position: 'absolute', zIndex: 9999999, border: '1px solid #ccc',
  background: '#000', color: '#fff', listStyle: 'none', margin: 0, padding: 0,
  maxHeight: '120px', overflowY: 'auto', display: 'none', width: '100%', bottom: '100%', left: 0
});

// ADD THIS LINE: Allows suggestBox to overflow outside the wrapper without getting clipped
toInpWrapper.style.overflow = 'visible';
toInpWrapper.style.position = 'relative'; // Ensures suggestBox positions relative to input wrapper

toInpWrapper.appendChild(suggestBox);

    toInp.addEventListener('input', () => {
      const val = toInp.value.trim().toLowerCase();
      suggestBox.innerHTML = '';

      if (val.length < settings.autosuggestMinChars) {
        suggestBox.style.display = 'none';
        return;
      }

      let termSource = [];
      if (settings.autosuggestScope === 'Current Series') {
        const sid = getCurrentSeriesId();
        termSource = [...(data['global'] || []), ...(data[`series-${sid}`] || [])];
      } else {
        termSource = Object.values(data).flat();
      }

      const allTerms = termSource.map(entry => entry.to).filter((v, i, self) => v && self.indexOf(v) === i);
      const matches = allTerms.filter(term => term.toLowerCase().includes(val));

      if (!matches.length) {
        suggestBox.style.display = 'none';
        return;
      }

      matches.forEach(term => {
        const li = document.createElement('li');
        li.textContent = term;
        Object.assign(li.style, { padding: '4px 6px', cursor: 'pointer', borderBottom: '1px solid #333' });

        li.onmousedown = (e) => {
          e.preventDefault();
          toInp.value = term;
          suggestBox.style.display = 'none';
        };
        li.onmouseover = () => { li.style.background = '#222'; };
        li.onmouseout = () => { li.style.background = '#000'; };
        suggestBox.appendChild(li);
      });
      suggestBox.style.display = 'block';
    });

    document.addEventListener('click', (e) => {
      if (!toInpWrapper.contains(e.target)) suggestBox.style.display = 'none';
    });

    const addBtn = createStyledButton('Add', true);
    addBtn.onclick = async () => {
      const f = fromInp.value.trim(); const t = toInp.value;
      if (!f) return alert('Find term required!');

      let assignedImageId = null;
      if (pendingImagePayload) {
        assignedImageId = await saveImageToIDB(pendingImagePayload);
      }

      const seriesId = settings.flags.global ? '' : getCurrentSeriesId();
      const targetKey = seriesId === '' ? 'global' : `series-${seriesId}`;
      if (!data[targetKey]) data[targetKey] = [];

      const rawEntry = {
        from: f, to: t, enabled: true, note: pendingNote, imageId: assignedImageId, seriesId: seriesId,
        wordBoundary: settings.defaultWordBoundary, ...settings.flags
      };

      const newEntry = normalizeFlagsOut(rawEntry);
      if (checkExactDuplicate(data[targetKey], newEntry)) {
        if (assignedImageId) deleteImageFromIDB(assignedImageId);
        return alert('Duplicate term detected with exact same flags!');
      }

      data[targetKey].push(newEntry);
      pendingNote = '';
      pendingImagePayload = null;
      saveData(data); fromInp.value = ''; toInp.value = '';

      replaceTextInChapter();
    };

    entryRow.append('', fromInp, '', toInpWrapper, addBtn);
    body.appendChild(entryRow);

    const bottomRow = document.createElement('div');
    bottomRow.style.display = 'flex'; bottomRow.style.justifyContent = 'space-between'; bottomRow.style.marginTop = '12px';

    const autoBtn = createStyledButton('Autosuggest Options'); autoBtn.onclick = openAutosuggestModal;
    const swatchBtn = createStyledButton(`Highlighter: ${settings.highlightGlobalEnabled?'ON':'OFF'}`);
    swatchBtn.onclick = () => { settings.highlightGlobalEnabled = !settings.highlightGlobalEnabled; saveSettings(settings); renderBody(); replaceTextInChapter(); };

    const notesBtn = createStyledButton(`Notes: ${settings.notesGlobalEnabled?'ON':'OFF'}`);
    notesBtn.onclick = () => { settings.notesGlobalEnabled = !settings.notesGlobalEnabled; saveSettings(settings); renderBody(); replaceTextInChapter(); };

    const addNoteBtn = createStyledButton('Add Note'); addNoteBtn.onclick = openAddNoteModal;

    bottomRow.append(autoBtn, swatchBtn, notesBtn, addNoteBtn);
    body.appendChild(bottomRow);
    // ADD Button Adjustment
// (Make sure addBtn doesn't have extra top/bottom margin when appended)
addBtn.style.margin = '0';
addBtn.style.flex = '0 0 auto';
  }

// --- TAB 2: LIST & MULTISELECT ---
  function renderListTab(body) {
const getPageSize = () => {
      const parsed = parseInt(settings.listPageSize, 10);
      if (isNaN(parsed)) return 50;
      return Math.min(150, Math.max(20, parsed));
    };

    let allTerms = [];
    const curSeries = getCurrentSeriesId();

    for (let k in data) {
      if (settings.defaultListFilter === 'Current Series' && k !== `series-${curSeries}`) continue;
      if (settings.defaultListFilter === 'Global + Other Series' && k === `series-${curSeries}`) continue;
      data[k].forEach((entry, idx) => allTerms.push({ ...entry, key: k, idx }));
    }

    if (settings.defaultListSort === 'Newest-Oldest') {
      allTerms.reverse();
    }

    let filteredTerms = allTerms.slice();
    let currentPage = 0;

    // SEARCH BAR + FILTER DROPDOWN ON ONE ROW (~70% / ~30%)
    const topFilterRow = document.createElement('div');
    Object.assign(topFilterRow.style, {
      display: 'flex',
      alignItems: 'center',
      gap: '2px',
      width: '100%',
      margin: '4px 0',
      boxSizing: 'border-box'
    });

    const searchInp = createStyledInput('🔍 Search terms...');
    Object.assign(searchInp.style, {
      flex: '1 1 70%',
      width: '70%',
      minWidth: '0',
      marginBottom: '0',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    });

    const listFilterSel = createDropdown(['Current Series', 'Global + Other Series', 'All Terms'], settings.defaultListFilter);
    Object.assign(listFilterSel.style, {
      flex: '0 0 30%',
      width: '30%',
      minWidth: '0',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    });

    listFilterSel.onchange = () => {
      settings.defaultListFilter = listFilterSel.value;
      saveSettings(settings);
      renderBody();
    };

    searchInp.oninput = (e) => {
      const query = e.target.value.toLowerCase();
      const normalizedQuery = settings.defaultSearchMode === 'Ignore Diacritic' ? removeDiacritics(query) : query;

      if (!normalizedQuery) {
        filteredTerms = allTerms.slice();
      } else {
        filteredTerms = allTerms.filter(item => {
          const label = `[${item.key === 'global' ? 'GL' : 'SR'}] ${item.from} → ${item.to}`.toLowerCase();
          const targetText = settings.defaultSearchMode === 'Ignore Diacritic' ? removeDiacritics(label) : label;
          return targetText.includes(normalizedQuery);
        });
      }

      currentPage = 0;
      renderPage();
    };

    topFilterRow.append(searchInp, listFilterSel);
    body.appendChild(topFilterRow);

    // PAGINATION BAR (at top, above list)
    const pagerRow = document.createElement('div');
    Object.assign(pagerRow.style, {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '6px',
      marginBottom: '6px'
    });

    const prevBtn = createStyledButton('◀ Prev');
    const pageInfo = document.createElement('span');
    Object.assign(pageInfo.style, {
      fontSize: '11px',
      opacity: '0.9',
      textAlign: 'center',
      flex: '1'
    });
    const nextBtn = createStyledButton('Next ▶');
    pagerRow.append(prevBtn, pageInfo, nextBtn);
    body.appendChild(pagerRow);

    const listContainer = document.createElement('div');
    Object.assign(listContainer.style, {
      border: '1px solid #444',
      height: '240px',
      overflowY: 'auto',
      background: '#000',
      padding: '6px',
      boxSizing: 'border-box'
    });
    body.appendChild(listContainer);

    // MASS ACTION BUTTONS (beneath list)
    const massActionRow = document.createElement('div');
    massActionRow.style.display = 'flex';
    massActionRow.style.flexWrap = 'wrap';
    massActionRow.style.gap = '6px';
    massActionRow.style.marginTop = '8px';

    const selectAllBtn = createStyledButton('Select All');
    selectAllBtn.onclick = () => {
      const displayedKeys = filteredTerms.map(item => `${item.key}-${item.idx}`);
      const allSelected = displayedKeys.length > 0 && displayedKeys.every(k => selectedTerms.has(k));
      if (allSelected) {
        displayedKeys.forEach(k => selectedTerms.delete(k));
      } else {
        displayedKeys.forEach(k => selectedTerms.add(k));
      }
      renderPage();
    };

    const massDel = createStyledButton('Mass Delete');
    const massGlob = createStyledButton('Set Global');
    const massCur = createStyledButton('Set Current Series');

    massDel.onclick = () => processMassAction('delete');
    massGlob.onclick = () => processMassAction('global');
    massCur.onclick = () => processMassAction('current');

    massActionRow.append(selectAllBtn, massDel, massGlob, massCur);

    // IMPORT / EXPORT BUTTONS (beneath list)
    const ioRow = document.createElement('div');
    ioRow.style.display = 'flex';
    ioRow.style.flexWrap = 'wrap';
    ioRow.style.gap = '4px';
    ioRow.style.marginTop = '8px';

    const btnExpAll = createStyledButton('Export All'); btnExpAll.onclick = exportData;
    const btnImpAll = createStyledButton('Import JSON'); btnImpAll.onclick = importData;
    const btnExpCur = createStyledButton('Export Current'); btnExpCur.onclick = exportCurrentData;
    const btnImpCur = createStyledButton('Import Current'); btnImpCur.onclick = importCurrentData;

    ioRow.append(btnExpAll, btnImpAll, btnExpCur, btnImpCur);
    body.append(massActionRow, ioRow);

    function renderPage() {
      const pageSize = getPageSize();
      const total = filteredTerms.length;
      const totalPages = Math.max(1, Math.ceil(total / pageSize));
      if (currentPage >= totalPages) currentPage = totalPages - 1;
      if (currentPage < 0) currentPage = 0;

      const start = currentPage * pageSize;
      const end = Math.min(total, start + pageSize);
      const pageItems = filteredTerms.slice(start, end);

      prevBtn.disabled = currentPage === 0;
      nextBtn.disabled = currentPage >= totalPages - 1;
      prevBtn.style.opacity = prevBtn.disabled ? '0.4' : '1';
      nextBtn.style.opacity = nextBtn.disabled ? '0.4' : '1';

      pageInfo.textContent = total === 0
        ? '0 terms'
        : `Page ${currentPage + 1}/${totalPages} (${start + 1}–${end} of ${total})`;

      listContainer.innerHTML = '';
      pageItems.forEach(item => {
        const row = document.createElement('div');
        Object.assign(row.style, { display: 'flex', alignItems: 'center', padding: '4px 0', borderBottom: '1px solid #222' });

        // Multi-Select Red Checkbox
        const chk = document.createElement('input');
        chk.type = 'checkbox';
        chk.checked = selectedTerms.has(`${item.key}-${item.idx}`);
        chk.style.accentColor = '#ff4d4d';
        chk.title = "Select for Mass Action";
        chk.onchange = () => { chk.checked ? selectedTerms.add(`${item.key}-${item.idx}`) : selectedTerms.delete(`${item.key}-${item.idx}`); };
        chk.style.marginRight = '8px';

        // Enable Term Blue Checkbox
        const enChk = document.createElement('input');
        enChk.type = 'checkbox';
        enChk.checked = item.enabled !== false;
        enChk.style.accentColor = '#007bff';
        enChk.title = "Enable/Disable Term";
        enChk.style.marginRight = '8px';

        const txt = document.createElement('span');
        txt.className = 'term-text';
        txt.textContent = `[${item.key === 'global' ? 'GL' : 'SR'}] ${item.from} → ${item.to}`;
        txt.style.flex = '1';
        txt.style.cursor = 'pointer';
        txt.style.color = settings.themeColor;
        txt.style.textDecoration = item.enabled === false ? 'line-through' : 'none';
        txt.style.opacity = item.enabled === false ? '0.5' : '1';
        txt.onclick = () => openEditorModal(item.key, item.idx);

        enChk.onchange = () => {
          data[item.key][item.idx].enabled = enChk.checked;
          txt.style.textDecoration = enChk.checked ? 'none' : 'line-through';
          txt.style.opacity = enChk.checked ? '1' : '0.5';
          saveData(data); replaceTextInChapter();
        };

        const delBtn = createStyledButton('[ ✕ ]');
        delBtn.style.padding = '2px 4px'; delBtn.style.marginLeft = '8px';
        delBtn.onclick = () => {
          if (!confirm('Are you sure you want to delete this term?')) return;
          if (item.imageId) deleteImageFromIDB(item.imageId);
          data[item.key].splice(item.idx, 1);
          if (data[item.key].length === 0 && item.key !== 'global') delete data[item.key];
          saveData(data); renderBody(); replaceTextInChapter();
        };

        row.append(chk, enChk, txt, delBtn);
        listContainer.appendChild(row);
      });

      listContainer.scrollTop = 0;
    }

    prevBtn.onclick = () => {
      if (currentPage > 0) {
        currentPage--;
        renderPage();
      }
    };

    nextBtn.onclick = () => {
      const pageSize = getPageSize();
      const totalPages = Math.max(1, Math.ceil(filteredTerms.length / pageSize));
      if (currentPage < totalPages - 1) {
        currentPage++;
        renderPage();
      }
    };

    renderPage();
  }
  function processMassAction(action) {
    if (selectedTerms.size === 0) return alert('No terms selected!');

    const sortedKeys = Array.from(selectedTerms).sort((a,b) => {
        const idxA = parseInt(a.split('-')[1]), idxB = parseInt(b.split('-')[1]);
        return idxB - idxA;
    });

    sortedKeys.forEach(compositeKey => {
      const parts = compositeKey.split('-');
      const k = parts[0] === 'series' ? `${parts[0]}-${parts[1]}` : parts[0];
      const idx = parseInt(parts[parts.length-1]);

      const item = data[k][idx];
      if (action === 'delete') {
        data[k].splice(idx, 1);
      } else {
        const curSeries = getCurrentSeriesId();
        const destKey = action === 'global' ? 'global' : `series-${curSeries}`;
        if (k !== destKey) {
           data[k].splice(idx, 1);
           if (!data[destKey]) data[destKey] = [];
           data[destKey].push({...item, global: action === 'global', seriesId: action==='global'?'':curSeries});
        }
      }
      if(data[k] && data[k].length === 0) delete data[k];
    });

    selectedTerms.clear(); saveData(data); renderBody(); replaceTextInChapter();
  }

  // --- TAB 3: GLOBAL SETTINGS ---
  function renderGlobalSettingsTab(body) {
    body.appendChild(createTitle('Theme Settings'));
    const themeSel = createDropdown(['Dark', 'White', 'Gray'], settings.theme);
    themeSel.onchange = () => { settings.theme = themeSel.value; saveSettings(settings); };
    body.appendChild(themeSel);

    body.appendChild(createTitle('Default List Sort Order'));
    const sortSel = createDropdown(['Newest-Oldest', 'Oldest-Newest'], settings.defaultListSort);
    sortSel.onchange = () => { settings.defaultListSort = sortSel.value; saveSettings(settings); };
    body.appendChild(sortSel);
    // Inside renderGlobalSettingsTab(body)
    body.appendChild(createTitle('List Pagination (Terms Rendered)'));
    const pageSizeLbl = document.createElement('label');
    pageSizeLbl.style.cssText = 'display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:4px;';

    const pageSizeText = document.createElement('span');
    pageSizeText.textContent = 'Terms per window (20–150):';

    const pageSizeInp = createStyledInput('50');
    pageSizeInp.type = 'number';
    pageSizeInp.min = '20';
    pageSizeInp.max = '150';
    pageSizeInp.value = String(Math.min(150, Math.max(20, parseInt(settings.listPageSize, 10) || 50)));
    Object.assign(pageSizeInp.style, {
      width: '80px',
      flex: '0 0 80px',
      marginBottom: '0',
      textAlign: 'center'
    });

    const clampPageSize = () => {
      let val = parseInt(pageSizeInp.value, 10);
      if (isNaN(val)) val = 50;
      if (val < 20) val = 20;
      if (val > 150) val = 150;
      pageSizeInp.value = String(val);
      settings.listPageSize = val;
      saveSettings(settings);
    };

    pageSizeInp.onchange = clampPageSize;
    pageSizeLbl.append(pageSizeText, pageSizeInp);
    body.appendChild(pageSizeLbl);
  body.appendChild(createTitle('Flags Section Default State'));
  const flagsStateSel = createDropdown(['Closed', 'Open'], settings.flagsOpenByDefault ? 'Open' : 'Closed');
  flagsStateSel.onchange = () => {
    settings.flagsOpenByDefault = flagsStateSel.value === 'Open';
    saveSettings(settings);
  };
  body.appendChild(flagsStateSel);
body.appendChild(createTitle('Navigation Settings'));
    const tabRemLbl = document.createElement('label');
    tabRemLbl.style.cssText = `display:flex; align-items:center; gap:8px; cursor:pointer; font-weight:bold; margin-top:8px;`;
    const tabRemChk = document.createElement('input');
    tabRemChk.type = 'checkbox';
    tabRemChk.checked = settings.rememberActiveTab || false;
    tabRemChk.onchange = () => {
      settings.rememberActiveTab = tabRemChk.checked;
      saveSettings(settings);
    };
    tabRemLbl.append(tabRemChk, 'Remember Last Opened Tab');
    body.appendChild(tabRemLbl);
  body.appendChild(createTitle('Symbols Section Default State'));

  const symbolsStateSel = createDropdown(['Closed', 'Open'], settings.symbolsOpenByDefault ? 'Open' : 'Closed');
  symbolsStateSel.onchange = () => {
    settings.symbolsOpenByDefault = symbolsStateSel.value === 'Open';
    saveSettings(settings);
  };
  body.appendChild(symbolsStateSel);
  }


  // --- TAB 4: SERIES SETTINGS ---
  function renderSeriesSettingsTab(body) {
    body.appendChild(createTitle('Show Notes Display Type'));
    const noteSel = createDropdown(['Term Popovers', 'Collapsible Footnotes List'], settings.noteStyle);
    noteSel.onchange = () => { settings.noteStyle = noteSel.value; saveSettings(settings); replaceTextInChapter(); };
    body.appendChild(noteSel);
  }

  // --- TAB 5: INFO ---
function renderInfoTab(body) {
    body.innerHTML = `
      <b>Term Manager Guide 7.2</b><br>
<br>The Blacklist Tab removes the entire paragraph containing a blacklisted term.<br>
      • <b>Lookarounds:</b> <br>
      &nbsp;&nbsp;- <code>|Prefix |Target</code> (Negative Behind)<br>
      &nbsp;&nbsp;- <code>Target| Suffix|</code> (Negative In Front)<br>
      &nbsp;&nbsp;- <code>Prefix « Target</code> (Positive Behind)<br>
      &nbsp;&nbsp;- <code>Target » Suffix</code> (Positive In Front)<br>
      • <b>Lookaround Explained:</b> For « and », however many spaces you place between the suffix/prefix and », is the minimum spaces it requires.<br>
      • <b>Lookaround Example:</b> Prefix « Target will require at least 1 space between the target word you want to replace and the prefix. Spaces between the target term and « don't matter.<br>
      • <b>≈ Variation Search:</b> Write <code>Sig≈Zig</code> in [From] to target both variations.<br>
      • <b>₽ Wildcard Char:</b> Acts as a placeholder for any single character.<br>
      • <b>§ Wildcard Word:</b> Acts as a placeholder for an entire word.<br>
      • <b>€ Spaceless:</b> Ignores spaces between target characters. If you target XX€YY, XXYY, XX.YY, XX,YY, XX YY, and XX•YY are all valid targets. Place a single € in the [To] to remove the target word.<br>
      • <b>Ø / Þ Transfer:</b> Capture characters or words in [From] and emit them in [To]. For Þ, spaces matter.<br>
      • <b>‰ / ¢ Insert Match:</b> Both place the matched [From] text at that position inside [To]. Example: [From: King] [To: Great ‰] gives "Great King"; [From: God] [To: ¢ King] gives "God King". Spaces matter. If that text already sits next to the match, the replacement is skipped.<br>
    `;
  }

 // ===============================
  // SUB-MODALS (Notes, Autosuggest, Editor)
  // ===============================

  async function openDirectNoteModal(fromTerm, toTerm) {
  const seriesId = getCurrentSeriesId();
  const targetKey = seriesId ? `series-${seriesId}` : 'global';
  if (!data[targetKey]) data[targetKey] = [];

  // Check if an entry already exists for this term so we can edit it directly
  const existingIdx = data[targetKey].findIndex(e => e.from === fromTerm);
  const existing = existingIdx !== -1 ? data[targetKey][existingIdx] : null;

  const m = createOverlayModal(`Add Note & Image: ${toTerm}`);

  // 1. Note Input
  const inp = document.createElement('textarea');
  Object.assign(inp.style, {
    width: '100%', height: '70px', background: '#000', color: '#fff',
    marginBottom: '8px', border: '1px solid #444', padding: '6px', boxSizing: 'border-box'
  });
  inp.value = existing?.note || '';
  inp.placeholder = `Enter custom note/lore for ${toTerm}...`;

  // 2. Image Input & State
  let directImagePayload = null;
  const imgUrlInp = createStyledInput('Image URL (or upload / search below)...');

  const previewWrap = document.createElement('div');
  Object.assign(previewWrap.style, { textAlign: 'center', margin: '6px 0', display: 'none' });
  const previewImg = document.createElement('img');
  Object.assign(previewImg.style, {
    maxHeight: '120px', maxWidth: '100%', borderRadius: '6px',
    border: `1px solid ${settings.themeColor}`, objectFit: 'contain'
  });

  const clearImgBtn = createStyledButton('✕ Remove Image');
  clearImgBtn.style.display = 'block';
  clearImgBtn.style.margin = '4px auto 0';
  clearImgBtn.onclick = () => {
    directImagePayload = null;
    imgUrlInp.value = '';
    previewWrap.style.display = 'none';
  };
  previewWrap.append(previewImg, clearImgBtn);

  const setPreview = (source, isBlob = false) => {
    previewImg.src = isBlob ? URL.createObjectURL(source) : source;
    previewWrap.style.display = 'block';
  };

  // If already has an image in IDB, load it in preview
  if (existing?.imageId) {
    directImagePayload = existing.imageId; // keep existing ID if not replaced
    getImageFromIDB(existing.imageId).then(rec => {
      if (rec) setPreview(rec, rec instanceof Blob);
    });
  }

  imgUrlInp.oninput = () => {
    const val = imgUrlInp.value.trim();
    if (val) {
      directImagePayload = val;
      setPreview(val, false);
    } else {
      directImagePayload = null;
      previewWrap.style.display = 'none';
    }
  };

  // 3. Upload & Character Search Tools
  const toolRow = document.createElement('div');
  Object.assign(toolRow.style, { display: 'flex', gap: '6px', marginBottom: '8px' });

  const uploadBtn = createStyledButton('📁 Upload File');
  uploadBtn.style.flex = '1';
  uploadBtn.onclick = () => {
    const fInp = document.createElement('input');
    fInp.type = 'file';
    fInp.accept = 'image/*';
    fInp.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      directImagePayload = file;
      imgUrlInp.value = `[Local File: ${file.name}]`;
      setPreview(file, true);
    };
    fInp.click();
  };

  const searchToggleBtn = createStyledButton('🔍 Character Search');
  searchToggleBtn.style.flex = '1';
  toolRow.append(uploadBtn, searchToggleBtn);

  // 4. Search Drawer
  const searchDrawer = document.createElement('div');
  Object.assign(searchDrawer.style, { display: 'none', border: '1px solid #333', padding: '6px', marginBottom: '8px', background: '#080808', borderRadius: '4px' });

  const searchBarRow = document.createElement('div');
  Object.assign(searchBarRow.style, { display: 'flex', gap: '4px', marginBottom: '6px' });
  const charQueryInp = createStyledInput('Search character/item...');
  charQueryInp.value = toTerm; // Pre-fill with character name automatically!
  charQueryInp.style.marginBottom = '0';
  const runSearchBtn = createStyledButton('Go', true);

  const resultsGrid = document.createElement('div');
  Object.assign(resultsGrid.style, { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', maxHeight: '140px', overflowY: 'auto' });

  runSearchBtn.onclick = async () => {
    const q = charQueryInp.value.trim();
    if (!q) return;
    resultsGrid.innerHTML = '<span style="grid-column:span 4; text-align:center;">Searching...</span>';
    const results = await searchCharacterImages(q);
    resultsGrid.innerHTML = '';
    if (!results.length) {
      resultsGrid.innerHTML = '<span style="grid-column:span 4; text-align:center; color:#888;">No results found.</span>';
      return;
    }
    results.forEach(char => {
      const card = document.createElement('div');
      Object.assign(card.style, { cursor: 'pointer', textAlign: 'center', fontSize: '10px' });
      card.innerHTML = `<img src="${escapeHtml(char.url)}" style="width:100%; height:60px; object-fit:cover; border-radius:4px;"><div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(char.name)}</div>`;
      card.onclick = () => {
        directImagePayload = char.url;
        imgUrlInp.value = char.url;
        setPreview(char.url, false);
      };
      resultsGrid.appendChild(card);
    });
  };

  searchToggleBtn.onclick = () => {
    searchDrawer.style.display = searchDrawer.style.display === 'none' ? 'block' : 'none';
    if (searchDrawer.style.display === 'block' && resultsGrid.children.length === 0) {
      runSearchBtn.click(); // Auto-search on open!
    }
  };
  searchBarRow.append(charQueryInp, runSearchBtn);
  searchDrawer.append(searchBarRow, resultsGrid);

  // 5. DIRECT SAVE BUTTON (Bypasses buffer and saves immediately)
  const saveBtn = createStyledButton('Save Note Directly', true);
  saveBtn.style.width = '100%';
  saveBtn.onclick = async () => {
    saveBtn.textContent = 'Saving...';
    saveBtn.disabled = true;

    let finalImageId = existing?.imageId || null;

    if (directImagePayload && directImagePayload !== existing?.imageId) {
      if (existing?.imageId) await deleteImageFromIDB(existing.imageId);
      finalImageId = await saveImageToIDB(directImagePayload);
    } else if (!directImagePayload && existing?.imageId) {
      await deleteImageFromIDB(existing.imageId);
      finalImageId = null;
    }

    const noteText = inp.value.trim();

    const entryData = {
      from: fromTerm,
      to: toTerm,
      enabled: true,
      note: noteText,
      imageId: finalImageId,
      seriesId: seriesId,
      wordBoundary: settings.defaultWordBoundary,
      ...settings.flags
    };

    const normalized = normalizeFlagsOut(entryData);

    if (existingIdx !== -1) {
      data[targetKey][existingIdx] = normalized;
    } else {
      data[targetKey].push(normalized);
    }

    saveData(data);
    m.wrapper.remove();

    // Unlock Base UI trigger state
    document.querySelectorAll('.text-patch[aria-expanded="true"], .text-patch[data-popup-open]').forEach(el => {
      el.setAttribute('aria-expanded', 'false');
      el.removeAttribute('data-popup-open');
      el.removeAttribute('data-pressed');
      el.removeAttribute('aria-controls');
      if (typeof el.blur === 'function') el.blur();
    });

    // Allow Base UI / React event loop to settle before scanning chapter DOM
    setTimeout(() => {
      replaceTextInChapter();
    }, 50);
  };

  // Mount components to modal body
  m.body.append(inp, imgUrlInp, previewWrap, toolRow, searchDrawer, saveBtn);
}
// Queries AniList + Kitsu + Waifu.im + Safebooru simultaneously without API keys or CORS blocks
async function searchCharacterImages(query) {
  const q = query.trim();
  if (!q) return [];

  const results = [];

  // --- Source 1: AniList (Your original working block) ---
  const anilistPromise = (async () => {
    const gql = {
      query: `query ($s: String) { Page(perPage: 8) { characters(search: $s) { name { full } image { large } } } }`,
      variables: { s: q }
    };
    try {
      const res = await fetch('https://graphql.anilist.co', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(gql)
      });
      const json = await res.json();
      const chars = json?.data?.Page?.characters || [];
      return chars.map(c => ({ name: c.name.full, url: c.image.large })).filter(c => c.url);
    } catch (e) {
      return [];
    }
  })();

  // --- Source 2: Kitsu API (Permissive CORS, Japanese & global titles) ---
  const kitsuPromise = (async () => {
    try {
      const res = await fetch(`https://kitsu.io/api/edge/characters?filter[name]=${encodeURIComponent(q)}&page[limit]=8`, {
        headers: { 'Accept': 'application/vnd.api+json' }
      });
      const json = await res.json();
      const chars = json?.data || [];
      return chars
        .map(c => ({
          name: c.attributes?.canonicalName || c.attributes?.name,
          url: c.attributes?.image?.original || c.attributes?.image?.large
        }))
        .filter(c => c.url);
    } catch (e) {
      return [];
    }
  })();

  // --- Source 3: Waifu.im API (Permissive CORS, indexed character tags) ---
  const waifuPromise = (async () => {
    try {
      const tag = q.toLowerCase().replace(/\s+/g, '-');
      const res = await fetch(`https://api.waifu.im/search?included_tags=${encodeURIComponent(tag)}&limit=8&is_nsfw=false`);
      const json = await res.json();
      const images = json?.images || [];
      return images
        .map(img => ({
          name: q,
          url: img.url
        }))
        .filter(c => c.url);
    } catch (e) {
      return [];
    }
  })();

  // --- Source 4: Safebooru / Booru API (Permissive CORS, huge character database) ---
  const booruPromise = (async () => {
    try {
      const tag = q.toLowerCase().replace(/\s+/g, '_');
      const res = await fetch(`https://safebooru.org/index.php?page=dapi&s=post&q=index&json=1&limit=8&tags=${encodeURIComponent(tag)}`);
      const posts = await res.json();
      if (!Array.isArray(posts)) return [];
      return posts
        .map(post => ({
          name: q,
          url: `https://safebooru.org/images/${post.directory}/${post.image}`
        }))
        .filter(c => c.url);
    } catch (e) {
      return [];
    }
  })();

  // Wait for all four to finish without blocking each other
  const [aniHits, kitsuHits, waifuHits, booruHits] = await Promise.all([
    anilistPromise,
    kitsuPromise,
    waifuPromise,
    booruPromise
  ]);

  if (Array.isArray(aniHits)) results.push(...aniHits);
  if (Array.isArray(kitsuHits)) results.push(...kitsuHits);
  if (Array.isArray(waifuHits)) results.push(...waifuHits);
  if (Array.isArray(booruHits)) results.push(...booruHits);

  // Remove duplicates by image URL
  const seen = new Set();
  return results.filter(item => {
    if (!item.url || seen.has(item.url)) return false;
    seen.add(item.url);
    return true;
  });
}

function openAddNoteModal() {
  const m = createOverlayModal('Add Pending Note & Image');

  const inp = document.createElement('textarea');
  Object.assign(inp.style, { width: '100%', height: '70px', background: '#000', color: '#fff', marginBottom: '8px', border: '1px solid #444', padding: '6px', boxSizing: 'border-box' });
  inp.value = pendingNote;
  inp.placeholder = "Enter note for the next added term...";

  const imgUrlInp = createStyledInput('Image URL (or select below)...');

  const previewWrap = document.createElement('div');
  Object.assign(previewWrap.style, { textAlign: 'center', margin: '6px 0', display: 'none' });
  const previewImg = document.createElement('img');
  Object.assign(previewImg.style, { maxHeight: '120px', maxWidth: '100%', borderRadius: '6px', border: `1px solid ${settings.themeColor}`, objectFit: 'contain' });

  const clearImgBtn = createStyledButton('✕ Remove Image');
  clearImgBtn.style.display = 'block';
  clearImgBtn.style.margin = '4px auto 0';
  clearImgBtn.onclick = () => {
    pendingImagePayload = null;
    imgUrlInp.value = '';
    previewWrap.style.display = 'none';
  };
  previewWrap.append(previewImg, clearImgBtn);

  const setPreview = (source, isBlob = false) => {
    previewImg.src = isBlob ? URL.createObjectURL(source) : source;
    previewWrap.style.display = 'block';
  };

  imgUrlInp.oninput = () => {
    const val = imgUrlInp.value.trim();
    if (val) {
      pendingImagePayload = val;
      setPreview(val, false);
    } else {
      pendingImagePayload = null;
      previewWrap.style.display = 'none';
    }
  };

  const toolRow = document.createElement('div');
  Object.assign(toolRow.style, { display: 'flex', gap: '6px', marginBottom: '8px' });

  // Mobile-compatible file picker storing raw Blob to bypass base64 size expansion
  const uploadBtn = createStyledButton('📁 Upload File');
  uploadBtn.style.flex = '1';
  uploadBtn.onclick = () => {
    const fInp = document.createElement('input');
    fInp.type = 'file';
    fInp.accept = 'image/*';
    fInp.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      pendingImagePayload = file; // Direct Blob assignment
      imgUrlInp.value = `[Local File: ${file.name}]`;
      setPreview(file, true);
    };
    fInp.click();
  };

  const searchToggleBtn = createStyledButton('🔍 Character Search');
  searchToggleBtn.style.flex = '1';

  toolRow.append(uploadBtn, searchToggleBtn);

  // Character Search Drawer
  const searchDrawer = document.createElement('div');
  Object.assign(searchDrawer.style, { display: 'none', border: '1px solid #333', padding: '6px', marginBottom: '8px', background: '#080808', borderRadius: '4px' });

  const searchBarRow = document.createElement('div');
  Object.assign(searchBarRow.style, { display: 'flex', gap: '4px', marginBottom: '6px' });
  const charQueryInp = createStyledInput('Character name...');
  charQueryInp.style.marginBottom = '0';
  const runSearchBtn = createStyledButton('Go', true);

  const resultsGrid = document.createElement('div');
  Object.assign(resultsGrid.style, { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', maxHeight: '140px', overflowY: 'auto' });

  runSearchBtn.onclick = async () => {
    const q = charQueryInp.value.trim();
    if (!q) return;
    resultsGrid.innerHTML = '<span style="grid-column:span 4; text-align:center;">Searching...</span>';
    const results = await searchCharacterImages(q);
    resultsGrid.innerHTML = '';
    if (!results.length) {
      resultsGrid.innerHTML = '<span style="grid-column:span 4; text-align:center; color:#888;">No results found.</span>';
      return;
    }
    results.forEach(char => {
      const card = document.createElement('div');
      Object.assign(card.style, { cursor: 'pointer', textAlign: 'center', fontSize: '10px' });
      card.innerHTML = `<img src="${escapeHtml(char.url)}" style="width:100%; height:60px; object-fit:cover; border-radius:4px;"><div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(char.name)}</div>`;
      card.onclick = () => {
        pendingImagePayload = char.url;
        imgUrlInp.value = char.url;
        setPreview(char.url, false);
      };
      resultsGrid.appendChild(card);
    });
  };

  searchToggleBtn.onclick = () => {
    searchDrawer.style.display = searchDrawer.style.display === 'none' ? 'block' : 'none';
  };
  searchBarRow.append(charQueryInp, runSearchBtn);
  searchDrawer.append(searchBarRow, resultsGrid);

  const saveBtn = createStyledButton('Save Note to Buffer', true);
  saveBtn.style.width = '100%';
  saveBtn.onclick = () => {
    pendingNote = inp.value.trim();
    m.wrapper.remove();
  };

  m.body.append(inp, imgUrlInp, previewWrap, toolRow, searchDrawer, saveBtn);
}

  function openAutosuggestModal() {
    const m = createOverlayModal('Autosuggest Options');
    m.body.appendChild(createTitle('Min Letters to Suggest'));
    const minInp = document.createElement('input'); minInp.type = 'number'; minInp.value = settings.autosuggestMinChars;
    minInp.onchange = () => { settings.autosuggestMinChars = minInp.value; saveSettings(settings); };
    m.body.appendChild(minInp);

    m.body.appendChild(createTitle('Suggestion Scope'));
    const scopeSel = createDropdown(['Global', 'Current Series'], settings.autosuggestScope);
    scopeSel.onchange = () => { settings.autosuggestScope = scopeSel.value; saveSettings(settings); };

    m.body.append(scopeSel, createStyledButton('Close Modal', true));
    m.body.lastChild.onclick = () => m.wrapper.remove();
    m.body.lastChild.style.marginTop = '10px';
  }

  async function openEditorModal(listKey, itemIdx) {
    const item = data[listKey][itemIdx];
    const m = createOverlayModal('Edit Term', '500px');

    const fInp = createStyledInput('From'); fInp.value = item.from;
    const tInp = createStyledInput('To'); tInp.value = item.to;
    const nInp = createStyledInput('Note'); nInp.value = item.note || '';

    const sInp = createStyledInput('Series ID (Leave Empty for Global)');
    sInp.value = item.seriesId !== undefined ? item.seriesId : (item.global || listKey === 'global' ? '' : listKey.replace('series-', ''));

    // --- Image Manager Row inside Edit Modal ---
    let currentImagePayload = item.imageId || null; // Can hold imageId, URL string, or Blob
    let imageWasRemoved = false;

    const imgSection = document.createElement('div');
    Object.assign(imgSection.style, {
      border: '1px solid #333',
      borderRadius: '6px',
      padding: '8px',
      margin: '10px 0',
      background: '#0a0a0a'
    });

    const imgHeaderRow = document.createElement('div');
    Object.assign(imgHeaderRow.style, { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' });
    const imgLabel = document.createElement('span');
    imgLabel.innerHTML = `<b>🖼️ Attached Image:</b> <span id="img-status" style="color:#888;">${item.imageId ? 'Loaded' : 'None'}</span>`;
    imgHeaderRow.appendChild(imgLabel);

    const previewWrap = document.createElement('div');
    Object.assign(previewWrap.style, { textAlign: 'center', margin: '6px 0', display: 'none' });
    const previewImg = document.createElement('img');
    Object.assign(previewImg.style, {
      maxHeight: '130px', maxWidth: '100%', borderRadius: '6px',
      border: `1px solid ${settings.themeColor}`, objectFit: 'contain'
    });

    const clearImgBtn = createStyledButton('✕ Remove Image');
    clearImgBtn.style.margin = '4px auto 0';
    clearImgBtn.onclick = () => {
      currentImagePayload = null;
      imageWasRemoved = true;
      previewWrap.style.display = 'none';
      imgSection.querySelector('#img-status').textContent = 'Removed (Click Save to confirm)';
      imgSection.querySelector('#img-status').style.color = '#dc3545';
    };
    previewWrap.append(previewImg, clearImgBtn);

    const setPreview = (source, isBlob = false) => {
      previewImg.src = isBlob ? URL.createObjectURL(source) : source;
      previewWrap.style.display = 'block';
      imgSection.querySelector('#img-status').textContent = 'Attached';
      imgSection.querySelector('#img-status').style.color = '#28a745';
    };

    // Load existing image from IndexedDB if present
    if (item.imageId) {
      getImageFromIDB(item.imageId).then(rec => {
        if (rec) setPreview(rec, rec instanceof Blob);
      });
    }

    // Tools for uploading or replacing image
    const imgToolsRow = document.createElement('div');
    Object.assign(imgToolsRow.style, { display: 'flex', gap: '6px', marginTop: '6px' });

    const uploadBtn = createStyledButton('📁 Change Image');
    uploadBtn.style.flex = '1';
    uploadBtn.onclick = () => {
      const fInp = document.createElement('input');
      fInp.type = 'file'; fInp.accept = 'image/*';
      fInp.onchange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        currentImagePayload = file;
        imageWasRemoved = false;
        setPreview(file, true);
      };
      fInp.click();
    };

    const searchToggleBtn = createStyledButton('🔍 Character Search');
    searchToggleBtn.style.flex = '1';

    // Character Search Drawer
    const searchDrawer = document.createElement('div');
    Object.assign(searchDrawer.style, { display: 'none', border: '1px solid #333', padding: '6px', marginTop: '6px', background: '#050505', borderRadius: '4px' });

    const searchBarRow = document.createElement('div');
    Object.assign(searchBarRow.style, { display: 'flex', gap: '4px', marginBottom: '6px' });
    const charQueryInp = createStyledInput('Search character/item...');
    charQueryInp.value = item.to;
    charQueryInp.style.marginBottom = '0';
    const runSearchBtn = createStyledButton('Go', true);

    const resultsGrid = document.createElement('div');
    Object.assign(resultsGrid.style, { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', maxHeight: '120px', overflowY: 'auto' });

    runSearchBtn.onclick = async () => {
      const q = charQueryInp.value.trim();
      if (!q) return;
      resultsGrid.innerHTML = '<span style="grid-column:span 4; text-align:center;">Searching...</span>';
      const results = await searchCharacterImages(q);
      resultsGrid.innerHTML = '';
      if (!results.length) {
        resultsGrid.innerHTML = '<span style="grid-column:span 4; text-align:center; color:#888;">No results found.</span>';
        return;
      }
      results.forEach(char => {
        const card = document.createElement('div');
        Object.assign(card.style, { cursor: 'pointer', textAlign: 'center', fontSize: '10px' });
        card.innerHTML = `<img src="${escapeHtml(char.url)}" style="width:100%; height:55px; object-fit:cover; border-radius:4px;"><div style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(char.name)}</div>`;
        card.onclick = () => {
          currentImagePayload = char.url;
          imageWasRemoved = false;
          setPreview(char.url, false);
        };
        resultsGrid.appendChild(card);
      });
    };

    searchToggleBtn.onclick = () => {
      searchDrawer.style.display = searchDrawer.style.display === 'none' ? 'block' : 'none';
      if (searchDrawer.style.display === 'block' && resultsGrid.children.length === 0) runSearchBtn.click();
    };

    searchBarRow.append(charQueryInp, runSearchBtn);
    searchDrawer.append(searchBarRow, resultsGrid);
    imgToolsRow.append(uploadBtn, searchToggleBtn);
    imgSection.append(imgHeaderRow, previewWrap, imgToolsRow, searchDrawer);

    // --- Flags Section ---
    const flagsBox = document.createElement('div');
    Object.assign(flagsBox.style, { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4px', margin:'10px 0', maxHeight:'180px', overflowY:'auto' });

    const flagKeys = [
      ['enabled', 'Enabled'],
      ['replaceAtStart', 'Replace at Sentence Beginning'], ['replaceNotAtStart', 'Replace Not at Beginning'],
      ['startSentenceCapital', 'Smart Capitalize'], ['ignoreCapitalization', 'Ignore Capitalization'],
      ['fuzzyMatch', 'Fuzzy Match'], ['ignoreDiacritics', 'Ignore Diacritics'],
      ['onlyInDialogue', 'Only in Dialogue'], ['onlyOutsideDialogue', 'Only Outside Dialogue'],
      ['removeTrailingSpaces', 'Remove Trailing Spaces'], ['matchRaw', 'Match Raw'],
      ['preserveCapitalization', 'Preserve Capitalization'],
      ['includeApostropheQuote', 'Include Apostrophe Quote'], ['includeAllQuotes', 'Include All Quotation Type'],
      ['preservePunctuation', 'Preserve Punctuation'], ['highlight', 'Highlight']
    ];

    let currentFlags = { ...item };

    flagKeys.forEach(([key, label]) => {
      const lbl = document.createElement('label'); lbl.style.display = 'flex'; lbl.style.alignItems = 'center'; lbl.style.gap = '4px';
      const chk = document.createElement('input'); chk.type = 'checkbox';
      chk.checked = currentFlags[key] !== false;
      if (key !== 'enabled') chk.checked = !!currentFlags[key];
      if (key === 'enabled') chk.style.accentColor = '#007bff';

      chk.onchange = () => { currentFlags[key] = chk.checked; };
      lbl.append(chk, label);

      if (key === 'highlight') {
        const clr = document.createElement('input'); clr.type = 'color'; clr.value = currentFlags.highlightColor || '#ffeb3b';
        clr.style.border = 'none'; clr.style.width = '18px'; clr.style.height = '18px';
        clr.onchange = () => { currentFlags.highlightColor = clr.value; };
        lbl.appendChild(clr);
      }
      flagsBox.appendChild(lbl);
    });

    // Remove default full-width Cancel button added by createOverlayModal (if present)
    const defaultCancel = Array.from(m.wrapper.querySelectorAll('button')).find(
      b => b.textContent.trim().toLowerCase() === 'cancel'
    );
    if (defaultCancel) defaultCancel.remove();

    const btnRow = document.createElement('div');
    Object.assign(btnRow.style, {
      display: 'flex',
      gap: '8px',
      marginTop: '10px',
      width: '100%'
    });

    const saveBtn = createStyledButton('Save Changes', true);
    Object.assign(saveBtn.style, {
      flex: '1',
      width: '50%',
      margin: '0',
      padding: '6px 10px'
    });

    const cancelBtn = createStyledButton('Cancel');
    Object.assign(cancelBtn.style, {
      flex: '1',
      width: '50%',
      margin: '0',
      padding: '6px 10px'
    });
    cancelBtn.onclick = () => m.wrapper.remove();

    saveBtn.onclick = async () => {
      saveBtn.disabled = true;
      saveBtn.textContent = 'Saving...';

      let finalImageId = item.imageId || null;

      // Handle image updates
      if (imageWasRemoved && item.imageId) {
        await deleteImageFromIDB(item.imageId);
        finalImageId = null;
      } else if (currentImagePayload && currentImagePayload !== item.imageId) {
        if (item.imageId) await deleteImageFromIDB(item.imageId);
        finalImageId = await saveImageToIDB(currentImagePayload);
      }

      const isGlobalTarget = sInp.value.trim() === '';
      const newKey = isGlobalTarget ? 'global' : `series-${sInp.value.trim()}`;

      const updatedItem = {
         ...currentFlags,
         from: fInp.value,
         to: tInp.value,
         note: nInp.value,
         imageId: finalImageId,
         global: isGlobalTarget,
         seriesId: sInp.value.trim()
      };

      if (listKey === newKey) {
        data[listKey][itemIdx] = updatedItem;
      } else {
        data[listKey].splice(itemIdx, 1);
        if (data[listKey].length === 0 && listKey !== 'global') delete data[listKey];
        if (!data[newKey]) data[newKey] = [];
        data[newKey].push(updatedItem);
      }

      saveData(data);
      m.wrapper.remove();
      renderBody();
      replaceTextInChapter();
    };

    btnRow.append(saveBtn, cancelBtn);

    m.body.append(
      'From: ', fInp, document.createElement('br'),
      'To: ', tInp, document.createElement('br'),
      'Series ID: ', sInp, document.createElement('br'),
      'Note: ', nInp,
      imgSection,
      flagsBox,
      btnRow
    );
  }
  // ===============================
  // IMPORT / EXPORT & FACTORIES
  // ===============================

  function exportData() {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'dictionary_manager_backup.json';
    a.click(); URL.revokeObjectURL(url);
  }

  function exportCurrentData() {
    const curSeries = getCurrentSeriesId();
    const targetKey = `series-${curSeries}`;
    const toExport = data[targetKey] ? { [targetKey]: data[targetKey] } : {};
    const blob = new Blob([JSON.stringify(toExport, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = `dictionary_series_${curSeries}.json`;
    a.click(); URL.revokeObjectURL(url);
  }

  function importData() {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json';
    inp.onchange = (e) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        try { const p = JSON.parse(ev.target.result); data = {...data, ...p}; saveData(data); alert('Import successful!'); renderBody(); replaceTextInChapter(); }
        catch (e) { alert('Invalid JSON file.'); }
      };
      reader.readAsText(e.target.files[0]);
    };
    inp.click();
  }

  function importCurrentData() {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json';
    inp.onchange = (e) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
            const p = JSON.parse(ev.target.result);
            const curSeries = getCurrentSeriesId();
            const destKey = `series-${curSeries}`;
            if (!data[destKey]) data[destKey] = [];

            for (let k in p) {
               if (Array.isArray(p[k])) {
                  p[k].forEach(item => {
                     data[destKey].push({ ...item, global: false, seriesId: curSeries });
                  });
               }
            }
            saveData(data); alert('Import to current series successful!'); renderBody(); replaceTextInChapter();
        }
        catch (e) { alert('Invalid JSON file.'); }
      };
      reader.readAsText(e.target.files[0]);
    };
    inp.click();
  }

function createOverlayModal(titleStr, w = '400px') {
    const mobile = window.innerWidth <= 600;
    const wrap = document.createElement('div');
    Object.assign(wrap.style, {
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.7)', zIndex: '100005',
      display: 'flex', alignItems: 'center', justifyContent: 'center'
    });

    const box = document.createElement('div');
    Object.assign(box.style, {
      width: '95vw',
      maxWidth: w,
      background: '#111',
      border: `2px solid ${settings.themeColor}`,
      padding: '15px',
      color: '#fff',
      maxHeight: '90vh',
      overflowY: 'auto'
    });

    const title = document.createElement('h3');
    title.textContent = titleStr;
    title.style.marginTop = '0';
    title.style.fontSize = mobile ? '16px' : '14px'; // +2px on mobile

    const body = document.createElement('div');
    const close = createStyledButton('Cancel');
    close.style.marginTop = '10px';
    close.style.marginLeft = '0px';
    close.style.width = '100%';
    close.onclick = () => wrap.remove();

    box.append(title, body, close);
    wrap.appendChild(box);
    document.body.appendChild(wrap);

    return { wrapper: wrap, body: body };
  }

  function createSectionBox(p) {
    const mobile = window.innerWidth <= 600;
    const b = document.createElement('div');
    Object.assign(b.style, {
      border: '1px solid #444',
      padding: mobile ? '10px' : '8px',
      borderRadius: '4px',
      marginBottom: mobile ? '10px' : '8px',
      background: '#0a0a0a'
    });
    p.appendChild(b);
    return b;
  }

  function createStyledButton(l, isP = false) {
    const mobile = window.innerWidth <= 600;
    const b = document.createElement('button');
    b.textContent = l;
    Object.assign(b.style, {
      padding: mobile ? '6px 10px' : '4px 8px',
      background: isP ? settings.themeColor : '#222',
      color: isP ? '#000' : '#fff',
      border: '1px solid #444',
      borderRadius: '4px',
      cursor: 'pointer',
      fontSize: mobile ? '13px' : '11px', // +2px on mobile
      fontFamily: 'monospace'
    });
    return b;
  }

  function createStyledInput(p) {
    const mobile = window.innerWidth <= 600;
    const i = document.createElement('input');
    i.placeholder = p;
    Object.assign(i.style, {
      flex: '1',
      padding: mobile ? '6px 8px' : '4px 6px',
      background: '#000',
      color: '#fff',
      border: '1px solid #444',
      borderRadius: '4px',
      boxSizing: 'border-box',
      width: '100%',
      marginBottom: '4px',
      fontSize: mobile ? '16px' : '14px', // +2px on mobile (16px also stops iOS zoom)
      fontFamily: 'monospace'
    });
    return i;
  }

  function createTitle(t) {
    const mobile = window.innerWidth <= 600;
    const d = document.createElement('div');
    d.textContent = t;
    d.style.fontWeight = 'bold';
    d.style.margin = '8px 0 4px';
    d.style.fontSize = mobile ? '14px' : '12px'; // +2px on mobile
    d.style.fontFamily = 'monospace';
    return d;
  }

  function createDropdown(opts, val) {
    const mobile = window.innerWidth <= 600;
    const s = document.createElement('select');
    Object.assign(s.style, {
      width: '100%',
      padding: mobile ? '6px' : '4px',
      background: '#000',
      color: '#fff',
      border: '1px solid #444',
      fontSize: mobile ? '15px' : '13px', // +2px on mobile
      fontFamily: 'monospace'
    });
    opts.forEach(o => {
      const op = document.createElement('option');
      op.value = o; op.textContent = o;
      if (o === val || o.startsWith(val)) op.selected = true;
      s.appendChild(op);
    });
    return s;
  }
  function insertSymbolToActiveInput(sym) { if (!activeInput) return; const start = activeInput.selectionStart || 0, end = activeInput.selectionEnd || 0, val = activeInput.value; activeInput.value = val.slice(0, start) + sym + val.slice(end); activeInput.selectionStart = activeInput.selectionEnd = start + sym.length; activeInput.focus(); }



function initSPADriver() {
    let lastUrl = location.href;
    const checkUrl = () => { if (location.href !== lastUrl) { lastUrl = location.href; setTimeout(replaceTextInChapter, 3000); } };
    const pushState = history.pushState;
    history.pushState = function () { pushState.apply(this, arguments); checkUrl(); };
    window.addEventListener('popstate', checkUrl);

    setTimeout(replaceTextInChapter, 3000);
  }

  const nativeObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE) {
          const pop = node.matches?.('[data-slot="popover-content"]')
            ? node
            : node.querySelector?.('[data-slot="popover-content"]');
          if (pop) enrichNativePopover(pop);
        }
      }
    }
  });
  nativeObserver.observe(document.body, { childList: true, subtree: true });

  // Track the last clicked .text-patch trigger globally so reused popovers always know their source
  let lastClickedPatch = null;
  document.addEventListener('pointerdown', (e) => {
    const patch = e.target?.closest?.('.text-patch, [data-slot="popover-trigger"]');
    if (patch) lastClickedPatch = patch;
  }, true);

  async function enrichNativePopover(pop) {
    // Always resolve the current trigger & terms dynamically (never freeze them in closures)
    const getPopoverContext = () => {
      const trigger =
        (pop.id && document.querySelector(`[aria-controls="${CSS.escape(pop.id)}"]`)) ||
        document.querySelector('.text-patch[aria-expanded="true"], [data-slot="popover-trigger"][aria-expanded="true"]') ||
        lastClickedPatch;

      const fromEl = pop.querySelector('.text-muted-foreground');
      const currentFrom = (trigger?.dataset?.hash || (fromEl ? fromEl.textContent : '')).trim();

      const toBadge = pop.querySelector('.bg-green-600 span.px-1\\.5, .bg-google span.self-stretch, .bg-green-800 span.px-1\\.5');
      const currentTo = (
        (trigger ? trigger.textContent : '') ||
        (trigger?.dataset?.rawOrig || '') ||
        (toBadge ? toBadge.textContent : '') ||
        currentFrom
      ).trim();

      return { trigger, currentFrom, currentTo };
    };

    const sendToReplacer = (termToInsert, isRaw = false) => {
      if (!termToInsert) return;
      if (!managerModal) {
        openDictionaryManager();
      } else {
        managerModal.style.display = 'flex';
      }
      activeTab = 'main';
      renderBody();

      const bodyEl = managerModal.querySelector('#dict-manager-body');
      if (!bodyEl) return;

      const fromInp = bodyEl.querySelector('input[placeholder*="From"]');
      const toInp = bodyEl.querySelector('input[placeholder*="To"]');

      if (toInp) {
        toInp.value = '';
        toInp.dispatchEvent(new Event('input', { bubbles: true }));
      }
      if (fromInp) {
        fromInp.value = termToInsert;
        fromInp.dispatchEvent(new Event('input', { bubbles: true }));
      }

      // Enable Raw when + Raw is clicked; disable it when New Term is clicked
      const rawCheckbox = Array.from(bodyEl.querySelectorAll('input[type="checkbox"]')).find(cb =>
        /\braw\b/i.test(cb.closest('label')?.textContent || cb.parentElement?.textContent || '')
      );
      if (rawCheckbox) {
        if (rawCheckbox.checked !== isRaw) {
          rawCheckbox.checked = isRaw;
          rawCheckbox.dispatchEvent(new Event('change', { bubbles: true }));
        }
      } else {
        const rawToggle = Array.from(bodyEl.querySelectorAll('button, label, span')).find(el =>
          /^raw$/i.test(el.textContent.trim())
        );
        if (rawToggle) {
          const isActive = rawToggle.getAttribute('aria-pressed') === 'true' || rawToggle.classList.contains('active');
          if (isActive !== isRaw) rawToggle.click();
        }
      }

      if (toInp) toInp.focus();
      else if (fromInp) fromInp.focus();
    };

    // 1. Inject Action Buttons once per popover container
    const btnContainer = pop.querySelector('.flex.flex-col.ms-2') || pop.querySelector('.flex-1');
    if (btnContainer && !pop.querySelector('.dm-native-actions-wrap')) {
      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'dm-native-actions-wrap';
      actionsWrap.style.cssText = 'display:flex; flex-direction:column; gap:4px; margin-top:6px;';

      const helperBtn = (text, onClick) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = text;
        Object.assign(btn.style, {
          padding: '3px 6px',
          fontSize: '11px',
          fontWeight: 'bold',
          cursor: 'pointer',
          backgroundColor: '#222',
          color: settings.themeColor,
          border: `1px solid ${settings.themeColor}`,
          borderRadius: '4px',
          textAlign: 'center',
          boxSizing: 'border-box',
          fontFamily: 'monospace'
        });
        btn.onclick = (e) => {
          e.preventDefault();
          e.stopPropagation();
          onClick();
        };
        return btn;
      };

      const newTermBtn = helperBtn('New Term', () => {
        const { currentTo } = getPopoverContext();
        sendToReplacer(currentTo, false);
      });

      const addRawBtn = helperBtn('+ Raw', () => {
        const { currentFrom } = getPopoverContext();
        sendToReplacer(currentFrom, true);
      });

      const addNoteBtn = helperBtn('📝 Note', () => {
        const { currentFrom, currentTo } = getPopoverContext();
        openDirectNoteModal(currentFrom || currentTo, currentTo || currentFrom);
      });

      actionsWrap.append(newTermBtn, addRawBtn, addNoteBtn);
      btnContainer.appendChild(actionsWrap);
    }

    // 2. Refresh note/image preview whenever the popover opens for a different term
    const { trigger: activeTrigger, currentFrom: fromText, currentTo: toText } = getPopoverContext();
    const termSig = `${fromText}|${toText}`;
    if (pop.dataset.dmSig === termSig) return;
    pop.dataset.dmSig = termSig;

    pop.querySelector('.dm-native-note-section')?.remove();

    let noteText = activeTrigger?.dataset?.dmNote || '';
    let imageId = activeTrigger?.dataset?.dmImageId || '';

    if (!noteText && !imageId) {
      const sid = getCurrentSeriesId();
      const pool = [...(data[`series-${sid}`] || []), ...(data.global || [])];
      const match = pool.find(e =>
        (fromText && e.from === fromText) ||
        (toText && e.to.toLowerCase() === toText.toLowerCase())
      );

      if (match) {
        noteText = match.note || '';
        imageId = match.imageId || '';
      }
    }

    if (!noteText && !imageId) return;

    if (imageId) {
      pop.style.width = '380px';
      pop.style.maxWidth = '92vw';
    }

    const section = document.createElement('div');
    section.className = 'dm-native-note-section';
    section.style.cssText = `
      border-top: 1px solid rgba(255,255,255,0.12);
      margin-top: 10px;
      padding-top: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    `;

    if (imageId) {
      const record = await getImageFromIDB(imageId);
      if (record) {
        const src = record instanceof Blob ? URL.createObjectURL(record) : record;
        const img = document.createElement('img');
        img.src = src;
        img.style.cssText = 'max-height: 140px; width: 100%; object-fit: contain; border-radius: 6px; background: #000; cursor: pointer; display: block;';
        img.title = 'Click to view full size';
        img.onclick = () => openFootnoteImageModal(toText || fromText, src, noteText);
        section.appendChild(img);
      }
    }

    if (noteText) {
      const nDiv = document.createElement('div');
      nDiv.style.cssText = 'font-size: 12px; color: #ddd; line-height: 1.4;';
      nDiv.innerHTML = `<span style="color:${settings.themeColor}; font-weight: bold;">Note:</span> ${escapeHtml(noteText)}`;
      section.appendChild(nDiv);
    }

    const flexCol = pop.querySelector('.flex-1') || pop;
    flexCol.appendChild(section);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSPADriver);
  else initSPADriver();

})();
