void (async () => {
  if (location.protocol !== 'https:' || !['yapin.gg', 'www.yapin.gg'].includes(location.hostname)) {
    alert('Open yapin.gg first.');
    return;
  }
  if (document.querySelector('yapkit-ui, #yapkit-bookmark-status')) return;

  const status = document.createElement('div');
  status.id = 'yapkit-bookmark-status';
  status.setAttribute('role', 'status');
  status.style.cssText = 'position:fixed;z-index:2147483647;right:16px;bottom:16px;max-width:280px;background:#241d26;color:#f2d9ee;padding:10px;border-radius:8px;font:14px system-ui';
  status.textContent = 'Checking GitHub for YapKit updates…';
  document.documentElement.append(status);

  const base = 'https://raw.githubusercontent.com/cvtzy/yapkit-rebuilt/main/release/';
  async function request(file) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 8000);
    try {
      const response = await fetch(base + file, {
        cache: 'no-store', credentials: 'omit', signal: controller.signal
      });
      if (!response.ok) throw Error('GitHub returned HTTP ' + response.status + '.');
      return await response.arrayBuffer();
    } finally {
      clearTimeout(timer);
    }
  }

  try {
    const decoder = new TextDecoder();
    const {sha384} = JSON.parse(decoder.decode(await request('update.json')));
    if (!/^[A-Za-z0-9+/]{64}$/.test(sha384)) throw Error('Invalid update information.');
    const payload = await request('yapkit.js?v=' + encodeURIComponent(sha384));
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-384', payload));
    if (btoa(String.fromCharCode(...hash)) !== sha384) {
      throw Error('GitHub is updating YapKit. Try again in a few minutes.');
    }
    const script = document.createElement('script');
    script.textContent = decoder.decode(payload);
    document.head.append(script);
    script.remove();
    if (!document.querySelector('yapkit-ui')) throw Error('This page did not allow YapKit to start.');
    status.remove();
  } catch (error) {
    status.textContent = 'YapKit: ' + (error.name === 'AbortError' ? 'GitHub did not respond.' : error.message);
    setTimeout(() => status.remove(), 9000);
  }
})();
