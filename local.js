// Runs Rasma as an ordinary website: progress and photos stay in this browser (IndexedDB).
// Inside Claude, window.claude already exists and this file does nothing.
if (!window.claude) {
  const opened = new Promise((ok, no) => {
    const r = indexedDB.open('rasma', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('docs'); r.result.createObjectStore('photos'); };
    r.onsuccess = () => ok(r.result);
    r.onerror = () => no(r.error);
  });
  const run = async (store, mode, fn) => {
    const db = await opened;
    return new Promise((ok, no) => {
      const tx = db.transaction(store, mode), req = fn(tx.objectStore(store));
      tx.oncomplete = () => ok(req.result);
      tx.onerror = tx.onabort = () => no(tx.error);
    });
  };
  const urls = {}, listeners = new Set();
  const photoUrl = async id => {
    if (!urls[id]) {
      const blob = await run('photos', 'readonly', s => s.get(id));
      if (blob) urls[id] = URL.createObjectURL(blob);
    }
    return urls[id];
  };
  const snapshot = async () => {
    const keys = await run('docs', 'readonly', s => s.getAllKeys());
    const values = await run('docs', 'readonly', s => s.getAll());
    const docs = await Promise.all(values.map(async (v, i) => {
      const data = v.asset ? { ...v, url: await photoUrl(v.asset) } : v;
      return { id: keys[i], data: () => data };
    }));
    return { docs, metadata: { fromCache: false } };
  };
  const notify = async () => { const s = await snapshot(); listeners.forEach(f => f(s)); };
  const collection = () => ({
    doc: id => ({
      set: async v => { await run('docs', 'readwrite', s => s.put(v, id)); await notify(); },
      delete: async () => { await run('docs', 'readwrite', s => s.delete(id)); await notify(); }
    }),
    onSnapshot: (next, fail) => { listeners.add(next); snapshot().then(next, fail); return () => listeners.delete(next); }
  });
  const parts = {
    user: { id: async () => 'me' },
    db: { collection },
    assets: {
      upload: async blob => {
        const id = 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
        await run('photos', 'readwrite', s => s.put(blob, id));
        return { id };
      },
      delete: async id => {
        await run('photos', 'readwrite', s => s.delete(id));
        if (urls[id]) URL.revokeObjectURL(urls[id]);
        delete urls[id];
      }
    },
    downloads: {
      save: async ({ filename, data }) => {
        const file = new File([data], filename, { type: data.type });
        // Phones get the share sheet; computers get a normal download.
        if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) {
          try { return await navigator.share({ files: [file] }); }
          catch (e) { if (e.name === 'AbortError') return; }
        }
        const a = document.createElement('a');
        a.href = URL.createObjectURL(data);
        a.download = filename;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 10000);
      }
    }
  };
  window.claude = { use: async name => parts[name] || null };

  // Save the chosen voice one file at a time after the app itself, so opening the app never waits for it.
  // Only missing files are downloaded. Files that neither voice uses any more are removed.
  const chosen = () => { try { return JSON.parse(localStorage.rasma).voice === 'male' ? 'male' : 'female'; } catch { return 'female'; } };
  const saveVoices = async () => {
    if (!window.VOICES || navigator.connection?.saveData) return;
    const cache = await caches.open('rasma-voice'), who = chosen();
    const files = v => Object.values(window.VOICES[v]).map(x => new URL('voice/' + x.file, location.href).href);
    const used = Object.keys(window.VOICES).flatMap(files);
    const saved = (await cache.keys()).map(r => r.url);
    for (const u of saved) if (!used.includes(u)) await cache.delete(u);
    const missing = files(who).filter(u => !saved.includes(u));
    for (const u of missing) {
      if (chosen() !== who) return; // The other voice was chosen meanwhile and has its own run.
      await cache.add(u);
    }
    if (missing.length) dispatchEvent(new Event('rasma-voice-ready'));
  };
  addEventListener('rasma-voice-choice', () => { if (navigator.serviceWorker?.controller) saveVoices().catch(() => {}); });

  // Save the app itself for offline use, and ask the browser not to clear the saved drawings.
  navigator.storage?.persist?.().catch(() => {});
  if ('serviceWorker' in navigator) {
    const first = !navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => {
      if (first) dispatchEvent(new Event('rasma-offline-ready'));
      return saveVoices();
    }).catch(() => {});
  }
}
