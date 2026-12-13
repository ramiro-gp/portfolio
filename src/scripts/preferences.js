(() => {
  const accents = {
    light: ['light-green', 'light-blue', 'light-red', 'light-violet', 'light-black'],
    dark: ['dark-orange', 'dark-blue', 'dark-fuchsia', 'dark-lime', 'dark-white']
  };
  const allowed = {
    theme: ['light', 'dark'],
    lightAccent: accents.light,
    darkAccent: accents.dark,
    locale: ['es', 'en', 'pt', 'fr', 'ja']
  };
  const localKeys = {
    theme: 'ramita-theme',
    lightAccent: 'ramita-accent-light',
    darkAccent: 'ramita-accent-dark'
  };
  const migrationKey = 'ramita-prefs-migrated-v1';
  const cookiePrefix = '__Secure-ramita-prefs=';
  const cookieAttributes = '; Domain=ramita.dev; Path=/; Secure; SameSite=Lax; Max-Age=15552000';
  const root = document.documentElement;
  const appearance = {};

  function readCookie() {
    if (location.origin !== 'https://ramita.dev') return null;
    try {
      const matches = document.cookie.split(';').map(part => part.trimStart()).filter(part => part.startsWith(cookiePrefix));
      if (matches.length === 0) return {};
      // Leave ambiguous cookies and newer versions alone during a rolling update.
      if (matches.length > 1) return null;
      const encoded = matches[0].slice(cookiePrefix.length);
      if (encoded.length > 256) return {};
      const data = JSON.parse(decodeURIComponent(encoded));
      if (Number.isInteger(data?.v) && data.v > 1) return null;
      if (data?.v !== 1) return {};
      const preferences = {};
      for (const [field, values] of Object.entries(allowed)) {
        if (values.includes(data[field])) preferences[field] = data[field];
      }
      return preferences;
    } catch {
      return {};
    }
  }

  function writeCookie(preferences) {
    try {
      const encoded = encodeURIComponent(JSON.stringify({ v: 1, ...preferences }));
      document.cookie = cookiePrefix + encoded + cookieAttributes;
      const saved = readCookie();
      return saved !== null && Object.entries(preferences).every(([key, value]) => saved[key] === value);
    } catch {
      return false;
    }
  }

  function readLocal(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }

  function writeLocal(key, value) {
    try { localStorage.setItem(key, value); } catch { /* In-memory choices still work. */ }
  }

  function readLocalAppearance() {
    const preferences = {};
    for (const [field, key] of Object.entries(localKeys)) {
      const value = readLocal(key);
      if (allowed[field].includes(value)) preferences[field] = value;
    }
    return preferences;
  }

  function rememberAppearance(preferences, local) {
    for (const [field, key] of Object.entries(localKeys)) {
      if (preferences[field] && preferences[field] !== local[field]) writeLocal(key, preferences[field]);
    }
  }

  function applyAppearance(preferences) {
    for (const field of Object.keys(localKeys)) {
      if (preferences[field]) appearance[field] = preferences[field];
    }
    const theme = appearance.theme ?? 'light';
    const accent = theme === 'dark' ? appearance.darkAccent : appearance.lightAccent;
    root.dataset.theme = theme;
    root.dataset.accent = accent ?? accents[theme][0];
  }

  function saveChoice(change) {
    const local = readLocalAppearance();
    const shared = readCookie();
    const preferences = { ...appearance, ...local, ...shared, ...change };
    if (shared) writeCookie(preferences);
    rememberAppearance(preferences, local);
    return preferences;
  }

  applyAppearance({ ...readLocalAppearance(), ...readCookie() });

  window.ramitaPreferences = {
    locale: readCookie()?.locale,
    refresh() {
      const local = readLocalAppearance();
      const shared = readCookie();
      applyAppearance({ ...local, ...shared });
      if (!shared) return;

      if (readLocal(migrationKey) !== '1') {
        const hasLegacyValues = Object.keys(local).some(field => shared[field] === undefined);
        const migrated = hasLegacyValues ? writeCookie({ ...local, ...shared }) : Object.keys(shared).length > 0;
        if (migrated) writeLocal(migrationKey, '1');
      }
      rememberAppearance(shared, local);
    },
    chooseTheme(value) {
      if (allowed.theme.includes(value)) applyAppearance(saveChoice({ theme: value }));
    },
    chooseAccent(value) {
      const field = root.dataset.theme === 'dark' ? 'darkAccent' : 'lightAccent';
      if (allowed[field].includes(value)) applyAppearance(saveChoice({ [field]: value }));
    },
    chooseLocale(value) {
      if (allowed.locale.includes(value)) saveChoice({ locale: value });
    }
  };
})();
